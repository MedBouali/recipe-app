import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Button } from './button';

describe('Button', () => {
  it('renders its children', () => {
    render(<Button>Surprise me!</Button>);

    expect(screen.getByRole('button', { name: 'Surprise me!' })).toBeInTheDocument();
  });

  it('uses the primary variant by default', () => {
    render(<Button>Explore</Button>);

    expect(screen.getByRole('button')).toHaveClass('bg-primary');
  });

  it('supports different variants', () => {
    render(<Button variant="outline">Explore</Button>);

    expect(screen.getByRole('button')).toHaveClass('border');
  });

  it('supports different sizes', () => {
    render(<Button size="lg">Explore</Button>);

    expect(screen.getByRole('button')).toHaveClass('h-12');
  });

  it('calls onClick when clicked', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(<Button onClick={handleClick}>Save recipe</Button>);

    await user.click(screen.getByRole('button'));

    expect(handleClick).toHaveBeenCalledOnce();
  });

  it('does not trigger onClick when disabled', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(
      <Button disabled onClick={handleClick}>
        Save recipe
      </Button>,
    );

    await user.click(screen.getByRole('button'));

    expect(handleClick).not.toHaveBeenCalled();
  });

  it('defaults to type button', () => {
    render(<Button>Explore</Button>);

    expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  });
});
