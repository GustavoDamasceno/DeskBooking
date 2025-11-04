import React, { useState } from 'react';
import { getReports, getUserReportByEmail } from '../services/api';
import { UserReport } from '../types';
import Header from '../components/Header';

interface ReportData {
  perUser: Record<string, number>;
  perDay: Record<string, number>;
}

export default function Reports() {
  const [from, setFrom] = useState('2025-01-01');
  const [to, setTo] = useState('2025-01-31');
  const [data, setData] = useState<ReportData | null>(null);
  const [loading, setLoading] = useState(false);
  
  // Estados para relatório por email
  const [emailSearch, setEmailSearch] = useState('');
  const [userReport, setUserReport] = useState<UserReport | null>(null);
  const [loadingUserReport, setLoadingUserReport] = useState(false);

  async function runReport() {
    setLoading(true);
    try {
      const resp = await getReports(from, to);
      const reservations = resp.data;
      
      // visits per user
      const perUser: Record<string, number> = {};
      reservations.forEach((r: any) => {
        perUser[r.userId] = (perUser[r.userId] || 0) + 1;
      });
      
      // occupancy per day
      const perDay: Record<string, number> = {};
      reservations.forEach((r: any) => {
        perDay[r.date] = (perDay[r.date] || 0) + 1;
      });
      
      setData({ perUser, perDay });
    } catch (error) {
      console.error('Erro ao gerar relatório:', error);
      alert('Erro ao gerar relatório');
    } finally {
      setLoading(false);
    }
  }

  async function searchUserReport() {
    if (!emailSearch.trim()) {
      alert('Por favor, digite um email');
      return;
    }

    setLoadingUserReport(true);
    try {
      const report = await getUserReportByEmail(emailSearch, from, to);
      setUserReport(report);
      
      if (!report) {
        alert('Usuário não encontrado');
      }
    } catch (error) {
      console.error('Erro ao buscar relatório do usuário:', error);
      alert('Erro ao buscar relatório do usuário');
    } finally {
      setLoadingUserReport(false);
    }
  }

  const exportToCSV = () => {
    if (!data) return;

    // Export per user data
    const userCsv = 'Usuário,Visitas\n' + 
      Object.entries(data.perUser)
        .map(([userId, visits]) => `${userId},${visits}`)
        .join('\n');

    // Export per day data
    const dayCsv = 'Data,Ocupação\n' + 
      Object.entries(data.perDay)
        .map(([date, occupancy]) => `${date},${occupancy}`)
        .join('\n');

    // Download files
    const userBlob = new Blob([userCsv], { type: 'text/csv' });
    const dayBlob = new Blob([dayCsv], { type: 'text/csv' });
    
    const userUrl = URL.createObjectURL(userBlob);
    const dayUrl = URL.createObjectURL(dayBlob);
    
    const userLink = document.createElement('a');
    userLink.href = userUrl;
    userLink.download = 'visitas_por_usuario.csv';
    userLink.click();
    
    const dayLink = document.createElement('a');
    dayLink.href = dayUrl;
    dayLink.download = 'ocupacao_por_dia.csv';
    dayLink.click();
    
    URL.revokeObjectURL(userUrl);
    URL.revokeObjectURL(dayUrl);
  };

  const exportUserReportToCSV = () => {
    if (!userReport) return;

    const csv = 'Data,Status,Justificativa\n' + 
      userReport.attendances
        .map(attendance => `${attendance.date},${attendance.status},${attendance.justification || ''}`)
        .join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `relatorio_${userReport.userEmail.replace('@', '_')}.csv`;
    link.click();
    
    URL.revokeObjectURL(url);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Present': return 'bg-green-100 text-green-800';
      case 'Absent': return 'bg-orange-100 text-orange-800';
      case 'NoShow': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'Present': return 'Presente';
      case 'Absent': return 'Ausente';
      case 'NoShow': return 'Não compareceu';
      default: return status;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Relatórios" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Relatório Geral */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Relatório Geral de Ocupação</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Data inicial
                </label>
                <input 
                  type="date" 
                  value={from} 
                  onChange={e => setFrom(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Data final
                </label>
                <input 
                  type="date" 
                  value={to} 
                  onChange={e => setTo(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="flex space-x-4 mb-6">
              <button 
                onClick={runReport}
                disabled={loading}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Gerando...' : 'Gerar Relatório'}
              </button>
              
              {data && (
                <button 
                  onClick={exportToCSV}
                  className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                >
                  Exportar CSV
                </button>
              )}
            </div>

            {data && (
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Visitas por Usuário
                  </h3>
                  <div className="space-y-2">
                    {Object.entries(data.perUser).map(([userId, visits]) => (
                      <div key={userId} className="flex justify-between items-center bg-white p-3 rounded">
                        <span className="font-medium">{userId}</span>
                        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm">
                          {visits} visita(s)
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Ocupação por Dia
                  </h3>
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {Object.entries(data.perDay)
                      .sort(([a], [b]) => a.localeCompare(b))
                      .map(([date, occupancy]) => (
                      <div key={date} className="flex justify-between items-center bg-white p-3 rounded">
                        <span className="font-medium">
                          {new Date(date).toLocaleDateString('pt-BR')}
                        </span>
                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm">
                          {occupancy} desk(s)
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Relatório por Usuário */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Relatório por Usuário</h2>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email do usuário
              </label>
              <div className="flex space-x-2">
                <input 
                  type="email" 
                  value={emailSearch}
                  onChange={e => setEmailSearch(e.target.value)}
                  placeholder="usuario@exemplo.com"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button 
                  onClick={searchUserReport}
                  disabled={loadingUserReport}
                  className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 disabled:opacity-50"
                >
                  {loadingUserReport ? 'Buscando...' : 'Buscar'}
                </button>
              </div>
            </div>

            {userReport && (
              <div className="space-y-4">
                <div className="bg-purple-50 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold text-purple-900 mb-2">
                    {userReport.userName}
                  </h3>
                  <p className="text-sm text-purple-700">{userReport.userEmail}</p>
                </div>

                <div className="flex justify-end">
                  <button 
                    onClick={exportUserReportToCSV}
                    className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                  >
                    Exportar CSV
                  </button>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Histórico de Presença
                  </h3>
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {userReport.attendances
                      .sort((a, b) => a.date.localeCompare(b.date))
                      .map((attendance, index) => (
                      <div key={index} className="bg-white p-3 rounded">
                        <div className="flex justify-between items-start mb-2">
                          <span className="font-medium">
                            {new Date(attendance.date).toLocaleDateString('pt-BR')}
                          </span>
                          <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(attendance.status)}`}>
                            {getStatusText(attendance.status)}
                          </span>
                        </div>
                        {attendance.justification && (
                          <div className="text-sm text-gray-600 mt-1">
                            <strong>Justificativa:</strong> {attendance.justification}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
