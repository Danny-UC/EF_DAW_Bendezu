import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import { renderWithProviders } from '../testUtils';

describe('ConfirmDialog', () => {
  it('muestra el contenido y ejecuta la confirmación', async () => {
    const onConfirm = jest.fn();
    const onClose = jest.fn();
    const user = userEvent.setup();

    renderWithProviders(
      <ConfirmDialog
        open
        title="Eliminar evento"
        description="Esta acción no se puede deshacer."
        confirmLabel="Eliminar"
        onConfirm={onConfirm}
        onClose={onClose}
      />,
      { withData: false },
    );

    expect(screen.getByText('Eliminar evento')).toBeInTheDocument();
    expect(screen.getByText('Esta acción no se puede deshacer.')).toBeInTheDocument();

    await user.click(screen.getByTestId('confirm-dialog-confirm'));
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it('cierra el diálogo al cancelar', async () => {
    const onConfirm = jest.fn();
    const onClose = jest.fn();
    const user = userEvent.setup();

    renderWithProviders(
      <ConfirmDialog
        open
        title="Eliminar inscripción"
        description="Descripción"
        onConfirm={onConfirm}
        onClose={onClose}
      />,
      { withData: false },
    );

    await user.click(screen.getByRole('button', { name: 'Cancelar' }));
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it('bloquea las acciones mientras se procesa la operación', () => {
    renderWithProviders(
      <ConfirmDialog
        open
        title="Eliminar evento"
        description="Descripción"
        loading
        onConfirm={jest.fn()}
        onClose={jest.fn()}
      />,
      { withData: false },
    );

    expect(screen.getByTestId('confirm-dialog-confirm')).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Cancelar' })).toBeDisabled();
  });
});
