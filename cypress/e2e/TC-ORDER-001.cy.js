/**
 * TC-ORDER-001 | FS-006 Update Status Pesanan | RQ-021, RQ-022, RQ-023, RQ-024
 * Prakondisi: database di-seed. Setiap tes membuat pesanan baru lewat UI (customer,
 *             Pickup + bayar di tempat, status awal "Menunggu Pembayaran"), lalu admin
 *             mengelolanya, sehingga tes tidak bergantung pada data tes lain.
 */
describe('TC-ORDER-001 Update status pesanan', () => {
  const openNewOrderAsAdmin = () =>
    cy.createPickupOrder('Croissant Crispy').then((invoice) => cy.adminOpenOrder(invoice));

  it('TC-ORDER-001-1 (RQ-021): admin mengubah status pesanan ke langkah berikutnya dan melihat pesan "Status transaksi berhasil diperbarui!"', () => {
    openNewOrderAsAdmin();
    cy.contains('button', 'Update Status').click();
    cy.contains('Status transaksi berhasil diperbarui!').should('be.visible');
    cy.screenshot('TC-ORDER-001-1');
  });

  it('TC-ORDER-001-2 (RQ-022): admin yang melompati langkah status melihat pesan "tidak sesuai urutan"', () => {
    openNewOrderAsAdmin();
    cy.get('select[name="status"]').select('completed');
    cy.contains('button', 'Update Status').click();
    cy.contains('tidak sesuai urutan').should('be.visible');
    cy.screenshot('TC-ORDER-001-2');
  });

  it('TC-ORDER-001-3 (RQ-023): admin yang membatalkan pesanan tanpa alasan melihat pesan "Alasan pembatalan wajib diisi."', () => {
    openNewOrderAsAdmin();
    cy.get('select[name="status"]').select('cancelled');
    cy.contains('button', 'Update Status').click();
    cy.contains('Alasan pembatalan wajib diisi.').should('be.visible');
    cy.screenshot('TC-ORDER-001-3');
  });

  it('TC-ORDER-001-4 (RQ-023): admin yang membatalkan pesanan dengan alasan melihat alasan tercatat di Riwayat Status', () => {
    openNewOrderAsAdmin();
    cy.get('select[name="status"]').select('cancelled');
    cy.get('textarea[name="cancel_reason"]').should('be.visible').type('Stok bahan habis');
    cy.contains('button', 'Update Status').click();
    cy.contains('Riwayat Status').should('be.visible');
    cy.contains('li', 'alasan: Stok bahan habis').should('be.visible');
    cy.screenshot('TC-ORDER-001-4');
  });

  it('TC-ORDER-001-5 (RQ-024): admin yang mengubah status melihat status baru "Dibayar" tercatat di Riwayat Status', () => {
    openNewOrderAsAdmin();
    cy.contains('button', 'Update Status').click();
    cy.contains('Riwayat Status').should('be.visible');
    cy.contains('li', 'Dibayar').should('be.visible');
    cy.screenshot('TC-ORDER-001-5');
  });
});
