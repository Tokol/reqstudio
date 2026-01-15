import React from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemButton,
  Box,
  Typography,
  Divider,
} from '@mui/material';
import {
  Book,
  Build,
  Dashboard,
  Science,
  Visibility,
  GitHub,
  Description,
  School,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';

const menuItems = [
  { text: '📊 Dashboard', icon: <Dashboard />, path: '/' },
  { text: '📖 Interactive Handbook', icon: <Book />, path: '/handbook' },
  { text: '🛠️ Requirement Tools', icon: <Build />, path: '/tools' },
  { text: '📈 Visualizations', icon: <Visibility />, path: '/visualizations' },
  { text: '🧪 Methodology Lab', icon: <Science />, path: '/lab' },
];

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 280,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: 280,
          boxSizing: 'border-box',
          borderRight: '1px solid #e0e0e0',
          backgroundColor: '#fafafa',
          mt: '64px', // Add margin for fixed header
          height: 'calc(100vh - 64px)', // Adjust height
        },
      }}
    >
      <Box sx={{ 
        p: 3, 
        textAlign: 'center', 
        borderBottom: '1px solid #e0e0e0',
        background: 'linear-gradient(135deg, #D32F2F 0%, #B71C1C 100%)',
        color: 'white'
      }}>
        <Box sx={{ 
          width: 70, 
          height: 70, 
          borderRadius: '50%', 
          backgroundColor: 'rgba(255,255,255,0.2)', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          margin: '0 auto 15px',
          border: '2px solid rgba(255,255,255,0.3)'
        }}>
          <School sx={{ fontSize: 36, color: 'white' }} />
        </Box>
        <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'white' }}>
          Requirement Studio
        </Typography>
      </Box>
      
      <List sx={{ pt: 2, px: 2 }}>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding sx={{ mb: 1 }}>
            <ListItemButton
              selected={location.pathname === item.path}
              onClick={() => navigate(item.path)}
              sx={{
                borderRadius: 2,
                py: 1.5,
                '&.Mui-selected': {
                  backgroundColor: '#FFEBEE',
                  '&:hover': {
                    backgroundColor: '#FFEBEE',
                  },
                  '& .MuiListItemIcon-root': {
                    color: '#D32F2F',
                  },
                  '& .MuiListItemText-primary': {
                    color: '#D32F2F',
                    fontWeight: '600',
                  },
                },
                '&:hover': {
                  backgroundColor: '#F5F5F5',
                },
              }}
            >
              <ListItemIcon sx={{ 
                minWidth: 45, 
                color: location.pathname === item.path ? '#D32F2F' : '#757575' 
              }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText 
                primary={item.text} 
                primaryTypographyProps={{
                  fontSize: '0.95rem',
                  fontWeight: location.pathname === item.path ? '600' : '400',
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      
      <Box sx={{ mt: 'auto', px: 3, pb: 3 }}>
        <Divider sx={{ my: 2 }} />
        <Typography variant="caption" sx={{ color: '#757575', display: 'block', mb: 1 }}>
          Academic Links
        </Typography>
        <List sx={{ p: 0 }}>
          <ListItem disablePadding>
            <ListItemButton sx={{ borderRadius: 2, py: 1 }}>
              <ListItemIcon sx={{ minWidth: 40, color: '#757575' }}>
                <Description />
              </ListItemIcon>
              <ListItemText 
                primary="Documentation" 
                primaryTypographyProps={{ fontSize: '0.9rem', color: '#424242' }}
              />
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton sx={{ borderRadius: 2, py: 1 }}>
              <ListItemIcon sx={{ minWidth: 40, color: '#757575' }}>
                <GitHub />
              </ListItemIcon>
              <ListItemText 
                primary="GitHub Repository" 
                primaryTypographyProps={{ fontSize: '0.9rem', color: '#424242' }}
              />
            </ListItemButton>
          </ListItem>
        </List>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
