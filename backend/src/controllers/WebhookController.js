const { Payment, client } = require('../config/mercadopago');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

module.exports = {
  async handle(req, res) {
    const { type, data } = req.body;

    try {
      // O Mercado Pago envia vários tipos de notificação, queremos apenas 'payment'
      if (type === 'payment' || req.body.action === 'payment.created') {
        const paymentId = data?.id || req.body.data?.id;
        
        if (paymentId) {
          const payment = new Payment(client);
          const paymentInfo = await payment.get({ id: paymentId });

          // Se o pagamento foi APROVADO
          if (paymentInfo.status === 'approved') {
            const giftId = paymentInfo.external_reference;

            // Marca o presente como PAGO no banco
            await prisma.gift.update({
              where: { id: giftId },
              data: { 
                status: 'paid',
                paymentId: String(paymentId)
              }
            });
            console.log(`💰 PAGAMENTO CONFIRMADO: Presente ${giftId} foi pago!`);
          }
        }
      }
      
      // Responde OK rápido para o Mercado Pago não ficar reenviando
      return res.status(200).send();
    } catch (error) {
      console.error('Webhook Error:', error);
      // Mesmo com erro interno, responda OK para evitar spam de retry do MP
      return res.status(200).send();
    }
  }
};