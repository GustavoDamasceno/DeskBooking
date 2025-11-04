# DeskBooking - Sistema de Reserva de Desks

Sistema web PWA para reserva de cadeiras/desks por dia. Desenvolvido com React + TypeScript + Vite + Tailwind CSS.

## 🚀 Funcionalidades

- **Visualização da Planta**: Ver disponibilidade de desks em tempo real
- **Reserva de Desks**: Reservar múltiplos dias com recorrência simples
- **Dias Fixos**: Sistema automático de reservas para dias fixos da semana
- **Check-in/Ausência**: Marcar presença ou registrar ausência com justificativa
- **Gestão de Reservas**: Cancelar reservas e ver histórico
- **Relatórios Avançados**: Ocupação por dia, visitas por pessoa e relatório individual por email
- **Interface Responsiva**: Funciona em desktop e mobile

## 📋 Pré-requisitos

- Node.js >= 18
- npm ou yarn

## 🛠️ Instalação e Execução

### 1. Instalar dependências
```bash
npm install
```

### 2. Executar o Mock API
Em um terminal separado, execute:
```bash
npm run mock
```
O mock API estará disponível em: http://localhost:4000

### 3. Executar o aplicativo
Em outro terminal, execute:
```bash
npm run dev
```
O aplicativo estará disponível em: http://localhost:5173

### 4. Build para produção
```bash
npm run build
```

## 📁 Estrutura do Projeto

```
DeskBooking/
├── mock/
│   ├── db.json          # Dados mock da API
│   └── routes.json      # Configuração de rotas
├── public/
│   └── index.html       # HTML principal
├── src/
│   ├── components/      # Componentes reutilizáveis
│   │   ├── DeskCard.tsx
│   │   ├── DeskGrid.tsx
│   │   ├── Header.tsx
│   │   └── ReservationModal.tsx
│   ├── pages/           # Páginas da aplicação
│   │   ├── Dashboard.tsx
│   │   ├── MapView.tsx
│   │   ├── MyReservations.tsx
│   │   └── Reports.tsx
│   ├── services/        # Serviços de API
│   │   └── api.ts
│   ├── types/          # Definições TypeScript
│   │   └── index.ts
│   ├── styles/         # Estilos CSS
│   │   └── index.css
│   ├── App.tsx         # Componente principal
│   └── main.tsx        # Ponto de entrada
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

## 🎯 Como Usar

### Dashboard
- Visão geral do sistema
- Estatísticas rápidas
- Acesso rápido às funcionalidades

### Planta (MapView)
- Visualize todos os desks disponíveis
- Selecione uma data para ver a disponibilidade
- Desks com ⭐ são seus dias fixos (reservados automaticamente)
- Clique em "Reservar" para fazer uma reserva adicional
- Use "Check-in / Ausência" para marcar presença ou justificar ausência
- Cancele suas próprias reservas

### Minhas Reservas
- Veja todas as suas reservas (incluindo dias fixos)
- Cancele reservas futuras
- Acompanhe o status das reservas
- Veja justificativas de ausências

### Relatórios
- **Relatório Geral**: Gere relatórios de ocupação por período
- **Relatório por Usuário**: Digite o email de qualquer pessoa para ver seu histórico
- Veja estatísticas de visitas por usuário
- Visualize justificativas de ausências
- Exporte dados em CSV

## 🔧 Mock API

O sistema usa json-server para simular uma API real. Os dados estão em `mock/db.json`:

- **Users**: Usuários do sistema (com dias fixos configurados)
- **Areas**: Áreas/andares do escritório
- **Desks**: Mesas disponíveis para reserva
- **Reservations**: Reservas feitas pelos usuários (incluindo dias fixos e justificativas)

### Endpoints disponíveis:
- `GET /api/desks` - Lista todos os desks
- `GET /api/reservations` - Lista reservas (com filtros)
- `POST /api/reservations` - Criar nova reserva
- `PATCH /api/reservations/:id` - Atualizar status da reserva (check-in/ausência)
- `DELETE /api/reservations/:id` - Cancelar reserva
- `GET /api/users` - Lista usuários

## 🎨 Tecnologias Utilizadas

- **React 18** - Framework frontend
- **TypeScript** - Tipagem estática
- **Vite** - Build tool e dev server
- **Tailwind CSS** - Framework CSS
- **Axios** - Cliente HTTP
- **Day.js** - Manipulação de datas
- **JSON Server** - Mock API

## 📱 PWA Ready

O projeto está preparado para ser convertido em PWA:
- Service Worker (pode ser adicionado)
- Manifest.json (pode ser adicionado)
- Interface responsiva
- Funciona offline (com dados mock)

## 🆕 Novas Funcionalidades Implementadas

### Sistema de Dias Fixos
- Cada usuário tem dias fixos configurados (ex: Terça e Sexta)
- Reservas automáticas são criadas para esses dias
- Interface visual distingue dias fixos com ícone ⭐

### Check-in e Ausência
- Modal para marcar presença ou registrar ausência
- Justificativa obrigatória para ausências
- Status atualizado em tempo real

### Relatórios Avançados
- Busca por email para ver histórico individual
- Visualização de justificativas de ausências
- Exportação de relatórios individuais em CSV

## 🔄 Próximos Passos

Para integrar com um backend real:

1. **Autenticação**: Implementar OIDC/JWT
2. **API Real**: Substituir URLs do mock pela API real
3. **Service Worker**: Adicionar para funcionalidade offline
4. **Notificações**: Push notifications para lembretes
5. **Mapa Real**: Integrar com floorplan real usando coordenadas x/y
6. **Configuração de Dias Fixos**: Interface para usuários configurarem seus dias

## 🐛 Resolução de Problemas

### Erro de CORS
Se houver problemas de CORS, verifique se o mock API está rodando na porta 4000.

### Porta já em uso
Se a porta 5173 estiver ocupada, o Vite automaticamente usará a próxima disponível.

### Dependências não instaladas
Execute `npm install` novamente se houver problemas com dependências.

## 📞 Suporte

Para dúvidas ou problemas, verifique:
1. Se todas as dependências estão instaladas
2. Se o mock API está rodando
3. Se as portas estão livres
4. Console do navegador para erros JavaScript

---

**Desenvolvido com ❤️ usando React + TypeScript + Vite**
