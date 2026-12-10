import { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import BadgeRoundedIcon from '@mui/icons-material/BadgeRounded';
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import SaveRoundedIcon from '@mui/icons-material/SaveRounded';
import { ROLES } from '../../constants';
import { getErrorMessage } from '../../services/apiClient';
import { validateParticipant } from '../../utils/validators';

const DEFAULT_VALUES = {
  code: '',
  firstName: '',
  lastName: '',
  email: '',
  role: 'estudiante',
  program: '',
};

const SectionTitle = ({ icon, title, description }) => (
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
 * Formulario controlado para registrar participantes.
 */
const ParticipantForm = ({ onSubmit, onCancel }) => {
  const [values, setValues] = useState(DEFAULT_VALUES);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((previous) => ({
      ...previous,
      [name]: name === 'code' ? value.replace(/\s/g, '') : value,
    }));
    if (errors[name]) setErrors((previous) => ({ ...previous, [name]: '' }));
    if (serverError) setServerError('');
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    const nextErrors = validateParticipant(values);
    setErrors((previous) => ({ ...previous, [name]: nextErrors[name] || '' }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateParticipant(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      const firstField = Object.keys(validationErrors)[0];
      document.querySelector(`[name="${firstField}"]`)?.focus?.();
      return;
    }

    setSubmitting(true);
    setServerError('');
    try {
      await onSubmit({
        code: values.code.trim(),
        firstName: values.firstName.trim(),
        lastName: values.lastName.trim(),
        email: values.email.trim().toLowerCase(),
        role: values.role,
        program: values.program.trim(),
        createdAt: new Date().toISOString(),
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
    <Box component="form" onSubmit={handleSubmit} noValidate data-testid="participant-form">
      <Paper sx={{ p: { xs: 2.2, sm: 3 }, mb: 2.5 }}>
        <SectionTitle
          icon={<BadgeRoundedIcon sx={{ fontSize: 21 }} />}
          title="Datos personales"
          description="Información de identificación del estudiante o docente."
        />
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
            gap: { xs: 1.6, md: 2 },
          }}
        >
          <TextField
            {...fieldProps('firstName')}
            label="Nombres"
            placeholder="Ej. Valeria Fernanda"
            inputProps={{ maxLength: 60 }}
          />
          <TextField
            {...fieldProps('lastName')}
            label="Apellidos"
            placeholder="Ej. Torres Rojas"
            inputProps={{ maxLength: 60 }}
          />
          <TextField
            {...fieldProps('code')}
            label="Código / DNI"
            placeholder="Ej. 20231045"
            inputProps={{ maxLength: 15, 'data-testid': 'participant-code' }}
            helperText={errors.code || 'Entre 5 y 15 caracteres, sin espacios.'}
          />
          <TextField
            {...fieldProps('email')}
            type="email"
            label="Correo institucional"
            placeholder="nombre@universidad.edu.pe"
            inputProps={{ maxLength: 120, 'data-testid': 'participant-email' }}
            helperText={errors.email || 'Usa tu correo institucional.'}
          />
        </Box>
      </Paper>

      <Paper sx={{ p: { xs: 2.2, sm: 3 }, mb: 2.5 }}>
        <SectionTitle
          icon={<SchoolRoundedIcon sx={{ fontSize: 21 }} />}
          title="Información académica"
          description="Rol y área a la que pertenece el participante."
        />
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
            gap: { xs: 1.6, md: 2 },
          }}
        >
          <TextField {...fieldProps('role')} select label="Rol">
            {ROLES.map((role) => (
              <MenuItem key={role.value} value={role.value}>
                {role.label}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            {...fieldProps('program')}
            label={values.role === 'docente' ? 'Área / Facultad' : 'Carrera profesional'}
            placeholder={
              values.role === 'docente'
                ? 'Ej. Facultad de Ingeniería'
                : 'Ej. Ingeniería de Sistemas'
            }
            inputProps={{ maxLength: 90 }}
          />
        </Box>
      </Paper>

      {serverError && (
        <Alert severity="error" sx={{ mb: 2 }} data-testid="participant-form-error">
          {serverError}
        </Alert>
      )}

      <Stack direction={{ xs: 'column-reverse', sm: 'row' }} justifyContent="flex-end" spacing={1.4}>
        <Button onClick={onCancel} color="inherit" variant="outlined" disabled={submitting}>
          Cancelar
        </Button>
        <Button
          type="submit"
          variant="contained"
          disabled={submitting}
          startIcon={submitting ? <CircularProgress size={16} color="inherit" /> : <SaveRoundedIcon />}
          data-testid="submit-participant-form"
        >
          {submitting ? 'Guardando...' : 'Registrar participante'}
        </Button>
      </Stack>
    </Box>
  );
};

export default ParticipantForm;
