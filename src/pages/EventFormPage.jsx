import { Link as RouterLink, useNavigate, useParams } from 'react-router-dom';
import { Box, Button } from '@mui/material';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import EventBusyRoundedIcon from '@mui/icons-material/EventBusyRounded';
import PageHeader from '../components/layout/PageHeader';
import EventForm from '../components/events/EventForm';
import Loader from '../components/common/Loader';
import EmptyState from '../components/common/EmptyState';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import usePageTitle from '../hooks/usePageTitle';
import { getErrorMessage } from '../services/apiClient';

const EventFormPage = () => {
  const { id } = useParams();
  const isEditing = Boolean(id);
  usePageTitle(isEditing ? 'Editar evento' : 'Nuevo evento');

  const navigate = useNavigate();
  const { showToast } = useToast();
  const { events, loading, createEvent, updateEvent } = useData();

  const event = isEditing
    ? events.find((item) => String(item.id) === String(id))
    : null;

  const handleSubmit = async (payload) => {
    try {
      if (isEditing) {
        await updateEvent(id, payload);
        showToast('Evento actualizado correctamente.', 'success');
        navigate(`/eventos/${id}`);
      } else {
        const created = await createEvent(payload);
        showToast('Evento registrado correctamente.', 'success');
        navigate(`/eventos/${created.id}`);
      }
    } catch (error) {
      showToast(getErrorMessage(error), 'error');
      throw error;
    }
  };

  if (isEditing && loading && events.length === 0) {
    return <Loader message="Cargando datos del evento..." minHeight={420} />;
  }

  if (isEditing && !event) {
    return (
      <Box>
        <EmptyState
          icon={<EventBusyRoundedIcon />}
          title="Evento no encontrado"
          description="El evento que intentas editar no existe o fue eliminado. Vuelve al listado para continuar."
          action={
            <Button component={RouterLink} to="/eventos" variant="contained">
              Volver a eventos
            </Button>
          }
        />
      </Box>
    );
  }

  return (
    <Box>
      <Button
        component={RouterLink}
        to={isEditing ? `/eventos/${id}` : '/eventos'}
        startIcon={<ArrowBackRoundedIcon />}
        color="inherit"
        size="small"
        sx={{ mb: 2, color: 'text.secondary' }}
      >
        {isEditing ? 'Volver al detalle' : 'Volver al listado'}
      </Button>

      <PageHeader
        eyebrow="Gestión de eventos"
        title={isEditing ? 'Editar evento' : 'Registrar nuevo evento'}
        description={
          isEditing
            ? `Actualiza la información de "${event.title}". Los cambios se reflejarán de inmediato.`
            : 'Completa la información para publicar una nueva actividad en la agenda académica.'
        }
      />

      <EventForm
        initialValues={event}
        onSubmit={handleSubmit}
        onCancel={() => navigate(isEditing ? `/eventos/${id}` : '/eventos')}
        submitLabel={isEditing ? 'Guardar cambios' : 'Registrar evento'}
      />
    </Box>
  );
};

export default EventFormPage;
