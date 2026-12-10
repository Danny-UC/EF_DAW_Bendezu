import { useEffect, useMemo, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import PersonAddAlt1RoundedIcon from '@mui/icons-material/PersonAddAlt1Rounded';
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded';
import EmptyState from '../common/EmptyState';
import TagChip from '../common/TagChip';
import { getErrorMessage } from '../../services/apiClient';
import {
  getFullName,
  getRoleMeta,
  getSeatsInfo,
} from '../../utils/formatters';

/**
 * Diálogo para inscribir un participante en un evento.
 * Filtra a quienes ya están inscritos y bloquea el envío si no hay cupo.
 */
const EnrollmentDialog = ({
  open,
  event,
  participants = [],
  enrollments = [],
  onClose,
  onEnroll,
}) => {
  const [selectedId, setSelectedId] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (open) {
      setSelectedId('');
      setError('');
      setSubmitting(false);
    }
  }, [open]);

  const eventEnrollments = useMemo(
    () =>
      enrollments.filter(
        (enrollment) => String(enrollment.eventId) === String(event?.id),
      ),
    [enrollments, event],
  );

  const enrolledIds = useMemo(
    () => new Set(eventEnrollments.map((enrollment) => String(enrollment.participantId))),
    [eventEnrollments],
  );

  const availableParticipants = useMemo(
    () =>
      participants
        .filter((participant) => !enrolledIds.has(String(participant.id)))
        .sort((a, b) => getFullName(a).localeCompare(getFullName(b), 'es')),
    [participants, enrolledIds],
  );

  const seats = getSeatsInfo(event, eventEnrollments.length);

  const handleSubmit = async () => {
    if (!selectedId) {
      setError('Selecciona un participante para continuar.');
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      await onEnroll(selectedId);
      // Se limpia antes de cerrar para que el Select no conserve un valor
      // que dejó de estar disponible al actualizarse las inscripciones.
      setSelectedId('');
      onClose();
    } catch (enrollmentError) {
      setError(getErrorMessage(enrollmentError));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={submitting ? undefined : onClose}
      maxWidth="sm"
      fullWidth
      aria-labelledby="enrollment-dialog-title"
    >
      <DialogTitle id="enrollment-dialog-title" sx={{ pb: 1 }}>
        <Stack direction="row" spacing={1.5} alignItems="center">
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: '12px',
              display: 'grid',
              placeItems: 'center',
              backgroundColor: '#E9F1FB',
              color: 'primary.main',
              flexShrink: 0,
            }}
          >
            <PersonAddAlt1RoundedIcon />
          </Box>
          <Box>
            <Typography variant="h6" sx={{ fontSize: 18, lineHeight: 1.3 }}>
              Inscribir participante
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ fontSize: 12.5 }}>
              {event?.title}
            </Typography>
          </Box>
        </Stack>
      </DialogTitle>

      <DialogContent>
        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2, flexWrap: 'wrap' }}>
          <TagChip
            label={`${eventEnrollments.length} de ${event?.capacity || 0} inscritos`}
            color={seats.color}
            background="#F2F6FC"
          />
          <TagChip
            label={seats.isFull ? 'Cupo completo' : `${seats.available} cupos disponibles`}
            color={seats.isFull ? '#C33B3B' : '#0F8A5F'}
            background={seats.isFull ? '#FDECEC' : '#E6F6F1'}
          />
        </Stack>

        {seats.isFull && (
          <Alert severity="warning" sx={{ mb: 2 }} data-testid="enrollment-full-alert">
            El evento alcanzó su cupo máximo. No es posible registrar nuevas inscripciones.
          </Alert>
        )}

        {availableParticipants.length === 0 ? (
          <EmptyState
            compact
            icon={<GroupsRoundedIcon />}
            title="No hay participantes disponibles"
            description={
              participants.length === 0
                ? 'Primero registra participantes para poder inscribirlos en el evento.'
                : 'Todos los participantes registrados ya se encuentran inscritos en este evento.'
            }
            action={
              participants.length === 0 ? (
                <Button
                  component={RouterLink}
                  to="/participantes/nuevo"
                  variant="contained"
                  size="small"
                  onClick={onClose}
                >
                  Registrar participante
                </Button>
              ) : null
            }
            sx={{ boxShadow: 'none' }}
          />
        ) : (
          <>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5, fontSize: 12.5 }}>
              Solo se muestran los participantes que aún no están inscritos en este evento.
            </Typography>
            <TextField
              select
              fullWidth
              label="Participante"
              value={selectedId}
              onChange={(changeEvent) => {
                setSelectedId(changeEvent.target.value);
                setError('');
              }}
              disabled={seats.isFull || submitting}
              error={Boolean(error)}
              helperText={error || `El evento tiene ${seats.available} cupos disponibles.`}
              slotProps={{
                select: {
                  displayEmpty: true,
                  renderValue: (selected) => {
                    if (!selected) return 'Selecciona un participante';
                    const participant = participants.find(
                      (item) => String(item.id) === String(selected),
                    );
                    return participant ? getFullName(participant) : '';
                  },
                },
                htmlInput: { 'data-testid': 'enrollment-participant-select' },
              }}
            >
              <MenuItem value="" disabled>
                Selecciona un participante
              </MenuItem>
              {availableParticipants.map((participant) => {
                const roleMeta = getRoleMeta(participant.role);
                return (
                  <MenuItem key={participant.id} value={participant.id}>
                    <Stack spacing={0.2} sx={{ py: 0.2 }}>
                      <Typography sx={{ fontSize: 13.5, fontWeight: 600 }}>
                        {getFullName(participant)}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {participant.code} · {roleMeta.label} · {participant.program}
                      </Typography>
                    </Stack>
                  </MenuItem>
                );
              })}
            </TextField>
          </>
        )}

        {error && availableParticipants.length > 0 && (
          <Alert severity="error" sx={{ mt: 1.5 }} data-testid="enrollment-error">
            {error}
          </Alert>
        )}
      </DialogContent>

      <Divider />
      <DialogActions sx={{ px: 3, py: 2.2 }}>
        <Button onClick={onClose} color="inherit" disabled={submitting}>
          Cancelar
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={submitting || seats.isFull || availableParticipants.length === 0}
          startIcon={submitting ? <CircularProgress size={16} color="inherit" /> : null}
          data-testid="enrollment-submit"
        >
          {submitting ? 'Inscribiendo...' : 'Confirmar inscripción'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EnrollmentDialog;
