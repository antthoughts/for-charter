import React from 'react';
import { render, screen, within } from '@testing-library/react';
import '@testing-library/jest-dom';
import CustomerRewards from '../components/CustomerRewards';

describe('CustomerRewards', () => {
  const mockTransactions = [
    { date: '2025-01-15', amount: 120.50 },
    { date: '2025-01-20', amount: 75.00 },
    { date: '2025-02-01', amount: 49.99 }
  ];

  test('calculates rewards correctly for transactions over $100', () => {
    render(
      <CustomerRewards 
        transactions={[{ date: '2025-01-15', amount: 120.50 }]}
        selectedYear="2025"
      />
    );
    // Find the table row containing '2025-01' and check its reward points
    const rows = screen.getAllByRole('row');
    const pointsCell = within(rows[1]).getAllByRole('cell')[1];
    expect(pointsCell).toHaveTextContent('90');
  });

  test('calculates rewards correctly for transactions between $50-$100', () => {
    render(
      <CustomerRewards 
        transactions={[{ date: '2025-01-20', amount: 75.00 }]}
        selectedYear="2025"
      />
    );
    // Find the table row containing '2025-01' and check its reward points
    const rows = screen.getAllByRole('row');
    const pointsCell = within(rows[1]).getAllByRole('cell')[1];
    expect(pointsCell).toHaveTextContent('25');
  });

  test('calculates zero rewards for transactions under $50', () => {
    render(
      <CustomerRewards 
        transactions={[{ date: '2025-02-01', amount: 49.99 }]}
        selectedYear="2025"
      />
    );
    // Find the table row containing '2025-02' and check its reward points
    const rows = screen.getAllByRole('row');
    const pointsCell = within(rows[1]).getAllByRole('cell')[1];
    expect(pointsCell).toHaveTextContent('0');
  });
});