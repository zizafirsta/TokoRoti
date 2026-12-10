/**
 * TC-REPORT-001 | FS-008 Laporan Penjualan | RQ-029, RQ-031
 * Prakondisi: database di-seed (belum ada pesanan). TC-REPORT-001-1 membuat sendiri
 *             satu pesanan dan menandainya Dibayar agar laporan punya data penjualan.
 */
import { ADMIN } from '../support/commands';

describe('TC-REPORT-001 Laporan penjualan', () => {
  it('TC-REPORT-001-1 (RQ-029): admin melihat total penjualan, jumlah order, dan produk terlaris pada laporan', () => {
    cy.createPickupOrder('Croissant Crispy').then((invoice) => {
      cy.adminOpenOrder(invoice);
      cy.contains('button', 'Update Status').click();            // Menunggu Pembayaran -> Dibayar
      cy.contains('Status transaksi berhasil diperbarui!').should('be.visible');
    });
    cy.visit('/admin/reports/sales');
    cy.get('#report-total').should('be.visible').and('contain', 'Rp');
    cy.get('#report-count').invoke('text').then((t) => expect(parseInt(t, 10)).to.be.gte(1));
    cy.contains('Produk Terlaris').should('be.visible');
    cy.screenshot('TC-REPORT-001-1');
  });

  it('TC-REPORT-001-2 (RQ-031): admin yang memilih rentang tanggal tanpa penjualan melihat pesan "Tidak ada data penjualan"', () => {
    cy.loginAs(ADMIN);
    cy.visit('/admin/reports/sales');
    cy.get('input[name="start_date"]').clear().type('2020-01-01');
    cy.get('input[name="end_date"]').clear().type('2020-01-31');
    cy.contains('button', 'Tampilkan').click();
    cy.get('#report-empty').should('be.visible').and('contain', 'Tidak ada data penjualan');
    cy.screenshot('TC-REPORT-001-2');
  });

  it('TC-REPORT-001-3 (validasi tanggal): admin yang mengisi tanggal akhir sebelum tanggal mulai melihat pesan "Tanggal akhir tidak boleh sebelum tanggal mulai."', () => {
    cy.loginAs(ADMIN);
    cy.visit('/admin/reports/sales');
    cy.get('input[name="start_date"]').clear().type('2026-12-10');
    cy.get('input[name="end_date"]').clear().type('2026-12-01');
    cy.contains('button', 'Tampilkan').click();
    cy.contains('Tanggal akhir tidak boleh sebelum tanggal mulai.').should('be.visible');
    cy.screenshot('TC-REPORT-001-3');
  });
});
