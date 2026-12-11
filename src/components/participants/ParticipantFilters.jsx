import {
  Box,
  Button,
  InputAdornment,
  MenuItem,
  Paper,
  TextField,
} from '@mui/material';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import FilterAltOffRoundedIcon from '@mui/icons-material/FilterAltOffRounded';
import { ROLES } from '../../constants';

/**
 * Buscador y filtro por rol para el listado de participantes.
 */
const ParticipantFilters = ({ filters, onChange, onClear }) => {
  const hasActiveFilters = Boolean(filters.search || filters.role);

  return (
    <Paper sx={{ p: { xs: 1.8, sm: 2 }, mb: 2.5 }}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '1.8fr 1fr auto' },
          gap: 1.5,
          alignItems: 'center',
        }}
      >
        <TextField
          label="Buscar participante"
          placeholder="Nombre, código, correo o carrera..."
          size="small"
          value={filters.search}
          onChange={(event) => onChange('search', event.target.value)}
          inputProps={{ 'data-testid': 'participant-search' }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchRoundedIcon sx={{ fontSize: 20, color: 'text.secondary' }} />
                </InputAdornment>
              ),
            },
          }}
        />
        <TextField
          select
          label="Rol"
          size="small"
          value={filters.role}
          onChange={(event) => onChange('role', event.target.value)}
          slotProps={{
            select: {
              displayEmpty: true,
              renderValue: (selected) =>
                selected
                  ? ROLES.find((role) => role.value === selected)?.label || selected
                  : 'Todos los roles',
            },
            htmlInput: { 'data-testid': 'participant-role-filter' },
          }}
        >
          <MenuItem value="">Todos los roles</MenuItem>
          {ROLES.map((role) => (
            <MenuItem key={role.value} value={role.value}>
              {role.label}
            </MenuItem>
          ))}
        </TextField>
        <Button
          onClick={onClear}
          disabled={!hasActiveFilters}
          startIcon={<FilterAltOffRoundedIcon />}
          color="inherit"
          sx={{ height: 40, whiteSpace: 'nowrap' }}
          data-testid="participant-clear-filters"
        >
          Limpiar
        </Button>
      </Box>
    </Paper>
  );
};

export default ParticipantFilters;
