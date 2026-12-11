import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { getRandomMealAction, type RandomMealResult } from '@/features/home/actions';
import { RandomMeal } from './RandomMeal';

vi.mock('@/features/home/actions', () => ({
  getRandomMealAction: vi.fn(),
}));

vi.mock('next/link', () => ({
  default: ({
    children,
    href,
    ...props
  }: React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

const successfulResult: RandomMealResult = {
  status: 'success',
  meal: {
    idMeal: '52772',
    strMeal: 'Teriyaki Chicken Casserole',
    strMealThumb: 'https://example.com/meal.jpg',
    strCategory: 'Chicken',
  },
};

describe('RandomMeal', () => {
  beforeEach(() => {
    vi.mocked(getRandomMealAction).mockReset();
  });

  it('renders the surprise prompt and button initially', () => {
    render(<RandomMeal />);

    expect(screen.getByRole('heading', { name: /surprise me/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /surprise me/i })).toBeEnabled();
    expect(screen.getByText('A delicious idea is one click away.')).toBeInTheDocument();
  });

  it('fetches and displays a random recipe when clicked', async () => {
    vi.mocked(getRandomMealAction).mockResolvedValue(successfulResult);
    const user = userEvent.setup();

    render(<RandomMeal />);
    await user.click(screen.getByRole('button', { name: /surprise me/i }));

    expect(getRandomMealAction).toHaveBeenCalledOnce();
    expect(
      await screen.findByRole('heading', { name: 'Teriyaki Chicken Casserole' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Chicken')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Teriyaki Chicken Casserole' })).toHaveAttribute(
      'src',
      'https://example.com/meal.jpg',
    );
  });

  it('links the selected recipe to its details page', async () => {
    vi.mocked(getRandomMealAction).mockResolvedValue(successfulResult);
    const user = userEvent.setup();

    render(<RandomMeal />);
    await user.click(screen.getByRole('button', { name: /surprise me/i }));

    expect(await screen.findByRole('link', { name: /view recipe/i })).toHaveAttribute(
      'href',
      '/recipes/52772',
    );
  });

  it('can pick another recipe after displaying the first one', async () => {
    vi.mocked(getRandomMealAction)
      .mockResolvedValueOnce(successfulResult)
      .mockResolvedValueOnce({
        status: 'success',
        meal: {
          idMeal: '52874',
          strMeal: 'Chicken Alfredo Primavera',
          strMealThumb: 'https://example.com/another-meal.jpg',
          strCategory: 'Pasta',
        },
      });
    const user = userEvent.setup();

    render(<RandomMeal />);
    await user.click(screen.getByRole('button', { name: /surprise me/i }));
    await screen.findByRole('heading', { name: 'Teriyaki Chicken Casserole' });
    await user.click(screen.getByRole('button', { name: /surprise me/i }));

    expect(
      await screen.findByRole('heading', { name: 'Chicken Alfredo Primavera' }),
    ).toBeInTheDocument();
    expect(getRandomMealAction).toHaveBeenCalledTimes(2);
  });

  it('shows a loading state while the meal is being fetched', async () => {
    let resolveAction!: (result: RandomMealResult) => void;
    vi.mocked(getRandomMealAction).mockReturnValue(
      new Promise((resolve) => {
        resolveAction = resolve;
      }),
    );
    const user = userEvent.setup();

    render(<RandomMeal />);
    await user.click(screen.getByRole('button', { name: /surprise me/i }));

    expect(screen.getByRole('button', { name: /finding a recipe/i })).toBeDisabled();
    expect(screen.getByText('Finding your next favorite...')).toBeInTheDocument();

    resolveAction(successfulResult);
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Teriyaki Chicken Casserole' })).toBeInTheDocument();
    });
  });

  it('shows a retryable error when the request fails', async () => {
    vi.mocked(getRandomMealAction).mockResolvedValue({ status: 'error' });
    const user = userEvent.setup();

    render(<RandomMeal />);
    await user.click(screen.getByRole('button', { name: /surprise me/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      "We couldn't find a recipe right now. Please try again.",
    );
    expect(screen.getByRole('button', { name: /surprise me/i })).toBeEnabled();
  });

  it('shows a message when the API returns no recipe', async () => {
    vi.mocked(getRandomMealAction).mockResolvedValue({ status: 'empty' });
    const user = userEvent.setup();

    render(<RandomMeal />);
    await user.click(screen.getByRole('button', { name: /surprise me/i }));

    expect(await screen.findByRole('status')).toHaveTextContent(
      'No recipe found this time. Please try again.',
    );
  });
});
