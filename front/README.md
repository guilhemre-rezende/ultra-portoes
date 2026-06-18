# GT — Gerador de Documentos

SaaS de geração de documentos com React 18 + Vite 5.

## Stack

- **React 18** + **React Router v6**
- **Vite 5** (bundler)
- **lucide-react** (ícones)
- CSS variables para theming (tema escuro)
- Context API (AuthContext + ToastContext)
- `localStorage` para persistência de documentos e sessão

## Estrutura

```
src/
├── App.jsx                     # Raiz: router + toast overlay
├── main.jsx                    # Entry point React
├── router/index.jsx            # Definição de rotas
├── styles/globals.css          # Design tokens + reset
├── contexts/
│   ├── AuthContext.jsx         # Auth fake (login/logout/updateUser)
│   └── ToastContext.jsx        # Fila de notificações
├── hooks/useDocuments.js       # CRUD de documentos (localStorage)
├── services/mockData.js        # Tipos, documentos seed, geração de conteúdo
├── components/
│   ├── layout/                 # AppLayout, Sidebar, Header
│   ├── shared/ProtectedRoute   # Guarda de rotas autenticadas
│   └── ui/                     # Button, Input, Modal, Badge, Toast…
└── pages/
    ├── Login.jsx               # Tela de login (aceita qualquer credencial)
    ├── Dashboard.jsx           # Stats, docs recentes, feed de atividades
    ├── Documents.jsx           # Lista paginada + busca + filtros + download
    ├── Generate.jsx            # Wizard 4 etapas de geração de documento
    ├── Settings.jsx            # 4 abas: Geral, Documentos, Notificações, API
    └── Profile.jsx             # Avatar, editar perfil, senha, plano
```

## Como rodar

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`. O login aceita qualquer e-mail e senha.

**Usuário demo:** João Silva · joao@empresa.com · Plano Pro
# gustavo-vita-front
