<<<<<<< HEAD
# MyBilly � Libreria Digitale Condivisa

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
=======
# 📚 MyBilly — Libreria Digitale Condivisa

> Una web app privata per gestire una libreria di famiglia: libri, fumetti, wishlist personali, cronologia di lettura, statistiche e un Bookclub condiviso.

**App in produzione:** [https://mybilly-11bbd.web.app](https://mybilly-11bbd.web.app)

---

## ✨ Cosa fa davvero MyBilly

MyBilly è pensata per un piccolo gruppo di lettori (al momento 8 utenti: Giulia, Alessio, Damiano, Gabriele, Alessandra, Giorgia, Roberto, Francesca) che vogliono tracciare insieme le loro letture senza login complicati. L'app gira su Firestore con regole aperte (uso strettamente personale, nessuna autenticazione) e usa due API pubbliche per cercare libri.

### 🏛 Libreria condivisa
- **Catalogo unico** condiviso tra Giulia + Alessio (gli altri utenti hanno libreria personale).
- **Ricerca avanzata** per titolo, autore o ISBN tramite OpenLibrary + Google Books (i risultati delle due API vengono uniti e deduplicati).
- **Aggiunta da scanner ISBN** via camera (libreria `@zxing/browser`).
- **Filtri** per tipo (Libro / Fumetto), genere, editore — con normalizzazione automatica (es. "science fiction" → "Fantascienza", "panini" → "Panini Comics").
- **Vista lista o griglia** (preferenza salvata localmente).
- **Ordinamento** per data aggiunta, titolo, autore.
- **Fumetti con volumi**: una serie raccoglie più volumi numerati; vista dedicata con generazione rapida di range di volumi.
- **Paginazione** (24 libri per pagina) per non lagga su cataloghi grandi.

### 💫 Wishlist personali
Ogni utente ha la propria wishlist con livello di priorità (alta/media/bassa). Visibile in sola lettura agli altri.

### 📖 Cronologia di lettura
- Stato per ogni libro: **non iniziato → in lettura → completato / abbandonato**.
- Range di date inizio/fine, pagine lette, valutazione 1-5 stelle, note libere.
- Per i fumetti: tracciamento per **volumi letti** (1 volume ≈ 20 min) invece che pagine.
- Filtri per stato, genere, editore, intervallo date.
- Paginazione (25 entry per pagina).

### 👥 Bookclub
- Sezione condivisa dove un sottoinsieme dei membri legge lo stesso libro insieme.
- Ogni utente sceglie (es. "Scelto da Giulia"), poi si selezionano i **partecipanti** alla lettura (non è obbligatorio coinvolgere tutti); è disponibile anche **Seleziona tutti**. Solo i partecipanti hanno uno stato/voto da impostare.
- Ciascun partecipante segna il proprio stato di lettura (Non iniziato / In lettura / Completato / Abbandonato); i partecipanti possono essere aggiunti o rimossi anche dopo la creazione dell'entry, dal dettaglio del libro.
- Voti da 0,5 a 5 stelle per Genere, Trama, Personaggi, Ambientazione, Temi e messaggio e Scrittura. I Bookclub esistenti prima dell'introduzione della categoria Scrittura vengono migrati automaticamente con valore predefinito di 3 stelle.
- Date inizio/fine opzionali a livello di club.
- Aggiornamenti **ottimistici**: il cambio stato è istantaneo nell'UI, la persistenza avviene in background.

### 📊 Statistiche
- Overview: libri letti, pagine totali, tempo stimato, valutazione media.
- Grafici mensili per libri letti e pagine lette.
- Distribuzione per stato e lingua.
- Libro più lungo e libro più veloce per pagine/giorno.
- **Sezione Bookclub dedicata**: tasso di completamento per membro, top picker, libro più amato, libro più abbandonato, tabella distribuzione stati.
- **Nuove metriche personali**: voto medio, tasso di completamento, durata media di lettura e mesi attivi.
- **Nuove metriche Bookclub**: partecipanti medi, membri attivi, copertura dei voti, durata media, libro con maggior consenso e libro più divisivo.
- Filtro per utente (vedi le statistiche di chiunque).

### 🎨 UX
- **Dark / Light mode** con tema basato su token Tailwind v4 (`@theme`).
- **Mobile-first** responsive.
- **Selettore utente** all'avvio, scelta salvata in localStorage.
- Palette artigianale (`forest`, `gold`, `surface`, `foreground`) — niente aesthetic AI generico.
- Componenti chiave riutilizzabili: `SearchableDropdown` (con campo ricerca interno), `FilterBar` (pannello filtri espandibile), `Pagination` (compatta con ellissi).
- Tipografia editoriale e ad alta leggibilità (`Lora` + `Nunito Sans`), testi e controlli touch più ampi, micro-animazioni rispettose di `prefers-reduced-motion`.
- **App nativa iOS con Capacitor**: progetto Xcode in `ios/App/`, asset incorporati, icona/splash personalizzati, scanner ISBN con permesso fotocamera e installazione sul dispositivo da Xcode.

### 🗂 Gestione catalogo (solo Alessio)
- Sezione `/catalogo`, visibile solo all'utente Alessio (nav e route), per aggiungere, modificare e cancellare i generi e gli editori usati nei form di libreria.
- I due elenchi vivono su Firestore (`genres`, `publishers`) e vengono seminati al primo avvio con il catalogo predefinito di `genrePublisherData.ts`.

---

## 🧱 Stack

| Layer | Tecnologia |
|-------|------------|
| Frontend | React 19 + TypeScript + Vite 8 |
| Styling | Tailwind CSS v4 (`@import "tailwindcss"`, `@theme` tokens, class-based dark mode) |
| State globale | Zustand v5 (`uiStore`, `userStore`) |
| Routing | React Router v7 |
| Backend | Firebase Firestore + Hosting |
| Grafici | Recharts |
| Icone | Lucide React |
| Scanner ISBN | @zxing/browser |
| API esterne | OpenLibrary Search + **Google Books v1** (richiede API key) |
| App nativa iOS | Capacitor 8 + WKWebView incorporata |

---

## 📁 Struttura

```
MyBilly/
├── src/
│   ├── config/firebase.ts          Configurazione Firebase (legge .env)
│   ├── components/
│   │   ├── books/                  BookCard, BookGrid, BookForm, BookDetail, SeriesDetailModal
│   │   ├── history/                ReadingEntryForm, HistoryList
│   │   ├── wishlist/               WishlistView
│   │   ├── stats/                  StatsOverview, MonthlyChart, DistributionChart, BookclubStats
│   │   ├── layout/                 Header, navigation
│   │   └── ui/                     Button, Input, Modal, Dropdown, SearchableDropdown,
│   │                               FilterBar, Pagination, Badge, Skeleton, Toast
│   ├── hooks/                      useBooks, useReadingHistory, useWishlist,
│   │                               useBookclub, usePagination
│   ├── pages/                      LibraryPage, BookAddPage, BookEditPage, HistoryPage,
│   │                               WishlistPage, BookclubPage, StatsPage, UserSelectPage
│   ├── services/                   bookService, wishlistService, readingHistoryService,
│   │                               bookclubService, openLibraryApi, googleBooksApi
│   ├── stores/                     uiStore (theme, viewMode, sort), userStore (currentUser)
│   ├── types/index.ts              Tipi: Book, ReadingEntry, BookclubEntry, ...
│   └── utils/                      constants, genrePublisherData (78 generi + 77 editori
│                                   + mappe di normalizzazione), formatters
├── public/
├── ios/App/                       Progetto Xcode Capacitor per l'app nativa iOS
├── docs/DEPLOY_GUIDE.md            Guida completa al deploy (Firebase + Google APIs)
├── docs/IOS_INSTALL_GUIDE.md       Firma, sideload e installazione su iPhone/iPad
├── firestore.rules                 Regole open (app privata)
├── firestore.indexes.json
├── firebase.json
├── .env.example                    Variabili d'ambiente attese
└── package.json
```

---

## 🚀 Avvio rapido

```powershell
# Installa dipendenze
npm install

# Configura ambiente
Copy-Item .env.example .env
# Modifica .env con le credenziali Firebase + Google Books API key

# Sviluppo
npm run dev          # http://localhost:5173

# Build di produzione
npm run build        # tsc -b && vite build → dist/

# Preview locale del build
npm run preview

# Sincronizza il web build nel progetto iOS e aprilo in Xcode (su macOS)
npm run ios:sync
npm run ios:open
```

Per installare davvero MyBilly come app iOS, segui [docs/IOS_INSTALL_GUIDE.md](docs/IOS_INSTALL_GUIDE.md). La firma richiede Xcode su macOS: con Apple ID personale gratuito il profilo va rinnovato circa ogni 7 giorni.

### Variabili d'ambiente (`.env`)

```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=mybilly-xxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=mybilly-xxx
VITE_FIREBASE_STORAGE_BUCKET=mybilly-xxx.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...

# Opzionale ma consigliato (alza il rate limit gratuito da 100 a 1000 req/giorno)
VITE_GOOGLE_BOOKS_API_KEY=...
```

---

## 🚢 Deploy

Riepilogo dei comandi (guida completa in [docs/DEPLOY_GUIDE.md](docs/DEPLOY_GUIDE.md)):

```powershell
npm run deploy                           # build + verifica IPA + deploy hosting
npm run prepare:hosting                  # valida/copia un IPA già presente in artifacts/
npx firebase deploy --only firestore    # solo regole + indici
npx firebase deploy                     # tutto insieme
```

Ogni deploy Hosting richiede un IPA reale in `artifacts/MyBilly.ipa`. Il workflow GitHub Actions `Build iOS IPA` lo genera su macOS e il workflow di hosting lo pubblica agli URL stabili:

- <https://mybilly-11bbd.web.app/downloads/ios/MyBilly.ipa>
- <https://mybilly-11bbd.web.app/downloads/ios/guida-sideloadly.html>
- <https://mybilly-11bbd.web.app/downloads/ios/>

---

## 🔐 Modello dati Firestore

| Collezione | Doc per | Note |
|------------|---------|------|
| `books` | `addedBy` (userId proprietario) | Libreria. Se `addedBy ∈ {giulia, alessio}` è condivisa. |
| `wishlist` | `addedBy` | Wishlist personali. |
| `readingEntries` | `userId` | Cronologia per utente. Una entry per libro per utente. |
| `bookclub` | globale | Entry condivise; `memberVotes` è array per-membro. |
| `genres` / `publishers` | globale | Catalogo generi/editori, gestito da Alessio in `/catalogo`; seminato dal preset di `genrePublisherData.ts` al primo avvio. |

### Regole di sicurezza

`firestore.rules` è volutamente **open** (`allow read, write: if true`). L'app è privata, l'URL non è indicizzato, ma chiunque ne fosse a conoscenza potrebbe scrivere. Per uso pubblico abilitare Firebase Auth e restringere le regole.

---

## 🧪 Convenzioni di sviluppo

- **Costanti chiave** in `src/utils/constants.ts`:
  - `MINUTES_PER_PAGE = 1.5` — stima tempo di lettura
  - `MINUTES_PER_COMIC_VOLUME = 20`
  - `USERS` — array degli 8 utenti con colore avatar
  - `SHARED_LIBRARY_USERS = ['giulia', 'alessio']`
- **Normalizzazione generi/editori** in `src/utils/genrePublisherData.ts` — usata sia in BookForm (auto-completamento) sia nei filtri (raggruppamento varianti).
- **TypeScript strict** ovunque, niente `any` impliciti.
- **Tailwind v4**: usa solo token definiti in `@theme`, no inline hex.

---

## 🐛 Bug noti & risolti recentemente

- ✅ Bookclub: cambio stato a "Abbandonato" non si salvava (Firestore rifiutava `completedDate: undefined`). Risolto con `stripUndefined` sul vote prima della persistenza + update ottimistico con upsert (push se userId non in `memberVotes`).
- ✅ Bookclub: cambio stato a "Completato" persisteva ma non aggiornava l'UI. Risolto con sync di `selectedEntry` via `useEffect` sulle entries.
- ✅ Liste infinite — ora paginate (24/25 elementi per pagina).
>>>>>>> master
