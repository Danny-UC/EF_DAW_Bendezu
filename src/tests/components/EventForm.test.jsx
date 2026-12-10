import { fireEvent, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import EventForm from '../../components/events/EventForm';
import { renderWithProviders } from '../testUtils';

const fillValidForm = async () => {
  fireEvent.change(screen.getByLabelText('Título del evento'), {
    target: { value: 'Congreso de Innovación Docente' },
  });
  fireEvent.change(screen.getByLabelText('Ponente'), {
    target: { value: 'Dra. Elena Castro' },
  });
  fireEvent.change(screen.getByLabelText('Fecha'), { target: { value: '2030-06-15' } });
  fireEvent.change(screen.getByLabelText('Lugar o enlace'), {
    target: { value: 'Auditorio Central' },
  });
  fireEvent.change(screen.getByLabelText('Cupo máximo'), { target: { value: '80' } });
  fireEvent.change(screen.getByLabelText('Descripción'), {
    target: {
      value:
        'Evento académico sobre innovación docente, metodologías activas y transformación digital.',
    },
  });
};

describe('EventForm', () => {
  it('valida los campos obligatorios antes de enviar', async () => {
    const onSubmit = jest.fn();
    const user = userEvent.setup();

    renderWithProviders(<EventForm onSubmit={onSubmit} onCancel={jest.fn()} />, {
      withData: false,
    });

    await user.click(screen.getByTestId('submit-event-form'));

    expect(await screen.findByText('El título es obligatorio.')).toBeInTheDocument();
    expect(screen.getByText('La fecha es obligatoria.')).toBeInTheDocument();
    expect(screen.getByText('El lugar o enlace es obligatorio.')).toBeInTheDocument();
    expect(screen.getByText('El nombre del ponente es obligatorio.')).toBeInTheDocument();
    expect(screen.getByText('El cupo máximo es obligatorio.')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('envía los datos normalizados cuando el formulario es válido', async () => {
    const onSubmit = jest.fn().mockResolvedValue(undefined);
    const user = userEvent.setup();

    renderWithProviders(<EventForm onSubmit={onSubmit} onCancel={jest.fn()} />, {
      withData: false,
    });

    await fillValidForm();
    await user.click(screen.getByTestId('submit-event-form'));

    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        title: 'Congreso de Innovación Docente',
        type: 'conferencia',
        modality: 'presencial',
        date: '2030-06-15',
        time: '09:00',
        capacity: 80,
        speaker: 'Dra. Elena Castro',
        location: 'Auditorio Central',
      }),
    );
    expect(onSubmit.mock.calls[0][0].createdAt).toEqual(expect.any(String));
  });

  it('muestra el error del servidor sin cerrar el formulario', async () => {
    const serverError = new Error('Error del servidor');
    serverError.userMessage = 'No se pudo guardar el evento en el servidor.';
    const onSubmit = jest.fn().mockRejectedValue(serverError);
    const user = userEvent.setup();

    renderWithProviders(<EventForm onSubmit={onSubmit} onCancel={jest.fn()} />, {
      withData: false,
    });

    await fillValidForm();
    await user.click(screen.getByTestId('submit-event-form'));

    expect(await screen.findByTestId('event-form-error')).toHaveTextContent(
      'No se pudo guardar el evento en el servidor.',
    );
  });
});
