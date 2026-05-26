# MyBilly — Libreria Digitale Condivisa

Una web application per gestire una libreria digitale condivisa tra due utenti (Giulia e Alessio).

## Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS 4
- **State Management**: Zustand
- **Backend**: Firebase (Firestore, Hosting)
- **API esterna**: OpenLibrary Search API
- **Grafici**: Recharts
- **Icone**: Lucide React

## Setup

```bash
# Installa dipendenze
npm install

# Copia il file di configurazione
cp .env.example .env
# Modifica .env con le credenziali Firebase

# Avvia in sviluppo
npm run dev

# Build produzione
npm run build

# Preview build locale
npm run preview
```

## Deploy su Firebase

```bash
# Login Firebase (una tantum)
firebase login

# Deploy completo (hosting + regole Firestore)
firebase deploy

# Solo hosting
firebase deploy --only hosting

# Solo regole
firebase deploy --only firestore:rules
```

## Struttura

```
src/
  config/        - Firebase configuration
  components/    - UI components (layout, books, wishlist, history, stats, ui)
  hooks/         - Custom React hooks
  pages/         - Route pages
  services/      - Firebase/API service layer
  stores/        - Zustand stores (user, ui)
  types/         - TypeScript type definitions
  utils/         - Constants and formatters
```

## Funzionalita'

- Libreria condivisa con ricerca e filtri
- Ricerca libri tramite OpenLibrary API (ISBN, titolo, autore, editore)
- Wishlist personali per ogni utente
- Cronologia letture con stato e progresso
- Statistiche di lettura con grafici
- Dark/Light mode
- Mobile-first responsive
