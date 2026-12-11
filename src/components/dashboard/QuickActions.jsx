import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Paper, Stack, Typography } from '@mui/material';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import PersonAddAlt1RoundedIcon from '@mui/icons-material/PersonAddAlt1Rounded';
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded';

/**
 * Accesos directos a las acciones más frecuentes del sistema.
 */
const QuickActions = () => (
  <Paper sx={{ p: 2.5 }}>
    <Typography variant="h6" sx={{ fontSize: 16.5 }}>
      Accesos rápidos
    </Typography>
    <Typography variant="body2" color="text.secondary" sx={{ fontSize: 12.5, mt: 0.3, mb: 2 }}>
      Atajos para la gestión diaria
    </Typography>

    <Stack spacing={1.2}>
      <Button
        component={RouterLink}
        to="/eventos/nuevo"
        variant="contained"
        startIcon={<AddRoundedIcon />}
        fullWidth
        sx={{ justifyContent: 'flex-start' }}
      >
        Registrar nuevo evento
      </Button>
      <Button
        component={RouterLink}
        to="/participantes/nuevo"
        variant="outlined"
        startIcon={<PersonAddAlt1RoundedIcon />}
        fullWidth
        sx={{ justifyContent: 'flex-start' }}
      >
        Registrar participante
      </Button>
      <Button
        component={RouterLink}
        to="/participantes"
        color="inherit"
        startIcon={<GroupsRoundedIcon />}
        fullWidth
        sx={{ justifyContent: 'flex-start', color: 'text.secondary' }}
      >
        Consultar participantes
      </Button>
    </Stack>

    <Box
      sx={{
        mt: 2.2,
        p: 1.6,
        borderRadius: '12px',
        backgroundColor: '#F7FAFE',
        border: '1px dashed #D5E0EF',
      }}
    >
      <Typography sx={{ fontSize: 11.5, color: 'text.secondary', lineHeight: 1.6 }}>
        <strong style={{ color: '#17427A' }}>Tip:</strong> valida el cupo y los
        duplicados desde el detalle de cada evento antes de inscribir.
      </Typography>
    </Box>
  </Paper>
);

export default QuickActions;
