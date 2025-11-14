import React from 'react';
import { Paper, Typography, List, ListItem, ListItemText, ListItemSecondaryAction, IconButton, Button, Box, Divider, Avatar } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useCart } from '../../context/CartContext';
import { useNavigate } from 'react-router-dom';
import POSMainLayout from '../../components/POSMainLayout';

const productMap: Record<string, {name: string, price: number, img: string}> = {
  RADO123: { name: 'Rado Watch', price: 185000, img: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=facearea&w=48&q=80' },
  IPHONE17: { name: 'iPhone 17 Pro', price: 135000, img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=facearea&w=48&q=80' },
  AIRD2024: { name: 'AirPods Max', price: 59900, img: 'https://images.unsplash.com/photo-1580894732444-2f2c7e1fb1a6?auto=format&fit=facearea&w=48&q=80' },
  MBP24: { name: 'MacBook Pro 2024', price: 250000, img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=facearea&w=48&q=80' },
};

const CartSummary = ({cart, subtotal, total}:{cart:any[],subtotal:number,total:number}) => (
  <Box>
    <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
      <ReceiptLongIcon color="primary" /> Order Summary
    </Typography>
    <Divider sx={{ mb: 1 }} />
    <Typography sx={{ mb: 1 }}>
      Items in Cart: <b>{cart.length}</b>
    </Typography>
    <Typography>Subtotal:</Typography>
    <Typography variant="body1" sx={{ fontWeight: 600, mb: 0.5 }}>₹{subtotal.toLocaleString()}</Typography>
    <Typography color="text.secondary" variant="body2">Total (with tax):</Typography>
    <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>₹{total.toLocaleString()}</Typography>
    <Divider sx={{ my: 2 }} />
    <InfoOutlinedIcon sx={{ verticalAlign: 'middle', mr: 1 }} color="action" fontSize="small" />
      Please verify items before checkout!
  </Box>
);

const CartPage = () => {
  const { cart, removeItem, clearCart } = useCart();
  const navigate = useNavigate();
  const subtotal = cart.reduce((sum, l) => sum + l.price * l.qty, 0);
  const total = cart.reduce((sum, l) => sum + l.total, 0);

  return (
    <POSMainLayout
      rightPanel={<CartSummary cart={cart} subtotal={subtotal} total={total} />}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
        <IconButton sx={{ mr: 1 }} onClick={() => navigate(-1)}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1, fontSize: '1.4rem' }}>
          <ShoppingCartIcon color="primary" sx={{ mr: 1 }} />Cart / Checkout
        </Typography>
      </Box>
      {cart.length === 0 ? (
        <Typography color="text.secondary" sx={{ mt: 2 }}>Cart is empty</Typography>
      ) : (
        <>
          <List sx={{ mb: 2 }}>
            {cart.map(l => (
              <ListItem key={l.sku} disablePadding sx={{ py: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Avatar src={productMap[l.sku]?.img} alt={productMap[l.sku]?.name} sx={{ width: 48, height: 48 }} />
                  <ListItemText
                    primary={<Box sx={{ fontWeight: 500, fontSize: 17 }}>{productMap[l.sku]?.name ?? l.sku}</Box>}
                    secondary={`Qty: ${l.qty}  Price: ₹${l.price.toLocaleString()}  Tax: ₹${l.tax.toLocaleString()}  Total: ₹${l.total.toLocaleString()}`}
                  />
                </Box>
                <ListItemSecondaryAction>
                  <IconButton edge="end" onClick={() => removeItem(l.sku)} color="error"><DeleteIcon /></IconButton>
                </ListItemSecondaryAction>
              </ListItem>
            ))}
          </List>
          <Button
            color="primary"
            variant="contained"
            fullWidth
            size="large"
            disabled={cart.length === 0}
            onClick={() => navigate('/payment')}
            sx={{ mb: 1 }}
            startIcon={<ReceiptLongIcon />}
          >
            Checkout
          </Button>
        </>
      )}
    </POSMainLayout>
  );
};

export default CartPage;
