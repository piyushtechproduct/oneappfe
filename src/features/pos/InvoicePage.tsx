import React, { useState } from 'react';
import { Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Box, Divider, Button, Avatar, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Snackbar, IconButton } from '@mui/material';
import POSMainLayout from '../../components/POSMainLayout';
import { useCart } from '../../context/CartContext';
import { useNavigate, useLocation } from 'react-router-dom';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import PrintIcon from '@mui/icons-material/Print';
import EmailIcon from '@mui/icons-material/Email';
import SmsIcon from '@mui/icons-material/Sms';

const productMap: Record<string, {name: string, price: number, img: string}> = {
  RADO123: { name: 'Rado Watch', price: 185000, img: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=facearea&w=48&q=80' },
  IPHONE17: { name: 'iPhone 17 Pro', price: 135000, img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=facearea&w=48&q=80' },
  AIRD2024: { name: 'AirPods Max', price: 59900, img: 'https://images.unsplash.com/photo-1580894732444-2f2c7e1fb1a6?auto=format&fit=facearea&w=48&q=80' },
  MBP24: { name: 'MacBook Pro 2024', price: 250000, img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=facearea&w=48&q=80' },
};

const offerMap: Record<string, string> = {
  OFFER10: 'Flat 10% off (all items)',
  IPHONE1K: '₹1,000 off iPhone 17 Pro',
  RADO5: '5% off Rado Watch',
};

function formatINR(n:number) {
  return `₹${n.toLocaleString()}`;
}

const InvoicePage = () => {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const mop = location.state?.mop || 'cash';
  const offer = location.state?.offer;

  // Modals/dialog state
  const [openEmail, setOpenEmail] = useState(false);
  const [openSMS, setOpenSMS] = useState(false);
  const [recipient, setRecipient] = useState('');
  const [snackbar, setSnackbar] = useState<string|null>(null);

  // DUMMY company, address, customer props
  const company = {
    name: 'East Repair Inc.',
    addr: ['1912 Harvest Lane', 'New York, NY 12210'],
    logo: 'https://placehold.co/72x72?text=LOGO'
  };
  const billTo = { name: 'John Smith', addr: ['2 Court Square', 'New York, NY 12210'] };
  const shipTo = { name: 'John Smith', addr: ['3787 Pineview Drive', 'Cambridge, MA 12210'] };
  const info = {
    inv: 'US-001',
    date: '11/02/2024',
    po: '2312/2024',
    due: '26/02/2024'
  };

  let subtotal = cart.reduce((s, l) => s + l.price * l.qty, 0);
  let tax = cart.reduce((s, l) => s + l.tax, 0);
  let total = cart.reduce((s, l) => s + l.total, 0);
  if (offer === 'OFFER10') total *= 0.9;
  if (offer === 'IPHONE1K') total -= cart.find(l => l.sku === 'IPHONE17') ? 1000 : 0;
  if (offer === 'RADO5') total -= (cart.find(l => l.sku === 'RADO123')?.total || 0) * 0.05;

  function handleNewSale() {
    clearCart();
    navigate('/scan');
  }

  function printInvoice() {
    window.print();
  }

  function handleDialogSend(type: 'email'|'sms') {
    setSnackbar(type === 'email' ? 'Invoice sent via Email!' : 'Invoice sent via SMS!');
    setOpenEmail(false);
    setOpenSMS(false);
    setRecipient('');
  }

  return (
    <POSMainLayout>
      <Paper elevation={2} sx={{ maxWidth: 680, mx: 'auto', mt: 2, p: 3, width: '100%' }}>
        <Box sx={{ display: 'flex', width: '100%', alignItems: 'center', mb: 2 }}>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h3" sx={{ fontWeight: 900, color: '#273570', letterSpacing: 1, mb: 1 }}>INVOICE</Typography>
          </Box>
          <Avatar src={company.logo} alt="LOGO" sx={{ width: 72, height: 72, ml: 1 }} />
        </Box>
        <Typography sx={{ fontWeight: 700 }}>{company.name}</Typography>
        {company.addr.map(line => <Typography key={line} variant="body2">{line}</Typography>)}
        <Box display="flex" justifyContent="space-between" mt={3} mb={2}>
          <Box>
            <Typography sx={{ fontWeight: 700 }}>BILL TO</Typography>
            <Typography>{billTo.name}</Typography>
            {billTo.addr.map(line => <Typography key={line} variant="body2">{line}</Typography>)}
          </Box>
          <Box>
            <Typography sx={{ fontWeight: 700 }}>SHIP TO</Typography>
            <Typography>{shipTo.name}</Typography>
            {shipTo.addr.map(line => <Typography key={line} variant="body2">{line}</Typography>)}
          </Box>
          <Box>
            <Typography sx={{ fontWeight: 700 }}>INVOICE #</Typography>
            <Typography>{info.inv}</Typography>
            <Typography sx={{ fontWeight: 700 }}>INVOICE DATE</Typography>
            <Typography>{info.date}</Typography>
            <Typography sx={{ fontWeight: 700 }}>P.O.#</Typography>
            <Typography>{info.po}</Typography>
            <Typography sx={{ fontWeight: 700 }}>DUE DATE</Typography>
            <Typography>{info.due}</Typography>
          </Box>
        </Box>
        <Divider sx={{ my: 1.5 }} />
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 700, color: '#273570', fontSize: 16 }}>QTY</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#273570', fontSize: 16 }}>DESCRIPTION</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#273570', fontSize: 16 }} align="right">UNIT PRICE</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#273570', fontSize: 16 }} align="right">AMOUNT</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {cart.map(l => (
                <TableRow key={l.sku}>
                  <TableCell>{l.qty}</TableCell>
                  <TableCell>{productMap[l.sku]?.name ?? l.sku}</TableCell>
                  <TableCell align="right">{formatINR(l.price)}</TableCell>
                  <TableCell align="right">{formatINR(l.total)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <Divider sx={{ mt: 2, mb: 1 }} />
        <Box display="flex" justifyContent="flex-end" gap={6} mb={1}>
          <Box textAlign="right">
            <Typography>Subtotal</Typography>
            <Typography>Tax</Typography>
            <Typography variant="h5" sx={{ fontWeight: 900, color: '#273570', letterSpacing: 1 }}>
              TOTAL
            </Typography>
          </Box>
          <Box textAlign="right">
            <Typography>{formatINR(subtotal)}</Typography>
            <Typography>{formatINR(tax)}</Typography>
            <Typography
              variant="h5"
              sx={{ fontWeight: 900, color: '#273570', letterSpacing: 1 }}
            >{formatINR(Math.round(total))}</Typography>
          </Box>
        </Box>
        {offer && (<Typography color="primary" sx={{ mt: 1 }}>Offer applied: {offerMap[offer]}</Typography>)}
        <Box sx={{ mt: 3, mb: 2, width: '100%' }}>
          <Divider sx={{ margin: '12px 0' }} />
          <Typography variant="body2" sx={{ color: '#74809A', fontWeight: 500 }}>
            Payment: <b>{mop.charAt(0).toUpperCase() + mop.slice(1)}</b>
          </Typography>
          <Typography variant="body2" sx={{ color: '#74809A' }}>
            Date: {new Date().toLocaleDateString('en-IN')}
          </Typography>
        </Box>
        <Divider sx={{ mt: 2, mb: 2 }} />
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
          <Box>
            <Typography variant="h4" sx={{ fontFamily: 'Pacifico, cursive', color: '#273570' }}>Thank you</Typography>
          </Box>
          <Box sx={{ textAlign: 'right' }}>
            <Typography variant="subtitle2" sx={{ color: 'tomato', fontWeight: 700 }}>TERMS & CONDITIONS</Typography>
            <Typography sx={{ fontSize: 13 }}>
              Payment is due within 15 days.<br />Please make checks payable to: {company.name}
            </Typography>
          </Box>
        </Box>
        <Box sx={{ mt: 2, display: 'flex', gap: 2, flexWrap: 'wrap', mb: 2 }}>
          <Button variant="contained" onClick={printInvoice} startIcon={<PrintIcon />}>Print Invoice</Button>
          <Button variant="outlined" onClick={()=>setOpenEmail(true)} startIcon={<EmailIcon />}>Send to Email</Button>
          <Button variant="outlined" onClick={()=>setOpenSMS(true)} startIcon={<SmsIcon />}>Send via SMS</Button>
        </Box>
        <Button sx={{ mt: 3, width: '100%' }} onClick={handleNewSale} variant="contained" startIcon={<ReceiptLongIcon />}>New Sale</Button>
      </Paper>
      {/* Email Dialog */}
      <Dialog open={openEmail} onClose={()=>setOpenEmail(false)}>
        <DialogTitle>Send Invoice to Email</DialogTitle>
        <DialogContent>
          <TextField
            label="Recipient Email"
            fullWidth
            value={recipient}
            onChange={e => setRecipient(e.target.value)}
            type="email"
            sx={{ my: 2 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={()=>setOpenEmail(false)}>Cancel</Button>
          <Button onClick={()=>handleDialogSend('email')} variant="contained">Send</Button>
        </DialogActions>
      </Dialog>
      {/* SMS Dialog */}
      <Dialog open={openSMS} onClose={()=>setOpenSMS(false)}>
        <DialogTitle>Send Invoice via SMS</DialogTitle>
        <DialogContent>
          <TextField
            label="Mobile Number"
            fullWidth
            value={recipient}
            onChange={e => setRecipient(e.target.value)}
            type="tel"
            sx={{ my: 2 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={()=>setOpenSMS(false)}>Cancel</Button>
          <Button onClick={()=>handleDialogSend('sms')} variant="contained">Send</Button>
        </DialogActions>
      </Dialog>
      <Snackbar
        open={!!snackbar}
        autoHideDuration={1700}
        message={snackbar}
        onClose={()=>setSnackbar(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />
    </POSMainLayout>
  );
};

export default InvoicePage;
