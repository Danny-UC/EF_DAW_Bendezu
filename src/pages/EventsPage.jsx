import { useMemo, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Button,
  Chip,
  Stack,
  Typography,
} from '@mui/material';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import SearchOffRoundedIcon from '@mui/icons-material/SearchOffRounded';
import EventBusyRoundedIcon from '@mui/icons-material/EventBusyRounded';
import PageHeader from '../components/layout/PageHeader';
import EventFilters from '../components/events/EventFilters';
import EventCard from '../components/events/EventCard';
import Loader from '../components/common/Loader';
import EmptyState from '../components/common/EmptyState';
import ConfirmDialog from '../components/common/ConfirmDialog';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import usePageTitle from '../hooks/usePageTitle';
import useDebounce from '../hooks/useDebounce';
import { getErrorMessage } from '../services/apiClient';
import { filterEvents, sortEventsByDate } from '../utils/formatters';

const INITIAL_FILTERS = { search: '', type: '', date: '' };

const EventsPage = () => {
  usePageTitle('Eventos');

  const {
    events,
    loading,
    deleteEvent,
    getEnrollmentCount,
  } = useData();
  const { showToast } = useToast();

  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [eventToDelete, setEventToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const debouncedSearch = useDebounce(filters.search, 250);

  const filteredEvents = useMemo(
    () =>
      sortEventsByDate(
        filterEvents(events, {
          search: debouncedSearch,
          type: filters.type,
          date: filters.date,
        }),
      ),
    [events, debouncedSearch, filters.type, filters.date],
  );

  const hasEventData = events.length > 0;
  const hasActiveFilters = Boolean(filters.search || filters.type || filters.date);
  const isInitialLoading = loading && !hasEventData;

  const handleFilterChange = (name, value) => {
    setFilters((previous) => ({ ...previous, [name]: value }));
  };

  const handleClearFilters = () => setFilters(INITIAL_FILTERS);

  const handleConfirmDelete = async () => {
    if (!eventToDelete) return;
    setDeleting(true);
    try {
      await deleteEvent(eventToDelete.id);
      showToast('Evento eliminado correctamente.', 'success');
      setEventToDelete(null);
    } catch (error) {
      showToast(getErrorMessage(error), 'error');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Box>
      <PageHeader
        eyebrow="Agenda académica"
        title="Eventos"
        description="Explora, filtra y administra las conferencias, talleres y seminarios programados para la comunidad universitaria."
        action={
          <Button
            component={RouterLink}
            to="/eventos/nuevo"
            variant="contained"
            startIcon={<AddRoundedIcon />}
            data-testid="new-event-button"
          >
            Nuevo evento
          </Button>
        }
      />

      <EventFilters
        filters={filters}
        onChange={handleFilterChange}
        onClear={handleClearFilters}
      />

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        spacing={1}
        sx={{ mb: 2 }}
      >
        <Stack direction="row" spacing={1} alignItems="center">
          <Typography variant="h6" sx={{ fontSize: 16.5 }}>
            Listado de eventos
          </Typography>
          <Chip
            label={`${filteredEvents.length} ${filteredEvents.length === 1 ? 'resultado' : 'resultados'}`}
            size="small"
            sx={{ backgroundColor: '#E9F1FB', color: 'primary.main', fontWeight: 700 }}
          />
        </Stack>
        <Typography variant="caption" color="text.secondary">
          Ordenados por fecha de realización
        </Typography>
      </Stack>

      {isInitialLoading ? (
        <Loader message="Cargando eventos académicos..." minHeight={340} />
      ) : filteredEvents.length === 0 ? (
        hasEventData ? (
          <EmptyState
            icon={<SearchOffRoundedIcon />}
            title="No encontramos eventos con esos filtros"
            description="Prueba con otro término de búsqueda, un tipo distinto o una fecha diferente."
            action={
              <Button variant="outlined" onClick={handleClearFilters}>
                Limpiar filtros
              </Button>
            }
          />
        ) : (
          <EmptyState
            icon={<EventBusyRoundedIcon />}
            title="Aún no hay eventos registrados"
            description="Comienza creando el primer evento académico para que estudiantes y docentes puedan inscribirse."
            action={
              <Button
                component={RouterLink}
                to="/eventos/nuevo"
                variant="contained"
                startIcon={<AddRoundedIcon />}
              >
                Registrar primer evento
              </Button>
            }
          />
        )
      ) : (
        <>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(2, minmax(0, 1fr))',
                xl: 'repeat(3, minmax(0, 1fr))',
              },
              gap: { xs: 2, sm: 2.3 },
            }}
          >
            {filteredEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                enrolledCount={getEnrollmentCount(event.id)}
                onDelete={setEventToDelete}
              />
            ))}
          </Box>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: 'block', mt: 2.2, textAlign: 'right' }}
          >
            Mostrando {filteredEvents.length} de {events.length} eventos
            {hasActiveFilters ? ' (filtros activos)' : ''}
          </Typography>
        </>
      )}

      <ConfirmDialog
        open={Boolean(eventToDelete)}
        title="Eliminar evento"
        description={
          eventToDelete
            ? `¿Deseas eliminar el evento "${eventToDelete.title}"? También se eliminarán sus inscripciones registradas. Esta acción no se puede deshacer.`
            : ''
        }
        confirmLabel="Eliminar evento"
        severity="error"
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onClose={() => setEventToDelete(null)}
      />
    </Box>
  );
};

export default EventsPage;
