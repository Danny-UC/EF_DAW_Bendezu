import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import EnrollmentDialog from '../../components/participants/EnrollmentDialog';
import { renderWithProviders } from '../testUtils';
import { sampleParticipants } from '../fixtures';

const event = {
  id: 5,
  title: 'Taller de Herramientas Digitales',
  capacity: 3,
  date: '2027-08-10',
  time: '10:00',
};

const baseEnrollments = [
  { id: 1, eventId: 5, participantId: 1, enrolledAt: '2026-11-20T10:00:00.000Z' },
];

describe('EnrollmentDialog', () => {
  it('excluye de las opciones a los participantes ya inscritos', async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <EnrollmentDialog
        open
        event={event}
        participants={sampleParticipants}
        enrollments={baseEnrollments}
        onClose={jest.fn()}
        onEnroll={jest.fn()}
      />,
      { withData: false },
    );

    await user.click(screen.getByRole('combobox', { name: /Participante/i }));

    expect(screen.getByRole('option', { name: /Mateo Herrera Lozano/i })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: /Patricia Guillén Ortiz/i })).toBeInTheDocument();
    expect(
      screen.queryByRole('option', { name: /Valentina Ríos Campos/i }),
    ).not.toBeInTheDocument();
  });

  it('registra la inscripción del participante seleccionado', async () => {
    const onEnroll = jest.fn().mockResolvedValue({ id: 2 });
    const onClose = jest.fn();
    const user = userEvent.setup();

    renderWithProviders(
      <EnrollmentDialog
        open
        event={event}
        participants={sampleParticipants}
        enrollments={baseEnrollments}
        onClose={onClose}
        onEnroll={onEnroll}
      />,
      { withData: false },
    );

    await user.click(screen.getByRole('combobox', { name: /Participante/i }));
    await user.click(screen.getByRole('option', { name: /Patricia Guillén Ortiz/i }));
    await user.click(screen.getByTestId('enrollment-submit'));

    await waitFor(() => expect(onEnroll).toHaveBeenCalledWith(3));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('bloquea la inscripción cuando el evento está lleno', () => {
    renderWithProviders(
      <EnrollmentDialog
        open
        event={{ ...event, capacity: 1 }}
        participants={sampleParticipants}
        enrollments={baseEnrollments}
        onClose={jest.fn()}
        onEnroll={jest.fn()}
      />,
      { withData: false },
    );

    expect(screen.getByTestId('enrollment-full-alert')).toHaveTextContent(
      /alcanzó su cupo máximo/i,
    );
    expect(screen.getByTestId('enrollment-submit')).toBeDisabled();
  });

  it('muestra el error devuelto por el servicio de inscripciones', async () => {
    const enrollmentError = new Error('Duplicado');
    enrollmentError.userMessage = 'Este participante ya está inscrito en el evento.';
    const onEnroll = jest.fn().mockRejectedValue(enrollmentError);
    const user = userEvent.setup();

    renderWithProviders(
      <EnrollmentDialog
        open
        event={event}
        participants={sampleParticipants}
        enrollments={baseEnrollments}
        onClose={jest.fn()}
        onEnroll={onEnroll}
      />,
      { withData: false },
    );

    await user.click(screen.getByRole('combobox', { name: /Participante/i }));
    await user.click(screen.getByRole('option', { name: /Mateo Herrera Lozano/i }));
    await user.click(screen.getByTestId('enrollment-submit'));

    expect(await screen.findByTestId('enrollment-error')).toHaveTextContent(
      'Este participante ya está inscrito en el evento.',
    );
  });
});
