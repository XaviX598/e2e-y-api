// Pruebas API - Petstore, usando fixture en cypress/fixtures/pets.json
describe('Pruebas de API - Petstore', () => {
  const baseUrl = Cypress.env('petstoreApi'); // proviene de cypress.config.js
  let petData;

  before(() => {
    // Cargar datos del fixture una vez antes de las pruebas
    cy.fixture('pets').then((p) => {
      petData = p;
    });
  });

  it('Debe crear una nueva mascota', () => {
    cy.request({
      method: 'POST',
      url: `${baseUrl}/pet`,
      body: petData,
      headers: { 'Content-Type': 'application/json' }
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('name', petData.name);
      expect(response.body).to.have.property('status', petData.status);
    });
  });

  it('Debe obtener la mascota creada por ID', () => {
    cy.request({
      method: 'GET',
      url: `${baseUrl}/pet/${petData.id}`
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('id', petData.id);
      expect(response.body).to.have.property('name', petData.name);
    });
  });

  it('Debe actualizar la mascota a estado "sold"', () => {
    const updated = { ...petData, status: 'sold' };
    cy.request({
      method: 'PUT',
      url: `${baseUrl}/pet`,
      body: updated,
      headers: { 'Content-Type': 'application/json' }
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('status', 'sold');
    });
  });

  it('Debe buscar mascotas por estado "sold" y encontrar la creada', () => {
    cy.wait(1000);
    cy.request({
      method: 'GET',
      url: `${baseUrl}/pet/findByStatus?status=sold`
    }).then((response) => {
      expect(response.status).to.eq(200);
      const found = response.body.find(p => p.id === petData.id);
      expect(found).to.not.be.undefined;
    });
  });

  it('Debe eliminar la mascota creada (limpieza)', () => {
    cy.request({
      method: 'DELETE',
      url: `${baseUrl}/pet/${petData.id}`
    }).then((response) => {
      expect(response.status).to.eq(200);
    });
  });
});
