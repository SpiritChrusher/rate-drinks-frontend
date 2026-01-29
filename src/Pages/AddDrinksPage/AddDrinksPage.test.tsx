import React from 'react';
import { render, screen } from '@testing-library/react';
import AddDrinksPage from './AddDrinksPage';
import { AlcoholTypeNames } from '../../types';

describe('AddDrinksPage', () => {
  it('renders the heading and add row button', () => {
    render(<AddDrinksPage token="abc" AlcoholTypeNames={AlcoholTypeNames} />);
    expect(screen.getByText('Add Drinks')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '+ Add Row' })).toBeInTheDocument();
  });
});
