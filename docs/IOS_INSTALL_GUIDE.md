# Installare MyBilly come app nativa iOS

MyBilly include un progetto **Capacitor iOS** in `ios/App/`. Non è una scorciatoia Safari: il sito compilato viene incorporato in un'applicazione nativa `MyBilly.app` ed eseguito in una WKWebView firmata per iOS.

## Requisiti

- Mac con Xcode installato e aggiornato.
- Apple ID aggiunto a Xcode in **Settings > Accounts**.
- iPhone o iPad con iOS/iPadOS 15 o successivo.
- Cavo USB e dispositivo affidabile sul Mac.
- Node.js 22 o successivo nel Mac usato per preparare il progetto.

> La compilazione e la firma iOS richiedono macOS/Xcode. Non è possibile produrre un IPA firmato direttamente da Windows.

## Senza possedere un Mac

Il progetto include `.github/workflows/ios-ipa.yml`, che usa gratuitamente un runner macOS GitHub Actions per compilare `MyBilly.ipa` non firmato. Il workflow `Deploy to Firebase Hosting after IPA build` lo scarica, lo valida e lo pubblica nel percorso stabile:

- <https://mybilly-11bbd.web.app/downloads/ios/MyBilly.ipa>
- <https://mybilly-11bbd.web.app/downloads/ios/guida-sideloadly.html>
- <https://mybilly-11bbd.web.app/downloads/ios/>

Il file non contiene credenziali o certificati personali. L'URL Hosting scarica l'asset corrente della Release GitHub `ios-latest` perché Firebase Hosting Spark non accetta direttamente binari iOS eseguibili. Sideloadly lo firma sul PC con il tuo Apple ID, quindi puoi installare MyBilly senza un Mac fisico. Il rinnovo con Apple ID gratuito resta necessario circa ogni 7 giorni.

## 1. Preparare l'app

Dalla cartella `MyBilly/`:

```bash
npm install
npm run ios:sync
npm run ios:open
```

`ios:sync` esegue il build web e copia il contenuto aggiornato nel progetto Xcode.

## 2. Configurare la firma

In Xcode:

1. Seleziona il target **App**.
2. Apri **Signing & Capabilities**.
3. Abilita **Automatically manage signing**.
4. In **Team**, scegli il tuo Apple ID.
5. Lascia il Bundle Identifier `it.mybilly.family`, oppure usa un identificatore personale se Xcode segnala che è già registrato.
6. Seleziona l'iPhone/iPad come destinazione di esecuzione.

Se modifichi il Bundle Identifier, usa lo stesso valore anche in `capacitor.config.ts` (`appId`) per conservarlo nei sync futuri.

## 3. Installare sul dispositivo

1. Collega il dispositivo al Mac e sbloccalo.
2. Se richiesto, conferma “Autorizza questo computer”.
3. Su iOS 16 o successivo, abilita **Impostazioni > Privacy e sicurezza > Modalità sviluppatore** e riavvia quando richiesto.
4. Premi **Run** in Xcode.
5. Al primo avvio apri **Impostazioni > Generali > Gestione VPN e dispositivo**, seleziona il profilo di sviluppo Apple e scegli **Autorizza**.
6. Riapri MyBilly dalla schermata Home.

Lo scanner ISBN chiederà l'accesso alla fotocamera al primo utilizzo.

## Durata della firma

### Apple ID personale gratuito

Il profilo viene installato direttamente sul dispositivo con certificato di sviluppo gratuito, ma scade dopo circa **7 giorni**. A scadenza ricollega l'iPhone al Mac e premi nuovamente **Run**: dati di MyBilly salvati su Firestore non vanno persi.

### Apple Developer Program

Con un account Apple Developer a pagamento:

- build personali possono durare fino a 1 anno;
- un IPA può essere distribuito tramite TestFlight o ad hoc;
- i membri della famiglia possono ricevere l'app senza ripetere la configurazione Xcode sul proprio telefono.

## Aggiornare l'app dopo modifiche al codice

```bash
npm run ios:sync
npm run ios:open
```

In Xcode premi nuovamente **Run** sul dispositivo.

## IPA e sideload esterno

Questa repository fornisce il progetto iOS pronto per la firma, ma non contiene un IPA già firmato: certificato, provisioning profile e Team ID sono dati personali. Per un IPA:

1. configura la firma in Xcode;
2. usa **Product > Archive**;
3. esporta con il metodo ad hoc/development previsto dal tuo account;
4. installa l'IPA tramite Apple Configurator, Xcode Devices oppure uno strumento di sideload compatibile.

Per l'uso personale il percorso più semplice e affidabile resta **Xcode → Run sul tuo iPhone**.
