import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Button,
  Divider,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import EventBusyRoundedIcon from '@mui/icons-material/EventBusyRounded';
import TagChip from '../common/TagChip';
import CapacityMeter from '../common/CapacityMeter';
import EmptyState from '../common/EmptyState';
import {
  formatDate,
  formatTime,
  getDateBadge,
  getEventTypeMeta,
} from '../../utils/formatters';

/**
 * Listado compacto de próximos eventos para el panel general.
 */
const UpcomingEvents = ({ events = [], getEnrollmentCount, title = 'Próximos eventos' }) => {
  const visibleEvents = events.slice(0, 4);

  return (
    <Paper sx={{ p: { xs: 2, sm: 2.5 }, height: '100%' }}>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="flex-start"
        sx={{ mb: 1.5 }}
      >
        <Box>
          <Typography variant="h6" sx={{ fontSize: 17 }}>
            {title}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ fontSize: 12.5, mt: 0.3 }}>
            Agenda académica de las próximas semanas
          </Typography>
        </Box>
        <Button
          component={RouterLink}
          to="/eventos"
          size="small"
          endIcon={<ChevronRightRoundedIcon />}
          sx={{ whiteSpace: 'nowrap', display: { xs: 'none', sm: 'inline-flex' } }}
        >
          Ver todos
        </Button>
      </Stack>

      {visibleEvents.length === 0 ? (
        <EmptyState
          compact
          icon={<EventBusyRoundedIcon />}
          title="No hay eventos próximos"
          description="Registra el primer evento para comenzar a organizar la agenda académica."
          action={
            <Button component={RouterLink} to="/eventos/nuevo" variant="contained" size="small">
              Crear evento
            </Button>
          }
        />
      ) : (
        <Box>
          {visibleEvents.map((event, index) => {
            const meta = getEventTypeMeta(event.type);
            const badge = getDateBadge(event.date);
            const enrolled = getEnrollmentCount(event.id);

            return (
              <Box key={event.id}>
                {index > 0 && <Divider />}
                <Stack
                  component={RouterLink}
                  to={`/eventos/${event.id}`}
                  direction="row"
                  spacing={{ xs: 1.4, sm: 2 }}
                  alignItems="center"
                  sx={{
                    py: 1.6,
                    px: 0.5,
                    mx: -0.5,
                    borderRadius: '10px',
                    transition: 'background .18s ease',
                    '&:hover': { backgroundColor: '#F7FAFE' },
                  }}
                >
                  <Box
                    sx={{
                      width: 48,
                      minWidth: 48,
                      py: 0.8,
                      borderRadius: '11px',
                      textAlign: 'center',
                      backgroundColor: meta.background,
                      color: meta.color,
                    }}
                  >
                    <Typography sx={{ fontSize: 17, fontWeight: 800, lineHeight: 1 }}>
                      {badge.day}
                    </Typography>
                    <Typography sx={{ fontSize: 9.5, fontWeight: 800, letterSpacing: '0.08em' }}>
                      {badge.month}
                    </Typography>
                  </Box>

                  <Box sx={{ minWidth: 0, flex: 1 }}>
                    <Stack direction="row" spacing={0.8} alignItems="center" sx={{ mb: 0.4 }}>
                      <TagChip label={meta.label} color={meta.color} background={meta.background} />
                    </Stack>
                    <Typography
                      sx={{
                        fontSize: { xs: 13.5, sm: 14 },
                        fontWeight: 700,
                        lineHeight: 1.35,
                        display: '-webkit-box',
                        WebkitLineClamp: 1,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {event.title}
                    </Typography>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ display: 'block', mt: 0.3, fontSize: 11.5 }}
                    >
                      {formatDate(event.date)} · {formatTime(event.time)} · {event.location}
                    </Typography>
                  </Box>

                  <Box sx={{ width: 150, display: { xs: 'none', md: 'block' }, flexShrink: 0 }}>
                    <CapacityMeter enrolled={enrolled} capacity={event.capacity} compact />
                  </Box>
                  <ChevronRightRoundedIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
                </Stack>
              </Box>
            );
          })}
        </Box>
      )}

      <Button
        component={RouterLink}
        to="/eventos"
        size="small"
        endIcon={<ChevronRightRoundedIcon />}
        sx={{ mt: 1.5, display: { xs: 'inline-flex', sm: 'none' } }}
      >
        Ver todos los eventos
      </Button>
    </Paper>
  );
};

export default UpcomingEvents;
