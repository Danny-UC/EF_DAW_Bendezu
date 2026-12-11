/// <reference types="cypress" />

describe('Gestión de eventos (E2E)', () => {
  const suffix = Date.now();
  const title = `E2E Evento ${suffix}`;
  const editedTitle = `${title} editado`;
  const futureYear = new Date().getFullYear() + 1;
  const eventDate = `${futureYear}-08-15`;

  beforeEach(() => {
    cy.cleanupE2EData();
    cy.visit('/eventos');
  });

  afterEach(() => {
    cy.cleanupE2EData();
  });

  it('lista, busca y filtra eventos por tipo y fecha', () => {
    cy.contains('h1', 'Eventos').should('be.visible');
    cy.contains('Congreso Internacional de Inteligencia Artificial').should('be.visible');

    cy.get('[data-testid="event-search"]').type('React');
    cy.contains('Taller de React y Aplicaciones SPA').should('be.visible');
    cy.contains('Congreso Internacional de Inteligencia Artificial').should('not.exist');

    cy.get('[data-testid="event-search"]').clear();
    cy.contains('Todos los tipos').should('be.visible');
    cy.get('[role="combobox"]').first().click();
    cy.get('[role="option"]').contains('Taller').click();
    cy.contains('Taller de React y Aplicaciones SPA').should('be.visible');
    cy.contains('Congreso Internacional de Inteligencia Artificial').should('not.exist');

    cy.get('[data-testid="event-clear-filters"]').click();
    cy.setInputValue('[data-testid="event-date-filter"]', '2027-01-14');
    cy.contains('Taller de React y Aplicaciones SPA').should('be.visible');
    cy.contains('Congreso Internacional de Inteligencia Artificial').should('not.exist');

    cy.get('[data-testid="event-clear-filters"]').click();
    cy.get('[data-testid="event-search"]').type('xyz-no-existe');
    cy.contains('No encontramos eventos con esos filtros').should('be.visible');
    cy.get('[data-testid="event-clear-filters"]').click();
    cy.contains('Congreso Internacional de Inteligencia Artificial').should('be.visible');
  });

  it('muestra las validaciones del formulario de evento', () => {
    cy.visit('/eventos/nuevo');
    cy.get('[data-testid="submit-event-form"]').click();

    cy.contains('El título es obligatorio.').should('be.visible');
    cy.contains('La fecha es obligatoria.').should('be.visible');
    cy.contains('El lugar o enlace es obligatorio.').should('be.visible');
    cy.contains('El nombre del ponente es obligatorio.').should('be.visible');
    cy.contains('El cupo máximo es obligatorio.').should('be.visible');
    cy.location('pathname').should('eq', '/eventos/nuevo');
  });

  it('crea, edita, busca y elimina un evento (CRUD completo)', () => {
    cy.visit('/eventos/nuevo');

    cy.get('input[name="title"]').type(title);
    cy.get('input[name="speaker"]').type('Dra. E2E');
    cy.setInputValue('input[name="date"]', eventDate);
    cy.get('input[name="location"]').type('Auditorio de Pruebas E2E');
    cy.get('input[name="capacity"]').clear().type('25');
    cy.get('textarea[name="description"]').type(
      'Evento académico temporal utilizado para validar el flujo completo de creación, edición y eliminación.',
    );
    cy.get('[data-testid="submit-event-form"]').click();

    cy.location('pathname').should('match', /\/eventos\/\d+$/);
    cy.get('[data-testid="app-toast"]').should('contain', 'Evento registrado correctamente.');
    cy.get('h2').contains(title).should('be.visible');

    cy.contains('a', 'Editar').click();
    cy.get('input[name="title"]').clear().type(editedTitle);
    cy.get('[data-testid="submit-event-form"]').click();

    cy.get('[data-testid="app-toast"]').should('contain', 'Evento actualizado correctamente.');
    cy.get('h2').contains(editedTitle).should('be.visible');

    cy.visit('/eventos');
    cy.get('[data-testid="event-search"]').type(editedTitle);
    cy.contains('[data-testid^="event-card-"]', editedTitle).should('be.visible');
    cy.get(`[aria-label="Eliminar evento ${editedTitle}"]`).click();
    cy.get('[data-testid="confirm-dialog-confirm"]').click();

    cy.get('[data-testid="app-toast"]').should('contain', 'Evento eliminado correctamente.');
    cy.contains(editedTitle).should('not.exist');
  });
});
