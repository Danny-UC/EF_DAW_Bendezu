import { useMemo, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Alert,
  Box,
  Button,
  Chip,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded';
import SearchOffRoundedIcon from '@mui/icons-material/SearchOffRounded';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import PageHeader from '../components/layout/PageHeader';
import ParticipantFilters from '../components/participants/ParticipantFilters';
import ParticipantsTable from '../components/participants/ParticipantsTable';
import Loader from '../components/common/Loader';
import EmptyState from '../components/common/EmptyState';
import { useData } from '../context/DataContext';
import usePageTitle from '../hooks/usePageTitle';
import useDebounce from '../hooks/useDebounce';
import { filterParticipants, getFullName } from '../utils/formatters';

const INITIAL_FILTERS = { search: '', role: '' };

const ParticipantsPage = () => {
  usePageTitle('Participantes');

  const { participants, enrollments, loading } = useData();
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const debouncedSearch = useDebounce(filters.search, 250);

  const filteredParticipants = useMemo(
    () =>
      filterParticipants(participants, {
        search: debouncedSearch,
        role: filters.role,
      }).sort((a, b) => getFullName(a).localeCompare(getFullName(b), 'es')),
    [participants, debouncedSearch, filters.role],
  );

  const studentCount = participants.filter((item) => item.role === 'estudiante').length;
  const teacherCount = participants.filter((item) => item.role === 'docente').length;
  const hasFilters = Boolean(filters.search || filters.role);
  const isInitialLoading = loading && participants.length === 0;

  const handleFilterChange = (name, value) =>
    setFilters((previous) => ({ ...previous, [name]: value }));

  return (
    <Box>
      <PageHeader
        eyebrow="Comunidad académica"
        title="Participantes"
        description="Consulta a estudiantes y docentes registrados, su información de contacto y el número de eventos en los que participan."
        action={
          <Button
            component={RouterLink}
            to="/participantes/nuevo"
            variant="contained"
            startIcon={<AddRoundedIcon />}
            data-testid="new-participant-button"
          >
            Nuevo participante
          </Button>
        }
      />

      <Stack
        direction="row"
        spacing={1}
        flexWrap="wrap"
        useFlexGap
        sx={{ mb: 2.5 }}
      >
        <Chip
          icon={<GroupsRoundedIcon sx={{ fontSize: 16 }} />}
          label={`${participants.length} registrados`}
          sx={{ backgroundColor: '#FFFFFF', border: '1px solid #E3EAF4', color: 'primary.main' }}
        />
        <Chip
          label={`${studentCount} estudiantes`}
          sx={{ backgroundColor: '#E9F1FB', color: '#17427A', fontWeight: 600 }}
        />
        <Chip
          label={`${teacherCount} docentes`}
          sx={{ backgroundColor: '#FDEEE4', color: '#9A3412', fontWeight: 600 }}
        />
      </Stack>

      <ParticipantFilters
        filters={filters}
        onChange={handleFilterChange}
        onClear={() => setFilters(INITIAL_FILTERS)}
      />

      {isInitialLoading ? (
        <Loader message="Cargando participantes..." minHeight={320} />
      ) : filteredParticipants.length === 0 ? (
        participants.length === 0 ? (
          <EmptyState
            icon={<GroupsRoundedIcon />}
            title="Aún no hay participantes registrados"
            description="Registra a estudiantes y docentes para poder inscribirlos en las actividades académicas."
            action={
              <Button
                component={RouterLink}
                to="/participantes/nuevo"
                variant="contained"
                startIcon={<AddRoundedIcon />}
              >
                Registrar primer participante
              </Button>
            }
          />
        ) : (
          <EmptyState
            icon={<SearchOffRoundedIcon />}
            title="No encontramos participantes con esos filtros"
            description="Prueba con otro nombre, código, correo o cambia el rol seleccionado."
            action={
              <Button variant="outlined" onClick={() => setFilters(INITIAL_FILTERS)}>
                Limpiar filtros
              </Button>
            }
          />
        )
      ) : (
        <Paper sx={{ overflow: 'hidden', p: 0 }}>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            justifyContent="space-between"
            alignItems={{ xs: 'flex-start', sm: 'center' }}
            spacing={0.5}
            sx={{ px: { xs: 2, sm: 2.4 }, py: 2, borderBottom: '1px solid #E3EAF4' }}
          >
            <Box>
              <Typography variant="h6" sx={{ fontSize: 16 }}>
                Comunidad registrada
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Datos de contacto e inscripciones vigentes
              </Typography>
            </Box>
            <Chip
              label={`${filteredParticipants.length} ${filteredParticipants.length === 1 ? 'resultado' : 'resultados'}`}
              size="small"
              sx={{ backgroundColor: '#E9F1FB', color: 'primary.main', fontWeight: 700 }}
            />
          </Stack>
          <ParticipantsTable participants={filteredParticipants} enrollments={enrollments} />
        </Paper>
      )}

      <Alert
        severity="info"
        variant="outlined"
        icon={<InfoOutlinedIcon />}
        sx={{ mt: 2.5, backgroundColor: '#F7FAFE', alignItems: 'center' }}
        action={
          <Button component={RouterLink} to="/eventos" size="small" color="primary">
            Ir a eventos
          </Button>
        }
      >
        Las inscripciones se gestionan desde el detalle de cada evento, donde se validan
        automáticamente el cupo disponible y los duplicados.
      </Alert>
    </Box>
  );
};

export default ParticipantsPage;
