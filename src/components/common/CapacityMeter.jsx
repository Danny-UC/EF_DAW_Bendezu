import { Box, LinearProgress, Stack, Typography } from '@mui/material';
import { getSeatsInfo } from '../../utils/formatters';

/**
 * Medidor de ocupación de un evento basado en su cupo máximo.
 */
const CapacityMeter = ({ enrolled = 0, capacity = 0, showAvailable = true, compact = false }) => {
  const seats = getSeatsInfo({ capacity }, enrolled);

  return (
    <Box sx={{ width: '100%' }}>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        spacing={1}
        sx={{ mb: 0.9 }}
      >
        <Typography
          variant="caption"
          sx={{ fontWeight: 700, color: 'text.secondary', fontSize: compact ? 11 : 12 }}
        >
          {seats.enrolled} de {seats.capacity} inscritos
        </Typography>
        {showAvailable && (
          <Typography
            variant="caption"
            sx={{
              fontWeight: 800,
              color: seats.color,
              fontSize: compact ? 11 : 12,
            }}
          >
            {seats.isFull ? 'Cupo completo' : `${seats.available} cupos disponibles`}
          </Typography>
        )}
      </Stack>
      <LinearProgress
        variant="determinate"
        value={seats.occupancy}
        aria-label={`Ocupación: ${Math.round(seats.occupancy)}%`}
        sx={{
          height: compact ? 6 : 8,
          borderRadius: 99,
          backgroundColor: '#EDF2F9',
          '& .MuiLinearProgress-bar': {
            borderRadius: 99,
            backgroundColor: seats.color,
          },
        }}
      />
    </Box>
  );
};

export default CapacityMeter;
