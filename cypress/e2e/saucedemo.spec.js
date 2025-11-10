// Pruebas E2E en Saucedemo — flujo completo: login, agregar 2 productos, checkout y verificación
describe('Pruebas E2E en Saucedemo', () => {

  beforeEach(() => {
    // Cargar datos del fixture 'users'
    cy.fixture('users').as('user');
  });

  it('Debe iniciar sesión, agregar 2 productos y completar la compra', function () {
    // 1. Visitar la aplicación (baseUrl definido en cypress.config.js)
    cy.visit('/');

    // 2. Login con credenciales del fixture
    cy.get('#user-name').type(this.user.username);
    cy.get('#password').type(this.user.password);
    cy.get('#login-button').click();

    // 3. Validar que el login fue exitoso (URL de inventario)
    cy.url().should('include', '/inventory.html');

    // 4. Agregar dos productos distintos al carrito (primer y segundo item)
    cy.get('.inventory_item').should('have.length.greaterThan', 1);
    cy.get('.inventory_item').eq(0).find('button').click();
    cy.get('.inventory_item').eq(1).find('button').click();

    // 5. Abrir carrito y verificar que haya 2 items
    cy.get('.shopping_cart_link').click();
    cy.url().should('include', '/cart.html');
    cy.get('.cart_item').should('have.length', 2);

    // 6. Iniciar checkout
    cy.get('[data-test="checkout"]').click();
    cy.url().should('include', '/checkout-step-one.html');

    // 7. Completar el formulario de envío con datos del fixture
    cy.get('[data-test="firstName"]').type(this.user.firstName);
    cy.get('[data-test="lastName"]').type(this.user.lastName);
    cy.get('[data-test="postalCode"]').type(this.user.postalCode);
    cy.get('[data-test="continue"]').click();

    // 8. Finalizar compra y verificar confirmación
    cy.url().should('include', '/checkout-step-two.html');
    cy.get('[data-test="finish"]').click();
    cy.url().should('include', '/checkout-complete.html');
    cy.contains('Thank you for your order!').should('be.visible');
  });
});
