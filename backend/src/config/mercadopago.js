const { MercadoPagoConfig, Preference, Payment } = require('mercadopago');

if (!process.env.MP_ACCESS_TOKEN) {
  console.warn("⚠️ AVISO: MP_ACCESS_TOKEN não configurado. Pagamentos falharão.");
}

const client = new MercadoPagoConfig({ 
  accessToken: process.env.MP_ACCESS_TOKEN || 'dummy_token'
});

module.exports = { client, Preference, Payment };