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
  Button,
  Box,
  Typography
} from '@mui/material';
import { calcRewardPoints } from '../utils/rewardCalculator';
import { ITEMS_PER_PAGE } from '../constants';

const TransactionTable = ({ transactions }) => {
  const [currentPage, setCurrentPage] = useState(1);
  
  const totalPages = useMemo(() => 
    Math.ceil(transactions.length / ITEMS_PER_PAGE),
    [transactions.length, ITEMS_PER_PAGE]
  );
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedTransactions = useMemo(() => 
    transactions.slice(startIndex, startIndex + ITEMS_PER_PAGE),
    [transactions, startIndex, ITEMS_PER_PAGE]
  );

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
      
      {totalPages > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mt: 2 }}>
          <Button 
            variant="contained"
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            sx={{ mr: 2 }}
          >
            Previous
          </Button>
          <Typography variant="body1">
            Page {currentPage} of {totalPages}
          </Typography>
          <Button 
            variant="contained"
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            sx={{ ml: 2 }}
          >
            Next
          </Button>
        </Box>
      )}
    </Box>
  );
};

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