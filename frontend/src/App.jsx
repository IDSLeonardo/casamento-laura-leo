import { useEffect, useState } from 'react';
import api from './services/api';

function App() {
  const [gifts, setGifts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadGifts();
  }, []);

  async function loadGifts() {
    try {
      const response = await api.get('/gifts');
      setGifts(response.data);
    } catch (error) {
      console.error("Erro ao buscar presentes:", error);
      // Se der erro, mostraremos uma lista vazia, mas o ideal seria um aviso visual
    }
  }

  async function handleGift(giftId) {
    setLoading(true);
    try {
      // Cria a preferência de pagamento no backend
      const response = await api.post('/checkout', { giftId });
      
      // Redireciona para o Mercado Pago
      if (response.data.init_point) {
        window.location.href = response.data.init_point;
      }
    } catch (error) {
      alert("Não foi possível processar este presente. Talvez já tenha sido comprado!");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen py-12 px-4 bg-wedding-cream">
      <header className="text-center mb-16">
        <h1 className="text-5xl font-serif text-wedding-gold mb-4">Laura & Leonardo</h1>
        <p className="text-gray-600 text-lg uppercase tracking-widest">Lista de Presentes</p>
      </header>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {gifts.map((gift) => (
          <div key={gift.id} className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition-all">
            <div className="h-56 overflow-hidden relative">
              <img 
                src={gift.image} 
                alt={gift.title} 
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" 
              />
              {gift.status === 'paid' && (
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                  <span className="bg-wedding-gold text-white px-4 py-2 rounded-full font-bold">JÁ COMPRADO ❤️</span>
                </div>
              )}
            </div>
            
            <div className="p-6 text-center">
              <h3 className="text-2xl font-serif mb-2 text-gray-800">{gift.title}</h3>
              <p className="text-gray-500 text-sm mb-4 min-h-[40px]">{gift.description}</p>
              
              <div className="mb-6">
                <span className="text-3xl font-bold text-wedding-gold">
                  {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(gift.price)}
                </span>
              </div>

              <button 
                onClick={() => handleGift(gift.id)}
                disabled={gift.status === 'paid' || loading}
                className={`w-full py-3 rounded-lg font-semibold transition-all shadow-md
                  ${gift.status === 'paid' 
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                    : 'bg-wedding-gold text-white hover:bg-yellow-600'
                  }`}
              >
                {loading ? 'Processando...' : (gift.status === 'paid' ? 'Obrigado!' : 'Presentear')}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;