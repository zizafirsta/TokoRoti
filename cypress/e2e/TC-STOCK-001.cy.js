/**
 * TC-STOCK-001 | FS-005 Kelola Stok | RQ-020
 * Prakondisi: seeder membuat "Artisan Sourdough" stok 4, batas minimum 5.
 * Catatan   : bila stok produk itu diubah lewat menu admin, jalankan ulang seeder
 *             (php artisan migrate:fresh --seed) sebelum menjalankan tes ini.
 */
import { ADMIN } from '../support/commands';

describe('TC-STOCK-001 Kelola stok', () => {
  it('TC-STOCK-001-1 (RQ-020): admin yang membuka Dashboard Admin melihat peringatan untuk produk dengan stok di bawah minimum', () => {
    cy.loginAs(ADMIN);
    cy.location('pathname').should('eq', '/admin/dashboard');
    cy.get('#low-stock-warning').should('be.visible').and('contain', 'Artisan Sourdough');
    cy.screenshot('TC-STOCK-001-1');
  });

  it('TC-STOCK-001-2 (RQ-018): admin yang menambah stok produk dengan alasan melihat alasan tercatat di Riwayat Penyesuaian Stok', () => {
    cy.loginAs(ADMIN);
    cy.visit('/admin/stock');
    cy.contains('tr', 'Soft Bun Chocolate').within(() => {
      cy.get('select[name="type"]').select('add');
      cy.get('input[name="quantity"]').type('5');
      cy.get('input[name="reason"]').type('Restok Cypress');
      cy.contains('button', 'Simpan').click();
    });
    cy.contains('berhasil').should('be.visible');
    cy.contains('td', 'Restok Cypress').should('be.visible');
    cy.screenshot('TC-STOCK-001-2');
  });
});
