import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Paper, Stack, Typography } from '@mui/material';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import EventRoundedIcon from '@mui/icons-material/EventRounded';
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import usePageTitle from '../hooks/usePageTitle';
import { TOKENS } from '../theme';

const NotFoundPage = () => {
  usePageTitle('Página no encontrada');

  return (
    <Paper
      sx={{
        position: 'relative',
        overflow: 'hidden',
        p: { xs: 3, sm: 5, md: 7 },
        borderRadius: '20px',
        background: TOKENS.gradient,
        color: '#FFFFFF',
        border: 'none',
        textAlign: 'center',
        boxShadow: '0 24px 60px rgba(11, 37, 69, 0.22)',
      }}
    >
      <Box
        sx={{
          width: 64,
          height: 64,
          mx: 'auto',
          mb: 2.5,
          borderRadius: '18px',
          display: 'grid',
          placeItems: 'center',
          backgroundColor: 'rgba(255,255,255,0.1)',
          border: '1px solid rgba(255,255,255,0.18)',
        }}
      >
        <SchoolRoundedIcon sx={{ color: TOKENS.accent, fontSize: 34 }} />
      </Box>
      <Typography
        sx={{
          fontSize: { xs: 64, sm: 88 },
          fontWeight: 800,
          lineHeight: 1,
          letterSpacing: '-0.06em',
          color: TOKENS.accent,
        }}
      >
        404
      </Typography>
      <Typography variant="h3" sx={{ fontSize: { xs: '1.5rem', sm: '1.9rem' }, mt: 1.5 }}>
        Esta página no está en la agenda
      </Typography>
      <Typography
        sx={{
          color: 'rgba(255,255,255,0.68)',
          maxWidth: 520,
          mx: 'auto',
          mt: 1.2,
          lineHeight: 1.7,
          fontSize: { xs: 13.5, sm: 14.5 },
        }}
      >
        La dirección que intentaste abrir no existe, cambió de lugar o el evento
        pudo haber sido eliminado.
      </Typography>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={1.2}
        justifyContent="center"
        sx={{ mt: 3.2 }}
      >
        <Button
          component={RouterLink}
          to="/"
          variant="contained"
          startIcon={<HomeRoundedIcon />}
          sx={{
            backgroundColor: '#FFFFFF',
            color: TOKENS.primary,
            '&:hover': { backgroundColor: '#EEF4FC' },
          }}
        >
          Ir al panel general
        </Button>
        <Button
          component={RouterLink}
          to="/eventos"
          variant="outlined"
          startIcon={<EventRoundedIcon />}
          sx={{
            color: '#FFFFFF',
            borderColor: 'rgba(255,255,255,0.35)',
            '&:hover': {
              borderColor: 'rgba(255,255,255,0.7)',
              backgroundColor: 'rgba(255,255,255,0.08)',
            },
          }}
        >
          Ver eventos
        </Button>
      </Stack>
    </Paper>
  );
};

export default NotFoundPage;
