import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';

import {
  AppBar,
  Avatar,
  Badge,
  Box,
  Button,
  CssBaseline,
  Divider,
  Drawer,
  IconButton,
  InputBase,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Paper,
  Toolbar,
  Tooltip,
  Typography,
  createTheme,
  ThemeProvider,
  useMediaQuery,
} from '@mui/material';

import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded';
import AssessmentRoundedIcon from '@mui/icons-material/AssessmentRounded';
import PeopleAltRoundedIcon from '@mui/icons-material/PeopleAltRounded';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import FitnessCenterRoundedIcon from '@mui/icons-material/FitnessCenterRounded';
import NotificationsRoundedIcon from '@mui/icons-material/NotificationsRounded';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import ArticleRoundedIcon from '@mui/icons-material/ArticleRounded';

import logo from '../assets/logo.png';

const drawerWidth = 280;

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#18181b',
    },
    secondary: {
      main: '#2563eb',
    },
    background: {
      default: '#f4f4f5',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily:
      'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  },
  shape: {
    borderRadius: 18,
  },
});

const dashboardLinks = [
  {
    label: 'Overview',
    to: '/dashboard',
    icon: <DashboardRoundedIcon />,
  },
  {
    label: 'Reports',
    to: '/dashboard/reports',
    icon: <AssessmentRoundedIcon />,
  },
  {
    label: 'Articles',
    to: '/dashboard/articles',
    icon: <ArticleRoundedIcon />,
  },
  {
    label: 'Users',
    to: '/dashboard/users',
    icon: <PeopleAltRoundedIcon />,
    adminOnly: true,
  },
];

const pageTitles = {
  '/dashboard': 'Dashboard Overview',
  '/dashboard/reports': 'Reports & Analytics',
  '/dashboard/users': 'User Management',
};

const DashLayoutContent = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const location = useLocation();
    const storedUser = JSON.parse(localStorage.getItem('user') || 'null');

    const visibleDashboardLinks = dashboardLinks.filter(
    (item) => !item.adminOnly || storedUser?.role === 'admin'
    );
    const isDesktop = useMediaQuery('(min-width:900px)');

  const handleDrawerToggle = () => {
    setMobileOpen((current) => !current);
  };

  const drawer = (
    <Box
      sx={{
        height: '100%',
        backgroundColor: '#18181b',
        color: '#ffffff',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Toolbar sx={{ minHeight: 88, px: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Avatar
            src={logo}
            alt="MJ Lifting Club"
            sx={{
              width: 52,
              height: 52,
              border: '2px solid #ffffff',
              backgroundColor: '#ffffff',
            }}
          />
          <Box>
            <Typography
              variant="caption"
              sx={{
                display: 'block',
                fontWeight: 900,
                letterSpacing: '0.28em',
                textTransform: 'uppercase',
                lineHeight: 1.2,
              }}
            >
              MJ Lifting
            </Typography>
            <Typography
              variant="caption"
              sx={{
                color: '#a1a1aa',
                fontWeight: 700,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
              }}
            >
              Club Dashboard
            </Typography>
          </Box>
        </Box>
      </Toolbar>

      <Divider sx={{ borderColor: 'rgba(255,255,255,0.12)' }} />

      <Box sx={{ px: 2, py: 3 }}>
        <Typography
          variant="caption"
          sx={{
            color: '#a1a1aa',
            fontWeight: 800,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            px: 1.5,
          }}
        >
          Main Menu
        </Typography>

        <List sx={{ mt: 1.5 }}>
          {visibleDashboardLinks.map((item) => {
            const selected =
              item.to === '/dashboard'
                ? location.pathname === '/dashboard'
                : location.pathname.startsWith(item.to);

            return (
              <ListItem key={item.to} disablePadding sx={{ mb: 1 }}>
                <ListItemButton
                  component={Link}
                  to={item.to}
                  selected={selected}
                  onClick={() => {
                    if (!isDesktop) setMobileOpen(false);
                  }}
                  sx={{
                    borderRadius: 999,
                    px: 2,
                    py: 1.2,
                    color: selected ? '#18181b' : '#d4d4d8',
                    backgroundColor: selected ? '#ffffff' : 'transparent',
                    '&:hover': {
                      backgroundColor: selected
                        ? '#ffffff'
                        : 'rgba(255,255,255,0.08)',
                    },
                    '&.Mui-selected': {
                      backgroundColor: '#ffffff',
                    },
                    '&.Mui-selected:hover': {
                      backgroundColor: '#ffffff',
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      color: selected ? '#18181b' : '#d4d4d8',
                      minWidth: 40,
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{
                      fontWeight: 800,
                      fontSize: 14,
                    }}
                  />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Box>

      <Box sx={{ flexGrow: 1 }} />

      <Box sx={{ p: 2 }}>
        <Paper
          elevation={0}
          sx={{
            p: 2,
            borderRadius: 4,
            backgroundColor: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.12)',
            color: '#ffffff',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <FitnessCenterRoundedIcon />
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 900 }}>
                MJLC
              </Typography>
              <Typography variant="caption" sx={{ color: '#cbd5e1' }}>
                Make it Justified.
              </Typography>
            </Box>
          </Box>
        </Paper>

        <Button
          component={Link}
          to="/"
          fullWidth
          startIcon={<HomeRoundedIcon />}
          sx={{
            mt: 2,
            justifyContent: 'flex-start',
            color: '#ffffff',
            borderRadius: 999,
            py: 1.2,
            fontWeight: 800,
            '&:hover': {
              backgroundColor: 'rgba(255,255,255,0.08)',
            },
          }}
        >
          Back to Website
        </Button>

        <Button
        component={Link}
        to="/auth/signin"
        fullWidth
        startIcon={<LogoutRoundedIcon />}
        onClick={() => {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
        }}
        sx={{
            mt: 1,
            justifyContent: 'flex-start',
            color: '#a1a1aa',
            borderRadius: 999,
            py: 1.2,
            fontWeight: 800,
            '&:hover': {
            color: '#ffffff',
            backgroundColor: 'rgba(255,255,255,0.08)',
            },
        }}
        >
        Log Out
        </Button>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#f4f4f5' }}>
      <CssBaseline />

      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          width: { md: `calc(100% - ${drawerWidth}px)` },
          ml: { md: `${drawerWidth}px` },
          backgroundColor: '#ffffff',
          color: '#18181b',
          borderBottom: '2px solid #18181b',
        }}
      >
        <Toolbar sx={{ minHeight: 76, gap: 2 }}>
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ display: { md: 'none' } }}
          >
            <MenuRoundedIcon />
          </IconButton>

          <Box sx={{ flexGrow: 1 }}>
            <Typography
              variant="caption"
              sx={{
                color: '#71717a',
                fontWeight: 800,
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
              }}
            >
              MJ Lifting Club
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 950, lineHeight: 1.2 }}>
              {pageTitles[location.pathname] || 'Dashboard'}
            </Typography>
          </Box>

          <Paper
            elevation={0}
            sx={{
              display: { xs: 'none', sm: 'flex' },
              alignItems: 'center',
              gap: 1,
              width: 280,
              px: 1.5,
              py: 0.8,
              border: '2px solid #18181b',
              borderRadius: 999,
              backgroundColor: '#f4f4f5',
            }}
          >
            <SearchRoundedIcon sx={{ color: '#71717a' }} />
            <InputBase
              placeholder="Search dashboard..."
              sx={{ flexGrow: 1, fontSize: 14 }}
            />
          </Paper>

          <Tooltip title="Notifications">
            <IconButton>
              <Badge badgeContent={3} color="secondary">
                <NotificationsRoundedIcon />
              </Badge>
            </IconButton>
          </Tooltip>

          <Avatar
            src={logo}
            alt="Admin"
            sx={{
              width: 42,
              height: 42,
              border: '2px solid #18181b',
            }}
          />
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}>
        <Drawer
          variant={isDesktop ? 'permanent' : 'temporary'}
          open={isDesktop ? true : mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            '& .MuiDrawer-paper': {
              width: drawerWidth,
              boxSizing: 'border-box',
              borderRight: '2px solid #18181b',
            },
          }}
        >
          {drawer}
        </Drawer>
      </Box>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: { md: `calc(100% - ${drawerWidth}px)` },
          p: { xs: 2, sm: 3 },
        }}
      >
        <Toolbar sx={{ minHeight: 76 }} />
        <Outlet />
      </Box>
    </Box>
  );
};

const DashLayout = () => {
  return (
    <ThemeProvider theme={theme}>
      <DashLayoutContent />
    </ThemeProvider>
  );
};

export default DashLayout;