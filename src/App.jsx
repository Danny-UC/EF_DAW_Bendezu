import { Route, Routes } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import DashboardPage from './pages/DashboardPage';
import EventsPage from './pages/EventsPage';
import EventFormPage from './pages/EventFormPage';
import EventDetailPage from './pages/EventDetailPage';
import ParticipantsPage from './pages/ParticipantsPage';
import ParticipantFormPage from './pages/ParticipantFormPage';
import NotFoundPage from './pages/NotFoundPage';

/**
 * Rutas de la SPA. Todas las vistas comparten el layout con navegación
 * lateral y se renderizan dentro del <Outlet /> de AppLayout.
 */
const App = () => (
  <Routes>
    <Route element={<AppLayout />}>
      <Route index element={<DashboardPage />} />
      <Route path="eventos" element={<EventsPage />} />
      <Route path="eventos/nuevo" element={<EventFormPage />} />
      <Route path="eventos/:id" element={<EventDetailPage />} />
      <Route path="eventos/:id/editar" element={<EventFormPage />} />
      <Route path="participantes" element={<ParticipantsPage />} />
      <Route path="participantes/nuevo" element={<ParticipantFormPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>
);

export default App;
