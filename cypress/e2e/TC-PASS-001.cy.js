/**
 * TC-PASS-001 | FS-003 Lupa Password | RQ-009, RQ-010, RQ-011, RQ-012
 * Prakondisi: database di-seed; .env memakai MAIL_MAILER=log (email ditulis ke log,
 *             bukan dikirim). Laravel membatasi permintaan reset 1x per 60 detik per akun,
 *             jadi jalankan ulang php artisan migrate:fresh --seed sebelum run ulang.
 * Catatan   : tautan reset asli ada di email, jadi RQ-011/RQ-012 diuji dengan token palsu;
 *             password akun TIDAK berubah.
 */
describe('TC-PASS-001 Lupa password', () => {
  const resetPage = () => cy.visit('/reset-password/token-palsu-cypress?email=customer@gmail.com');

  it('TC-PASS-001-1 (RQ-009): email terdaftar yang meminta reset melihat pesan tautan sudah dikirim', () => {
    cy.visit('/forgot-password');
    cy.get('#email').type('customer@gmail.com');
    cy.get('form[action$="/forgot-password"] button[type="submit"]').click();
    cy.contains('Tautan reset password sudah dikirim ke email Anda.').should('be.visible');
    cy.screenshot('TC-PASS-001-1');
  });

  it('TC-PASS-001-2 (RQ-010): email yang tidak terdaftar melihat pesan "Email tersebut tidak terdaftar di sistem kami."', () => {
    cy.visit('/forgot-password');
    cy.get('#email').type('tidakada.cypress@example.com');
    cy.get('form[action$="/forgot-password"] button[type="submit"]').click();
    cy.contains('Email tersebut tidak terdaftar di sistem kami.').should('be.visible');
    cy.screenshot('TC-PASS-001-2');
  });

  it('TC-PASS-001-3 (RQ-011): tautan reset yang tidak valid atau kedaluwarsa ditolak dengan pesan khusus', () => {
    resetPage();
    cy.get('#password').type('Passw0rd!Cypress26', { log: false });
    cy.get('#password_confirmation').type('Passw0rd!Cypress26', { log: false });
    cy.get('form[action$="/reset-password"] button[type="submit"]').click();
    cy.contains('Tautan reset password tidak valid atau sudah kedaluwarsa.').should('be.visible');
    cy.screenshot('TC-PASS-001-3');
  });

  it('TC-PASS-001-4 (RQ-012): password baru yang terlalu pendek ditolak dan form reset tetap tampil', () => {
    resetPage();
    cy.get('#password').type('abc', { log: false });
    cy.get('#password_confirmation').type('abc', { log: false });
    cy.get('form[action$="/reset-password"] button[type="submit"]').click();
    cy.location('pathname').should('include', '/reset-password/');
    cy.get('ul.text-red-600').should('be.visible');
    cy.screenshot('TC-PASS-001-4');
  });
});
