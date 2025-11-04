import React, { useState } from 'react';
import { updateReservationStatus } from '../services/api';

interface CheckInModalProps {
  isOpen: boolean;
  onClose: () => void;
  reservationId: string;
  deskCode: string;
  date: string;
  isFixedDay: boolean;
}

export default function CheckInModal({ 
  isOpen, 
  onClose, 
  reservationId, 
  deskCode, 
  date,
  isFixedDay
}: CheckInModalProps) {
  const [loading, setLoading] = useState(false);
  const [action, setAction] = useState<'checkin' | 'noshow'>('checkin');
  const [justification, setJustification] = useState('');

  const handleSubmit = async () => {
    if (action === 'noshow' && !justification.trim()) {
      alert('Por favor, forneça uma justificativa para a ausência');
      return;
    }

    setLoading(true);
    try {
      await updateReservationStatus(
        reservationId, 
        action === 'checkin' ? 'CheckedIn' : 'NoShow',
        action === 'noshow' ? justification : undefined
      );
      
      const message = action === 'checkin' 
        ? 'Check-in realizado com sucesso!' 
        : 'Ausência registrada com justificativa.';
      
      alert(message);
      onClose();
      window.location.reload();
    } catch (error) {
      alert('Erro ao atualizar status da reserva');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
        <h3 className="text-lg font-semibold mb-4">
          {isFixedDay ? 'Dia Fixo - ' : ''}Desk {deskCode}
        </h3>
        
        <div className="mb-4">
          <p className="text-sm text-gray-600 mb-2">
            Data: {new Date(date).toLocaleDateString('pt-BR')}
          </p>
          {isFixedDay && (
            <p className="text-sm text-blue-600 mb-2">
              ⭐ Este é um dos seus dias fixos no escritório
            </p>
          )}
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            O que você deseja fazer?
          </label>
          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="radio"
                value="checkin"
                checked={action === 'checkin'}
                onChange={(e) => setAction(e.target.value as 'checkin' | 'noshow')}
                className="mr-2"
              />
              <span className="text-sm">Fazer check-in (estou presente)</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                value="noshow"
                checked={action === 'noshow'}
                onChange={(e) => setAction(e.target.value as 'checkin' | 'noshow')}
                className="mr-2"
              />
              <span className="text-sm">Registrar ausência</span>
            </label>
          </div>
        </div>

        {action === 'noshow' && (
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Justificativa para ausência *
            </label>
            <textarea
              value={justification}
              onChange={(e) => setJustification(e.target.value)}
              placeholder="Ex: Reunião externa, consulta médica, trabalho remoto..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
            />
          </div>
        )}

        <div className="flex justify-end space-x-2">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-600 hover:text-gray-800"
          >
            Cancelar
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className={`px-4 py-2 text-white rounded disabled:opacity-50 ${
              action === 'checkin' 
                ? 'bg-green-500 hover:bg-green-600' 
                : 'bg-orange-500 hover:bg-orange-600'
            }`}
          >
            {loading ? 'Processando...' : 
             action === 'checkin' ? 'Fazer Check-in' : 'Registrar Ausência'}
          </button>
        </div>
      </div>
    </div>
  );
}





