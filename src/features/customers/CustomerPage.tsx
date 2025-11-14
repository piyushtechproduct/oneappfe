import React from 'react';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';

const CustomerPage = () => (
  <Paper sx={{ p: 2 }}>
    <Typography variant="h5">Customer Lookup / KYC</Typography>
    {/* Future: Search/Add, PAN/GSTIN validation, details */}
  </Paper>
);

export default CustomerPage;
