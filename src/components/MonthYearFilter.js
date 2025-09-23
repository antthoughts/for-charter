// Filter component for selecting month and year
import React from 'react';
import PropTypes from 'prop-types';
import { FormControl, InputLabel, Select, MenuItem, Box } from '@mui/material';
import { MONTHS, YEARS } from '../constants';

// Component for month and year selection filters
const MonthYearFilter = ({ month, year, onMonthChange, onYearChange }) => {
  // Render month and year dropdown filters
  return (
    <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
      {/* Month selection dropdown */}
      <FormControl sx={{ minWidth: 200 }}>
        <InputLabel>Month</InputLabel>
        <Select
          value={month}
          label="Month"
          onChange={(e) => onMonthChange(e.target.value)}
        >
          <MenuItem value="">All Months</MenuItem>
          {MONTHS.map(({ value, label }) => (
            <MenuItem key={value} value={value}>{label}</MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Year selection dropdown */}
      <FormControl sx={{ minWidth: 120 }}>
        <InputLabel>Year</InputLabel>
        <Select
          value={year}
          label="Year"
          onChange={(e) => onYearChange(e.target.value)}
        >
          {YEARS.map(year => (
            <MenuItem key={year} value={year}>{year}</MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
};

// PropTypes validation for filter props
MonthYearFilter.propTypes = {
  month: PropTypes.string.isRequired,
  year: PropTypes.string.isRequired,
  onMonthChange: PropTypes.func.isRequired,
  onYearChange: PropTypes.func.isRequired
};

export default MonthYearFilter;