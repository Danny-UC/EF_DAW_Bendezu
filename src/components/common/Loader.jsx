import { Box, CircularProgress, Stack, Typography } from '@mui/material';

/**
 * Indicador de carga con mensaje accesible.
 */
const Loader = ({ message = 'Cargando información...', minHeight = 260, size = 38 }) => (
  <Stack
    role="status"
    aria-live="polite"
    alignItems="center"
    justifyContent="center"
    spacing={1.8}
    sx={{ width: '100%', minHeight, py: 4 }}
  >
    <Box sx={{ position: 'relative', display: 'inline-flex' }}>
      <CircularProgress
        size={size}
        thickness={3.6}
        sx={{ color: 'primary.main' }}
      />
    </Box>
    <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
      {message}
    </Typography>
  </Stack>
);

export default Loader;
