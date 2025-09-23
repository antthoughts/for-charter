// Main App component for Customer Rewards Program
import React, { useState, useEffect } from 'react';
import { 
  Container, 
  Typography, 
  CircularProgress, 
  Alert, 
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from '@mui/material';
import MonthYearFilter from './components/MonthYearFilter';
import TransactionTable from './components/TransactionTable';
import CustomerRewards from './components/CustomerRewards';
import logger from './utils/logger';

const App = () => {
  const DEFAULT_YEAR = '2025';
  
  // State management for data and UI controls
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState('');
  const [selectedYear, setSelectedYear] = useState(DEFAULT_YEAR);
  const [selectedCustomer, setSelectedCustomer] = useState('');

  // Fetch transaction data on component mount
  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        logger.info('Fetching transactions');
        const response = await fetch('/data/transactions.json');
        if (!response.ok) {
          throw new Error('Failed to fetch transactions');
        }
        const data = await response.json();
        setTransactions(data.transactions);
        logger.info('Successfully fetched transactions');
        setLoading(false);
      } catch (err) {
        logger.error('Error fetching transactions:', err);
        setError('Failed to load transactions');
        setLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  // Extract unique customer IDs
  const customers = [...new Set(transactions.map(t => t.customerId))].sort();

  // Filter transactions based on selected month, year and customer
  const filteredTransactions = transactions.filter(transaction => {
    const date = new Date(transaction.date);
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear().toString();
    
    const matchesDate = year === selectedYear && 
                       (!selectedMonth || month === selectedMonth);
    const matchesCustomer = !selectedCustomer || 
                           transaction.customerId === selectedCustomer;
    
    return matchesDate && matchesCustomer;
  });

  // Loading state handler
  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  // Error state handler
  if (error) {
    return (
      <Container>
        <Alert severity="error" sx={{ mt: 4 }}>{error}</Alert>
      </Container>
    );
  }

  // Main render with filters and transaction display
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" sx={{ mb: 4 }}>
        Customer Rewards Program
      </Typography>
      
      <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel>Customer</InputLabel>
          <Select
            value={selectedCustomer}
            label="Customer"
            onChange={(e) => setSelectedCustomer(e.target.value)}
          >
            <MenuItem value="">All Customers</MenuItem>
            {customers.map(customerId => (
              <MenuItem key={customerId} value={customerId}>
                Customer {customerId}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <MonthYearFilter
          month={selectedMonth}
          year={selectedYear}
          onMonthChange={setSelectedMonth}
          onYearChange={setSelectedYear}
        />
      </Box>
      
      {filteredTransactions.length > 0 ? (
        <>
          <CustomerRewards 
            transactions={filteredTransactions}
            selectedMonth={selectedMonth}
            selectedYear={selectedYear}
          />
          <TransactionTable transactions={filteredTransactions} />
        </>
      ) : (
        <Alert severity="info">No transactions found for the selected period</Alert>
      )}
    </Container>
  );
};

export default App;