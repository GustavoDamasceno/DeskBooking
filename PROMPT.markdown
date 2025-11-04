## DeskBooking — Prompt (Frontend com Mock API)

Gere do zero um projeto chamado DeskBooking (somente frontend) conforme as especificações abaixo. NÃO cole o conteúdo dos arquivos neste prompt; em vez disso, crie diretamente a estrutura e implemente os códigos nos respectivos arquivos.

### Objetivo
- App web PWA-ready para reserva de desks por dia.
- Fluxos: Login simulado; Planta (MapView) com status por desk; reserva (inclui múltiplos dias); cancelamento; Minhas Reservas; Check-in/Ausência (com justificativa); Dias Fixos (⭐) por usuário; Relatórios geral e por usuário (com export CSV). Tudo baseado em Mock API (json-server).

### Tech Stack
- React 18 + TypeScript + Vite 5
- Tailwind CSS 3
- axios (HTTP), dayjs (datas – opcional)
- json-server (Mock API)
- PWA-ready (manifest e service worker podem ser adicionados depois; não obrigatório agora)

### Requisitos de Execução
- Node.js >= 18 e npm (ou yarn)
- Scripts no package.json:
  - dev: `vite`
  - build: `vite build`
  - preview: `vite preview --port 5173`
  - mock: `json-server --watch mock/db.json --routes mock/routes.json --port 4000`
- Servidores: App em `http://localhost:5173` e Mock API em `http://localhost:4000`

### Critérios de Aceite (funcionalidades)
1) Login Simulado
- Tela de login; ao enviar, salvar `user` no `localStorage` e navegar para o Dashboard. Botão “Sair” limpa `localStorage`.

2) Navegação (sem router formal é aceitável)
- Tabs/botões para: Dashboard, Planta (MapView), Minhas Reservas, Relatórios.

3) Planta (MapView)
- Input de data; buscar dados para o dia e exibir grid de desks com status:
  - `free`, `reserved`, `mine`, `fixed` (⭐), `blocked` (pode existir; sem lógica extra necessária).
- Ações:
  - `free`: Reservar (cria reserva para a data atual selecionada)
  - `mine`/`fixed`: Cancelar ou abrir modal de Check-in/Ausência
- KPIs: total, disponíveis, reservados, minhas, dias fixos.

4) Reserva Múltipla (Recorrência simples)
- Modal opcional listando próximos 7 dias; ao confirmar, fazer POST para cada data marcada.

5) Minhas Reservas
- Tabela com Data, Dia da Semana, Desk, Tipo (Manual ou ⭐ Dia Fixo), Status, Criado em, Ações (Cancelar quando `Reserved`).

6) Check-in / Ausência
- Modal com duas ações: Check-in (PATCH status=`CheckedIn`) e Ausência (PATCH status=`NoShow` exigindo `justification`).

7) Relatórios
- Geral (período `[from, to]`): computar client-side a partir de `GET /reservations?date_gte&date_lte`:
  - Visitas por usuário (contagem por `userId`)
  - Ocupação por dia (contagem por `date`)
  - Export CSV (2 arquivos: usuários, dias)
- Por usuário: buscar por email; listar `attendances` (Present/Ausente/NoShow com justificativa) e exportar CSV individual.

8) Dias Fixos (⭐)
- Usuário possui `fixedDays: number[]` (0=Dom..6=Sáb) no mock.
- Reservas com `isFixedDay: true` exibem status `fixed` quando pertencem ao usuário logado.

### Contratos da Mock API
- Base URL: `http://localhost:4000/api`
- Rotas (via `mock/routes.json`): `{ "/api/*": "/$1" }`
- Endpoints:
  - GET `/desks`
  - GET `/reservations` (filtros: `date`, `userId`, `date_gte`, `date_lte`)
  - POST `/reservations` body: `{ deskId, date, userId, status: 'Reserved', createdAt, isFixedDay? }`
  - PATCH `/reservations/:id` body: `{ status: 'CheckedIn'|'NoShow', justification? }`
  - DELETE `/reservations/:id`
  - GET `/users`

### Modelos de Dados (alvo de implementação)
- User: `{ id, name, email, role: 'User'|'Manager'|'Admin', department?, fixedDays:number[] }`
- Area: `{ id, name }`
- Desk: `{ id, code, areaId, x?, y?, isActive }`
- Reservation: `{ id, userId, deskId, date(YYYY-MM-DD), status:'Reserved'|'CheckedIn'|'Cancelled'|'NoShow', createdAt(ISO), isFixedDay?, justification? }`
- DeskStatus (UI): `Desk & { status:'free'|'reserved'|'mine'|'blocked'|'fixed', reservationId?, reservedBy?, isFixedDay? }`
- UserReport (UI): `{ userId, userName, userEmail, attendances: { date, status:'Present'|'Absent'|'NoShow', justification? }[] }`

### Estrutura de Pastas (obrigatória)
```
DeskBooking/
  index.html
  mock/
    db.json
    routes.json
  package.json
  postcss.config.js
  tailwind.config.js
  tsconfig.json
  tsconfig.node.json
  vite.config.ts
  src/
    senff-logo.png            # placeholder
    main.tsx
    App.tsx
    styles/
      index.css
    types/
      index.ts
    services/
      api.ts
    components/
      Header.tsx
      DeskGrid.tsx
      DeskCard.tsx
      ReservationModal.tsx
      CheckInModal.tsx
    pages/
      Login.tsx
      Dashboard.tsx
      MapView.tsx
      MyReservations.tsx
      Reports.tsx
```

### Regras de Implementação
- Gerar todos os arquivos e conteúdos prontos para execução.
- `App.tsx`: manter navegação simples (sem router), leitura/escrita de `localStorage` para o usuário logado, e botão “Sair”.
- `api.ts` deve prover:
  - `getDesksWithStatus(date)` (combina `/desks`, `/reservations?date`, `/users`, atribui `mine`/`fixed` pelo email do usuário corrente como simulação, ex.: `dama@example.com`).
  - `createReservation`, `deleteReservation`, `updateReservationStatus`, `getMyReservations`, `getReports`, `getUserReportByEmail`.
- Export CSV: via `Blob` + `URL.createObjectURL` (sem libs extras).
- Tailwind para layout/estilos.
- Não adicionar dependências além das listadas.

### Vite/Tailwind/TS (config esperado)
- `vite.config.ts`: plugin react, `server.port=5173`, `open: true`.
- `tailwind.config.js` e `postcss.config.js`: configuração padrão Tailwind 3.
- `tsconfig.json` e `tsconfig.node.json`: compatíveis com Vite + TS estrito.
- `index.html`: contém `div#root` e importa `src/main.tsx`.
- `styles/index.css`: diretivas Tailwind base/components/utilities.

### db.json (exemplo mínimo – gerar conteúdo coerente)
- Users com `fixedDays` (ex.: u1 dama@example.com [2,5]; u2 [1,3,5]; u3 [1..5]).
- 1 area e 6+ desks.
- Reservas variadas (algumas `isFixedDay:true`, algumas `NoShow` com `justification`).

### Como Rodar (incluir no README/saída final)
```
npm install
npm run mock   # http://localhost:4000
npm run dev    # http://localhost:5173
```

### Fora de Escopo (agora)
- Autenticação real (OIDC/JWT), cookies httpOnly, autorização.
- Service worker + manifest (PWA completo).
- Floorplan SVG/Canvas real com coordenadas.
- CRUD de áreas/desks e gestão de dias fixos pelo usuário.
- Endpoints de relatórios no backend.

### Próximos Passos
- Integrar backend real (trocar `api.baseURL`, remover simulação do usuário).
- Mover relatórios para endpoints dedicados.
- Floorplan real (x/y) e UI mais fiel do mapa.
- CRUD administrativo e gestão de dias fixos.

### Aceite Final
- Projeto executa de primeira, com scripts e estrutura especificados.
- Fluxos funcionam com os dados do mock.
- Tipos/contratos alinhados; sem libs extras.

