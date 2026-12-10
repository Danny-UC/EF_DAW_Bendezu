/// <reference types="cypress" />

describe('Gestión de participantes e inscripciones (E2E)', () => {
  const suffix = Date.now();
  const firstName = 'E2E';
  const lastName = `Postulante ${suffix}`;
  const fullName = `${firstName} ${lastName}`;
  const code = `9${String(suffix).slice(-7)}`;
  const email = `e2e.ui.${suffix}@universidad.edu.pe`;

  beforeEach(() => {
    cy.cleanupE2EData();
  });

  afterEach(() => {
    cy.cleanupE2EData();
  });

  it('registra un participante y lo inscribe en un evento', () => {
    cy.createEventApi({
      title: `E2E Inscripción ${suffix}`,
      capacity: 2,
    }).then((event) => {
      cy.visit('/participantes/nuevo');

      cy.get('input[name="firstName"]').type(firstName);
      cy.get('input[name="lastName"]').type(lastName);
      cy.get('input[name="code"]').type(code);
      cy.get('input[name="email"]').type(email);
      cy.get('input[name="program"]').type('Ingeniería de Sistemas');
      cy.get('[data-testid="submit-participant-form"]').click();

      cy.get('[data-testid="app-toast"]').should(
        'contain',
        'Participante registrado correctamente.',
      );
      cy.location('pathname').should('eq', '/participantes');
      cy.contains(fullName).should('be.visible');

      cy.visit(`/eventos/${event.id}`);
      cy.get('h2').contains(event.title).should('be.visible');
      cy.get('[data-testid="open-enrollment-dialog"]').click();
      cy.get('[role="dialog"] [role="combobox"]').click();
      cy.get('[role="option"]').contains(fullName).click();
      cy.get('[data-testid="enrollment-submit"]').click();

      cy.get('[data-testid="app-toast"]').should(
        'contain',
        'Inscripción registrada correctamente.',
      );
      cy.get('[data-testid="enrollment-submit"]').should('not.exist');
      cy.contains(fullName).should('be.visible');
      cy.contains('1 de 2 inscritos').should('be.visible');

      // El participante ya inscrito no vuelve a aparecer en el selector.
      cy.get('[data-testid="open-enrollment-dialog"]').click();
      cy.get('[role="dialog"] [role="combobox"]').click();
      cy.get('[role="option"]').contains(fullName).should('not.exist');
      cy.get('body').type('{esc}');
      cy.get('[role="dialog"]').contains('Cancelar').click();
    });
  });

  it('bloquea las inscripciones cuando el evento alcanzó su cupo máximo', () => {
    cy.createParticipantApi({
      firstName: 'E2E',
      lastName: 'CupoLleno',
      email: `e2e.full.${suffix}@universidad.edu.pe`,
    }).then((participant) => {
      cy.createEventApi({
        title: `E2E Lleno ${suffix}`,
        capacity: 1,
      }).then((event) => {
        cy.request({
          method: 'POST',
          url: `${Cypress.expose('apiUrl')}/enrollments`,
          body: {
            eventId: event.id,
            participantId: participant.id,
            enrolledAt: new Date().toISOString(),
          },
        });

        cy.visit(`/eventos/${event.id}`);
        cy.get('h2').contains(event.title).should('be.visible');
        cy.contains('1 de 1 inscritos').should('be.visible');
        cy.get('[data-testid="open-enrollment-dialog"]').should('be.disabled');
        cy.contains('button', 'Cupo completo').should('be.visible');
        cy.contains('E2E CupoLleno').should('be.visible');
      });
    });
  });

  it('valida el formulario de registro de participante', () => {
    cy.visit('/participantes/nuevo');
    cy.get('[data-testid="submit-participant-form"]').click();

    cy.contains('El código o DNI es obligatorio.').should('be.visible');
    cy.contains('Los nombres son obligatorios.').should('be.visible');
    cy.contains('Los apellidos son obligatorios.').should('be.visible');
    cy.contains('El correo institucional es obligatorio.').should('be.visible');
    cy.contains('Indica la carrera o área.').should('be.visible');
    cy.location('pathname').should('eq', '/participantes/nuevo');
  });
});
