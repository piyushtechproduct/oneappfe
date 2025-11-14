import React, { useState } from 'react';
import { Box, Paper, Typography, TextField, Button, Divider, IconButton, InputAdornment } from '@mui/material';
import PhoneIphoneIcon from '@mui/icons-material/PhoneIphone';
import LockIcon from '@mui/icons-material/Lock';
import QrCodeScannerIcon from '@mui/icons-material/QrCodeScanner';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const navigate = useNavigate();

  function onLogin() {
    // TODO: integrate real auth; for now just navigate
    navigate('/scan');
  }

  function onOtpLogin() {
    // TODO: trigger OTP flow; for demo, just navigate
    navigate('/scan');
  }

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 'calc(100vh - 64px)', bgcolor: '#f7f7fa', px: 2 }}>
      <Paper sx={{ width: 420, maxWidth: '100%', p: 3 }} elevation={3}>
        <Typography variant="h5" sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2, fontSize: '1.4rem' }}>
          <QrCodeScannerIcon color="primary" /> POS++ Login
        </Typography>
        <TextField
          fullWidth
          label="Mobile Number"
          value={mobile}
          onChange={e => setMobile(e.target.value)}
          type="tel"
          inputProps={{ inputMode: 'numeric', pattern: '[0-9]*' }}
          sx={{ mb: 2 }}
          InputProps={{ startAdornment: <InputAdornment position="start"><PhoneIphoneIcon /></InputAdornment> }}
        />
        <TextField
          fullWidth
          label="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          type={showPwd ? 'text' : 'password'}
          sx={{ mb: 2 }}
          InputProps={{
            startAdornment: <InputAdornment position="start"><LockIcon /></InputAdornment>,
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={() => setShowPwd(p => !p)} edge="end">
                  {showPwd ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            )
          }}
        />
        <Button fullWidth variant="contained" sx={{ mb: 1 }} onClick={onLogin}>Login</Button>
        <Divider sx={{ my: 1 }}>OR</Divider>
        <Button fullWidth variant="outlined" onClick={onOtpLogin}>Login with OTP</Button>
      </Paper>
    </Box>
  );
};

export default LoginPage;
