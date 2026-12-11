/**
 * Comandos auxiliares para las pruebas funcionales.
 * La URL del backend se toma de `cypress.config.js` (env.apiUrl = http://localhost:3001).
 */

const api = () => Cypress.expose('apiUrl');

const futureDate = (days = 90) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
};

Cypress.Commands.add('createEventApi', (overrides = {}) => {
  const event = {
    title: `E2E Evento ${Date.now()}`,
    type: 'taller',
    date: futureDate(90),
    time: '10:00',
    location: 'Laboratorio E2E',
    modality: 'presencial',
    speaker: 'Docente E2E',
    capacity: 20,
    description:
      'Evento temporal creado para las pruebas funcionales automatizadas con Cypress.',
    createdAt: new Date().toISOString(),
    ...overrides,
  };

  return cy
    .request({
      method: 'POST',
      url: `${api()}/events`,
      body: event,
    })
    .then((response) => response.body);
});

Cypress.Commands.add('createParticipantApi', (overrides = {}) => {
  const suffix = Date.now();
  const participant = {
    code: `9${String(suffix).slice(-7)}`,
    firstName: 'E2E',
    lastName: 'Participante',
    email: `e2e.${suffix}@universidad.edu.pe`,
    role: 'estudiante',
    program: 'Ingeniería de Sistemas',
    createdAt: new Date().toISOString(),
    ...overrides,
  };

  return cy
    .request({
      method: 'POST',
      url: `${api()}/participants`,
      body: participant,
    })
    .then((response) => response.body);
});

Cypress.Commands.add('setInputValue', (selector, value) => {
  cy.get(selector).then(($input) => {
    const element = $input[0];
    const prototype =
      element.tagName === 'TEXTAREA'
        ? window.HTMLTextAreaElement.prototype
        : window.HTMLInputElement.prototype;
    const nativeSetter = Object.getOwnPropertyDescriptor(prototype, 'value').set;
    nativeSetter.call(element, value);
    element.dispatchEvent(new Event('input', { bubbles: true }));
    element.dispatchEvent(new Event('change', { bubbles: true }));
  });
});

Cypress.Commands.add('cleanupE2EData', () => {
  cy.request({ method: 'GET', url: `${api()}/events`, failOnStatusCode: false }).then(
    ({ body: events }) => {
      const e2eEvents = events.filter(
        (event) => typeof event.title === 'string' && event.title.startsWith('E2E '),
      );

      e2eEvents.forEach((event) => {
        cy.request({
          method: 'GET',
          url: `${api()}/enrollments?eventId=${event.id}`,
          failOnStatusCode: false,
        }).then(({ body: enrollments }) => {
          enrollments.forEach((enrollment) => {
            cy.request({
              method: 'DELETE',
              url: `${api()}/enrollments/${enrollment.id}`,
              failOnStatusCode: false,
            });
          });
          cy.request({
            method: 'DELETE',
            url: `${api()}/events/${event.id}`,
            failOnStatusCode: false,
          });
        });
      });
    },
  );

  cy.request({
    method: 'GET',
    url: `${api()}/participants`,
    failOnStatusCode: false,
  }).then(({ body: participants }) => {
    participants
      .filter(
        (participant) =>
          typeof participant.email === 'string' &&
          participant.email.startsWith('e2e.'),
      )
      .forEach((participant) => {
        cy.request({
          method: 'DELETE',
          url: `${api()}/participants/${participant.id}`,
          failOnStatusCode: false,
        });
      });
  });
});
