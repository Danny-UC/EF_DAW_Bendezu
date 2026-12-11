import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Route, Routes } from 'react-router-dom';
import MockAdapter from 'axios-mock-adapter';
import ParticipantFormPage from '../../pages/ParticipantFormPage';
import ParticipantsPage from '../../pages/ParticipantsPage';
import apiClient from '../../services/apiClient';
import { renderWithProviders } from '../testUtils';
import {
  sampleEnrollments,
  sampleEvents,
  sampleParticipants,
} from '../fixtures';

let mock;

const renderParticipantFlow = () =>
  renderWithProviders(
    <Routes>
      <Route path="/participantes" element={<ParticipantsPage />} />
      <Route path="/participantes/nuevo" element={<ParticipantFormPage />} />
    </Routes>,
    { route: '/participantes/nuevo' },
  );

describe('Flujo de participantes (integración)', () => {
  beforeEach(() => {
    mock = new MockAdapter(apiClient);
    mock.onGet('/events').reply(200, sampleEvents);
    mock.onGet('/participants').reply(200, sampleParticipants);
    mock.onGet('/enrollments').reply(200, sampleEnrollments);
    mock.onPost('/participants').reply((config) => {
      const payload = JSON.parse(config.data);
      return [201, { id: 9, ...payload }];
    });
  });

  afterEach(() => {
    mock.restore();
  });

  it('registra un participante y lo muestra en el listado', async () => {
    const user = userEvent.setup();
    renderParticipantFlow();

    expect(
      await screen.findByRole('heading', { name: 'Registrar nuevo participante' }),
    ).toBeInTheDocument();

    await user.type(screen.getByLabelText('Nombres'), 'Rosa');
    await user.type(screen.getByLabelText('Apellidos'), 'Delgado Ruiz');
    await user.type(screen.getByLabelText('Código / DNI'), '20259999');
    await user.type(
      screen.getByLabelText('Correo institucional'),
      'rosa.delgado@universidad.edu.pe',
    );
    await user.type(screen.getByLabelText('Carrera profesional'), 'Arquitectura');

    await user.click(screen.getByTestId('submit-participant-form'));

    expect(await screen.findByTestId('app-toast')).toHaveTextContent(
      'Participante registrado correctamente.',
    );
    expect(await screen.findByText('Rosa Delgado Ruiz')).toBeInTheDocument();
    expect(screen.getByText('4 resultados')).toBeInTheDocument();
    expect(mock.history.post).toHaveLength(1);
    expect(JSON.parse(mock.history.post[0].data)).toMatchObject({
      code: '20259999',
      firstName: 'Rosa',
      lastName: 'Delgado Ruiz',
      email: 'rosa.delgado@universidad.edu.pe',
      role: 'estudiante',
      program: 'Arquitectura',
    });
  });

  it('filtra participantes por nombre y por rol', async () => {
    const user = userEvent.setup();
    renderWithProviders(<ParticipantsPage />, { route: '/participantes' });

    await screen.findByText('Valentina Ríos Campos');
    await user.type(screen.getByTestId('participant-search'), 'Patricia');

    await waitFor(
      () => {
        expect(screen.queryByText('Valentina Ríos Campos')).not.toBeInTheDocument();
      },
      { timeout: 2000 },
    );
    expect(screen.getByText('Patricia Guillén Ortiz')).toBeInTheDocument();
    expect(screen.getByText('1 resultado')).toBeInTheDocument();

    await user.clear(screen.getByTestId('participant-search'));
    await waitFor(
      () => {
        expect(screen.getByText('Valentina Ríos Campos')).toBeInTheDocument();
      },
      { timeout: 2000 },
    );

    await user.click(screen.getByRole('combobox', { name: /Rol/i }));
    await user.click(await screen.findByRole('option', { name: 'Docente' }));

    await waitFor(() => {
      expect(screen.queryByText('Valentina Ríos Campos')).not.toBeInTheDocument();
    });
    expect(screen.getByText('Patricia Guillén Ortiz')).toBeInTheDocument();
    expect(screen.getByText('1 resultado')).toBeInTheDocument();
  });
});
