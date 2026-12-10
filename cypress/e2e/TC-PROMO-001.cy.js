/**
 * TC-PROMO-001 | FS-007 Kelola Promo | RQ-025, RQ-026, RQ-027, RQ-028
 * Prakondisi: database di-seed (promo HEMAT10 sudah ada); login admin.
 *             Kode promo uji dibuat unik (Date.now) agar tidak bentrok antar-run.
 */
import { ADMIN } from '../support/commands';

describe('TC-PROMO-001 Kelola promo', () => {
  beforeEach(() => cy.loginAs(ADMIN));

  it('TC-PROMO-001-1 (RQ-025): admin membuat promo dengan data valid dan melihat pesan "Promo berhasil dibuat!"', () => {
    cy.adminCreatePromo({ code: `CY${Date.now()}` });
    cy.location('pathname').should('eq', '/admin/promos');
    cy.contains('Promo berhasil dibuat!').should('be.visible');
    cy.screenshot('TC-PROMO-001-1');
  });

  it('TC-PROMO-001-2 (RQ-025): admin yang mengisi nilai promo 0 melihat pesan "Nilai promo harus lebih besar dari 0."', () => {
    cy.adminCreatePromo({ code: `CYNOL${Date.now()}`, value: '0' });
    cy.contains('Nilai promo harus lebih besar dari 0.').should('be.visible');
    cy.screenshot('TC-PROMO-001-2');
  });

  it('TC-PROMO-001-3 (RQ-026): admin yang memakai kode promo yang sudah ada melihat pesan "Kode promo sudah digunakan."', () => {
    cy.adminCreatePromo({ code: 'HEMAT10' });
    cy.contains('Kode promo sudah digunakan').should('be.visible');
    cy.screenshot('TC-PROMO-001-3');
  });

  it('TC-PROMO-001-4 (RQ-027): admin mengubah kuota promo dan melihat pesan "Promo berhasil diperbarui!"', () => {
    cy.visit('/admin/promos');
    cy.contains('tr', 'HEMAT10').contains('a', 'Edit').click();
    cy.get('input[name="quota"]').clear().type('150');
    cy.contains('button', 'Perbarui Promo').click();
    cy.contains('Promo berhasil diperbarui!').should('be.visible');
    cy.screenshot('TC-PROMO-001-4');
  });

  it('TC-PROMO-001-5 (RQ-028): admin menonaktifkan promo aktif dan melihat pesan "berhasil dinonaktifkan"', () => {
    const code = `CYTGL${Date.now()}`;
    cy.adminCreatePromo({ code });
    cy.contains('Promo berhasil dibuat!').should('be.visible');
    cy.contains('tr', code).contains('button', 'Nonaktifkan').click();
    cy.contains(`Promo ${code} berhasil dinonaktifkan.`).should('be.visible');
    cy.screenshot('TC-PROMO-001-5');
  });
});
