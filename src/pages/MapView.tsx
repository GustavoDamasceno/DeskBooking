import React, { useEffect, useState } from 'react';
import { getDesksWithStatus } from '../services/api';
import { DeskStatus } from '../types';
import DeskGrid from '../components/DeskGrid';
import Header from '../components/Header';

export default function MapView() {
  const [date, setDate] = useState<string>(new Date().toISOString().slice(0, 10));
  const [desks, setDesks] = useState<DeskStatus[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDesks = async () => {
      setLoading(true);
      try {
        const desksData = await getDesksWithStatus(date);
        setDesks(desksData);
      } catch (error) {
        console.error('Erro ao carregar desks:', error);
        alert('Erro ao carregar dados da planta. Verifique se o servidor está rodando.');
        // Tentar novamente após 3 segundos
        setTimeout(async () => {
          try {
            const desksData = await getDesksWithStatus(date);
            setDesks(desksData);
          } catch (retryError) {
            console.error('Erro na segunda tentativa:', retryError);
            alert('Não foi possível carregar a planta. Verifique se o mock API está rodando na porta 4000.');
          }
        }, 3000);
      } finally {
        setLoading(false);
      }
    };

    fetchDesks();
  }, [date]);

  const getStats = () => {
    const total = desks.length;
    const free = desks.filter(d => d.status === 'free').length;
    const reserved = desks.filter(d => d.status === 'reserved').length;
    const mine = desks.filter(d => d.status === 'mine').length;
    const fixed = desks.filter(d => d.status === 'fixed').length;
    
    return { total, free, reserved, mine, fixed };
  };

  const stats = getStats();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Planta do Escritório" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 sm:mb-0">
              Planta — {new Date(date).toLocaleDateString('pt-BR')}
            </h2>
            <input 
              type="date" 
              value={date} 
              onChange={e => setDate(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Estatísticas */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mb-6">
            <div className="bg-gray-100 p-3 rounded-lg text-center">
              <div className="text-2xl font-bold text-gray-700">{stats.total}</div>
              <div className="text-sm text-gray-600">Total</div>
            </div>
            <div className="bg-green-100 p-3 rounded-lg text-center">
              <div className="text-2xl font-bold text-green-700">{stats.free}</div>
              <div className="text-sm text-green-600">Disponíveis</div>
            </div>
            <div className="bg-red-100 p-3 rounded-lg text-center">
              <div className="text-2xl font-bold text-red-700">{stats.reserved}</div>
              <div className="text-sm text-red-600">Reservados</div>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg text-center">
              <div className="text-2xl font-bold text-blue-700">{stats.mine}</div>
              <div className="text-sm text-blue-600">Minhas</div>
            </div>
            <div className="bg-purple-100 p-3 rounded-lg text-center">
              <div className="text-2xl font-bold text-purple-700">{stats.fixed}</div>
              <div className="text-sm text-purple-600">Dias Fixos</div>
            </div>
          </div>

          {/* Grid de desks */}
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <div className="text-gray-500">Carregando...</div>
            </div>
          ) : (
            <DeskGrid desks={desks} date={date} />
          )}
        </div>
      </div>
    </div>
  );
}
