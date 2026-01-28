const express = require('express');
const routes = express.Router();

const GiftController = require('./controllers/GiftController');
const CheckoutController = require('./controllers/CheckoutController');
const WebhookController = require('./controllers/WebhookController');

// Rotas de Presentes
routes.get('/gifts', GiftController.list);
routes.post('/gifts', GiftController.create); // Rota para cadastrar (Admin)

// Rotas de Pagamento
routes.post('/checkout', CheckoutController.createPreference);
routes.post('/webhook', WebhookController.handle);

module.exports = routes;