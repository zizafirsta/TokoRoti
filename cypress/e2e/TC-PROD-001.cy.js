/**
 * TC-PROD-001 | FS-004 Kelola Produk | RQ-013, RQ-014, RQ-015, RQ-016, RQ-017
 * Prakondisi: database di-seed; login admin. Nama produk uji dibuat unik (Date.now).
 * Catatan   : TC-PROD-001-3 mengubah harga Croissant Crispy menjadi 17000 (idempotent).
 */
import { ADMIN } from '../support/commands';

describe('TC-PROD-001 Kelola produk', () => {
  beforeEach(() => cy.loginAs(ADMIN));

  it('TC-PROD-001-1 (RQ-013): admin menambah produk dengan data valid dan melihat pesan "Produk berhasil ditambahkan!"', () => {
    cy.adminCreateProduct(`Roti Cypress ${Date.now()}`);
    cy.location('pathname').should('eq', '/admin/products');
    cy.contains('Produk berhasil ditambahkan!').should('be.visible');
    cy.screenshot('TC-PROD-001-1');
  });

  it('TC-PROD-001-2 (RQ-014): admin yang mengirim form produk kosong melihat pesan "Nama produk wajib diisi."', () => {
    cy.visit('/admin/products/create');
    // novalidate: lewati validasi HTML agar validasi server (yang diuji) yang bekerja
    cy.get('form[action$="/admin/products"]').invoke('attr', 'novalidate', 'novalidate');
    cy.contains('button', 'Simpan Produk').click();
    cy.contains('Nama produk wajib diisi.').should('be.visible');
    cy.screenshot('TC-PROD-001-2');
  });

  it('TC-PROD-001-3 (RQ-015): admin mengubah harga produk dan melihat pesan "Produk berhasil diperbarui!"', () => {
    cy.visit('/admin/products');
    cy.contains('tr', 'Croissant Crispy').contains('a', 'Edit').click();
    cy.get('input[name="price"]').clear().type('17000');
    cy.contains('button', 'Update Produk').click();
    cy.contains('Produk berhasil diperbarui!').should('be.visible');
    cy.screenshot('TC-PROD-001-3');
  });

  it('TC-PROD-001-4 (RQ-016): admin menghapus produk yang belum pernah dipesan dan melihat pesan "Produk berhasil dihapus!"', () => {
    const name = `Roti Hapus ${Date.now()}`;
    cy.adminCreateProduct(name);
    cy.contains('Produk berhasil ditambahkan!').should('be.visible');
    // confirm() dibuka otomatis diterima oleh Cypress
    cy.contains('tr', name).contains('button', 'Hapus').click();
    cy.contains('Produk berhasil dihapus!').should('be.visible');
    cy.screenshot('TC-PROD-001-4');
  });

  it('TC-PROD-001-5 (RQ-017): produk yang sudah pernah dipesan hanya bisa dinonaktifkan, tombol Hapus tidak tersedia', () => {
    cy.clearCookies(); // beforeEach sudah login admin; keluar dulu agar form login customer tampil
    cy.createPickupOrder('Croissant Crispy');
    cy.clearCookies();
    cy.loginAs(ADMIN);
    cy.visit('/admin/products');
    cy.contains('tr', 'Croissant Crispy').within(() => {
      cy.contains('button', 'Nonaktifkan').should('be.visible');
      cy.contains('button', 'Hapus').should('not.exist');
    });
    cy.screenshot('TC-PROD-001-5');
  });
});
