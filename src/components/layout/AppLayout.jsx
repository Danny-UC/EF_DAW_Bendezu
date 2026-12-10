import { useEffect, useState } from 'react';
import { Link as RouterLink, Outlet, useLocation } from 'react-router-dom';
import {
  Alert,
  AppBar,
  Avatar,
  Badge,
  Box,
  Button,
  Chip,
  Divider,
  Drawer,
  IconButton,
  LinearProgress,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded';
import EventRoundedIcon from '@mui/icons-material/EventRounded';
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded';
import HelpOutlineRoundedIcon from '@mui/icons-material/HelpOutlineRounded';
import NotificationsNoneRoundedIcon from '@mui/icons-material/NotificationsNoneRounded';
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import { useData } from '../../context/DataContext';
import { TOKENS } from '../../theme';
import { APP_NAME, APP_SUBTITLE } from '../../constants';

const DRAWER_WIDTH = 276;

const NAV_ITEMS = [
  { label: 'Inicio', to: '/', icon: DashboardRoundedIcon, match: (path) => path === '/' },
  {
    label: 'Eventos',
    to: '/eventos',
    icon: EventRoundedIcon,
    match: (path) => path.startsWith('/eventos'),
  },
  {
    label: 'Participantes',
    to: '/participantes',
    icon: GroupsRoundedIcon,
    match: (path) => path.startsWith('/participantes'),
  },
];

const SidebarContent = ({ onNavigate }) => {
  const location = useLocation();

  return (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        color: '#FFFFFF',
        background: TOKENS.gradient,
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          width: 260,
          height: 260,
          borderRadius: '50%',
          top: -120,
          right: -100,
          background: 'radial-gradient(circle, rgba(244,183,64,0.22), transparent 70%)',
          pointerEvents: 'none',
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          width: 300,
          height: 300,
          borderRadius: '50%',
          bottom: -170,
          left: -120,
          background: 'radial-gradient(circle, rgba(46,107,176,0.45), transparent 70%)',
          pointerEvents: 'none',
        },
      }}
    >
      <Stack
        component={RouterLink}
        to="/"
        direction="row"
        spacing={1.6}
        alignItems="center"
        onClick={onNavigate}
        sx={{ px: 3, pt: 3.2, pb: 3, position: 'relative', zIndex: 1 }}
      >
        <Box
          sx={{
            width: 46,
            height: 46,
            borderRadius: '14px',
            display: 'grid',
            placeItems: 'center',
            background: 'rgba(255,255,255,0.1)',
            border: '1px solid rgba(255,255,255,0.18)',
            backdropFilter: 'blur(8px)',
          }}
        >
          <SchoolRoundedIcon sx={{ color: TOKENS.accent, fontSize: 27 }} />
        </Box>
        <Box>
          <Typography
            variant="h6"
            sx={{ color: '#FFFFFF', fontSize: 19, lineHeight: 1.15, letterSpacing: '-0.02em' }}
          >
            {APP_NAME}
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.58)', fontSize: 11.5 }}>
            {APP_SUBTITLE}
          </Typography>
        </Box>
      </Stack>

      <Typography
        sx={{
          px: 3,
          mb: 1,
          color: 'rgba(255,255,255,0.42)',
          fontSize: 10.5,
          fontWeight: 700,
          letterSpacing: '0.14em',
        }}
      >
        MENÚ PRINCIPAL
      </Typography>

      <List sx={{ px: 1.6, position: 'relative', zIndex: 1 }}>
        {NAV_ITEMS.map((item) => {
          const selected = item.match(location.pathname);
          const Icon = item.icon;
          return (
            <ListItemButton
              key={item.to}
              component={RouterLink}
              to={item.to}
              selected={selected}
              onClick={onNavigate}
              sx={{
                mb: 0.7,
                px: 1.6,
                py: 1.15,
                borderRadius: '12px',
                color: selected ? '#FFFFFF' : 'rgba(255,255,255,0.66)',
                backgroundColor: selected ? 'rgba(244,183,64,0.14)' : 'transparent',
                border: selected
                  ? '1px solid rgba(244,183,64,0.22)'
                  : '1px solid transparent',
                transition: 'all .2s ease',
                '&:hover': {
                  backgroundColor: selected
                    ? 'rgba(244,183,64,0.2)'
                    : 'rgba(255,255,255,0.06)',
                  color: '#FFFFFF',
                },
                '&.Mui-selected .MuiListItemIcon-root': {
                  color: TOKENS.accent,
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 40, color: 'inherit' }}>
                <Icon fontSize="small" />
              </ListItemIcon>
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{ fontSize: 14.5, fontWeight: selected ? 700 : 500 }}
              />
              {selected && (
                <Box
                  sx={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    backgroundColor: TOKENS.accent,
                  }}
                />
              )}
            </ListItemButton>
          );
        })}
      </List>

      <Box sx={{ flex: 1 }} />

      <Box sx={{ px: 2, pb: 2, position: 'relative', zIndex: 1 }}>
        <Box
          sx={{
            p: 2,
            borderRadius: '14px',
            backgroundColor: 'rgba(255,255,255,0.07)',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
            <CalendarMonthRoundedIcon sx={{ fontSize: 17, color: TOKENS.accent }} />
            <Typography sx={{ fontSize: 12.5, fontWeight: 700, color: '#FFFFFF' }}>
              Periodo 2026-II
            </Typography>
          </Stack>
          <Typography sx={{ fontSize: 11.5, color: 'rgba(255,255,255,0.55)', lineHeight: 1.5 }}>
            Ciclo académico activo. Gestiona la programación de eventos y sus
            inscripciones.
          </Typography>
          <Chip
            label="En curso"
            size="small"
            sx={{
              mt: 1.4,
              height: 22,
              fontSize: 10.5,
              color: '#C7F9E5',
              backgroundColor: 'rgba(15,138,95,0.28)',
              border: '1px solid rgba(199,249,229,0.18)',
            }}
          />
        </Box>

        <Stack
          component={RouterLink}
          to="/participantes/nuevo"
          direction="row"
          alignItems="center"
          spacing={1.2}
          onClick={onNavigate}
          sx={{
            mt: 1.5,
            px: 2,
            py: 1.4,
            borderRadius: '12px',
            color: 'rgba(255,255,255,0.8)',
            transition: 'background .2s ease',
            '&:hover': { backgroundColor: 'rgba(255,255,255,0.06)' },
          }}
        >
          <HelpOutlineRoundedIcon sx={{ fontSize: 18, color: TOKENS.accent }} />
          <Box sx={{ flex: 1 }}>
            <Typography sx={{ fontSize: 12.5, fontWeight: 600 }}>¿Necesitas apoyo?</Typography>
            <Typography sx={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>
              Escríbenos a soporte
            </Typography>
          </Box>
          <ArrowForwardRoundedIcon sx={{ fontSize: 16, opacity: 0.6 }} />
        </Stack>
      </Box>
    </Box>
  );
};

const AppLayout = () => {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('lg'));
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { loading, error, refreshData } = useData();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: TOKENS.background }}>
      {isDesktop ? (
        <Drawer
          variant="permanent"
          sx={{
            width: DRAWER_WIDTH,
            flexShrink: 0,
            '& .MuiDrawer-paper': {
              width: DRAWER_WIDTH,
              border: 0,
              boxSizing: 'border-box',
            },
          }}
          open
        >
          <SidebarContent />
        </Drawer>
      ) : (
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            '& .MuiDrawer-paper': {
              width: DRAWER_WIDTH,
              border: 0,
              boxSizing: 'border-box',
            },
          }}
        >
          <Box sx={{ position: 'relative', height: '100%' }}>
            <SidebarContent onNavigate={() => setMobileOpen(false)} />
            <IconButton
              aria-label="Cerrar menú"
              onClick={() => setMobileOpen(false)}
              sx={{ position: 'absolute', top: 18, right: 12, color: 'rgba(255,255,255,0.8)' }}
            >
              <CloseRoundedIcon />
            </IconButton>
          </Box>
        </Drawer>
      )}

      <Box sx={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        {!isDesktop && (
          <AppBar
            position="sticky"
            elevation={0}
            color="inherit"
            sx={{
              backgroundColor: 'rgba(255,255,255,0.92)',
              backdropFilter: 'blur(14px)',
              borderBottom: `1px solid ${TOKENS.border}`,
            }}
          >
            <Toolbar sx={{ minHeight: { xs: 62 }, px: { xs: 1.5, sm: 2.5 } }}>
              <IconButton
                aria-label="Abrir menú"
                onClick={() => setMobileOpen(true)}
                sx={{ mr: 0.5 }}
              >
                <MenuRoundedIcon />
              </IconButton>
              <Stack
                component={RouterLink}
                to="/"
                direction="row"
                spacing={1.2}
                alignItems="center"
                sx={{ flex: 1 }}
              >
                <Box
                  sx={{
                    width: 34,
                    height: 34,
                    borderRadius: '10px',
                    display: 'grid',
                    placeItems: 'center',
                    background: TOKENS.gradient,
                  }}
                >
                  <SchoolRoundedIcon sx={{ color: TOKENS.accent, fontSize: 20 }} />
                </Box>
                <Typography variant="h6" sx={{ fontSize: 16 }}>
                  {APP_NAME}
                </Typography>
              </Stack>
              <Tooltip title="Coordinación Académica">
                <Avatar
                  sx={{
                    width: 34,
                    height: 34,
                    fontSize: 12,
                    fontWeight: 700,
                    backgroundColor: '#E9F1FB',
                    color: TOKENS.primary,
                  }}
                >
                  CA
                </Avatar>
              </Tooltip>
            </Toolbar>
            {loading && <LinearProgress sx={{ height: 2 }} />}
          </AppBar>
        )}

        {isDesktop && (
          <Box
            sx={{
              position: 'sticky',
              top: 0,
              zIndex: 10,
              px: 4,
              py: 1.6,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              backgroundColor: 'rgba(244,247,252,0.88)',
              backdropFilter: 'blur(12px)',
              borderBottom: '1px solid rgba(227,234,244,0.75)',
            }}
          >
            <Stack direction="row" spacing={1.2} alignItems="center">
              <Chip
                icon={<CalendarMonthRoundedIcon sx={{ fontSize: 15 }} />}
                label="Periodo académico 2026-II"
                size="small"
                sx={{
                  backgroundColor: '#FFFFFF',
                  border: `1px solid ${TOKENS.border}`,
                  color: TOKENS.textSecondary,
                  fontWeight: 600,
                  '& .MuiChip-icon': { color: TOKENS.primary },
                }}
              />
              <Typography sx={{ fontSize: 12.5, color: TOKENS.textSecondary }}>
                Plataforma de coordinación académica
              </Typography>
            </Stack>
            <Stack direction="row" spacing={1.4} alignItems="center">
              <Tooltip title="Notificaciones">
                <IconButton size="small" aria-label="Notificaciones">
                  <Badge color="secondary" variant="dot">
                    <NotificationsNoneRoundedIcon fontSize="small" />
                  </Badge>
                </IconButton>
              </Tooltip>
              <Divider orientation="vertical" flexItem sx={{ my: 0.6 }} />
              <Stack direction="row" spacing={1.2} alignItems="center">
                <Avatar
                  sx={{
                    width: 36,
                    height: 36,
                    fontSize: 12,
                    fontWeight: 700,
                    backgroundColor: '#E9F1FB',
                    color: TOKENS.primary,
                  }}
                >
                  CA
                </Avatar>
                <Box>
                  <Typography sx={{ fontSize: 12.5, fontWeight: 700, lineHeight: 1.2 }}>
                    Coordinación Académica
                  </Typography>
                  <Typography sx={{ fontSize: 11, color: TOKENS.textSecondary }}>
                    Administrador
                  </Typography>
                </Box>
              </Stack>
            </Stack>
          </Box>
        )}

        {isDesktop && loading && (
          <LinearProgress
            aria-label="Cargando datos"
            sx={{ height: 2, position: 'sticky', top: 61, zIndex: 11 }}
          />
        )}

        <Box
          component="main"
          sx={{
            flex: 1,
            width: '100%',
            maxWidth: 1420,
            mx: 'auto',
            px: { xs: 2, sm: 3, lg: 4 },
            py: { xs: 2.5, sm: 3.5, lg: 4 },
          }}
        >
          {error && (
            <Alert
              severity="error"
              action={
                <Button
                  color="inherit"
                  size="small"
                  startIcon={<RefreshRoundedIcon />}
                  onClick={refreshData}
                >
                  Reintentar
                </Button>
              }
              sx={{ mb: 3 }}
            >
              {error}
            </Alert>
          )}
          <Box className="page-enter">
            <Outlet />
          </Box>
        </Box>

        <Box
          component="footer"
          sx={{
            px: { xs: 2, sm: 3, lg: 4 },
            py: 2.2,
            borderTop: `1px solid ${TOKENS.border}`,
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 0.5,
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', sm: 'center' },
          }}
        >
          <Typography sx={{ fontSize: 12, color: TOKENS.textSecondary }}>
            © 2026 {APP_NAME} · Universidad Nacional
          </Typography>
          <Typography sx={{ fontSize: 12, color: TOKENS.textSecondary }}>
            Desarrollado con React, Material UI y json-server
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default AppLayout;
