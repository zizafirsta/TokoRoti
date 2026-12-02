// Akun dari database/seeders/DatabaseSeeder.php
export const CUSTOMER = { email: 'customer@gmail.com', password: 'password123' };
export const ADMIN = { email: 'admin@tokoroti.com', password: 'password123' };

// Login lewat form UI (menjadi langkah uji yang nyata).
Cypress.Commands.add('loginAs', ({ email, password }) => {
  cy.visit('/login');
  cy.get('#email').type(email);
  cy.get('#password').type(password, { log: false });
  cy.get('form[action$="/login"] button[type="submit"]').click();
});
