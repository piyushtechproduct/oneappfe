import React from 'react';
import AppRoutes from './app/routes';
import Container from '@mui/material/Container';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import LogoutIcon from '@mui/icons-material/Logout';
import { useNavigate, useLocation } from 'react-router-dom';

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  // Don't show header on login page
  const hideHeader = location.pathname === '/' || location.pathname === '/login';

  return (
    <>
      {!hideHeader && (
        <AppBar position="fixed">
          <Toolbar>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              POS++
            </Typography>
            <IconButton color="inherit" onClick={() => navigate('/login')} aria-label="logout">
              <LogoutIcon />
            </IconButton>
          </Toolbar>
        </AppBar>
      )}
      {!hideHeader && <Toolbar />}
      <Container maxWidth={false} disableGutters sx={{ px: 0, pt: 0, minHeight: '100vh', bgcolor: '#f7f7fa' }}>
        <AppRoutes />
      </Container>
    </>
  );
}

export default App;
