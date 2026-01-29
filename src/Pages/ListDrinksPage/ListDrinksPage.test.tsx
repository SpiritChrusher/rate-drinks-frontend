import React from 'react';
import { render, screen } from '@testing-library/react';
import ListDrinksPage from './ListDrinksPage';
import { AlcoholTypeNames } from '../../types';

describe('ListDrinksPage', () => {
  it('renders the refetch button', () => {
    render(
      <ListDrinksPage
        drinks={[]}
        loading={false}
        error={null}
        sortBy={null}
        sortDir="asc"
        handleSort={() => {}}
        search={{ id: '', name: '', type: '', alcoholContent: '' }}
        handleSearch={() => {}}
        AlcoholTypeNames={AlcoholTypeNames}
        filtered={[]}
        selectedType={AlcoholTypeNames[0]}
        onTypeChange={() => {}}
        onRefetch={() => {}}
      />
    );
    expect(screen.getByRole('button', { name: 'Refetch' })).toBeInTheDocument();
  });
});
