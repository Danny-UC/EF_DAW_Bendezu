import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ParticipantForm from '../../components/participants/ParticipantForm';
import { renderWithProviders } from '../testUtils';

describe('ParticipantForm', () => {
  it('valida los campos obligatorios', async () => {
    const onSubmit = jest.fn();
    const user = userEvent.setup();

    renderWithProviders(<ParticipantForm onSubmit={onSubmit} onCancel={jest.fn()} />, {
      withData: false,
    });

    await user.click(screen.getByTestId('submit-participant-form'));

    expect(await screen.findByText('El código o DNI es obligatorio.')).toBeInTheDocument();
    expect(screen.getByText('Los nombres son obligatorios.')).toBeInTheDocument();
    expect(screen.getByText('Los apellidos son obligatorios.')).toBeInTheDocument();
    expect(screen.getByText('El correo institucional es obligatorio.')).toBeInTheDocument();
    expect(screen.getByText('Indica la carrera o área.')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('rechaza correos con formato inválido', async () => {
    const user = userEvent.setup();
    renderWithProviders(<ParticipantForm onSubmit={jest.fn()} onCancel={jest.fn()} />, {
      withData: false,
    });

    await user.type(screen.getByLabelText('Correo institucional'), 'correo-invalido');
    await user.tab();

    expect(await screen.findByText('Ingresa un correo electrónico válido.')).toBeInTheDocument();
  });

  it('envía el participante con los datos normalizados', async () => {
    const onSubmit = jest.fn().mockResolvedValue(undefined);
    const user = userEvent.setup();

    renderWithProviders(<ParticipantForm onSubmit={onSubmit} onCancel={jest.fn()} />, {
      withData: false,
    });

    await user.type(screen.getByLabelText('Nombres'), '  Lucía  ');
    await user.type(screen.getByLabelText('Apellidos'), 'Mendoza Rivas');
    await user.type(screen.getByLabelText('Código / DNI'), '20258899');
    await user.type(
      screen.getByLabelText('Correo institucional'),
      'Lucia.Mendoza@Universidad.edu.pe',
    );
    await user.type(screen.getByLabelText('Carrera profesional'), 'Ingeniería Industrial');

    await user.click(screen.getByTestId('submit-participant-form'));

    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        code: '20258899',
        firstName: 'Lucía',
        lastName: 'Mendoza Rivas',
        email: 'lucia.mendoza@universidad.edu.pe',
        role: 'estudiante',
        program: 'Ingeniería Industrial',
      }),
    );
  });
});
