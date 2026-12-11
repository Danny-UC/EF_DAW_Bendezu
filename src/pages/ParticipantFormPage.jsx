import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { Box, Button } from '@mui/material';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import PageHeader from '../components/layout/PageHeader';
import ParticipantForm from '../components/participants/ParticipantForm';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import usePageTitle from '../hooks/usePageTitle';
import { getErrorMessage } from '../services/apiClient';

const ParticipantFormPage = () => {
  usePageTitle('Nuevo participante');

  const navigate = useNavigate();
  const { showToast } = useToast();
  const { createParticipant } = useData();

  const handleSubmit = async (payload) => {
    try {
      await createParticipant(payload);
      showToast('Participante registrado correctamente.', 'success');
      navigate('/participantes');
    } catch (error) {
      showToast(getErrorMessage(error), 'error');
      throw error;
    }
  };

  return (
    <Box>
      <Button
        component={RouterLink}
        to="/participantes"
        startIcon={<ArrowBackRoundedIcon />}
        color="inherit"
        size="small"
        sx={{ mb: 2, color: 'text.secondary' }}
      >
        Volver al listado
      </Button>

      <PageHeader
        eyebrow="Gestión de participantes"
        title="Registrar nuevo participante"
        description="Incorpora a un estudiante o docente a la comunidad académica. Luego podrás inscribirlo en cualquier evento con cupo disponible."
      />

      <ParticipantForm
        onSubmit={handleSubmit}
        onCancel={() => navigate('/participantes')}
      />
    </Box>
  );
};

export default ParticipantFormPage;
