import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import EmptyState from '../../components/common/EmptyState';
import { renderWithProviders } from '../testUtils';

describe('EmptyState', () => {
  it('muestra el título, la descripción y la acción', async () => {
    const onAction = jest.fn();
    const user = userEvent.setup();

    renderWithProviders(
      <EmptyState
        title="Sin eventos"
        description="Crea el primer evento de la agenda."
        action={<button onClick={onAction}>Crear evento</button>}
      />,
      { withData: false },
    );

    expect(screen.getByTestId('empty-state')).toBeInTheDocument();
    expect(screen.getByText('Sin eventos')).toBeInTheDocument();
    expect(screen.getByText('Crea el primer evento de la agenda.')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Crear evento' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
