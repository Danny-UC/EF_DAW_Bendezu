import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import EventCard from '../../components/events/EventCard';
import { renderWithProviders } from '../testUtils';
import { sampleEvents } from '../fixtures';

describe('EventCard', () => {
  const event = sampleEvents[1];

  it('renderiza la información principal y la ocupación del evento', () => {
    renderWithProviders(
      <EventCard event={event} enrolledCount={3} onDelete={jest.fn()} />,
      { withData: false },
    );

    expect(screen.getByText('Taller de React Avanzado')).toBeInTheDocument();
    expect(screen.getByText('Ing. Carlos Méndez')).toBeInTheDocument();
    expect(screen.getByText('Laboratorio A-302')).toBeInTheDocument();
    expect(screen.getByText('Taller')).toBeInTheDocument();
    expect(screen.getByText('3 de 30 inscritos')).toBeInTheDocument();
    expect(screen.getByText('27 cupos disponibles')).toBeInTheDocument();
    expect(screen.getByText('03:30 p. m. · 10 jun 2027')).toBeInTheDocument();
  });

  it('ejecuta onDelete con el evento al pulsar el botón de eliminación', async () => {
    const onDelete = jest.fn();
    const user = userEvent.setup();

    renderWithProviders(
      <EventCard event={event} enrolledCount={3} onDelete={onDelete} />,
      { withData: false },
    );

    await user.click(
      screen.getByRole('button', { name: `Eliminar evento ${event.title}` }),
    );

    expect(onDelete).toHaveBeenCalledWith(event);
  });

  it('enlaza al detalle y a la edición del evento', () => {
    renderWithProviders(
      <EventCard event={event} enrolledCount={3} onDelete={jest.fn()} />,
      { withData: false },
    );

    expect(screen.getByRole('link', { name: event.title })).toHaveAttribute(
      'href',
      '/eventos/2',
    );
    expect(screen.getByRole('link', { name: `Editar evento ${event.title}` })).toHaveAttribute(
      'href',
      '/eventos/2/editar',
    );
    expect(screen.getByRole('link', { name: /Ver detalle/i })).toHaveAttribute(
      'href',
      '/eventos/2',
    );
  });
});
