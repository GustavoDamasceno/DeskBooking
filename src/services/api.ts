import axios from 'axios';
import { Desk, DeskStatus, Reservation, User, UserReport } from '../types';

const api = axios.create({ baseURL: 'http://localhost:4000/api' });

// Função para verificar se uma data é um dia fixo do usuário
function isFixedDayForUser(user: User, date: string): boolean {
  const dayOfWeek = new Date(date).getDay();
  return user.fixedDays.includes(dayOfWeek);
}

// Função para gerar reservas automáticas para dias fixos
async function generateFixedDayReservations(date: string): Promise<void> {
  try {
    const usersResp = await api.get<User[]>('/users');
    const desksResp = await api.get<Desk[]>('/desks');
    const users = usersResp.data;
    const desks = desksResp.data;
    
    // Para cada usuário, gerar reservas para todos os dias fixos do mês
    for (const user of users) {
      const currentDate = new Date(date);
      const year = currentDate.getFullYear();
      const month = currentDate.getMonth();
      
      // Gerar todos os dias do mês
      const daysInMonth = new Date(year, month + 1, 0).getDate();
      
      for (let day = 1; day <= daysInMonth; day++) {
        const checkDate = new Date(year, month, day);
        const dayOfWeek = checkDate.getDay();
        
        // Verificar se é um dia fixo do usuário
        if (user.fixedDays.includes(dayOfWeek)) {
          const dateString = checkDate.toISOString().slice(0, 10);
          
          // Verificar se já existe reserva para este usuário nesta data
          const reservationsResp = await api.get<Reservation[]>('/reservations', { 
            params: { date: dateString, userId: user.id } 
          });
          
          if (reservationsResp.data.length === 0) {
            // Encontrar um desk disponível
            const existingReservationsResp = await api.get<Reservation[]>('/reservations', { 
              params: { date: dateString } 
            });
            const reservedDeskIds = existingReservationsResp.data.map(r => r.deskId);
            const availableDesk = desks.find(d => !reservedDeskIds.includes(d.id));
            
            if (availableDesk) {
              await createReservation(availableDesk.id, dateString, user.id, true);
            }
          }
        }
      }
    }
  } catch (error) {
    console.error('Erro ao gerar reservas automáticas:', error);
  }
}

export async function getDesksWithStatus(date: string) {
  try {
    // busca desks e reservations do dia e monta status localmente
    const [desksResp, resResp, usersResp] = await Promise.all([
      api.get<Desk[]>('/desks'),
      api.get<Reservation[]>('/reservations', { params: { date } }),
      api.get<User[]>('/users')
    ]);

    const desks = desksResp.data;
    const reservations = resResp.data;
    const users = usersResp.data;

    const mapRes = new Map<string, Reservation>();
    reservations.forEach(r => mapRes.set(r.deskId, r));

    const result: DeskStatus[] = desks.map(d => {
      const r = mapRes.get(d.id);
      if (!r) return { ...d, status: 'free' } as DeskStatus;
      
      const user = users.find(u => u.id === r.userId);
      const mine = user?.email === 'dama@example.com'; // simple simulated current user
      
      let status: 'free'|'reserved'|'mine'|'blocked'|'fixed' = 'reserved';
      
      if (mine) {
        status = r.isFixedDay ? 'fixed' : 'mine';
      }
      
      return { 
        ...d, 
        status,
        reservationId: r.id, 
        reservedBy: user ? { id: user.id, name: user.name } : null,
        isFixedDay: r.isFixedDay
      } as DeskStatus;
    });

    return result;
  } catch (error) {
    console.error('Erro ao buscar desks:', error);
    throw error;
  }
}

export function createReservation(deskId: string, date: string, userId = 'u1', isFixedDay = false) {
  return api.post('/reservations', { 
    deskId, 
    date, 
    userId, 
    status: 'Reserved', 
    createdAt: new Date().toISOString(),
    isFixedDay
  });
}

export function updateReservationStatus(reservationId: string, status: 'CheckedIn'|'NoShow', justification?: string) {
  return api.patch(`/reservations/${reservationId}`, { 
    status,
    justification: justification || null
  });
}

export function deleteReservation(id: string) {
  return api.delete(`/reservations/${id}`);
}

// Função para gerar reservas de dias fixos para um período específico
export async function generateFixedDayReservationsForPeriod(startDate: string, endDate: string): Promise<void> {
  try {
    const usersResp = await api.get<User[]>('/users');
    const desksResp = await api.get<Desk[]>('/desks');
    const users = usersResp.data;
    const desks = desksResp.data;
    
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    // Para cada usuário, gerar reservas para todos os dias fixos no período
    for (const user of users) {
      const currentDate = new Date(start);
      
      while (currentDate <= end) {
        const dayOfWeek = currentDate.getDay();
        const dateString = currentDate.toISOString().slice(0, 10);
        
        // Verificar se é um dia fixo do usuário
        if (user.fixedDays.includes(dayOfWeek)) {
          try {
            // Verificar se já existe reserva para este usuário nesta data
            const reservationsResp = await api.get<Reservation[]>('/reservations', { 
              params: { date: dateString, userId: user.id } 
            });
            
            if (reservationsResp.data.length === 0) {
              // Encontrar um desk disponível
              const existingReservationsResp = await api.get<Reservation[]>('/reservations', { 
                params: { date: dateString } 
              });
              const reservedDeskIds = existingReservationsResp.data.map(r => r.deskId);
              const availableDesk = desks.find(d => !reservedDeskIds.includes(d.id));
              
              if (availableDesk) {
                await createReservation(availableDesk.id, dateString, user.id, true);
              }
            }
          } catch (dayError) {
            console.error(`Erro ao processar data ${dateString}:`, dayError);
            // Continuar com a próxima data mesmo se houver erro
          }
        }
        
        currentDate.setDate(currentDate.getDate() + 1);
      }
    }
  } catch (error) {
    console.error('Erro ao gerar reservas automáticas para período:', error);
  }
}

export async function getMyReservations(userId = 'u1') {
  try {
    // Buscar todas as reservas do usuário
    const response = await api.get<Reservation[]>('/reservations', { params: { userId } });
    return response;
  } catch (error) {
    console.error('Erro ao buscar reservas:', error);
    throw error;
  }
}

// Função simplificada para gerar algumas reservas de exemplo
async function generateSampleFixedDayReservations(userId: string): Promise<void> {
  try {
    const usersResp = await api.get<User[]>('/users');
    const desksResp = await api.get<Desk[]>('/desks');
    const user = usersResp.data.find(u => u.id === userId);
    const desks = desksResp.data;
    
    if (!user) return;
    
    const currentDate = new Date();
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    // Gerar apenas algumas reservas para os próximos dias fixos
    for (let i = 0; i < 10; i++) {
      const checkDate = new Date(year, month, currentDate.getDate() + i);
      const dayOfWeek = checkDate.getDay();
      const dateString = checkDate.toISOString().slice(0, 10);
      
      if (user.fixedDays.includes(dayOfWeek)) {
        try {
          // Verificar se já existe reserva
          const existingResp = await api.get<Reservation[]>('/reservations', { 
            params: { date: dateString, userId: userId } 
          });
          
          if (existingResp.data.length === 0) {
            // Encontrar desk disponível
            const reservationsResp = await api.get<Reservation[]>('/reservations', { 
              params: { date: dateString } 
            });
            const reservedDeskIds = reservationsResp.data.map(r => r.deskId);
            const availableDesk = desks.find(d => !reservedDeskIds.includes(d.id));
            
            if (availableDesk) {
              await createReservation(availableDesk.id, dateString, userId, true);
            }
          }
        } catch (dayError) {
          console.error(`Erro ao processar data ${dateString}:`, dayError);
        }
      }
    }
  } catch (error) {
    console.error('Erro ao gerar reservas de exemplo:', error);
  }
}

export function getReports(from: string, to: string) {
  // for mock: compute reports client-side
  return api.get<Reservation[]>('/reservations', { params: { date_gte: from, date_lte: to } });
}

export async function getUserReportByEmail(email: string, from: string, to: string): Promise<UserReport | null> {
  try {
    const [usersResp, reservationsResp] = await Promise.all([
      api.get<User[]>('/users'),
      api.get<Reservation[]>('/reservations', { params: { date_gte: from, date_lte: to } })
    ]);

    const users = usersResp.data;
    const reservations = reservationsResp.data;
    
    const user = users.find(u => u.email === email);
    if (!user) return null;

    const userReservations = reservations.filter(r => r.userId === user.id);
    
    const attendances = userReservations.map(r => ({
      date: r.date,
      status: r.status === 'CheckedIn' ? 'Present' as const : 
              r.status === 'NoShow' ? 'Absent' as const : 'NoShow' as const,
      justification: r.justification
    }));

    return {
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      attendances
    };
  } catch (error) {
    console.error('Erro ao buscar relatório do usuário:', error);
    return null;
  }
}

export default api;
