/**
 * TC-AUTH-001 | FS-001 Login | RQ-001, RQ-002, RQ-004
 * SUT       : Website Toko Roti (http://localhost:8000)
 * Prakondisi: database sudah di-seed (php artisan migrate:fresh --seed)
 * Data      : customer@gmail.com / admin@tokoroti.com, password: password123
 * Catatan   : tiap tes berdiri sendiri (Cypress membersihkan cookie antar tes).
 */
import { CUSTOMER, ADMIN } from '../support/commands';

describe('TC-AUTH-001 Login dan hak akses', () => {
  it('TC-AUTH-001-1 (RQ-001): customer login dengan kredensial valid masuk ke halaman Dashboard', () => {
    cy.loginAs(CUSTOMER);
    cy.location('pathname').should('eq', '/dashboard');
    cy.contains('Selamat datang di ZadaraBakery').should('be.visible');
    cy.screenshot('TC-AUTH-001-1');
  });

  it('TC-AUTH-001-2 (RQ-001): admin login dengan kredensial valid masuk ke Dashboard Admin', () => {
    cy.loginAs(ADMIN);
    cy.location('pathname').should('eq', '/admin/dashboard');
    cy.contains('Dashboard Admin').should('be.visible');
    cy.screenshot('TC-AUTH-001-2');
  });

  it('TC-AUTH-001-3 (RQ-002): pengguna dengan password salah melihat pesan "Email atau password salah."', () => {
    cy.loginAs({ email: CUSTOMER.email, password: 'salah-total' });
    cy.contains('Email atau password salah.').should('be.visible');
    cy.screenshot('TC-AUTH-001-3');
  });

  it('TC-AUTH-001-4 (RQ-004): pengunjung tanpa login yang membuka /admin/dashboard diarahkan ke halaman Login', () => {
    cy.visit('/admin/dashboard');
    cy.location('pathname').should('eq', '/login');
    cy.screenshot('TC-AUTH-001-4');
  });
});
