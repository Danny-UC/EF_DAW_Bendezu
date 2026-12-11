import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Route, Routes } from 'react-router-dom';
import MockAdapter from 'axios-mock-adapter';
import EventDetailPage from '../../pages/EventDetailPage';
import apiClient from '../../services/apiClient';
import { renderWithProviders } from '../testUtils';
import {
  sampleEnrollments,
  sampleEvents,
  sampleParticipants,
} from '../fixtures';

let mock;

const renderDetail = (route = '/eventos/2') =>
  renderWithProviders(
    <Routes>
      <Route path="/eventos/:id" element={<EventDetailPage />} />
    </Routes>,
    { route },
  );

describe('EventDetailPage (integración)', () => {
  beforeEach(() => {
    mock = new MockAdapter(apiClient);
    mock.onGet('/events').reply(200, sampleEvents);
    mock.onGet('/participants').reply(200, sampleParticipants);
    mock.onGet('/enrollments').reply(200, sampleEnrollments);
    mock.onPost('/enrollments').reply((config) => {
      const payload = JSON.parse(config.data);
      return [201, { id: 3, ...payload }];
    });
  });

  afterEach(() => {
    mock.restore();
  });

  it('muestra el detalle del evento y su lista de inscritos', async () => {
    renderDetail();

    expect(await screen.findByText('Taller de React Avanzado')).toBeInTheDocument();
    expect(screen.getByText('Ing. Carlos Méndez')).toBeInTheDocument();
    expect(screen.getByText('Laboratorio A-302')).toBeInTheDocument();
    expect(screen.getByText('Mateo Herrera Lozano')).toBeInTheDocument();
    expect(screen.getByText('1 de 30 inscritos')).toBeInTheDocument();
    expect(screen.getByTestId('open-enrollment-dialog')).toBeEnabled();
  });

  it('inscribe un participante, actualiza la lista y notifica el éxito', async () => {
    const user = userEvent.setup();
    renderDetail();
    await screen.findByText('Taller de React Avanzado');

    await user.click(screen.getByTestId('open-enrollment-dialog'));
    await user.click(screen.getByRole('combobox', { name: /Participante/i }));
    await user.click(
      await screen.findByRole('option', { name: /Valentina Ríos Campos/i }),
    );
    await user.click(screen.getByTestId('enrollment-submit'));

    await waitFor(() => {
      expect(mock.history.post).toHaveLength(1);
    });
    expect(JSON.parse(mock.history.post[0].data)).toMatchObject({
      eventId: 2,
      participantId: 1,
    });
    expect(await screen.findByTestId('app-toast')).toHaveTextContent(
      'Inscripción registrada correctamente.',
    );
    await waitFor(() => {
      expect(screen.getByText('Valentina Ríos Campos')).toBeInTheDocument();
    });
    await waitFor(() => {
      expect(screen.queryByTestId('enrollment-submit')).not.toBeInTheDocument();
    });
    expect(screen.getByText('2 de 30 inscritos')).toBeInTheDocument();
  });

  it('elimina una inscripción existente tras confirmar', async () => {
    mock.onDelete('/enrollments/2').reply(200, {});
    const user = userEvent.setup();
    renderDetail();
    await screen.findByText('Mateo Herrera Lozano');

    await user.click(
      screen.getByRole('button', {
        name: 'Eliminar inscripción de Mateo Herrera Lozano',
      }),
    );
    await user.click(screen.getByTestId('confirm-dialog-confirm'));

    await waitFor(() => {
      expect(screen.queryByText('Mateo Herrera Lozano')).not.toBeInTheDocument();
    });
    expect(screen.getByText('Aún no hay participantes inscritos')).toBeInTheDocument();
    expect(mock.history.delete[0].url).toBe('/enrollments/2');
    expect(await screen.findByTestId('app-toast')).toHaveTextContent(
      'Inscripción eliminada correctamente.',
    );
  });

  it('muestra un estado vacío cuando el evento no existe', async () => {
    mock.resetHandlers();
    mock.onGet('/events').reply(200, []);
    mock.onGet('/participants').reply(200, sampleParticipants);
    mock.onGet('/enrollments').reply(200, []);

    renderDetail('/eventos/999');

    expect(await screen.findByText('Evento no encontrado')).toBeInTheDocument();
  });
});
