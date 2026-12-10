import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

/**
 * Tarjeta de métrica del panel general.
 */
const StatCard = ({ icon, label, value, helper, color = '#17427A', background = '#E9F1FB' }) => (
  <Paper
    sx={{
      p: { xs: 2, sm: 2.5 },
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: { xs: 1.2, sm: 1.8 },
      transition: 'transform .2s ease, box-shadow .2s ease',
      '&:hover': {
        transform: 'translateY(-2px)',
        boxShadow: '0 16px 38px rgba(15, 35, 66, 0.09)',
      },
    }}
  >
    <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
      <Box
        sx={{
          width: { xs: 38, sm: 44 },
          height: { xs: 38, sm: 44 },
          borderRadius: '13px',
          display: 'grid',
          placeItems: 'center',
          color,
          backgroundColor: background,
          '& svg': { fontSize: { xs: 20, sm: 23 } },
        }}
      >
        {icon}
      </Box>
    </Stack>
    <Box>
      <Typography
        variant="h4"
        sx={{ fontSize: { xs: '1.55rem', sm: '1.9rem' }, lineHeight: 1.1, mb: 0.3 }}
      >
        {value}
      </Typography>
      <Typography
        sx={{
          fontSize: { xs: 11.5, sm: 12.5 },
          fontWeight: 700,
          color: 'text.secondary',
          lineHeight: 1.35,
        }}
      >
        {label}
      </Typography>
    </Box>
    <Typography sx={{ fontSize: 11.5, color: 'text.secondary', lineHeight: 1.5 }}>
      {helper}
    </Typography>
  </Paper>
);

export default StatCard;
