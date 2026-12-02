/**
 * TC-SHOP-001 | Alur belanja customer (EKSTRA)
 * Peringatan: keranjang & checkout TIDAK ada di daftar RQ-001..RQ-031 proyek ini.
 *             Pakai file ini hanya bila alur tersebut termasuk alur yang disetujui
 *             dosen/asisten; kalau tidak, hapus file ini.
 * Prakondisi: database di-seed; stok Croissant Crispy dan Soft Bun Chocolate cukup.
 */
import { CUSTOMER } from '../support/commands';

// Tambah produk lewat modal "+ Keranjang" di katalog.
const addToCart = (productName) => {
  cy.visit('/');
  cy.contains('h3', productName).closest('div.bg-white').contains('button', '+ Keranjang').click();
  cy.get('[role="dialog"]').should('be.visible');
  cy.contains('button', 'Masukkan ke Keranjang').click();
  cy.contains('Berhasil ditambahkan!').should('be.visible');
};

describe('TC-SHOP-001 Keranjang dan checkout', () => {
  beforeEach(() => cy.loginAs(CUSTOMER));

  it('TC-SHOP-001-1: customer menambahkan Croissant Crispy ke keranjang dan produk tampil di halaman Keranjang', () => {
    addToCart('Croissant Crispy');
    cy.contains('a', 'Lihat Keranjang').click();
    cy.location('pathname').should('eq', '/cart');
    cy.contains('Croissant Crispy').should('be.visible');
    cy.screenshot('TC-SHOP-001-1');
  });

  it('TC-SHOP-001-2: customer checkout dengan Pickup dan bayar di tempat melihat halaman "Pesanan Dibuat!"', () => {
    addToCart('Soft Bun Chocolate');
    cy.contains('a', 'Lihat Keranjang').click();
    cy.contains('a', 'Lanjut ke Checkout').click();
    cy.location('pathname').should('eq', '/checkout');
    cy.get('input[name="fulfillment_type"][value="pickup"]').check();
    cy.get('input[name="payment_method"][value="cash"]').check();
    cy.contains('button', 'Buat Pesanan').click();
    cy.location('pathname').should('match', /^\/checkout\/payment\/\d+$/);
    cy.contains('Pesanan Dibuat!').should('be.visible');
    cy.contains(/INV-\d{8}-[A-F0-9]{6}/).should('be.visible');
    cy.screenshot('TC-SHOP-001-2');
  });
});
