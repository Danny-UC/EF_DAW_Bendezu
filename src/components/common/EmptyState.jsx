import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import InboxRoundedIcon from '@mui/icons-material/InboxRounded';

/**
 * Estado vacío reutilizable para listados y tablas sin registros.
 */
const EmptyState = ({
  icon,
  title = 'No hay registros para mostrar',
  description = 'Cuando existan datos, aparecerán en esta sección.',
  action,
  compact = false,
  sx = {},
}) => (
  <Paper
    variant="outlined"
    data-testid="empty-state"
    sx={{
      py: compact ? 4 : { xs: 5, sm: 7 },
      px: { xs: 2.5, sm: 4 },
      textAlign: 'center',
      backgroundColor: '#FBFCFE',
      borderStyle: 'dashed',
      borderColor: '#D5E0EF',
      boxShadow: 'none',
      ...sx,
    }}
  >
    <Box
      sx={{
        width: compact ? 52 : 64,
        height: compact ? 52 : 64,
        borderRadius: '18px',
        mx: 'auto',
        mb: 2,
        display: 'grid',
        placeItems: 'center',
        backgroundColor: '#EDF3FB',
        color: 'primary.main',
        '& svg': { fontSize: compact ? 27 : 32 },
      }}
    >
      {icon || <InboxRoundedIcon />}
    </Box>
    <Typography variant="h6" sx={{ fontSize: compact ? 16 : 18, mb: 0.8 }}>
      {title}
    </Typography>
    <Typography
      variant="body2"
      color="text.secondary"
      sx={{ maxWidth: 460, mx: 'auto', lineHeight: 1.7 }}
    >
      {description}
    </Typography>
    {action && <Box sx={{ mt: 2.5 }}>{action}</Box>}
  </Paper>
);

export default EmptyState;
