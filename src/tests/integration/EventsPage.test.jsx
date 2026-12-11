import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import MockAdapter from 'axios-mock-adapter';
import EventsPage from '../../pages/EventsPage';
import apiClient from '../../services/apiClient';
import { renderWithProviders } from '../testUtils';
import {
  sampleEnrollments,
  sampleEvents,
  sampleParticipants,
} from '../fixtures';

let mock;

const mockSuccessfulData = () => {
  mock.onGet('/events').reply(200, sampleEvents);
  mock.onGet('/participants').reply(200, sampleParticipants);
  mock.onGet('/enrollments').reply(200, sampleEnrollments);
};

describe('EventsPage (integración)', () => {
  beforeEach(() => {
    mock = new MockAdapter(apiClient);
    mockSuccessfulData();
  });

  afterEach(() => {
    mock.restore();
  });

  it('carga y muestra los eventos obtenidos del API', async () => {
    renderWithProviders(<EventsPage />, { route: '/eventos' });

    expect(
      await screen.findByText('Congreso de Innovación Educativa'),
    ).toBeInTheDocument();
    expect(screen.getByText('Taller de React Avanzado')).toBeInTheDocument();
    expect(screen.getByText('Seminario de Investigación Científica')).toBeInTheDocument();
    expect(screen.getByText('3 resultados')).toBeInTheDocument();
    expect(mock.history.get.filter((request) => request.url === '/events')).toHaveLength(1);
  });

  it('filtra por búsqueda y muestra el estado vacío cuando no hay coincidencias', async () => {
    const user = userEvent.setup();
    renderWithProviders(<EventsPage />, { route: '/eventos' });

    await screen.findByText('Congreso de Innovación Educativa');
    const searchInput = screen.getByTestId('event-search');

    await user.type(searchInput, 'React');
    await waitFor(
      () => {
        expect(screen.queryByText('Congreso de Innovación Educativa')).not.toBeInTheDocument();
      },
      { timeout: 2000 },
    );
    expect(screen.getByText('Taller de React Avanzado')).toBeInTheDocument();

    await user.type(searchInput, 'xyz');
    expect(
      await screen.findByText('No encontramos eventos con esos filtros'),
    ).toBeInTheDocument();
  });

  it('filtra por tipo de evento', async () => {
    const user = userEvent.setup();
    renderWithProviders(<EventsPage />, { route: '/eventos' });

    await screen.findByText('Congreso de Innovación Educativa');
    await user.click(screen.getByRole('combobox', { name: /Tipo de evento/i }));
    await user.click(await screen.findByRole('option', { name: 'Taller' }));

    await waitFor(() => {
      expect(screen.queryByText('Congreso de Innovación Educativa')).not.toBeInTheDocument();
    });
    expect(screen.getByText('Taller de React Avanzado')).toBeInTheDocument();
  });

  it('elimina un evento después de la confirmación y actualiza el listado', async () => {
    mock.onDelete('/enrollments/1').reply(200, {});
    mock.onDelete('/events/1').reply(200, {});
    const user = userEvent.setup();

    renderWithProviders(<EventsPage />, { route: '/eventos' });
    await screen.findByText('Congreso de Innovación Educativa');

    await user.click(
      screen.getByRole('button', {
        name: 'Eliminar evento Congreso de Innovación Educativa',
      }),
    );

    expect(
      await screen.findByRole('heading', { name: 'Eliminar evento' }),
    ).toBeInTheDocument();
    await user.click(screen.getByTestId('confirm-dialog-confirm'));

    await waitFor(() => {
      expect(screen.queryByText('Congreso de Innovación Educativa')).not.toBeInTheDocument();
    });
    expect(await screen.findByTestId('app-toast')).toHaveTextContent(
      'Evento eliminado correctamente.',
    );
    expect(mock.history.delete.map((request) => request.url)).toEqual(
      expect.arrayContaining(['/enrollments/1', '/events/1']),
    );
    expect(screen.getByText('2 resultados')).toBeInTheDocument();
  });

  it('muestra el estado vacío cuando el API no tiene eventos', async () => {
    mock.resetHandlers();
    mock.onGet('/events').reply(200, []);
    mock.onGet('/participants').reply(200, []);
    mock.onGet('/enrollments').reply(200, []);

    renderWithProviders(<EventsPage />, { route: '/eventos' });

    expect(
      await screen.findByText('Aún no hay eventos registrados'),
    ).toBeInTheDocument();
    expect(screen.getByTestId('empty-state')).toBeInTheDocument();
  });
});
