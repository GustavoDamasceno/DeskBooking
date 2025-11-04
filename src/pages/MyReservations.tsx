import React, { useEffect, useState } from 'react';
import { getMyReservations, deleteReservation } from '../services/api';
import { Reservation } from '../types';
import Header from '../components/Header';

export default function MyReservations() {
  const [list, setList] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReservations = async () => {
      setLoading(true);
      try {
        const response = await getMyReservations();
        setList(response.data);
      } catch (error) {
        console.error('Erro ao carregar reservas:', error);
        alert('Erro ao carregar reservas. Tentando novamente...');
        // Tentar novamente após 2 segundos
        setTimeout(async () => {
          try {
            const response = await getMyReservations();
            setList(response.data);
          } catch (retryError) {
            console.error('Erro na segunda tentativa:', retryError);
            alert('Não foi possível carregar as reservas. Verifique se o servidor está rodando.');
          }
        }, 2000);
      } finally {
        setLoading(false);
      }
    };

    fetchReservations();
  }, []);

  const handleCancel = async (reservationId: string) => {
    if (!confirm('Tem certeza que deseja cancelar esta reserva?')) {
      return;
    }

    try {
      await deleteReservation(reservationId);
      alert('Reserva cancelada com sucesso');
      window.location.reload();
    } catch (error) {
      alert('Erro ao cancelar reserva');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Reserved': return 'bg-yellow-100 text-yellow-800';
      case 'CheckedIn': return 'bg-green-100 text-green-800';
      case 'Cancelled': return 'bg-red-100 text-red-800';
      case 'NoShow': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'Reserved': return 'Reservado';
      case 'CheckedIn': return 'Check-in realizado';
      case 'Cancelled': return 'Cancelado';
      case 'NoShow': return 'Não compareceu';
      default: return status;
    }
  };

  const getDayOfWeek = (date: string) => {
    const days = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
    return days[new Date(date).getDay()];
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Minhas Reservas" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Minhas Reservas</h2>
            <p className="text-sm text-gray-600 mt-1">
              Gerencie suas reservas de desk
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-12">
              <div className="text-gray-500">Carregando...</div>
            </div>
          ) : list.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-500 text-lg">Nenhuma reserva encontrada</div>
              <div className="text-gray-400 text-sm mt-2">
                Faça sua primeira reserva na página da planta
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Data
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Dia da Semana
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Desk
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Tipo
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Criado em
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Ações
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {list.map((reservation) => (
                    <tr key={reservation.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {new Date(reservation.date).toLocaleDateString('pt-BR')}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {getDayOfWeek(reservation.date)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {reservation.deskId}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {reservation.isFixedDay ? (
                          <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-purple-100 text-purple-800">
                            ⭐ Dia Fixo
                          </span>
                        ) : (
                          <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                            Manual
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(reservation.status)}`}>
                          {getStatusText(reservation.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(reservation.createdAt).toLocaleDateString('pt-BR')}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        {reservation.status === 'Reserved' && (
                          <button
                            onClick={() => handleCancel(reservation.id)}
                            className="text-red-600 hover:text-red-900"
                          >
                            Cancelar
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
