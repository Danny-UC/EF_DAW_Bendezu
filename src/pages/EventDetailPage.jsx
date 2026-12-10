import { useState } from 'react';
import { Link as RouterLink, useNavigate, useParams } from 'react-router-dom';
import {
  Box,
  Button,
  Chip,
  Divider,
  IconButton,
  Paper,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';
import AccessTimeRoundedIcon from '@mui/icons-material/AccessTimeRounded';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import PersonOutlineRoundedIcon from '@mui/icons-material/PersonOutlineRounded';
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded';
import PersonAddAlt1RoundedIcon from '@mui/icons-material/PersonAddAlt1Rounded';
import EventBusyRoundedIcon from '@mui/icons-material/EventBusyRounded';
import CapacityMeter from '../components/common/CapacityMeter';
import TagChip from '../components/common/TagChip';
import Loader from '../components/common/Loader';
import EmptyState from '../components/common/EmptyState';
import ConfirmDialog from '../components/common/ConfirmDialog';
import AttendeeTable from '../components/participants/AttendeeTable';
import EnrollmentDialog from '../components/participants/EnrollmentDialog';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import usePageTitle from '../hooks/usePageTitle';
import { TOKENS } from '../theme';
import { getErrorMessage } from '../services/apiClient';
import {
  formatDate,
  formatLongDate,
  formatTime,
  getEventTypeMeta,
  getFullName,
  getModalityMeta,
  getSeatsInfo,
  isPastEvent,
} from '../utils/formatters';

const InfoItem = ({ icon, label, value }) => (
  <Stack direction="row" spacing={1} alignItems="flex-start" sx={{ minWidth: 0 }}>
    <Box
      sx={{
        width: 32,
        height: 32,
        borderRadius: '9px',
        display: 'grid',
        placeItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.1)',
        color: TOKENS.accent,
        flexShrink: 0,
      }}
    >
      {icon}
    </Box>
    <Box sx={{ minWidth: 0 }}>
      <Typography
        sx={{
          fontSize: 10,
          fontWeight: 700,
          letterSpacing: '0.1em',
          color: 'rgba(255,255,255,0.48)',
          textTransform: 'uppercase',
        }}
      >
        {label}
      </Typography>
      <Typography sx={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.92)', mt: 0.2 }}>
        {value}
      </Typography>
    </Box>
  </Stack>
);

const EventDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const {
    events,
    participants,
    loading,
    deleteEvent,
    enrollParticipant,
    removeEnrollment,
    getEventEnrollments,
  } = useData();

  const event = events.find((item) => String(item.id) === String(id));
  usePageTitle(event?.title || 'Detalle del evento');

  const [enrollmentOpen, setEnrollmentOpen] = useState(false);
  const [eventToDelete, setEventToDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [enrollmentToRemove, setEnrollmentToRemove] = useState(null);
  const [removing, setRemoving] = useState(false);

  if (loading && !event && events.length === 0) {
    return <Loader message="Cargando detalle del evento..." minHeight={420} />;
  }

  if (!event) {
    return (
      <EmptyState
        icon={<EventBusyRoundedIcon />}
        title="Evento no encontrado"
        description="El evento que buscas no existe o pudo haber sido eliminado. Revisa el listado para encontrar otras actividades."
        action={
          <Button component={RouterLink} to="/eventos" variant="contained" startIcon={<ArrowBackRoundedIcon />}>
            Volver a eventos
          </Button>
        }
      />
    );
  }

  const typeMeta = getEventTypeMeta(event.type);
  const modalityMeta = getModalityMeta(event.modality);
  const eventEnrollments = getEventEnrollments(event.id);
  const seats = getSeatsInfo(event, eventEnrollments.length);
  const hasFinished = isPastEvent(event.date, event.time);

  const handleEnroll = async (participantId) => {
    await enrollParticipant(event, participantId);
    showToast('Inscripción registrada correctamente.', 'success');
  };

  const handleDeleteEvent = async () => {
    setDeleting(true);
    try {
      await deleteEvent(event.id);
      showToast('Evento eliminado correctamente.', 'success');
      setEventToDelete(false);
      navigate('/eventos');
    } catch (error) {
      showToast(getErrorMessage(error), 'error');
    } finally {
      setDeleting(false);
    }
  };

  const handleRemoveEnrollment = async () => {
    if (!enrollmentToRemove) return;
    setRemoving(true);
    try {
      await removeEnrollment(enrollmentToRemove.enrollment.id);
      showToast('Inscripción eliminada correctamente.', 'success');
      setEnrollmentToRemove(null);
    } catch (error) {
      showToast(getErrorMessage(error), 'error');
    } finally {
      setRemoving(false);
    }
  };

  return (
    <Box>
      <Button
        component={RouterLink}
        to="/eventos"
        startIcon={<ArrowBackRoundedIcon />}
        color="inherit"
        size="small"
        sx={{ mb: 2, color: 'text.secondary' }}
      >
        Volver al listado de eventos
      </Button>

      <Paper
        sx={{
          position: 'relative',
          overflow: 'hidden',
          mb: 3,
          border: 'none',
          borderRadius: '20px',
          background: TOKENS.gradient,
          color: '#FFFFFF',
          boxShadow: '0 24px 60px rgba(11, 37, 69, 0.22)',
          '&::before': {
            content: '""',
            position: 'absolute',
            width: 360,
            height: 360,
            borderRadius: '50%',
            top: -190,
            right: -60,
            background: 'radial-gradient(circle, rgba(244,183,64,0.22), transparent 70%)',
          },
        }}
      >
        <Box sx={{ position: 'relative', zIndex: 1, p: { xs: 2.4, sm: 3.2, lg: 3.8 } }}>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            justifyContent="space-between"
            alignItems={{ xs: 'flex-start', sm: 'center' }}
            spacing={1.5}
          >
            <Stack direction="row" spacing={0.8} flexWrap="wrap" useFlexGap>
              <TagChip
                label={typeMeta.label}
                color={typeMeta.color}
                background={typeMeta.background}
              />
              <TagChip
                label={modalityMeta.label}
                color={modalityMeta.color}
                background={modalityMeta.background}
              />
              {hasFinished && (
                <TagChip label="Finalizado" color="#5A6B85" background="#EEF2F7" />
              )}
            </Stack>
            <Stack direction="row" spacing={0.8} alignItems="center">
              <Button
                component={RouterLink}
                to={`/eventos/${event.id}/editar`}
                startIcon={<EditOutlinedIcon />}
                variant="outlined"
                size="small"
                sx={{
                  color: '#FFFFFF',
                  borderColor: 'rgba(255,255,255,0.32)',
                  '&:hover': {
                    borderColor: 'rgba(255,255,255,0.7)',
                    backgroundColor: 'rgba(255,255,255,0.08)',
                  },
                }}
              >
                Editar
              </Button>
              <Tooltip title="Eliminar evento">
                <IconButton
                  aria-label="Eliminar evento"
                  onClick={() => setEventToDelete(true)}
                  sx={{
                    color: 'rgba(255,255,255,0.78)',
                    border: '1px solid rgba(255,255,255,0.22)',
                    '&:hover': { color: '#FFFFFF', backgroundColor: 'rgba(255,255,255,0.1)' },
                  }}
                >
                  <DeleteOutlineRoundedIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            </Stack>
          </Stack>

          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '1.6rem', sm: '2.05rem', lg: '2.35rem' },
              lineHeight: 1.18,
              mt: 2,
              mb: 2.4,
              maxWidth: 880,
            }}
          >
            {event.title}
          </Typography>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' },
              gap: 2,
            }}
          >
            <InfoItem
              icon={<CalendarMonthRoundedIcon sx={{ fontSize: 17 }} />}
              label="Fecha"
              value={formatLongDate(event.date)}
            />
            <InfoItem
              icon={<AccessTimeRoundedIcon sx={{ fontSize: 17 }} />}
              label="Hora"
              value={`${formatTime(event.time)} · ${formatDate(event.date)}`}
            />
            <InfoItem
              icon={<PlaceOutlinedIcon sx={{ fontSize: 17 }} />}
              label="Lugar / enlace"
              value={event.location}
            />
            <InfoItem
              icon={<PersonOutlineRoundedIcon sx={{ fontSize: 17 }} />}
              label="Ponente"
              value={event.speaker}
            />
          </Box>

          <Divider sx={{ my: 3, borderColor: 'rgba(255,255,255,0.12)' }} />

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 1fr) 350px' },
              gap: { xs: 2.5, lg: 3.5 },
              alignItems: 'start',
            }}
          >
            <Box>
              <Typography
                variant="overline"
                sx={{ color: TOKENS.accent, fontSize: 10.5, letterSpacing: '0.14em' }}
              >
                Acerca del evento
              </Typography>
              <Typography
                sx={{
                  color: 'rgba(255,255,255,0.76)',
                  fontSize: { xs: 13.5, sm: 14 },
                  lineHeight: 1.8,
                  mt: 0.8,
                }}
              >
                {event.description}
              </Typography>
            </Box>

            <Box
              sx={{
                p: 2.3,
                borderRadius: '16px',
                backgroundColor: '#FFFFFF',
                color: 'text.primary',
                border: '1px solid rgba(255,255,255,0.2)',
                boxShadow: '0 18px 36px rgba(3, 15, 32, 0.2)',
              }}
            >
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.5 }}>
                <Typography sx={{ fontSize: 14, fontWeight: 700 }}>Inscripciones</Typography>
                <TagChip
                  label={seats.isFull ? 'Cupo completo' : 'Inscripciones abiertas'}
                  color={seats.isFull ? '#C33B3B' : '#0F8A5F'}
                  background={seats.isFull ? '#FDECEC' : '#E6F6F1'}
                />
              </Stack>
              <CapacityMeter enrolled={seats.enrolled} capacity={seats.capacity} />
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1.2 }}>
                Capacidad máxima: {seats.capacity} personas
              </Typography>
              <Button
                fullWidth
                variant="contained"
                startIcon={<PersonAddAlt1RoundedIcon />}
                disabled={seats.isFull || hasFinished}
                onClick={() => setEnrollmentOpen(true)}
                sx={{ mt: 1.8 }}
                data-testid="open-enrollment-dialog"
              >
                {seats.isFull ? 'Cupo completo' : 'Inscribir participante'}
              </Button>
            </Box>
          </Box>
        </Box>
      </Paper>

      <Paper sx={{ p: { xs: 2, sm: 2.6 }, overflow: 'hidden' }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          spacing={1}
          sx={{ mb: 2 }}
        >
          <Box>
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography variant="h6" sx={{ fontSize: 17 }}>
                Participantes inscritos
              </Typography>
              <Chip
                label={seats.enrolled}
                size="small"
                sx={{ backgroundColor: '#E9F1FB', color: 'primary.main', fontWeight: 800, height: 24 }}
              />
            </Stack>
            <Typography variant="body2" color="text.secondary" sx={{ fontSize: 12.5, mt: 0.4 }}>
              Lista de estudiantes y docentes registrados en esta actividad.
            </Typography>
          </Box>
          {seats.enrolled > 0 && !seats.isFull && !hasFinished && (
            <Button
              variant="outlined"
              size="small"
              startIcon={<PersonAddAlt1RoundedIcon />}
              onClick={() => setEnrollmentOpen(true)}
            >
              Inscribir otro participante
            </Button>
          )}
        </Stack>

        {seats.enrolled === 0 ? (
          <EmptyState
            compact
            icon={<GroupsRoundedIcon />}
            title="Aún no hay participantes inscritos"
            description="Las inscripciones aparecerán aquí. Los cupos se validan automáticamente al inscribir."
            action={
              <Button
                variant="contained"
                size="small"
                disabled={seats.isFull || hasFinished}
                onClick={() => setEnrollmentOpen(true)}
              >
                Inscribir al primer participante
              </Button>
            }
            sx={{ boxShadow: 'none' }}
          />
        ) : (
          <AttendeeTable
            enrollments={eventEnrollments}
            participants={participants}
            onRemove={(enrollment, participant) =>
              setEnrollmentToRemove({ enrollment, participant })
            }
          />
        )}
      </Paper>

      <EnrollmentDialog
        open={enrollmentOpen}
        event={event}
        participants={participants}
        enrollments={eventEnrollments}
        onClose={() => setEnrollmentOpen(false)}
        onEnroll={handleEnroll}
      />

      <ConfirmDialog
        open={eventToDelete}
        title="Eliminar evento"
        description={`¿Deseas eliminar "${event.title}"? Se eliminarán también todas sus inscripciones. Esta acción no se puede deshacer.`}
        confirmLabel="Eliminar evento"
        severity="error"
        loading={deleting}
        onConfirm={handleDeleteEvent}
        onClose={() => setEventToDelete(false)}
      />

      <ConfirmDialog
        open={Boolean(enrollmentToRemove)}
        title="Eliminar inscripción"
        description={
          enrollmentToRemove
            ? `¿Deseas eliminar la inscripción de ${getFullName(
                enrollmentToRemove.participant,
              )}? El cupo volverá a estar disponible.`
            : ''
        }
        confirmLabel="Eliminar inscripción"
        severity="error"
        loading={removing}
        onConfirm={handleRemoveEnrollment}
        onClose={() => setEnrollmentToRemove(null)}
      />
    </Box>
  );
};

export default EventDetailPage;
