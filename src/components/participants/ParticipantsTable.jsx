import {
  Avatar,
  Box,
  Chip,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import TagChip from '../common/TagChip';
import {
  countEnrollmentsByParticipant,
  formatIsoDate,
  getFullName,
  getInitials,
  getRoleMeta,
} from '../../utils/formatters';

/**
 * Tabla responsive de participantes registrados.
 * En pantallas pequeñas se transforma en tarjetas.
 */
const ParticipantsTable = ({ participants = [], enrollments = [] }) => {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));

  if (!isDesktop) {
    return (
      <Stack spacing={1.2} data-testid="participants-mobile-list">
        {participants.map((participant) => {
          const roleMeta = getRoleMeta(participant.role);
          const enrollmentCount = countEnrollmentsByParticipant(enrollments, participant.id);
          return (
            <Box
              key={participant.id}
              sx={{
                p: 1.8,
                borderRadius: '12px',
                border: '1px solid #E3EAF4',
                backgroundColor: '#FFFFFF',
              }}
            >
              <Stack direction="row" spacing={1.3} alignItems="flex-start">
                <Avatar
                  sx={{
                    width: 42,
                    height: 42,
                    fontSize: 13,
                    fontWeight: 700,
                    backgroundColor: '#E9F1FB',
                    color: 'primary.main',
                  }}
                >
                  {getInitials(participant.firstName, participant.lastName)}
                </Avatar>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography sx={{ fontSize: 13.8, fontWeight: 700 }}>
                    {getFullName(participant)}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                    {participant.code} · {participant.program}
                  </Typography>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ display: 'block', mt: 0.3 }}
                  >
                    {participant.email}
                  </Typography>
                  <Stack direction="row" spacing={0.7} sx={{ mt: 0.8 }} flexWrap="wrap" useFlexGap>
                    <TagChip
                      label={roleMeta.label}
                      color={roleMeta.color}
                      background={roleMeta.background}
                    />
                    <Chip
                      label={`${enrollmentCount} ${enrollmentCount === 1 ? 'inscripción' : 'inscripciones'}`}
                      size="small"
                      sx={{ fontSize: 11, backgroundColor: '#F2F6FC', color: 'text.secondary' }}
                    />
                  </Stack>
                </Box>
              </Stack>
            </Box>
          );
        })}
      </Stack>
    );
  }

  return (
    <TableContainer>
      <Table sx={{ minWidth: 760 }} aria-label="Participantes registrados">
        <TableHead>
          <TableRow>
            <TableCell>Participante</TableCell>
            <TableCell>Código / DNI</TableCell>
            <TableCell>Rol</TableCell>
            <TableCell>Carrera / Área</TableCell>
            <TableCell>Correo institucional</TableCell>
            <TableCell align="center">Inscripciones</TableCell>
            <TableCell>Registro</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {participants.map((participant) => {
            const roleMeta = getRoleMeta(participant.role);
            const enrollmentCount = countEnrollmentsByParticipant(enrollments, participant.id);
            return (
              <TableRow
                key={participant.id}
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
                  <Typography sx={{ fontSize: 12.5, color: 'text.secondary' }} noWrap>
                    {participant.email}
                  </Typography>
                </TableCell>
                <TableCell align="center">
                  <Chip
                    label={enrollmentCount}
                    size="small"
                    sx={{
                      minWidth: 30,
                      backgroundColor: enrollmentCount > 0 ? '#E6F6F1' : '#F2F6FC',
                      color: enrollmentCount > 0 ? '#0F766E' : 'text.secondary',
                      fontWeight: 800,
                    }}
                  />
                </TableCell>
                <TableCell>
                  <Typography sx={{ fontSize: 12.5, color: 'text.secondary' }}>
                    {formatIsoDate(participant.createdAt)}
                  </Typography>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default ParticipantsTable;
