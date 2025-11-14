import React, { useState, useRef, useEffect } from 'react';
import { TextField, Typography, List, ListItem, ListItemText, Button, Snackbar, Box, Fab, Badge, InputAdornment, IconButton, Modal, Alert, Avatar } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import SearchIcon from '@mui/icons-material/Search';
import QrCodeScannerIcon from '@mui/icons-material/QrCodeScanner';
import CameraAltIcon from '@mui/icons-material/CameraAlt';
import CloseIcon from '@mui/icons-material/Close';
import POSMainLayout from '../../components/POSMainLayout';
import { useCart } from '../../context/CartContext';
import { useNavigate } from 'react-router-dom';

const products = [
  { sku: 'RADO123', name: 'Rado Watch', price: 185000, img: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=facearea&w=48&q=80'},
  { sku: 'IPHONE17', name: 'iPhone 17 Pro', price: 135000, img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=facearea&w=48&q=80'},
  { sku: 'AIRD2024', name: 'AirPods Max', price: 59900, img: 'https://images.unsplash.com/photo-1580894732444-2f2c7e1fb1a6?auto=format&fit=facearea&w=48&q=80'},
  { sku: 'MBP24', name: 'MacBook Pro 2024', price: 250000, img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=facearea&w=48&q=80'},
];

const CartSummary = ({cart}:{cart:any[]}) => {
  const subtotal = cart.reduce((sum, l) => sum + l.price * l.qty, 0);
  const total = cart.reduce((sum, l) => sum + l.total, 0);
  return (
    <Box>
      <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
        <ShoppingCartIcon color="primary" /> Cart
      </Typography>
      <Typography>Items: <b>{cart.length}</b></Typography>
      <Typography color="text.secondary">Subtotal:</Typography>
      <Typography variant="body1" sx={{ fontWeight: 600, mb: 0.5 }}>₹{subtotal.toLocaleString()}</Typography>
      <Typography color="text.secondary" variant="body2">Total (w/ tax):</Typography>
      <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>₹{total.toLocaleString()}</Typography>
    </Box>
  )
};

const ScanSearchPage = () => {
  const [search, setSearch] = useState('');
  const [snackbar, setSnackbar] = useState<string|null>(null);
  const [scanOpen, setScanOpen] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const { addItem, cart } = useCart();
  const navigate = useNavigate();

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.sku.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = (prod: typeof products[0]) => {
    addItem({ sku: prod.sku, qty: 1, price: prod.price, tax: prod.price * 0.18, total: prod.price * 1.18 });
    setSnackbar(`${prod.name} added to cart`);
  };

  const openScanner = async () => {
    setCameraError(null);
    setScanOpen(true);
  };

  const closeScanner = () => {
    setScanOpen(false);
  };

  // Start/stop camera when modal opens/closes
  useEffect(() => {
    const startCamera = async () => {
      try {
        const constraints: MediaStreamConstraints = {
          video: {
            facingMode: { ideal: 'environment' },
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
          audio: false,
        };
        const stream = await navigator.mediaDevices.getUserMedia(constraints);
        mediaStreamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }
      } catch (err: any) {
        setCameraError(err?.message || 'Unable to access camera. Check permissions.');
      }
    };

    const stopCamera = () => {
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach(t => t.stop());
        mediaStreamRef.current = null;
      }
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
    };

    if (scanOpen) {
      startCamera();
    } else {
      stopCamera();
    }

    return () => {
      stopCamera();
    };
  }, [scanOpen]);

  return (
    <POSMainLayout rightPanel={<CartSummary cart={cart} />}>
      <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1, fontSize: '1.1rem' }}>
        <QrCodeScannerIcon sx={{ verticalAlign: 'middle', fontSize: 20 }} />
        Scan or Search Product
      </Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search by name, SKU, or scan barcode"
          value={search}
          onChange={e => setSearch(e.target.value)}
          inputProps={{ style: { fontSize: 13 } }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon color="primary" fontSize="small" />
              </InputAdornment>
            )
          }}
        />
        <IconButton aria-label="Open Scanner" onClick={async()=>setScanOpen(true)} size="small">
          <CameraAltIcon fontSize="medium" />
        </IconButton>
      </Box>
      <List>
        {filtered.map(prod => (
          <ListItem key={prod.sku} disableGutters sx={{pl: 0, pr: 0}}>
            <Box sx={{ display: 'flex', width: '100%', alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', gap: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Avatar src={prod.img} alt={prod.name} sx={{ width: 48, height: 48, mr: 1 }} />
                <ListItemText
                  sx={{ flex: '1 1 auto', minWidth: 0 }}
                  primary={<Box sx={{ fontWeight: 500, fontSize: 13, whiteSpace: 'normal' }}>{prod.name} (₹{prod.price})</Box>}
                  secondary={<span style={{ fontSize: 11 }}>SKU: {prod.sku}</span>}
                />
              </Box>
              <Button
                onClick={() => {addItem({ sku: prod.sku, qty: 1, price: prod.price, tax: prod.price * 0.18, total: prod.price * 1.18 }); setSnackbar(`${prod.name} added to cart`);}}
                variant="contained"
                startIcon={<ShoppingCartIcon />}
                sx={{ px: 2, ml: 'auto', minWidth: 80, fontSize: '0.77rem', height: 34, alignSelf: 'center', py: 0 }}
              >
                Add to Cart
              </Button>
            </Box>
          </ListItem>
        ))}
        {filtered.length === 0 && <ListItem><ListItemText primary="No results" /></ListItem>}
      </List>
      <Snackbar
        open={!!snackbar}
        autoHideDuration={1800}
        onClose={() => setSnackbar(null)}
        message={snackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />
      {cart.length > 0 && (
        <Fab
          color="primary"
          aria-label="cart"
          onClick={() => navigate('/cart')}
          sx={{
            position: 'fixed',
            bottom: { xs: 24, sm: 32 },
            right: { xs: 24, sm: 40 },
            zIndex: 1201,
            boxShadow: 4,
          }}
        >
          <Badge badgeContent={cart.length} color="secondary">
            <ShoppingCartIcon />
          </Badge>
        </Fab>
      )}
      {/* The camera modal logic stays unchanged, just outside of the flex/POSMainLayout scope */}
      <Modal open={scanOpen} onClose={()=>setScanOpen(false)}>
        <Box sx={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          bgcolor: 'rgba(30,30,50,0.89)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          zIndex: 1600, p: 2
        }}>
          <IconButton onClick={()=>setScanOpen(false)} sx={{ position: 'fixed', top: 28, right: 36, color: 'white', zIndex: 1601 }}>
            <CloseIcon fontSize="large" />
          </IconButton>
          {cameraError && (
            <Alert severity="error" sx={{ mb: 2, bgcolor: 'rgba(255,255,255,0.9)' }}>{cameraError}</Alert>
          )}
          <Box sx={{ position: 'relative', width: { xs: 320, sm: 480 }, height: { xs: 480, sm: 640 } }}>
            <video ref={videoRef} playsInline muted style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 8 }} />
            {/* Scanner overlay */}
            <Box sx={{
              position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <Box sx={{
                width: { xs: 260, sm: 320 }, height: { xs: 220, sm: 280 }, borderRadius: 2,
                border: '3px solid rgba(255,255,255,0.9)', position: 'relative', overflow: 'hidden'
              }}>
                <Box sx={{
                  '@keyframes scanline': { '0%': { top: 8 }, '100%': { top: 'calc(100% - 8px)' } },
                  position: 'absolute', left: 8, right: 8, height: 4, bgcolor: 'lime', opacity: 0.9,
                  animation: 'scanline 1.2s linear infinite alternate'
                }} />
                {[['tl',0,0],['tr',1,0],['bl',0,1],['br',1,1]].map(([key,x,y])=>(
                  <Box key={key as string}
                    sx={{ position:'absolute', left: x? -3: 'auto', right: x? 'auto': -3, top: y? 'auto': -3, bottom: y? -3: 'auto',
                      width: 28, height: 28, border: '3px solid lime',
                      borderTop: y? 'none': '3px solid lime', borderBottom: y? '3px solid lime': 'none',
                      borderLeft: x? 'none': '3px solid lime', borderRight: x? '3px solid lime': 'none', borderRadius: 1 }} />
                ))}
              </Box>
            </Box>
          </Box>
        </Box>
      </Modal>
    </POSMainLayout>
  );
};

export default ScanSearchPage;
