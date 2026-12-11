import { Box, Paper, Stack, Typography } from '@mui/material';
import CampaignRoundedIcon from '@mui/icons-material/CampaignRounded';
import HandymanRoundedIcon from '@mui/icons-material/HandymanRounded';
import ForumRoundedIcon from '@mui/icons-material/ForumRounded';
import { EVENT_TYPES } from '../../constants';

const TYPE_ICONS = {
  conferencia: CampaignRoundedIcon,
  taller: HandymanRoundedIcon,
  seminario: ForumRoundedIcon,
};

/**
 * Distribución de eventos por tipo con barras de proporción.
 */
const TypeBreakdown = ({ events = [] }) => {
  const total = events.length || 1;

  return (
    <Paper sx={{ p: 2.5 }}>
      <Typography variant="h6" sx={{ fontSize: 16.5 }}>
        Eventos por tipo
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ fontSize: 12.5, mt: 0.3, mb: 2 }}>
        Composición de la programación actual
      </Typography>

      <Stack spacing={2}>
        {EVENT_TYPES.map((type) => {
          const count = events.filter((event) => event.type === type.value).length;
          const percentage = Math.round((count / total) * 100);
          const Icon = TYPE_ICONS[type.value];

          return (
            <Box key={type.value}>
              <Stack direction="row" alignItems="center" spacing={1.2} sx={{ mb: 0.8 }}>
                <Box
                  sx={{
                    width: 30,
                    height: 30,
                    borderRadius: '9px',
                    display: 'grid',
                    placeItems: 'center',
                    color: type.color,
                    backgroundColor: type.background,
                  }}
                >
                  <Icon sx={{ fontSize: 17 }} />
                </Box>
                <Typography sx={{ flex: 1, fontSize: 13, fontWeight: 600 }}>
                  {type.label}
                </Typography>
                <Typography sx={{ fontSize: 12.5, fontWeight: 800, color: type.color }}>
                  {count} {count === 1 ? 'evento' : 'eventos'}
                </Typography>
              </Stack>
              <Box
                sx={{
                  height: 7,
                  borderRadius: 99,
                  backgroundColor: '#EEF3FA',
                  overflow: 'hidden',
                }}
              >
                <Box
                  sx={{
                    width: `${count === 0 ? 0 : Math.max(percentage, 6)}%`,
                    height: '100%',
                    borderRadius: 99,
                    backgroundColor: type.color,
                    opacity: 0.85,
                    transition: 'width .4s ease',
                  }}
                />
              </Box>
            </Box>
          );
        })}
      </Stack>
    </Paper>
  );
};

export default TypeBreakdown;
