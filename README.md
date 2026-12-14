# ViolApp – prototipo 0.1

1. Crea un repository pubblico `violapp` su GitHub (o, per tenere segreta la sorpresa, `studio-test` e mantieni lo stesso indirizzo anche dopo la consegna).
2. Carica tutti i file di questa cartella nella radice del repository, non il file ZIP.
3. Settings → Pages → Deploy from a branch → main → / (root) → Save.
4. Apri l'indirizzo indicato da Pages in Safari su iPhone. Condividi → Aggiungi alla schermata Home → Aggiungi. Se presente, abilita Apri come app web.
5. Avvia dall'icona e crea una frase segreta di prova, almeno 8 caratteri.

## Collaudo
- Crea un evento, scrivi una pagina del diario, allega una foto non privata.
- Disegna, colora, annulla, salva nella galleria e allega al diario.
- Ruota l'iPhone durante il disegno. Verifica che il disegno rimanga.
- Cerca una parola del diario e cambia tema.
- Blocca, riapri e verifica i contenuti. Esporta un backup in File e prova il ripristino.
- Dopo il primo caricamento online, prova la modalità aereo.

## Privacy e limiti
Dati cifrati localmente con AES-GCM e chiave derivata tramite PBKDF2. Nessuna trasmissione intenzionale di contenuti privati, ma il sito GitHub Pages è pubblico e gli aggiornamenti del codice devono essere affidabili. La protezione non è stata sottoposta a un audit. Usare una frase segreta forte e non riutilizzata. Non esiste recupero della chiave. Il backup è indispensabile: iOS può eliminare dati locali e la disinstallazione può farli perdere. Evitare dati reali durante il collaudo.

Album di 30 tavole vettoriali di prova, alcune varianti dello stesso modello, non illustrazioni finali. Atelier a singolo livello, zoom tramite pulsanti, salvataggio manuale delle opere. Nessun pinch-to-zoom, livelli separati o sticker in questa versione. Blocco per inattività fuori dall'atelier. Test di sintassi JavaScript eseguito; test browser bloccato dall'ambiente. Compatibilità iOS non verificata.
