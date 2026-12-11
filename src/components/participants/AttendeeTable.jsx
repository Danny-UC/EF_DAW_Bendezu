import {
  Avatar,
  Box,
  IconButton,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import TagChip from '../common/TagChip';
import {
  formatIsoDate,
  getFullName,
  getInitials,
  getRoleMeta,
} from '../../utils/formatters';

/**
 * Tabla responsive de participantes inscritos en un evento.
 * En móvil se presenta como tarjetas apiladas.
 */
const AttendeeTable = ({ enrollments = [], participants = [], onRemove }) => {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));

  const rows = enrollments
    .map((enrollment) => ({
      enrollment,
      participant: participants.find(
        (item) => String(item.id) === String(enrollment.participantId),
      ),
    }))
    .filter((row) => row.participant)
    .sort((a, b) =>
      getFullName(a.participant).localeCompare(getFullName(b.participant), 'es'),
    );

  if (!isDesktop) {
    return (
      <Stack spacing={1.2} data-testid="attendees-mobile-list">
        {rows.map(({ enrollment, participant }) => {
          const roleMeta = getRoleMeta(participant.role);
          return (
            <Box
              key={enrollment.id}
              sx={{
                p: 1.8,
                borderRadius: '12px',
                border: '1px solid #E3EAF4',
                backgroundColor: '#FBFCFE',
              }}
            >
              <Stack direction="row" spacing={1.3} alignItems="flex-start">
                <Avatar
                  sx={{
                    width: 40,
                    height: 40,
                    fontSize: 13,
                    fontWeight: 700,
                    backgroundColor: '#E9F1FB',
                    color: 'primary.main',
                  }}
                >
                  {getInitials(participant.firstName, participant.lastName)}
                </Avatar>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography sx={{ fontSize: 13.5, fontWeight: 700 }}>
                    {getFullName(participant)}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {participant.code} · {participant.program}
                  </Typography>
                  <Stack direction="row" spacing={0.7} alignItems="center" sx={{ mt: 0.8 }}>
                    <TagChip
                      label={roleMeta.label}
                      color={roleMeta.color}
                      background={roleMeta.background}
                    />
                    <Typography variant="caption" color="text.secondary">
                      Inscrito: {formatIsoDate(enrollment.enrolledAt)}
                    </Typography>
                  </Stack>
                </Box>
                <Tooltip title="Eliminar inscripción">
                  <IconButton
                    size="small"
                    onClick={() => onRemove(enrollment, participant)}
                    aria-label={`Eliminar inscripción de ${getFullName(participant)}`}
                    sx={{ color: 'text.secondary', '&:hover': { color: 'error.main' } }}
                  >
                    <DeleteOutlineRoundedIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              </Stack>
            </Box>
          );
        })}
      </Stack>
    );
  }

  return (
    <TableContainer>
      <Table sx={{ minWidth: 720 }} aria-label="Participantes inscritos">
        <TableHead>
          <TableRow>
            <TableCell>Participante</TableCell>
            <TableCell>Código / DNI</TableCell>
            <TableCell>Rol</TableCell>
            <TableCell>Carrera / Área</TableCell>
            <TableCell>Correo</TableCell>
            <TableCell>Inscripción</TableCell>
            <TableCell align="right">Acciones</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map(({ enrollment, participant }) => {
            const roleMeta = getRoleMeta(participant.role);
            return (
              <TableRow
                key={enrollment.id}
                hover
                sx={{ '&:last-child td': { borderBottom: 0 } }}
              >
                <TableCell>
                  <Stack direction="row" spacing={1.2} alignItems="center">
                    <Avatar
                      sx={{
                        width: 34,
                        height: 34,
                        fontSize: 12,
                        fontWeight: 700,
                        backgroundColor: '#E9F1FB',
                        color: 'primary.main',
                      }}
                    >
                      {getInitials(participant.firstName, participant.lastName)}
                    </Avatar>
                    <Typography sx={{ fontSize: 13, fontWeight: 600 }}>
                      {getFullName(participant)}
                    </Typography>
                  </Stack>
                </TableCell>
                <TableCell>
                  <Typography sx={{ fontSize: 12.5 }}>{participant.code}</Typography>
                </TableCell>
                <TableCell>
                  <TagChip
                    label={roleMeta.label}
                    color={roleMeta.color}
                    background={roleMeta.background}
                  />
                </TableCell>
                <TableCell>
                  <Typography sx={{ fontSize: 12.5 }}>{participant.program}</Typography>
                </TableCell>
                <TableCell>
                  <Typography
                    sx={{ fontSize: 12.5, color: 'text.secondary' }}
                    noWrap
                  >
                    {participant.email}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography sx={{ fontSize: 12.5, color: 'text.secondary' }}>
                    {formatIsoDate(enrollment.enrolledAt)}
                  </Typography>
                </TableCell>
                <TableCell align="right">
                  <Tooltip title="Eliminar inscripción">
                    <IconButton
                      size="small"
                      onClick={() => onRemove(enrollment, participant)}
                      aria-label={`Eliminar inscripción de ${getFullName(participant)}`}
                      sx={{ color: 'text.secondary', '&:hover': { color: 'error.main' } }}
                    >
                      <DeleteOutlineRoundedIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default AttendeeTable;
