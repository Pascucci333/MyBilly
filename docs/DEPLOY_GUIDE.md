# Guida al Deploy Gratuito di MyBilly su Firebase

## Panoramica
Questa guida ti porterà da zero a produzione completamente gratis usando Firebase (Firestore, Hosting). Non è previsto nessun sistema di autenticazione: l'app usa una semplice schermata di selezione utente.

## Prerequisiti

### Software da installare
- **Node.js 18+** - [Scarica da nodejs.org](https://nodejs.org/)
- **Git** - [Scarica da git-scm.com](https://git-scm.com/)
- Account **Google** (per accedere a Firebase)

### Verifica installazione
```bash
node --version
npm --version
git --version
```

---

## Fase 1: Setup del Progetto Firebase

### Passo 1.1 - Crea il progetto su Firebase Console

1. Accedi a **[Firebase Console](https://console.firebase.google.com)**
2. Clicca **"Aggiungi progetto"** (pulsante blu)
3. Compila i dati:
   - **Nome progetto**: `mybilly`
   - **Disabilita Google Analytics**: ✓ (opzionale, per semplicità)
4. Attendi il completamento (~1 minuto)
5. Verrà visualizzato il dashboard — annota l'**ID Progetto** (es: `mybilly-11bbd`)

### Passo 1.2 - Crea il database Firestore

1. Nel menu, vai a **Firestore Database**
2. Clicca **"Crea database"**
3. Seleziona:
   - **Modalità**: "Modalità produzione"
   - **Ubicazione**: Scegli **"Europe (europe-west1)"** per la migliore latenza
4. Clicca **"Creare"** e attendi 2-3 minuti

### Passo 1.3 - Ottieni le credenziali Firebase

1. Nel menu, vai a **Impostazioni progetto** (icona ingranaggio in alto)
2. Seleziona la tab **"Le tue app"** (se non la vedi, clicca **"Aggiungi app"**)
3. Clicca l'icona **Web** (icona `</>`)
4. Registra l'app con nome `MyBilly` e clicca **"Registra app"**
5. Copia il blocco di codice `firebaseConfig`:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyAwAMDs5iycEGMoMMMlLht8Q3dA8pHxVB4",
  authDomain: "mybilly-11bbd.firebaseapp.com",
  projectId: "mybilly-11bbd",
  storageBucket: "mybilly-11bbd.firebasestorage.app",
  messagingSenderId: "46606716917",
  appId: "1:46606716917:web:4cc1d3656886387ff7dabc"
};
```

Salva questi valori in un file di testo — li userai dopo.

---

## Fase 2: Setup Locale del Progetto

### Passo 2.1 - Crea la cartella del progetto

```bash
# Crea una nuova cartella
mkdir mybilly-project
cd mybilly-project
```

### Passo 2.2 - Inizializza il progetto React con Vite

```bash
npm create vite@latest . -- --template react-ts
npm install
```

### Passo 2.3 - Installa le dipendenze principali

```bash
npm install firebase zustand recharts lucide-react react-router-dom
npm install -D tailwindcss @tailwindcss/vite @tailwindcss/forms @tailwindcss/typography
npm install -D typescript @types/react @types/react-dom vite
```

> **Nota**: il pacchetto `firebase` viene usato solo per Firestore e Hosting — non si usa `firebase/auth`.

### Passo 2.4 - Installa Firebase CLI

```bash
npm install -g firebase-tools
```

Verifica l'installazione:
```bash
firebase --version
```

---

## Fase 3: Configurazione Locale

### Passo 3.1 - Login con Firebase CLI

```bash
firebase login
```

Si aprirà una finestra del browser per autenticarti con il tuo account Google. Completa il login.

### Passo 3.2 - Inizializza Firebase nel progetto

```bash
firebase init
```

Durante l'inizializzazione:
1. Quando chiede **quali features vuoi?** → Seleziona:
   - ✓ **Firestore**
   - ✓ **Hosting**
   - (premi `Space` per selezionare, `Enter` per confermare)

2. Quando chiede **quale progetto?** → Seleziona il progetto `mybilly` creato prima

3. Quando chiede **Firestore rules file** → Premi `Enter` (default: `firestore.rules`)

4. Quando chiede **Firestore indexes file** → Premi `Enter` (default: `firestore.indexes.json`)

5. Quando chiede **Hosting public directory** → Scrivi: `dist`

6. Quando chiede **rewrite for SPA** → Digita: `y` (yes)

Al completamento, vedrai nuovi file creati:
```
firebase.json
firestore.rules
firestore.indexes.json
```

### Passo 3.3 - Crea il file .env

Crea un file `.env` nella radice del progetto e incolla i valori di `firebaseConfig` che hai copiato prima:

```env
VITE_FIREBASE_API_KEY=YOUR_API_KEY
VITE_FIREBASE_AUTH_DOMAIN=mybilly-xxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=mybilly-xxx
VITE_FIREBASE_STORAGE_BUCKET=mybilly-xxx.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcd1234

# (vedi Fase 3.4 — Google Books API)
VITE_GOOGLE_BOOKS_API_KEY=
```

Crea anche `.env.example` (uguale ma con placeholder):

```env
VITE_FIREBASE_API_KEY=YOUR_API_KEY
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:xxxx
VITE_GOOGLE_BOOKS_API_KEY=
```

### Passo 3.4 - Abilita le Google APIs (Books API)

MyBilly cerca i libri combinando OpenLibrary (gratuita, no key) e **Google Books API v1** (free tier 1.000 query/giorno con API key; 100 query/giorno senza). L'API key è **fortemente consigliata**.

1. Vai alla **[Google Cloud Console](https://console.cloud.google.com)** (stesso account Google del tuo Firebase).

2. In alto seleziona il **progetto Firebase** (es. `mybilly-11bbd`) — Firebase ne ha creato automaticamente uno corrispondente in GCP.

3. Apri il menu hamburger → **APIs & Services → Library** (o vai diretto a [console.cloud.google.com/apis/library](https://console.cloud.google.com/apis/library)).

4. Cerca **"Books API"** → clicca sulla scheda → premi **Enable**. Attendi la conferma.

5. Vai su **APIs & Services → Credentials** ([link diretto](https://console.cloud.google.com/apis/credentials)).

6. Clicca **+ Create Credentials → API key**. Copia la chiave generata (formato `AIzaSy...`).

7. (Consigliato) Clicca **Edit API key** per restringerla:
   - **Application restrictions**: `HTTP referrers (web sites)` →
     - aggiungi `https://mybilly-xxx.web.app/*`
     - aggiungi `https://mybilly-xxx.firebaseapp.com/*`
     - aggiungi `http://localhost:5173/*` (per sviluppo)
   - **API restrictions**: `Restrict key` → seleziona solo **Books API**.
   - Premi **Save**.

8. Incolla la chiave in `.env`:

   ```env
   VITE_GOOGLE_BOOKS_API_KEY=AIzaSy...
   ```

> **Nota sulle quote**: Books API è gratuita fino a 1.000 query/giorno. Per un uso personale non si raggiunge mai. Se la chiave manca, l'app continua a funzionare usando l'endpoint pubblico (limite più basso e niente warning sui referrer).

> **Nota su Firebase API key**: la `VITE_FIREBASE_API_KEY` *non* è un segreto — è un identificatore lato client. La sicurezza dei dati Firestore dipende solo dalle `firestore.rules`.

---

## Fase 4: Configurazione delle Regole Firestore

### Passo 4.1 - Aggiorna firestore.rules

Apri il file `firestore.rules` e sostituisci il contenuto con:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Accesso libero: app privata ad uso personale, nessuna autenticazione
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

Salva il file.

### Passo 4.2 - Deploy delle regole

```bash
firebase deploy --only firestore:rules
```

Output atteso: `✔  Deploy complete!`

---

## Fase 5: Build e Deploy

### Passo 5.1 - Build del progetto

```bash
npm run build
```

Questo compila il progetto React in una cartella `dist/` ottimizzata.

Verifica che la cartella `dist/` sia stata creata e contenga i file.

### Passo 5.2 - Test locale (opzionale)

Per testare localmente prima del deploy:

```bash
firebase emulators:start
```

In un'altra finestra terminale:
```bash
npm run dev
```

Apri `http://localhost:5173` nel browser per testare.

Per fermare gli emulatori, premi `Ctrl+C`.

### Passo 5.3 - Disponibilità IPA iOS

Ogni deploy Hosting deve includere anche l'IPA corrente. Su GitHub Actions viene generato da `.github/workflows/ios-ipa.yml` su runner macOS; per un deploy locale deve essere presente un IPA reale in:

```text
artifacts/MyBilly.ipa
```

`npm run deploy` valida che l'IPA sia un archivio ZIP contenente `Payload/*.app/Info.plist` e solo dopo esegue il deploy. Il binario non viene caricato direttamente su Firebase Hosting: il workflow GitHub lo pubblica come asset della Release `ios-latest` e il percorso `/downloads/ios/MyBilly.ipa` effettua un redirect stabile a quell'asset. Firebase Hosting Spark infatti rifiuta i binari Mach-O eseguibili.

### Passo 5.4 - Deploy su Firebase Hosting

```bash
npm run deploy
```

L'output mostrerà l'URL della tua app:
```
Hosting URL: https://mybilly-xxx.web.app
```

La pagina pubblica dei download è `https://mybilly-xxx.web.app/downloads/ios/`; la guida è servita da `https://mybilly-xxx.web.app/downloads/ios/guida-sideloadly.html`.

**Complimenti! La tua app è live!** 🎉

---

## Test dell'Applicazione

### Selezione utente iniziale

1. Accedi a `https://mybilly-xxx.web.app`
2. Vedrai la schermata di selezione con due card: **Giulia** e **Alessio**
3. Clicca su uno dei due nomi per entrare
4. L'app ricorda la scelta (localStorage) — al prossimo accesso vai diretto alla libreria

### Aggiungi un libro

1. Clicca "Aggiungi libro"
2. Ricerca "Harry Potter" per titolo
3. Seleziona il primo risultato
4. I campi si pre-compilano — clicca "Salva"
5. Il libro appare nella libreria

### Cambia utente

1. Clicca sul bottone "Cambia utente" nell'header
2. Seleziona l'altro profilo
3. Vedrai lo stesso libro condiviso nella libreria!

---

## Troubleshooting

### "firebase command not found"

```bash
npm install -g firebase-tools
firebase --version  # verifica
```

### Errore durante `firebase init`

- Verifica di essere nella cartella giusta (dove c'è `package.json`)
- Esegui `firebase logout` poi `firebase login` di nuovo
- Assicurati di aver creato il progetto su Firebase Console

### Build fallisce con errori di TypeScript

```bash
npm run build -- --host
# Usa --host per debugging dettagliato
```

### Firestore dice "permission denied"

- Verifica che `firestore.rules` sia stato deployato: `firebase deploy --only firestore:rules`
- Aspetta 1-2 minuti per la propagazione

---

## Limiti Free Tier Firebase (Sufficienti!)

| Servizio | Limite Gratuito | Note |
|----------|------------------|------|
| Firestore Storage | 1 GB | Ampio per una libreria |
| Firestore Letture | 50,000/giorno | ~10k per app media |
| Firestore Scritture | 20,000/giorno | Sufficiente |
| Firestore Delete | 20,000/giorno | Sufficiente |
| Hosting Storage | 10 GB | Abbondante |
| Hosting Bandwidth | 360 MB/giorno | ~10 GB/mese — sufficiente |

Per un'app personale (2-3 utenti), **questi limiti non saranno mai raggiunti.**

---

## Upgrade Future (opzionale)

Se l'app crescesse:

1. **Piano Blaze** (paghi solo quello che usi, primi 5$ gratis):
   ```bash
   firebase deploy  # con tutti i servizi
   ```

2. **Aggiungere Analytics**:
   - Console Firebase → Analytics → Abilita
   - Nessun costo fino a certi volumi

3. **Dominio personalizzato**:
   - Console Hosting → Connetti dominio
   - Usa un dominio .app gratuito tipo `.vercel.app` di Vercel se preferisci

---

## Comandi Utili

```bash
# Vedere lo stato del progetto
firebase projects:list

# Deploy completo Hosting (richiede artifacts/MyBilly.ipa)
npm run deploy

# Deploy Firestore separati
firebase deploy --only firestore:rules
firebase deploy --only firestore:indexes

# Visualizzare log
firebase functions:log

# Accedere alla console
firebase open console

# Logout
firebase logout

# Emulatori locali
firebase emulators:start
```

---

## Prossimi Step

Una volta che l'app è in produzione:

1. **Aggiungi un terzo utente**: è sufficiente aggiungere un nuovo oggetto all'array `USERS` nel codice e rideploy

2. **Monitor**: Usa Firebase Console → Dashboard per vedere statistiche di utilizzo

3. **Backup**: Firestore mantiene versioni storiche — nessun backup manuale necessario

4. **Scalabilità**: Con il free tier non dovrai preoccuparti fino a volumi molto alti

---

## Supporto

- **Firebase Docs**: https://firebase.google.com/docs
- **OpenLibrary API**: https://openlibrary.org/developers/api
- **React Docs**: https://react.dev
- **Firebase CLI Help**: `firebase help`

Buona fortuna con MyBilly! 📚✨
