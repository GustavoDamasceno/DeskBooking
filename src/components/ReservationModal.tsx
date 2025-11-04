import React, { useState } from 'react';
import { createReservation } from '../services/api';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  deskId: string;
  deskCode: string;
  date: string;
}

export default function ReservationModal({ 
  isOpen, 
  onClose, 
  deskId, 
  deskCode, 
  date 
}: ReservationModalProps) {
  const [loading, setLoading] = useState(false);
  const [selectedDates, setSelectedDates] = useState<string[]>([]);

  const handleDateToggle = (dateToToggle: string) => {
    setSelectedDates(prev => 
      prev.includes(dateToToggle) 
        ? prev.filter(d => d !== dateToToggle)
        : [...prev, dateToToggle]
    );
  };

  const handleSubmit = async () => {
    if (selectedDates.length === 0) {
      alert('Selecione pelo menos uma data');
      return;
    }

    setLoading(true);
    try {
      for (const selectedDate of selectedDates) {
        await createReservation(deskId, selectedDate);
      }
      alert(`Reservado com sucesso para ${selectedDates.length} dia(s)`);
      onClose();
      window.location.reload();
    } catch (e) {
      alert('Erro ao fazer reservas');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  // Gerar próximos 7 dias para seleção
  const generateNextDays = () => {
    const days = [];
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      days.push(date.toISOString().slice(0, 10));
    }
    return days;
  };

  const availableDates = generateNextDays();

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
        <h3 className="text-lg font-semibold mb-4">
          Reservar Desk {deskCode}
        </h3>
        
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Selecione as datas:
          </label>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {availableDates.map((availableDate) => (
              <label key={availableDate} className="flex items-center">
                <input
                  type="checkbox"
                  checked={selectedDates.includes(availableDate)}
                  onChange={() => handleDateToggle(availableDate)}
                  className="mr-2"
                />
                <span className="text-sm">{availableDate}</span>
              </label>
            ))}
          </div>
        </div>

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
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
          >
            {loading ? 'Reservando...' : 'Reservar'}
          </button>
        </div>
      </div>
    </div>
  );
}




