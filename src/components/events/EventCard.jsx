import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Button,
  IconButton,
  Paper,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material';
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import PersonOutlineRoundedIcon from '@mui/icons-material/PersonOutlineRounded';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import CampaignRoundedIcon from '@mui/icons-material/CampaignRounded';
import HandymanRoundedIcon from '@mui/icons-material/HandymanRounded';
import ForumRoundedIcon from '@mui/icons-material/ForumRounded';
import CapacityMeter from '../common/CapacityMeter';
import TagChip from '../common/TagChip';
import {
  formatDate,
  formatTime,
  getDateBadge,
  getEventTypeMeta,
  getModalityMeta,
} from '../../utils/formatters';

const TYPE_ICONS = {
  conferencia: CampaignRoundedIcon,
  taller: HandymanRoundedIcon,
  seminario: ForumRoundedIcon,
};

/**
 * Tarjeta de evento del listado principal.
 */
const EventCard = ({ event, enrolledCount = 0, onDelete }) => {
  const typeMeta = getEventTypeMeta(event.type);
  const modalityMeta = getModalityMeta(event.modality);
  const badge = getDateBadge(event.date);
  const TypeIcon = TYPE_ICONS[event.type] || CampaignRoundedIcon;

  return (
    <Paper
      data-testid={`event-card-${event.id}`}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        overflow: 'hidden',
        transition: 'transform .2s ease, box-shadow .2s ease',
        '&:hover': {
          transform: 'translateY(-3px)',
          boxShadow: '0 20px 44px rgba(15, 35, 66, 0.1)',
        },
        '&:hover .event-card-title': { color: 'primary.main' },
      }}
    >
      <Box
        sx={{
          px: { xs: 2, sm: 2.3 },
          pt: 1.8,
          pb: 2,
          borderBottom: '1px solid #EDF2F9',
          background: `linear-gradient(135deg, ${typeMeta.background} 0%, #FFFFFF 100%)`,
        }}
      >
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.6 }}>
          <Stack direction="row" spacing={0.8} alignItems="center" flexWrap="wrap" useFlexGap>
            <TagChip
              label={typeMeta.label}
              color={typeMeta.color}
              background={typeMeta.background}
              icon={<TypeIcon />}
            />
            <TagChip
              label={modalityMeta.label}
              color={modalityMeta.color}
              background={modalityMeta.background}
            />
          </Stack>
          <Stack direction="row" spacing={0.2}>
            <Tooltip title="Editar evento">
              <IconButton
                component={RouterLink}
                to={`/eventos/${event.id}/editar`}
                size="small"
                aria-label={`Editar evento ${event.title}`}
                sx={{ color: 'text.secondary' }}
              >
                <EditOutlinedIcon sx={{ fontSize: 19 }} />
              </IconButton>
            </Tooltip>
            <Tooltip title="Eliminar evento">
              <IconButton
                size="small"
                onClick={() => onDelete?.(event)}
                aria-label={`Eliminar evento ${event.title}`}
                sx={{ color: 'text.secondary', '&:hover': { color: 'error.main' } }}
              >
                <DeleteOutlineRoundedIcon sx={{ fontSize: 20 }} />
              </IconButton>
            </Tooltip>
          </Stack>
        </Stack>

        <Stack direction="row" spacing={1.5} alignItems="flex-start">
          <Box
            sx={{
              width: 50,
              minWidth: 50,
              py: 0.9,
              borderRadius: '12px',
              textAlign: 'center',
              backgroundColor: '#FFFFFF',
              color: typeMeta.color,
              border: '1px solid rgba(23,66,122,0.08)',
              boxShadow: '0 4px 12px rgba(15,35,66,0.06)',
            }}
          >
            <Typography sx={{ fontSize: 18, fontWeight: 800, lineHeight: 1 }}>
              {badge.day}
            </Typography>
            <Typography sx={{ fontSize: 9.5, fontWeight: 800, letterSpacing: '0.09em', mt: 0.2 }}>
              {badge.month}
            </Typography>
          </Box>

          <Box sx={{ minWidth: 0 }}>
            <Typography
              component={RouterLink}
              to={`/eventos/${event.id}`}
              className="event-card-title"
              variant="h6"
              sx={{
                fontSize: 15.5,
                lineHeight: 1.4,
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                transition: 'color .18s ease',
                minHeight: 43,
              }}
            >
              {event.title}
            </Typography>
            <Stack direction="row" spacing={0.7} alignItems="center" sx={{ mt: 0.6 }}>
              <PersonOutlineRoundedIcon sx={{ fontSize: 14.5, color: 'text.secondary' }} />
              <Typography variant="caption" color="text.secondary" sx={{ fontSize: 11.5 }} noWrap>
                {event.speaker}
              </Typography>
            </Stack>
          </Box>
        </Stack>
      </Box>

      <Box
        sx={{
          p: { xs: 2, sm: 2.3 },
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
        }}
      >
        <Stack spacing={1.05}>
          <Stack direction="row" spacing={0.9} alignItems="center">
            <CalendarMonthRoundedIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
            <Typography variant="body2" sx={{ fontSize: 12.5 }} noWrap>
              {formatTime(event.time)} · {formatDate(event.date)}
            </Typography>
          </Stack>
          <Stack direction="row" spacing={0.9} alignItems="center">
            <PlaceOutlinedIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
            <Typography variant="body2" sx={{ fontSize: 12.5 }} noWrap>
              {event.location}
            </Typography>
          </Stack>
        </Stack>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mt: 1.4,
            fontSize: 12,
            lineHeight: 1.65,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            minHeight: 39,
          }}
        >
          {event.description}
        </Typography>

        <Box sx={{ mt: 'auto', pt: 2 }}>
          <CapacityMeter enrolled={enrolledCount} capacity={event.capacity} />
          <Button
            component={RouterLink}
            to={`/eventos/${event.id}`}
            variant="outlined"
            fullWidth
            endIcon={<ArrowForwardRoundedIcon />}
            sx={{ mt: 1.6, minHeight: 38, fontSize: 13 }}
          >
            Ver detalle
          </Button>
        </Box>
      </Box>
    </Paper>
  );
};

export default EventCard;
