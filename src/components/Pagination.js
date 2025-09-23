/**
 * Pagination component for handling page navigation in tables or lists
 * Displays Previous/Next buttons and current page information
 * Automatically hides when there's only one page
 */
import React from 'react';
import PropTypes from 'prop-types';
import { Box, Button, Typography } from '@mui/material';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mt: 2 }}>
      {/* Previous page button - disabled when on first page */}
      <Button 
        variant="contained"
        onClick={() => onPageChange(Math.max(currentPage - 1, 1))}
        disabled={currentPage === 1}
        sx={{ mr: 2 }}
      >
        Previous
      </Button>
      {/* Page counter display */}
      <Typography variant="body1">
        Page {currentPage} of {totalPages}
      </Typography>
      {/* Next page button - disabled when on last page */}
      <Button 
        variant="contained"
        onClick={() => onPageChange(Math.min(currentPage + 1, totalPages))}
        disabled={currentPage === totalPages}
        sx={{ ml: 2 }}
      >
        Next
      </Button>
    </Box>
  );
};

// PropTypes for type checking and documentation
Pagination.propTypes = {
  currentPage: PropTypes.number.isRequired,
  totalPages: PropTypes.number.isRequired,
onPageChange: PropTypes.func.isRequired
};

export default Pagination;