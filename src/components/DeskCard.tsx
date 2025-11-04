import React, { useState } from 'react';
import { createReservation, deleteReservation } from '../services/api';
import { DeskStatus } from '../types';
import CheckInModal from './CheckInModal';

interface DeskCardProps {
  desk: DeskStatus;
  date: string;
}

export default function DeskCard({ desk, date }: DeskCardProps) {
  const [loading, setLoading] = useState(false);
  const [showCheckInModal, setShowCheckInModal] = useState(false);

  async function handleReserve() {
    setLoading(true);
    try { 
      await createReservation(desk.id, date); 
      alert('Reservado com sucesso'); 
      window.location.reload(); 
    }
    catch(e) { 
      console.error('Erro ao reservar:', e);
      alert('Erro ao reservar. Tente novamente.'); 
    }
    finally { 
      setLoading(false); 
    }
  }

  async function handleCancel() {
    if (!desk.reservationId) return;
    setLoading(true);
    try { 
      await deleteReservation(desk.reservationId); 
      alert('Cancelado'); 
      window.location.reload(); 
    }
    catch(e) { 
      console.error('Erro ao cancelar:', e);
      alert('Erro ao cancelar. Tente novamente.'); 
    }
    finally { 
      setLoading(false); 
    }
  }

  const getStatusColor = () => {
    switch (desk.status) {
      case 'free': return 'bg-white border-gray-200';
      case 'mine': return 'bg-blue-50 border-blue-300';
      case 'fixed': return 'bg-purple-50 border-purple-300';
      case 'reserved': return 'bg-red-50 border-red-300';
      case 'blocked': return 'bg-gray-100 border-gray-400';
      default: return 'bg-white border-gray-200';
    }
  };

  const getStatusText = () => {
    switch (desk.status) {
      case 'free': return 'Disponível';
      case 'mine': return 'Minha reserva';
      case 'fixed': return 'Dia fixo';
      case 'reserved': return 'Reservado';
      case 'blocked': return 'Bloqueado';
      default: return 'Desconhecido';
    }
  };

  const getStatusIcon = () => {
    switch (desk.status) {
      case 'fixed': return '⭐';
      case 'mine': return '👤';
      case 'reserved': return '🔒';
      case 'free': return '✅';
      default: return '';
    }
  };

  return (
    <>
      <div className={`p-4 rounded-lg shadow-sm border-2 ${getStatusColor()} transition-all hover:shadow-md`}>
        <div className="flex items-center justify-between mb-2">
          <div className="font-bold text-lg">{desk.code}</div>
          <div className="text-lg">{getStatusIcon()}</div>
        </div>
        
        <div className="text-sm text-gray-600 mb-2">
          {desk.isActive ? 'Ativo' : 'Inativo'}
        </div>
        
        <div className="text-xs text-gray-500 mb-3">
          Status: {getStatusText()}
        </div>
        
        {desk.status === 'free' && (
          <button 
            onClick={handleReserve} 
            disabled={loading} 
            className="w-full bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Reservando...' : 'Reservar'}
          </button>
        )}
        
        {(desk.status === 'mine' || desk.status === 'fixed') && (
          <div className="space-y-2">
            <button 
              onClick={() => setShowCheckInModal(true)}
              className="w-full bg-green-500 text-white px-3 py-2 rounded hover:bg-green-600"
            >
              Check-in / Ausência
            </button>
            <button 
              onClick={handleCancel} 
              disabled={loading} 
              className="w-full bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Cancelando...' : 'Cancelar'}
            </button>
          </div>
        )}
        
        {desk.status === 'reserved' && (
          <div className="text-xs text-red-600">
            Reservado por {desk.reservedBy?.name}
          </div>
        )}
      </div>

      <CheckInModal
        isOpen={showCheckInModal}
        onClose={() => setShowCheckInModal(false)}
        reservationId={desk.reservationId || ''}
        deskCode={desk.code}
        date={date}
        isFixedDay={desk.isFixedDay || false}
      />
    </>
  );
}
