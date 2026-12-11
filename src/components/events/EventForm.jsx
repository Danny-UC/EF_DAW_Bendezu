import { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  InputAdornment,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import EventNoteRoundedIcon from '@mui/icons-material/EventNoteRounded';
import TuneRoundedIcon from '@mui/icons-material/TuneRounded';
import NotesRoundedIcon from '@mui/icons-material/NotesRounded';
import SaveRoundedIcon from '@mui/icons-material/SaveRounded';
import { EVENT_TYPES, MODALITIES } from '../../constants';
import { getErrorMessage } from '../../services/apiClient';
import { todayISO, validateEvent } from '../../utils/validators';

const DEFAULT_VALUES = {
  title: '',
  type: 'conferencia',
  date: '',
  time: '09:00',
  location: '',
  modality: 'presencial',
  speaker: '',
  capacity: '',
  description: '',
};

const EMPTY_EVENT = {
  title: '',
  type: 'conferencia',
  date: '',
  time: '09:00',
  location: '',
  modality: 'presencial',
  speaker: '',
  capacity: '',
  description: '',
};

const FormSectionTitle = ({ icon, title, description }) => (
  <Stack direction="row" spacing={1.4} alignItems="flex-start" sx={{ mb: 2.2 }}>
    <Box
      sx={{
        width: 38,
        height: 38,
        borderRadius: '11px',
        display: 'grid',
        placeItems: 'center',
        backgroundColor: '#E9F1FB',
        color: 'primary.main',
        flexShrink: 0,
      }}
    >
      {icon}
    </Box>
    <Box>
      <Typography variant="h6" sx={{ fontSize: 16 }}>
        {title}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ fontSize: 12.5, mt: 0.2 }}>
        {description}
      </Typography>
    </Box>
  </Stack>
);

/**
 * Formulario controlado de creación/edición de eventos.
 * Valida en submit y en blur, y muestra el error del servidor dentro del form.
 */
const EventForm = ({ initialValues, onSubmit, onCancel, submitLabel = 'Guardar evento' }) => {
  const buildInitialState = () => {
    if (!initialValues) return { ...DEFAULT_VALUES };
    return {
      ...EMPTY_EVENT,
      ...Object.fromEntries(
        Object.keys(DEFAULT_VALUES).map((key) => [key, initialValues[key] ?? EMPTY_EVENT[key]]),
      ),
      capacity: initialValues.capacity ?? '',
    };
  };

  const [values, setValues] = useState(buildInitialState);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));
    if (errors[name]) {
      setErrors((previous) => ({ ...previous, [name]: '' }));
    }
    if (serverError) setServerError('');
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    const nextErrors = validateEvent(values);
    setErrors((previous) => ({ ...previous, [name]: nextErrors[name] || '' }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateEvent(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      const firstInvalidField = Object.keys(validationErrors)[0];
      const field = document.querySelector(`[name="${firstInvalidField}"]`);
      field?.focus?.();
      return;
    }

    setSubmitting(true);
    setServerError('');

    try {
      await onSubmit({
        title: values.title.trim(),
        type: values.type,
        date: values.date,
        time: values.time,
        location: values.location.trim(),
        modality: values.modality,
        speaker: values.speaker.trim(),
        capacity: Number(values.capacity),
        description: values.description.trim(),
        createdAt: initialValues?.createdAt || new Date().toISOString(),
      });
    } catch (error) {
      setServerError(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  const fieldProps = (name) => ({
    name,
    value: values[name],
    onChange: handleChange,
    onBlur: handleBlur,
    error: Boolean(errors[name]),
    helperText: errors[name] || ' ',
    fullWidth: true,
  });

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate data-testid="event-form">
      <Paper sx={{ p: { xs: 2.2, sm: 3 }, mb: 2.5 }}>
        <FormSectionTitle
          icon={<EventNoteRoundedIcon sx={{ fontSize: 21 }} />}
          title="Información principal"
          description="Datos que se mostrarán en el catálogo de eventos."
        />
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            gap: { xs: 1.6, md: 2 },
          }}
        >
          <TextField
            {...fieldProps('title')}
            label="Título del evento"
            placeholder="Ej. Congreso de Innovación Educativa"
            inputProps={{ maxLength: 100 }}
            sx={{ gridColumn: { md: '1 / -1' } }}
          />
          <TextField {...fieldProps('type')} select label="Tipo de evento">
            {EVENT_TYPES.map((type) => (
              <MenuItem key={type.value} value={type.value}>
                {type.label}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            {...fieldProps('speaker')}
            label="Ponente"
            placeholder="Nombre y grado académico"
            inputProps={{ maxLength: 80 }}
          />
        </Box>
      </Paper>

      <Paper sx={{ p: { xs: 2.2, sm: 3 }, mb: 2.5 }}>
        <FormSectionTitle
          icon={<TuneRoundedIcon sx={{ fontSize: 21 }} />}
          title="Programación y logística"
          description="Define cuándo, dónde y con cuántos cupos se realizará."
        />
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' },
            gap: { xs: 1.6, md: 2 },
          }}
        >
          <TextField
            {...fieldProps('date')}
            type="date"
            label="Fecha"
            slotProps={{
              inputLabel: { shrink: true },
              htmlInput: { min: todayISO(), 'data-testid': 'event-date' },
            }}
          />
          <TextField
            {...fieldProps('time')}
            type="time"
            label="Hora"
            slotProps={{
              inputLabel: { shrink: true },
              htmlInput: { 'data-testid': 'event-time' },
            }}
          />
          <TextField
            {...fieldProps('modality')}
            select
            label="Modalidad"
            sx={{ gridColumn: { xs: 'auto', sm: '1 / -1', md: 'auto' } }}
          >
            {MODALITIES.map((modality) => (
              <MenuItem key={modality.value} value={modality.value}>
                {modality.label}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            {...fieldProps('capacity')}
            type="number"
            label="Cupo máximo"
            placeholder="Ej. 50"
            slotProps={{
              htmlInput: { min: 1, max: 1000, step: 1, 'data-testid': 'event-capacity' },
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <Typography sx={{ fontSize: 11.5, color: 'text.secondary' }}>
                      personas
                    </Typography>
                  </InputAdornment>
                ),
              },
            }}
          />
          <TextField
            {...fieldProps('location')}
            label="Lugar o enlace"
            placeholder="Auditorio, aula o URL de la videollamada"
            inputProps={{ maxLength: 120 }}
            sx={{ gridColumn: { sm: '1 / -1', md: 'span 2' } }}
          />
        </Box>
      </Paper>

      <Paper sx={{ p: { xs: 2.2, sm: 3 }, mb: 2.5 }}>
        <FormSectionTitle
          icon={<NotesRoundedIcon sx={{ fontSize: 21 }} />}
          title="Descripción del evento"
          description="Explica el objetivo, los temas y a quién está dirigido."
        />
        <TextField
          {...fieldProps('description')}
          label="Descripción"
          placeholder="Describe brevemente el contenido y los objetivos del evento..."
          multiline
          minRows={4}
          maxRows={8}
          inputProps={{ maxLength: 600, 'data-testid': 'event-description' }}
          helperText={
            errors.description || `${values.description.length}/600 caracteres`
          }
        />
      </Paper>

      {serverError && (
        <Alert severity="error" sx={{ mb: 2 }} data-testid="event-form-error">
          {serverError}
        </Alert>
      )}

      <Stack direction={{ xs: 'column-reverse', sm: 'row' }} justifyContent="flex-end" spacing={1.4}>
        <Button
          onClick={onCancel}
          color="inherit"
          disabled={submitting}
          variant="outlined"
          fullWidth={false}
          data-testid="cancel-event-form"
        >
          Cancelar
        </Button>
        <Button
          type="submit"
          variant="contained"
          disabled={submitting}
          startIcon={
            submitting ? <CircularProgress size={16} color="inherit" /> : <SaveRoundedIcon />
          }
          data-testid="submit-event-form"
        >
          {submitting ? 'Guardando...' : submitLabel}
        </Button>
      </Stack>
    </Box>
  );
};

export default EventForm;
