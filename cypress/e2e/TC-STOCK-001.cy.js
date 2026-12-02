/**
 * TC-STOCK-001 | FS-005 Kelola Stok | RQ-020
 * Prakondisi: seeder membuat "Artisan Sourdough" stok 4, batas minimum 5.
 * Catatan   : bila stok produk itu diubah lewat menu admin, jalankan ulang seeder
 *             (php artisan migrate:fresh --seed) sebelum menjalankan tes ini.
 */
import { ADMIN } from '../support/commands';

describe('TC-STOCK-001 Peringatan stok menipis', () => {
  it('TC-STOCK-001-1 (RQ-020): admin yang membuka Dashboard Admin melihat peringatan untuk produk dengan stok di bawah minimum', () => {
    cy.loginAs(ADMIN);
    cy.location('pathname').should('eq', '/admin/dashboard');
    cy.get('#low-stock-warning').should('be.visible').and('contain', 'Artisan Sourdough');
    cy.screenshot('TC-STOCK-001-1');
  });
});
