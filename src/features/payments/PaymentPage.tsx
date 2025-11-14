import React, { useState } from 'react';
import { Typography, RadioGroup, FormControlLabel, Radio, Button, Box, IconButton } from '@mui/material';
import PaymentIcon from '@mui/icons-material/Payment';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import POSMainLayout from '../../components/POSMainLayout';

const mopOptions = [
  { key: 'cash', label: 'Cash' },
  { key: 'card', label: 'Card (EDC)' },
  { key: 'upi', label: 'UPI' },
];

const OrderSummaryPanel = ({cart, subtotal, total}:{cart:any[],subtotal:number,total:number}) => (
  <Box>
    <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
      <ShoppingCartIcon color="primary" /> Order
    </Typography>
    <Typography>Items: <b>{cart.length}</b></Typography>
    <Typography color="text.secondary">Subtotal:</Typography>
    <Typography variant="body1" sx={{ fontWeight: 600, mb: 0.5 }}>₹{subtotal.toLocaleString()}</Typography>
    <Typography color="text.secondary" variant="body2">Total (w/ tax):</Typography>
    <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>₹{total.toLocaleString()}</Typography>
  </Box>
);

const PaymentPage = () => {
  const [mop, setMop] = useState('cash');
  const navigate = useNavigate();
  const { cart } = useCart();
  const subtotal = cart.reduce((sum, l) => sum + l.price * l.qty, 0);
  const total = cart.reduce((sum, l) => sum + l.total, 0);

  function handleContinue() {
    navigate('/promotions', { state: { mop } });
  }

  return (
    <POSMainLayout rightPanel={<OrderSummaryPanel cart={cart} subtotal={subtotal} total={total} />}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
        <IconButton sx={{ mr: 1 }} onClick={() => navigate(-1)}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1, fontSize: '1.4rem' }}>
          <PaymentIcon color="primary" sx={{ mr: 1 }} />Choose Payment Mode
        </Typography>
      </Box>
      <RadioGroup
        value={mop}
        onChange={e => setMop(e.target.value)}
        sx={{ mb: 3 }}
      >
        {mopOptions.map(o => (
          <FormControlLabel key={o.key} value={o.key} control={<Radio />} label={o.label} />
        ))}
      </RadioGroup>
      <Button
        color="primary"
        variant="contained"
        fullWidth
        sx={{ mt: 2 }}
        size="large"
        onClick={handleContinue}
        startIcon={<PaymentIcon />}
      >
        Continue
      </Button>
    </POSMainLayout>
  );
};

export default PaymentPage;
