import React from 'react';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Box, 
  Chip,
  useMediaQuery,
  useTheme 
} from '@mui/material';

// Import your logo (assuming it's in src/images)
import logo from '../../assets/images/novia-logo.png';

const Header = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <AppBar 
      position="fixed" 
      sx={{ 
        background: 'linear-gradient(135deg, #D32F2F 0%, #B71C1C 100%)',
        boxShadow: 3,
        zIndex: theme.zIndex.drawer + 1,
        width: '100%',
        left: 0,
        right: 0
      }}
    >
      <Toolbar sx={{ justifyContent: 'center', position: 'relative', px: 3 }}>
        {/* Left side - Logo */}
        <Box sx={{ 
          position: 'absolute', 
          left: 24, 
          display: 'flex', 
          alignItems: 'center', 
          gap: 2 
        }}>
          {logo ? (
            <Box
              component="img"
              src={logo}
              alt="ReqStudio Logo"
              sx={{
                height: 40,
                width: 'auto',
                filter: 'brightness(0) invert(1)'
              }}
            />
          ) : (
            <Box
              sx={{
                height: 40,
                width: 40,
                borderRadius: '50%',
                backgroundColor: 'rgba(255,255,255,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: 'bold',
                fontSize: '1.2rem'
              }}
            >
              RS
            </Box>
          )}
          {!isMobile && (
            <Chip 
              label="v1.0" 
              size="small" 
              sx={{ 
                backgroundColor: 'rgba(255,255,255,0.2)', 
                color: 'white',
                fontSize: '0.75rem',
                height: 24
              }}
            />
          )}
        </Box>
        
        {/* Centered content */}
        <Box sx={{ 
          textAlign: 'center',
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
        }}>
          <Typography 
            variant="h4" 
            component="div" 
            sx={{ 
              fontWeight: 'bold',
              fontSize: { xs: '1.4rem', md: '1.8rem' },
              lineHeight: 1.2,
              color: 'white'
            }}
          >
            InnovateSphere ReqStudio
          </Typography>
          <Typography 
            variant="subtitle2" 
            sx={{ 
              opacity: 0.9,
              fontSize: { xs: '0.75rem', md: '0.9rem' },
              color: 'rgba(255,255,255,0.9)'
            }}
          >
            Enterprise Requirement Management System
          </Typography>
        </Box>
        
      </Toolbar>
    </AppBar>
  );
};

export default Header;
