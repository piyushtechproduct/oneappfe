import React, { ReactNode } from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';

export default function POSMainLayout({
  children,
  rightPanel 
}: {
  children: ReactNode;
  rightPanel?: ReactNode;
}) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        justifyContent: 'center',
        alignItems: { xs: 'stretch', md: 'flex-start' },
        width: '100%',
        minHeight: 'calc(100vh - 64px)',
        bgcolor: { xs: '#f7f7fa', sm: '#eaecec' },
        py: { xs: 1, md: 4 },
        px: { xs: 0, md: 3 },
        gap: { xs: 1.5, md: 4 }
      }}
    >
      <Paper
        sx={{
          width: {
            xs: '100%',
            md: rightPanel ? 480 : 660,
            lg: rightPanel ? 540 : 800,
          },
          minHeight: 520,
          maxWidth: { xs: '100%', md: 660, lg: 850 },
          mx: 'auto',
          p: { xs: 1.2, sm: 2.5, md: 3 },
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'stretch',
          borderTopLeftRadius: 4,
          borderBottomLeftRadius: 4,
          borderTopRightRadius: rightPanel ? 0 : 4,
          borderBottomRightRadius: rightPanel ? 0 : 4,
          boxShadow: { xs: 0, sm: 3 },
          flex: '0 0 auto',
        }}
      >
        {children}
      </Paper>
      {rightPanel && (
        <Paper
          sx={{
            flex: '0 0 auto',
            width: { md: 320, lg: 400 },
            ml: { md: 0.5, lg: 2 },
            p: { xs: 1, md: 2.5 },
            borderTopRightRadius: 4,
            borderBottomRightRadius: 4,
            borderTopLeftRadius: 0,
            borderBottomLeftRadius: 0,
            boxShadow: 3,
            minHeight: 520,
            display: { xs: 'none', md: 'flex' },
            flexDirection: 'column',
            alignItems: 'stretch',
            bgcolor: '#ffffff',
            mx: 0
          }}
        >
          {rightPanel}
        </Paper>
      )}
    </Box>
  );
}
