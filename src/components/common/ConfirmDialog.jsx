import {
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Box,
  Typography,
} from '@mui/material';
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';

/**
 * Diálogo de confirmación para acciones destructivas o irreversibles.
 */
const ConfirmDialog = ({
  open,
  title = '¿Confirmas esta acción?',
  description = 'Esta acción no se puede deshacer.',
  confirmLabel = 'Confirmar',
  cancelLabel = 'Cancelar',
  onConfirm,
  onClose,
  loading = false,
  severity = 'warning',
  icon,
}) => {
  const isDanger = severity === 'error' || severity === 'danger';

  return (
    <Dialog
      open={open}
      onClose={loading ? undefined : onClose}
      maxWidth="xs"
      fullWidth
      aria-labelledby="confirm-dialog-title"
      aria-describedby="confirm-dialog-description"
      data-testid="confirm-dialog"
    >
      <DialogTitle id="confirm-dialog-title" sx={{ pb: 1 }}>
        <Box
          sx={{
            width: 48,
            height: 48,
            borderRadius: '14px',
            display: 'grid',
            placeItems: 'center',
            backgroundColor: isDanger ? '#FDECEC' : '#FFF6E5',
            color: isDanger ? 'error.main' : 'warning.main',
            mb: 1.5,
          }}
        >
          {icon || <WarningAmberRoundedIcon />}
        </Box>
        <Typography
          variant="h6"
          component="span"
          sx={{ fontSize: 19, display: 'block' }}
        >
          {title}
        </Typography>
      </DialogTitle>
      <DialogContent>
        <Typography id="confirm-dialog-description" variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
          {description}
        </Typography>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
        <Button onClick={onClose} color="inherit" disabled={loading}>
          {cancelLabel}
        </Button>
        <Button
          onClick={onConfirm}
          variant="contained"
          color={isDanger ? 'error' : 'primary'}
          disabled={loading}
          startIcon={loading ? <CircularProgress size={16} color="inherit" /> : null}
          data-testid="confirm-dialog-confirm"
        >
          {loading ? 'Procesando...' : confirmLabel}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ConfirmDialog;
