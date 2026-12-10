import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import FavoritesLoading from './loading';

describe('FavoritesLoading', () => {
  it('announces loading favorites accessibly', () => {
    const { container } = render(<FavoritesLoading />);

    expect(screen.getByRole('status')).toHaveTextContent('Loading your saved recipes');
    expect(screen.getByRole('main', { name: 'Loading favorites' })).toHaveAttribute(
      'aria-busy',
      'true',
    );
    expect(container.querySelector('.sm\\:grid-cols-2')).toBeInTheDocument();
  });
});
