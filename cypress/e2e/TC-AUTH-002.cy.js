/**
 * TC-AUTH-002 | FS-002 Register | RQ-005, RQ-006
 * Prakondisi: database sudah di-seed. Email baru dibuat unik per eksekusi
 *             (Date.now) agar tes tidak bergantung pada tes lain.
 * Reset     : php artisan migrate:fresh --seed (menghapus akun uji yang terbentuk).
 */
describe('TC-AUTH-002 Registrasi customer', () => {
  const fillForm = (email) => {
    cy.visit('/register');
    cy.get('#name').type('Budi Uji Cypress');
    cy.get('#email').type(email);
    cy.get('#phone').type('081234567890');
    cy.get('#password').type('Passw0rd!Cypress26', { log: false });
    cy.get('#password_confirmation').type('Passw0rd!Cypress26', { log: false });
    cy.get('form[action$="/register"] button[type="submit"]').click();
  };

  it('TC-AUTH-002-1 (RQ-005): pengunjung mendaftar dengan data valid dan masuk ke halaman Dashboard', () => {
    fillForm(`cypress.${Date.now()}@example.com`);
    cy.location('pathname').should('eq', '/dashboard');
    cy.contains('Selamat datang di ZadaraBakery').should('be.visible');
    cy.screenshot('TC-AUTH-002-1');
  });

  it('TC-AUTH-002-2 (RQ-006): pengunjung mendaftar dengan email yang sudah terdaftar melihat pesan "Email sudah terdaftar."', () => {
    fillForm('customer@gmail.com');
    cy.contains('Email sudah terdaftar').should('be.visible');
    cy.location('pathname').should('eq', '/register');
    cy.screenshot('TC-AUTH-002-2');
  });
});
