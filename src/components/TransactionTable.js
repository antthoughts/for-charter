// Table component to display transaction data with pagination
import React, { useState, useMemo } from 'react';
import PropTypes from 'prop-types';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow,
  Paper,
  Box
} from '@mui/material';
import { calcRewardPoints } from '../utils/rewardCalculator';
import { ITEMS_PER_PAGE } from '../constants';
import Pagination from './Pagination';

const TransactionTable = ({ transactions }) => {
  // Pagination state management
  const [currentPage, setCurrentPage] = useState(1);
  
  // Memoized calculations for pagination
  const totalPages = useMemo(() => 
    Math.ceil(transactions.length / ITEMS_PER_PAGE),
    [transactions.length, ITEMS_PER_PAGE]
  );
  
  // Calculate current page data indices
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  
  // Memoized filtered transactions for current page
  const paginatedTransactions = useMemo(() => 
    transactions.slice(startIndex, startIndex + ITEMS_PER_PAGE),
    [transactions, startIndex, ITEMS_PER_PAGE]
  );

  // Render table with transaction data
  return (
    <Box sx={{ width: '100%', mb: 4 }}>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold' }}>Transaction ID</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Date</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Amount ($)</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Reward Points</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedTransactions.map(transaction => (
              <TableRow key={transaction.transactionId}>
                <TableCell>{transaction.transactionId}</TableCell>
                <TableCell>{new Date(transaction.date).toLocaleDateString()}</TableCell>
                <TableCell>{transaction.amount.toFixed(2)}</TableCell>
                <TableCell>{calcRewardPoints(transaction.amount)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Pagination 
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </Box>
  );
};

// PropTypes validation for component props
TransactionTable.propTypes = {
  transactions: PropTypes.arrayOf(
    PropTypes.shape({
      transactionId: PropTypes.string.isRequired,
      date: PropTypes.string.isRequired,
      amount: PropTypes.number.isRequired
    })
  ).isRequired
};

export default TransactionTable;