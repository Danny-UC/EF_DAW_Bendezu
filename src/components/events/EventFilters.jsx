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
import { EVENT_TYPES } from '../../constants';
import { todayISO } from '../../utils/validators';

/**
 * Barra de búsqueda y filtros del listado de eventos.
 */
const EventFilters = ({ filters, onChange, onClear }) => {
  const hasActiveFilters = Boolean(filters.search || filters.type || filters.date);

  return (
    <Paper sx={{ p: { xs: 1.8, sm: 2 }, mb: 2.5 }}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: '1.7fr 1fr 1fr auto' },
          gap: 1.5,
          alignItems: 'center',
        }}
      >
        <TextField
          label="Buscar evento"
          placeholder="Título, ponente o lugar..."
          size="small"
          value={filters.search}
          onChange={(event) => onChange('search', event.target.value)}
          inputProps={{ 'data-testid': 'event-search' }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchRoundedIcon sx={{ fontSize: 20, color: 'text.secondary' }} />
                </InputAdornment>
              ),
            },
          }}
          sx={{ gridColumn: { xs: 'auto', lg: 'auto' } }}
        />

        <TextField
          select
          label="Tipo de evento"
          size="small"
          value={filters.type}
          onChange={(event) => onChange('type', event.target.value)}
          slotProps={{
            select: {
              displayEmpty: true,
              renderValue: (selected) =>
                selected
                  ? EVENT_TYPES.find((type) => type.value === selected)?.label || selected
                  : 'Todos los tipos',
            },
            htmlInput: { 'data-testid': 'event-type-filter' },
          }}
        >
          <MenuItem value="">Todos los tipos</MenuItem>
          {EVENT_TYPES.map((type) => (
            <MenuItem key={type.value} value={type.value}>
              {type.label}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          type="date"
          label="Fecha exacta"
          size="small"
          value={filters.date}
          onChange={(event) => onChange('date', event.target.value)}
          slotProps={{
            inputLabel: { shrink: true },
            htmlInput: { 'data-testid': 'event-date-filter', min: todayISO() },
          }}
        />

        <Button
          onClick={onClear}
          disabled={!hasActiveFilters}
          startIcon={<FilterAltOffRoundedIcon />}
          color="inherit"
          sx={{
            height: 40,
            color: hasActiveFilters ? 'text.primary' : 'text.disabled',
            whiteSpace: 'nowrap',
          }}
          data-testid="event-clear-filters"
        >
          Limpiar
        </Button>
      </Box>
    </Paper>
  );
};

export default EventFilters;
