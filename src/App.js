import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Box } from '@mui/material';

// Import components
import Header from './components/Common/Header';
import Sidebar from './components/Common/Sidebar';
import Dashboard from './pages/Dashboard';
import HandbookPage from './pages/HandbookPage';
import ToolsPage from './pages/ToolsPage';
import VisualizationsPage from './pages/VisualizationsPage';
import LabPage from './pages/LabPage';

// Create red theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#D32F2F',
      light: '#EF5350',
      dark: '#C62828',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#455A64',
      light: '#90A4AE',
      dark: '#263238',
      contrastText: '#ffffff',
    },
    background: {
      default: '#F5F5F5',
      paper: '#FFFFFF',
    },
    success: {
      main: '#388E3C',
      light: '#C8E6C9',
    },
    warning: {
      main: '#F57C00',
      light: '#FFE0B2',
    },
    error: {
      main: '#D32F2F',
      light: '#FFCDD2',
    },
    info: {
      main: '#1976D2',
      light: '#BBDEFB',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '2.5rem',
      fontWeight: 700,
      color: '#D32F2F',
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 600,
      color: '#455A64',
    },
    h3: {
      fontSize: '1.5rem',
      fontWeight: 600,
      color: '#455A64',
    },
    h4: {
      fontSize: '1.25rem',
      fontWeight: 600,
      color: '#455A64',
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 6,
          fontWeight: 500,
        },
        containedPrimary: {
          background: 'linear-gradient(135deg, #D32F2F 0%, #B71C1C 100%)',
          '&:hover': {
            background: 'linear-gradient(135deg, #B71C1C 0%, #9A0007 100%)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          boxShadow: '0 3px 10px rgba(211, 47, 47, 0.1)',
          border: '1px solid #E0E0E0',
          '&:hover': {
            boxShadow: '0 5px 15px rgba(211, 47, 47, 0.15)',
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
        },
      },
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Header />
          <Box sx={{ display: 'flex', flexGrow: 1 }}>
            <Sidebar />
            <Box component="main" sx={{ flexGrow: 1, p: 3, backgroundColor: '#f8fafc' }}>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/handbook" element={<HandbookPage />} />
                <Route path="/tools" element={<ToolsPage />} />
                <Route path="/visualizations" element={<VisualizationsPage />} />
                <Route path="/lab" element={<LabPage />} />
              </Routes>
            </Box>
          </Box>
        </Box>
      </Router>
    </ThemeProvider>
  );
}

export default App;
