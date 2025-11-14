import React, { useState } from 'react';
import { Typography, RadioGroup, FormControlLabel, Radio, Button, Box, IconButton } from '@mui/material';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import POSMainLayout from '../../components/POSMainLayout';

const offers = [
  { id: 'OFFER10', title: 'Flat 10% off (all items)', desc: 'Valid today only' },
  { id: 'IPHONE1K', title: '₹1,000 off iPhone 17 Pro', desc: 'No minimum spend' },
  { id: 'RADO5', title: '5% off Rado Watch', desc: 'On RADO123 SKU' },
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

const PromotionsPage = () => {
  const [selected, setSelected] = useState<string|null>(null);
  const [offerApplied, setOfferApplied] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { cart } = useCart();
  const subtotal = cart.reduce((sum, l) => sum + l.price * l.qty, 0);
  const total = cart.reduce((sum, l) => sum + l.total, 0);
  const mop = location.state?.mop;

  const handleApply = () => setOfferApplied(true);
  const handleComplete = () => navigate('/invoice', { state: { mop, offer: selected } });

  return (
    <POSMainLayout rightPanel={<OrderSummaryPanel cart={cart} subtotal={subtotal} total={total} />}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
        <IconButton sx={{ mr: 1 }} onClick={() => navigate(-1)}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1, fontSize: '1.4rem' }}>
          <LocalOfferIcon color="primary" sx={{ mr: 1 }} />Applicable Offers
        </Typography>
      </Box>
      <RadioGroup value={selected} onChange={e => setSelected(e.target.value)} sx={{ mb: 2 }}>
        {offers.map(o => (
          <FormControlLabel
            key={o.id}
            value={o.id}
            control={<Radio />}
            label={<><strong>{o.title}</strong> - <span style={{ color: '#666' }}>{o.desc}</span></>}
          />
        ))}
      </RadioGroup>
      <Button
        sx={{ mt: 2, mb: 1, width: '100%' }}
        onClick={handleApply}
        disabled={!selected || offerApplied}
        variant="outlined"
        color="primary"
        startIcon={<LocalOfferIcon />}
      >
        Apply Offer
      </Button>
      <Button
        sx={{ mt: 1, width: '100%' }}
        onClick={handleComplete}
        variant="contained"
        color="primary"
        disabled={!offerApplied}
      >
        Complete Payment
      </Button>
    </POSMainLayout>
  );
};

export default PromotionsPage;
