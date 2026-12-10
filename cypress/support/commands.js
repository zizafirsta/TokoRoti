// Akun dari database/seeders/DatabaseSeeder.php
export const CUSTOMER = { email: 'customer@gmail.com', password: 'password123' };
export const ADMIN = { email: 'admin@tokoroti.com', password: 'password123' };

const INVOICE = /INV-\d{8}-[A-F0-9]{6}/;
// PNG 1x1 piksel valid untuk uji unggah foto produk
const PNG_1PX = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';

// Login lewat form UI (menjadi langkah uji yang nyata).
Cypress.Commands.add('loginAs', ({ email, password }) => {
  cy.visit('/login');
  cy.get('#email').type(email);
  cy.get('#password').type(password, { log: false });
  cy.get('form[action$="/login"] button[type="submit"]').click();
});

// Customer membuat pesanan (Pickup + bayar di tempat). Mengembalikan nomor invoice.
Cypress.Commands.add('createPickupOrder', (productName = 'Croissant Crispy') => {
  cy.loginAs(CUSTOMER);
  cy.visit('/');
  cy.contains('h3', productName).closest('div.bg-white').contains('button', '+ Keranjang').click();
  cy.get('[role="dialog"]').should('be.visible');
  cy.contains('button', 'Masukkan ke Keranjang').click();
  cy.contains('Berhasil ditambahkan!').should('be.visible');
  cy.contains('a', 'Lihat Keranjang').click();
  cy.contains('a', 'Lanjut ke Checkout').click();
  cy.get('input[name="fulfillment_type"][value="pickup"]').check();
  cy.get('input[name="payment_method"][value="cash"]').check();
  cy.contains('button', 'Buat Pesanan').click();
  cy.location('pathname').should('match', /^\/checkout\/payment\/\d+$/);
  cy.contains(INVOICE).invoke('text').then((text) => text.match(INVOICE)[0]);
});

// Admin membuka halaman kelola untuk satu invoice (cookie customer dibersihkan dulu).
Cypress.Commands.add('adminOpenOrder', (invoice) => {
  cy.clearCookies();
  cy.loginAs(ADMIN);
  cy.visit('/admin/orders');
  cy.contains('tr', invoice).contains('a', 'Kelola').click();
  cy.location('pathname').should('match', /^\/admin\/orders\/\d+$/);
});

// Admin menambah produk lewat form (foto PNG 1x1 diunggah).
Cypress.Commands.add('adminCreateProduct', (name) => {
  cy.visit('/admin/products/create');
  cy.get('input[name="name"]').type(name);
  cy.get('select[name="category_id"]').select(1);
  cy.get('input[name="price"]').type('15000');
  cy.get('input[name="stock"]').type('10');
  cy.get('textarea[name="description"]').type('Produk uji otomatis Cypress');
  cy.get('input[name="image"]').selectFile(
    { contents: Cypress.Buffer.from(PNG_1PX, 'base64'), fileName: 'roti.png', mimeType: 'image/png' },
    { force: true }
  );
  cy.contains('button', 'Simpan Produk').click();
});

// Admin membuat promo lewat form.
Cypress.Commands.add('adminCreatePromo', ({ code, type = 'percent', value = '10', quota = '50' }) => {
  cy.visit('/admin/promos/create');
  cy.get('input[name="code"]').type(code);
  cy.get('select[name="type"]').select(type);
  cy.get('input[name="value"]').clear().type(value);
  cy.get('input[name="quota"]').type(quota);
  cy.get('input[name="start_date"]').type('2026-12-01');
  cy.get('input[name="end_date"]').type('2027-03-31');
  cy.contains('button', 'Simpan Promo').click();
});
