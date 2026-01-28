const { Preference, client } = require('../config/mercadopago');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

module.exports = {
  async createPreference(req, res) {
    try {
      const { giftId } = req.body;

      const gift = await prisma.gift.findUnique({ where: { id: giftId } });
      
      if (!gift) {
        return res.status(404).json({ error: 'Presente não encontrado' });
      }

      if (gift.status === 'paid') {
        return res.status(400).json({ error: 'Presente já comprado!' });
      }

      const preference = new Preference(client);

      const result = await preference.create({
        body: {
          items: [
            {
              id: gift.id,
              title: `Casamento: ${gift.title}`,
              quantity: 1,
              unit_price: Number(gift.price),
              currency_id: 'BRL',
            },
          ],
          external_reference: gift.id,
          
          // Mantemos as URLs, mas tiramos a obrigatoriedade do retorno automático
          back_urls: {
            success: 'https://casamento-laura-f5ddnx4od-idsleonardos-projects.vercel.app/',
            failure: 'https://casamento-laura-f5ddnx4od-idsleonardos-projects.vercel.app/',
            pending: 'https://casamento-laura-f5ddnx4od-idsleonardos-projects.vercel.app/',
          },
          // REMOVI A LINHA: auto_return: 'approved'
        }
      });

      return res.json({ init_point: result.init_point });

    } catch (error) {
      console.error("Erro MP:", error); // Log mais simples
      return res.status(500).json({ error: 'Erro ao processar pagamento' });
    }
  }
};