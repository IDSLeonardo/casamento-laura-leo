const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

module.exports = {
  // Listar todos os presentes para o site
  async list(req, res) {
    try {
      // Busca todos, ordenando pelos mais baratos primeiro
      const gifts = await prisma.gift.findMany({
        orderBy: { price: 'asc' }
      });
      return res.json(gifts);
    } catch (error) {
      return res.status(500).json({ error: "Erro ao buscar presentes" });
    }
  },

  // Criar um novo presente (Para você usar via código/postman)
  async create(req, res) {
    const { title, price, image, description } = req.body;

    try {
      const gift = await prisma.gift.create({
        data: { 
          title, 
          price: parseFloat(price), 
          image: image || "https://via.placeholder.com/300",
          description
        }
      });
      return res.status(201).json(gift);
    } catch (error) {
      return res.status(500).json({ error: "Erro ao criar presente" });
    }
  }
};