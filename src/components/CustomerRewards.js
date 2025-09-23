// Component for displaying customer reward points summary by month
import React, { useState, useEffect, useCallback } from 'react';
import PropTypes from 'prop-types';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Box
} from '@mui/material';
import { calcRewardPoints } from '../utils/rewardCalculator';
import logger from '../utils/logger';

const CustomerRewards = ({ transactions, selectedMonth, selectedYear }) => {
  // State for storing monthly and total reward points
  const [monthlyRewards, setMonthlyRewards] = useState({});
  const [totalRewards, setTotalRewards] = useState(0);

  // Calculate rewards grouped by month for selected period
  const calculateMonthlyRewards = useCallback(() => {
    logger.info('Calculating monthly rewards');
    const rewards = transactions.reduce((acc, transaction) => {
      const date = new Date(transaction.date);
      const month = date.getMonth() + 1;
      const year = date.getFullYear().toString();
      
      if (selectedYear === year && (!selectedMonth || selectedMonth === month.toString().padStart(2, '0'))) {
        const points = calcRewardPoints(transaction.amount);
        const key = `${year}-${month.toString().padStart(2, '0')}`;
        acc[key] = (acc[key] || 0) + points;
      }
      return acc;
    }, {});

    setMonthlyRewards(rewards);
    setTotalRewards(Object.values(rewards).reduce((sum, points) => sum + points, 0));
  }, [transactions, selectedMonth, selectedYear]);

  // Recalculate rewards when filters or transactions change
  useEffect(() => {
    calculateMonthlyRewards();
  }, [calculateMonthlyRewards]);

  // Render rewards summary table
  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>Rewards Summary</Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold' }}>Month</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Reward Points</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {Object.entries(monthlyRewards).map(([monthYear, points]) => (
              <TableRow key={monthYear}>
                <TableCell>{monthYear}</TableCell>
                <TableCell>{points}</TableCell>
              </TableRow>
            ))}
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold' }}>Total</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>{totalRewards}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

// PropTypes validation for component inputs
CustomerRewards.propTypes = {
  transactions: PropTypes.arrayOf(
    PropTypes.shape({
      date: PropTypes.string.isRequired,
      amount: PropTypes.number.isRequired
    })
  ).isRequired,
  selectedMonth: PropTypes.string,
  selectedYear: PropTypes.string.isRequired
};

export default CustomerRewards;