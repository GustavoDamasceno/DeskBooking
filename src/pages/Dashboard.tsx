import React from 'react';
import Header from '../components/Header';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Dashboard" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card de estatísticas rápidas */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Resumo do Dia
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Desks Disponíveis:</span>
                <span className="font-semibold text-green-600">6</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Desks Reservados:</span>
                <span className="font-semibold text-red-600">3</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Minhas Reservas:</span>
                <span className="font-semibold text-blue-600">1</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Dias Fixos:</span>
                <span className="font-semibold text-purple-600">2</span>
              </div>
            </div>
          </div>

          {/* Card de ações rápidas */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Ações Rápidas
            </h3>
            <div className="space-y-3">
              <button 
                onClick={() => window.location.href = '/map'}
                className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
              >
                Ver Planta
              </button>
              <button 
                onClick={() => window.location.href = '/reservations'}
                className="w-full bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition-colors"
              >
                Minhas Reservas
              </button>
              <button 
                onClick={() => window.location.href = '/reports'}
                className="w-full bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 transition-colors"
              >
                Relatórios
              </button>
            </div>
          </div>

          {/* Card de informações */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Informações
            </h3>
            <div className="space-y-3 text-sm text-gray-600">
              <p>
                <strong>Sistema:</strong> DeskBooking v1.0
              </p>
              <p>
                <strong>Usuário:</strong> Dama (dama@example.com)
              </p>
              <p>
                <strong>Departamento:</strong> Dev
              </p>
              <p>
                <strong>Dias Fixos:</strong> Terça e Sexta
              </p>
              <p>
                <strong>Última atualização:</strong> {new Date().toLocaleDateString('pt-BR')}
              </p>
            </div>
          </div>
        </div>

        {/* Seção de notificações */}
        <div className="mt-8 bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Notificações
          </h3>
          <div className="space-y-3">
            <div className="flex items-center p-3 bg-blue-50 rounded-lg">
              <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
              <span className="text-sm text-blue-800">
                Bem-vindo ao sistema DeskBooking! Seus dias fixos são Terça e Sexta.
              </span>
            </div>
            <div className="flex items-center p-3 bg-purple-50 rounded-lg">
              <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
              <span className="text-sm text-purple-800">
                ⭐ Dias fixos são reservados automaticamente para você.
              </span>
            </div>
            <div className="flex items-center p-3 bg-yellow-50 rounded-lg">
              <div className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></div>
              <span className="text-sm text-yellow-800">
                Lembre-se de fazer check-in quando chegar ao escritório ou registrar ausência com justificativa.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
