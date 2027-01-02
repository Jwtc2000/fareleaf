import type { Key } from './es'

/** Italian, with "tu". {names} and <marks> stay as they are in the key. */
export const it: Record<Key, string> = {
  'Paste an email': "Incolla un'email",
  'Add a receipt from an email': "Aggiungi una ricevuta da un'email",
  'Open the email, select all of its text and copy it.': "Apri l'email, seleziona tutto il testo e copialo.",
  'Come back here and paste it into the box.': 'Torna qui e incollalo nel riquadro.',
  'Paste the email here': "Incolla qui l'email",
  'Touch and hold here, then tap Paste': 'Tieni premuto qui, poi tocca Incolla',
  'Click here and paste': 'Fai clic qui e incolla',
  'Read on this device. Pictures in the email are left out.':
    "Letta su questo dispositivo. Le immagini dell'email non vengono incluse.",
  'Is the receipt attached to the email as a PDF or a photo? Save it to this device, then choose it.':
    "La ricevuta è allegata all'email come PDF o foto? Salvala su questo dispositivo, poi sceglila.",
  'Choose a file': 'Scegli un file',
  "There's no amount in what you pasted. Copy the whole email and paste it again. If the receipt is attached to it, save the attachment and add that.":
    "In ciò che hai incollato non c'è nessun importo. Copia tutta l'email e incollala di nuovo. Se la ricevuta è allegata, salva l'allegato e aggiungilo.",
  "Your mail app didn't hand over the email. Copy its text and paste it here, or save the email first and add the file.":
    "La tua app di posta non ha passato l'email. Copia il testo e incollalo qui, oppure salva prima l'email e aggiungi il file.",
  'Wait until these receipts are read, then add more.':
    'Attendi che queste ricevute vengano lette, poi aggiungine altre.',
  'One receipt at a time here. To add several, go back and use Add many.':
    'Qui si aggiunge una ricevuta alla volta. Per aggiungerne diverse, torna indietro e usa Più foto.',
  'Drop to add': 'Rilascia per aggiungere',
  'Details read from the email. Check them below.': "Dati letti dall'email. Controllali qui sotto.",
  'No amount found in the email. Enter it below.': "Nessun importo trovato nell'email. Inseriscilo qui sotto.",
  "Fareleaf can't open this kind of Outlook file. Open the email, copy all of its text, and paste it instead.":
    "Fareleaf non può aprire questo tipo di file di Outlook. Apri l'email, copia tutto il testo e incollalo.",
  "Couldn't read that email. Copy its text and paste it instead.":
    'Impossibile leggere questa email. Copia il testo e incollalo.',
  'This email has {n} receipts in it. Go back and use Add many to add them all.':
    'Questa email contiene {n} ricevute. Torna indietro e usa Più foto per aggiungerle tutte.',
  "There's no text in that email. If the receipt is attached to it, save the attachment and add that.":
    "In questa email non c'è testo. Se la ricevuta è allegata, salva l'allegato e aggiungilo.",
  'Pasted email': 'Email incollata',
  'Language': 'Lingua',
  'Same as this device': 'Quella del dispositivo',
  "Couldn't load that language. Connect to the internet and try again.":
    'Impossibile caricare questa lingua. Connettiti a Internet e riprova.',
  'Stop adding receipts? The ones already read stay in the app.':
    "Interrompere l'aggiunta delle ricevute? Quelle già lette restano nell'app.",
  'Discard this expense? Your typed details and photo will be lost.':
    'Scartare questa spesa? I dati inseriti e la foto andranno persi.',
  'Undo': 'Annulla',
  'Saved to {report}. Ready for the next receipt.': 'Salvata in {report}. Pronto per la prossima ricevuta.',
  'Removed {n} receipt': '{n} ricevuta rimossa',
  'Removed {n} receipts': '{n} ricevute rimosse',
  'Added to {report}': 'Aggiunta a {report}',
  'Open': 'Apri',
  'Your receipts add up to about {n} MB, which is more than one backup file can hold. Export the reports you no longer need as PDFs, delete them here, and back up again.':
    'Le tue ricevute occupano circa {n} MB, più di quanto possa contenere un file di backup. Esporta in PDF le note spese che non ti servono più, eliminale qui e rifai il backup.',
  'Backup has two {records} with the same id': 'Nel backup ci sono due {records} con lo stesso ID',
  'Backup image #{n} is missing an id': "All'immagine n. {n} del backup manca l'ID",
  'Backup image "{id}" is missing its image data': 'All\'immagine "{id}" del backup mancano i dati',
  'Backup image "{id}" is not an embedded image data URL':
    'L\'immagine "{id}" del backup non è un\'immagine incorporata',
  'Backup image "{id}" exceeds the per-image size limit':
    'L\'immagine "{id}" del backup supera la dimensione massima per immagine',
  'That file is larger than any Fareleaf backup can be': 'Questo file è più grande di qualsiasi backup di Fareleaf',
  'That file is too large for this browser to read, or could not be opened':
    'Questo file è troppo grande per questo browser, oppure non è stato possibile aprirlo',
  "That file isn't valid JSON, so it isn't a Fareleaf backup":
    'Questo file non è un JSON valido, quindi non è un backup di Fareleaf',
  'Not a Fareleaf backup file': 'Non è un file di backup di Fareleaf',
  'This backup was made by a newer version of Fareleaf — update the app, then restore it':
    "Questo backup viene da una versione più recente di Fareleaf. Aggiorna l'app, poi ripristinalo",
  'Backup file is missing its reports list': "Nel file di backup manca l'elenco delle note spese",
  'Backup file has a malformed expenses list': "L'elenco delle spese nel file di backup è danneggiato",
  'Backup file has a malformed images list': "L'elenco delle immagini nel file di backup è danneggiato",
  'Backup file has more than {most} reports': 'Il file di backup contiene più di {most} note spese',
  'Backup file has more than {most} expenses': 'Il file di backup contiene più di {most} spese',
  'Backup file has too many images': 'Il file di backup contiene troppe immagini',
  'Backup report #{n} is malformed': 'La nota spese n. {n} del backup è danneggiata',
  'Backup expense #{n} is malformed': 'La spesa n. {n} del backup è danneggiata',
  'Backup expense #{n} lists more than {most} receipt pages':
    'La spesa n. {n} del backup ha più di {most} pagine di ricevuta',
  'Backup images exceed the total size limit': 'Le immagini del backup superano la dimensione totale consentita',
  'Backup profile is malformed': 'Il profilo nel backup è danneggiato',
  'Backup profile has more than {most} project numbers': 'Il profilo nel backup ha più di {most} numeri di progetto',
  'Untitled expense': 'Spesa senza titolo',
  'Backup file created — check it saved': 'File di backup creato. Controlla che sia stato salvato',
  'The backup file is in the downloads on this device. Save a copy somewhere else too, such as iCloud Drive or Google Drive.':
    'Il file di backup è nei download di questo dispositivo. Salvane una copia anche altrove, ad esempio in iCloud Drive o Google Drive.',
  '{list} and {n} more': '{list} e altri {n}',
  "Backup file created, but this browser couldn't read the receipt photo for {titles}, so it isn't in the file. Everything else is. Add the photo again, then back up once more.":
    "Il file di backup è stato creato, ma questo browser non è riuscito a leggere la foto della ricevuta di {titles}, quindi non è nel file. Tutto il resto c'è. Aggiungi di nuovo la foto, poi rifai il backup.",
  "This device's storage is full, so the rest weren't added. Free up space, then add the rest.":
    'La memoria di questo dispositivo è piena, quindi le altre ricevute non sono state aggiunte. Libera spazio, poi aggiungi le restanti.',
  "Couldn't load the part of the app that reads receipts. If you're offline, connect once so it can load, then try again.":
    "Impossibile caricare la parte dell'app che legge le ricevute. Se sei offline, connettiti una volta per caricarla, poi riprova.",
  'Receipt': 'Ricevuta',
  "Couldn't save this one. Try adding it again.": 'Impossibile salvare questa ricevuta. Prova ad aggiungerla di nuovo.',
  'Something went wrong, so the rest were not added.':
    'Qualcosa è andato storto, quindi le altre ricevute non sono state aggiunte.',
  'Day and month may be swapped': 'Giorno e mese potrebbero essere invertiti',
  'Outside the trip dates': 'Fuori dalle date del viaggio',
  'Date is in the future': 'La data è nel futuro',
  'Date is far from the others': 'La data è lontana dalle altre',
  'No date': 'Nessuna data',
  'No amount': 'Nessun importo',
  'No merchant': 'Nessun esercente',
  'Check the amount': "Controlla l'importo",
  'Check the currency': 'Controlla la valuta',
  'Or {date}?': 'O {date}?',
  'Possible duplicate': 'Possibile duplicato',
  "Couldn't process that photo — try again, or pick a different image.":
    "Impossibile elaborare questa foto. Riprova o scegli un'altra immagine.",
  "Couldn't read that PDF — it may be password-protected or corrupted. Try a different file.":
    'Impossibile leggere questo PDF. Potrebbe essere protetto da password o danneggiato. Prova un altro file.',
  "Couldn't open the PDF reader. If you're offline, connect once so it can load, then try again. Photos still work.":
    'Impossibile aprire il lettore PDF. Se sei offline, connettiti una volta per caricarlo, poi riprova. Le foto funzionano comunque.',
  'Working…': 'Attendi…',
  'Backup cancelled': 'Backup annullato',
  'Backup failed': 'Backup non riuscito',
  'Something went wrong': 'Qualcosa è andato storto',
  'This screen hit an error and could not be shown. Your reports and receipts are still stored on this device. Reloading usually fixes it. If it keeps happening, back up your data first.':
    "C'è stato un errore e questa schermata non può essere mostrata. Le tue note spese e le tue ricevute sono ancora su questo dispositivo. Di solito basta ricaricare. Se continua a succedere, fai prima un backup dei dati.",
  'Reload': 'Ricarica',
  'Back up now': 'Fai il backup ora',
  '<mail>Tell us what happened</mail> by email, so it can be fixed.':
    '<mail>Raccontaci cosa è successo</mail> via email, così possiamo risolvere.',
  "Couldn't turn that photo. Try again.": 'Impossibile ruotare la foto. Riprova.',
  'Enter the amount on the receipt before saving.': "Inserisci l'importo della ricevuta prima di salvare.",
  "The amount can't be negative — enter the total on the receipt.":
    "L'importo non può essere negativo. Inserisci il totale della ricevuta.",
  'Enter a title or a merchant before saving.': 'Inserisci un titolo o un esercente prima di salvare.',
  'Check the amount: {currency} has {n} decimal places at most.':
    "Controlla l'importo: {currency} ha al massimo {n} decimali.",
  'Finish the date, or clear all of it.': 'Completa la data o cancellala del tutto.',
  'Finish the time, or clear all of it.': "Completa l'ora o cancellala del tutto.",
  'Enter the time as hours and minutes, such as 19:05, or leave it blank.':
    "Inserisci l'ora con ore e minuti, come 19:05, o lasciala vuota.",
  'Enter the personal amount as a plain number, such as 1234.56.':
    "Inserisci l'importo personale come numero semplice, come 1234.56.",
  'For this refund, the personal amount has to be between {amount} and 0.00.':
    "Per questo rimborso, l'importo personale deve essere tra {amount} e 0.00.",
  'The personal amount has to be a number, and not less than zero.':
    "L'importo personale deve essere un numero non inferiore a zero.",
  "The personal amount can't be more than the expense total of {amount}.":
    "L'importo personale non può superare il totale della spesa, {amount}.",
  'Check the personal amount: {currency} has {n} decimal places at most.':
    "Controlla l'importo personale: {currency} ha al massimo {n} decimali.",
  'Enter what your card was charged as a plain number, such as 1234.56.':
    "Inserisci l'addebito sulla carta come numero semplice, come 1234.56.",
  'Enter the amount on the receipt as well as what your card was charged.':
    "Inserisci anche l'importo della ricevuta, oltre all'addebito sulla carta.",
  'What your card was charged has to be a number less than zero. Leave it blank to use the exchange rate.':
    "L'addebito sulla carta deve essere un numero inferiore a zero. Lascialo vuoto per usare il tasso di cambio.",
  'What your card was charged has to be a number more than zero. Leave it blank to use the exchange rate.':
    "L'addebito sulla carta deve essere un numero superiore a zero. Lascialo vuoto per usare il tasso di cambio.",
  'Check what your card was charged: {currency} has {n} decimal places at most.':
    "Controlla l'addebito sulla carta: {currency} ha al massimo {n} decimali.",
  "Couldn't save — this device's storage is full. Free up space, or remove the photo and try again.":
    'Impossibile salvare: la memoria di questo dispositivo è piena. Libera spazio, o rimuovi la foto e riprova.',
  "Couldn't save — something went wrong. Your details are still here; please try again.":
    'Impossibile salvare: qualcosa è andato storto. I tuoi dati sono ancora qui. Riprova.',
  'Deleted "{name}"': '"{name}" eliminata',
  'expense': 'spesa',
  'Back': 'Indietro',
  'Edit expense': 'Modifica spesa',
  'New expense': 'Nuova spesa',
  'Saving…': 'Salvataggio…',
  'Save': 'Salva',
  "Here's the receipt you hadn't saved yet": 'Ecco la ricevuta che non avevi ancora salvato',
  'Receipt, page {n}': 'Ricevuta, pagina {n}',
  'Show the receipt full size': 'Mostra la ricevuta a grandezza intera',
  '{n} pages': '{n} pagine',
  'Split this bill': 'Dividi questo conto',
  'Is there food or anything else on this bill? Split it, and each item becomes its own expense with the same receipt.': 'Ci sono pasti o altro su questo conto? Dividilo e ogni voce diventa una spesa a sé con la stessa ricevuta.',
  'Add another item': 'Aggiungi un’altra voce',
  'Item {n}': 'Voce {n}',
  '{amount} stays on this expense.': '{amount} restano in questa spesa.',
  '{amount} of this bill is already split into other expenses.': '{amount} di questo conto sono già divisi in altre spese.',
  'This was split off "{name}". If you change or delete it, check the amount there too.': 'Questa spesa è stata separata da "{name}". Se la modifichi o la elimini, controlla anche l’importo di quella.',
  'Enter an amount for each item, more than zero.': 'Inserisci un importo maggiore di zero per ogni voce.',
  'Enter a date for each item.': 'Inserisci una data per ogni voce.',
  'The items come to {items}. That has to be less than the whole bill, {amount}.': 'Le voci ammontano a {items}. Devono essere meno del conto intero, {amount}.',
  'Itemize this expense into the lines below. They add up to its amount.': 'Suddividi questa spesa nelle righe qui sotto. Insieme danno il suo importo.',
  'Rotate': 'Ruota',
  'Retake': 'Rifai la foto',
  'Replace': 'Sostituisci',
  'Remove': 'Rimuovi',
  'Scan with camera': 'Scansiona con la fotocamera',
  'Choose photo or PDF': 'Scegli foto o PDF',
  'Processing file…': 'Elaborazione del file…',
  'Getting ready to read receipts. The first time can take a minute…':
    'Preparazione alla lettura delle ricevute. La prima volta può richiedere un minuto…',
  'Reading receipt… {percent}%': 'Lettura della ricevuta… {percent}%',
  'Details read from the PDF. Check them below.': 'Dati letti dal PDF. Controllali e correggili qui sotto',
  'Receipt read. Check the details below.': 'Dati riconosciuti. Controllali e correggili qui sotto',
  'No amount found. If the photo is sideways, tap Rotate. Otherwise enter the amount below.':
    "Importo non trovato. Se la foto è di lato, tocca Ruota. Altrimenti inserisci l'importo qui sotto.",
  'No amount found. Check that the photo is upright and in focus, or enter the amount below.':
    "Importo non trovato. Controlla che la foto sia dritta e a fuoco, o inserisci l'importo qui sotto.",
  "Couldn't read the receipt. If the photo is sideways, tap Rotate. Otherwise enter the details below.":
    'Impossibile leggere la ricevuta. Se la foto è di lato, tocca Ruota. Altrimenti inserisci i dati qui sotto.',
  "Couldn't read the receipt. Enter the details below.": 'Impossibile leggere la ricevuta. Inserisci i dati a mano',
  "The part of the app that reads receipts hasn't downloaded yet. Connect to the internet and try again, or enter the details below.":
    "La parte dell'app che legge le ricevute non è ancora stata scaricata. Connettiti a Internet e riprova, o inserisci i dati qui sotto.",
  'Try again': 'Riprova',
  'Report': 'Nota spese',
  'New report': 'Nuova nota spese',
  'Amount': 'Importo',
  'Mileage': 'Rimborso chilometrico',
  'Add a receipt instead': 'Aggiungi invece una ricevuta',
  'Distance': 'Distanza',
  'Measured in': 'Misurata in',
  'Miles': 'Miglia',
  'Kilometers': 'Chilometri',
  'Rate per mile': 'Tariffa per miglio',
  'Rate per kilometer': 'Tariffa per chilometro',
  'The rate your company pays.': 'La tariffa pagata dalla tua azienda.',
  'Enter the distance as a number more than zero, with {n} decimal places at most.':
    'Inserisci la distanza come numero maggiore di zero, con al massimo {n} decimali.',
  'Enter the rate as a number more than zero, with {n} decimal places at most.':
    'Inserisci la tariffa come numero maggiore di zero, con al massimo {n} decimali.',
  'Enter a title before saving, such as where you drove.':
    'Inserisci un titolo prima di salvare, ad esempio il tragitto percorso.',
  'e.g. Home to the airport': "es. Da casa all'aeroporto",
  'Currency': 'Valuta',
  'Recent currencies': 'Valute recenti',
  "Couldn't tell the currency from this receipt. Check that it's right.":
    'Non è stato possibile capire la valuta da questa ricevuta. Controlla che sia giusta.',
  'Card charge in {currency} (optional)': 'Addebito sulla carta in {currency} (facoltativo)',
  'From your card statement': "Dall'estratto conto della carta",
  "Used for this expense instead of the report's exchange rate.":
    'Usato per questa spesa al posto del tasso di cambio della nota spese.',
  'Date': 'Data',
  'Time (optional)': 'Ora (facoltativa)',
  'The day and month could be either way round. Which is it?':
    'Giorno e mese potrebbero essere invertiti. Qual è la data giusta?',
  'Merchant': 'Esercente',
  "e.g. Joe's Diner": 'es. Trattoria da Gino',
  'Category': 'Categoria',
  'Title': 'Titolo',
  'e.g. Team lunch': 'es. Pranzo con i colleghi',
  'More details': 'Altri dettagli',
  'Personal amount (you repay)': 'Importo personale (da restituire)',
  'Notes': 'Note',
  'Optional details for the report': 'Dettagli facoltativi per la nota spese',
  'Save expense': 'Salva spesa',
  'Save and scan next': 'Salva e scansiona la prossima',
  'Delete expense': 'Elimina spesa',
  'Receipt, full size': 'Ricevuta a grandezza intera',
  'Close': 'Chiudi',
  'Receipts Express is now Fareleaf': 'Receipts Express ora si chiama Fareleaf',
  'The terms have changed': 'Le condizioni sono cambiate',
  'The privacy policy has changed': "L'informativa sulla privacy è cambiata",
  'Before you start': 'Prima di iniziare',
  'Your reports and receipts are all still here. An old icon on your Home Screen still works, so there is no need to replace it. If you do, back up first: deleting the icon can delete its receipts.':
    "Le tue note spese e le tue ricevute sono ancora tutte qui. Una vecchia icona nella schermata Home funziona ancora, quindi non serve sostituirla. Se lo fai, esegui prima un backup: eliminando l'icona potresti eliminare le sue ricevute.",
  '<b>New in the terms:</b> nobody may sell this app or a paid copy of it. Using it stays free, at work too.':
    '<b>Novità nelle condizioni:</b> nessuno può vendere questa app o una sua copia a pagamento. Usarla resta gratis, anche al lavoro.',
  "<b>New in the privacy policy:</b> it now says that the app's web host shows the author figures about visits, including IP addresses. They never include your receipts.":
    "<b>Novità nell'informativa sulla privacy:</b> ora dice che il servizio che ospita l'app mostra a chi l'ha creata dati sulle visite, inclusi gli indirizzi IP. Le tue ricevute non ne fanno mai parte.",
  'Fareleaf keeps every receipt and report on your own device. There are no accounts, and nothing you scan is sent to anyone.':
    'Fareleaf conserva ricevute e note spese sul tuo dispositivo. Non ci sono account, e niente di ciò che scansioni viene inviato a qualcuno.',
  'It is a free, independent personal project, provided as is — not a system of record. A browser can clear saved data, so export reports and save backups as you go.':
    "È un progetto personale gratuito e indipendente, fornito così com'è, e non è un archivio ufficiale. Un browser può cancellare i dati salvati, quindi esporta le note spese e fai backup man mano.",
  'By tapping <b>I Agree</b>, you agree to the <terms>Terms of Use</terms> and the <privacy>Privacy Policy</privacy>. If you scan a receipt from a pharmacy or a medical provider, the <health>Consumer Health Data Privacy Policy</health> covers it.':
    "Toccando <b>Accetto</b>, accetti le <terms>Condizioni d'uso</terms> e l'<privacy>Informativa sulla privacy</privacy> (in inglese). Se scansioni la ricevuta di una farmacia o di uno studio medico, vale l'<health>Informativa sui dati sanitari</health>.",
  'I Agree': 'Accetto',
  'Save a backup without agreeing': 'Fai il backup senza accettare',
  'Something went wrong saving your data — your last change may not have been saved. The usual cause is this browser running out of storage room. Back up your receipts now, free up space on your device, then reopen the expense and check the change is there.':
    'Qualcosa è andato storto nel salvare i dati e la tua ultima modifica potrebbe non essere stata salvata. Di solito succede quando il browser esaurisce lo spazio. Fai subito un backup delle ricevute, libera spazio sul dispositivo, poi riapri la spesa e controlla che la modifica ci sia.',
  'Something went wrong — your last action may not have finished. Reopen what you were working on and check it, and reload the app if this keeps happening.':
    "Qualcosa è andato storto e la tua ultima azione potrebbe non essere finita. Riapri ciò che stavi facendo e controllalo, e ricarica l'app se continua a succedere.",
  'Dismiss': 'Chiudi',
  'Add receipts': 'Aggiungi ricevute',
  'Reading receipt {at} of {total}…': 'Lettura della ricevuta {at} di {total}…',
  'Receipts read': 'Ricevute lette',
  "Keep the app open. Receipts are read on this device, and each one is saved as soon as it's read.":
    "Tieni aperta l'app. Le ricevute vengono lette su questo dispositivo e salvate man mano.",
  'Stop': 'Interrompi',
  '{n} receipt added': '{n} ricevuta aggiunta',
  '{n} receipts added': '{n} ricevute aggiunte',
  'No receipts added': 'Nessuna ricevuta aggiunta',
  'Filed by the date on each receipt. Amounts are in {currencies}. Check them against the receipts before you export.':
    'Ordinate per la data di ogni ricevuta. Gli importi sono in {currencies}. Confrontali con le ricevute prima di esportare.',
  '{a} and {b}': '{a} e {b}',
  'Open {report}': 'Apri {report}',
  'Add the other {n}': 'Aggiungi le altre {n}',
  'Try again ({n} receipt)': 'Riprova ({n} ricevuta)',
  'Try again ({n} receipts)': 'Riprova ({n} ricevute)',
  'To check': 'Da controllare',
  'Tap one to compare it with its photo.': 'Toccane una per confrontarla con la foto.',
  'Not added': 'Non aggiunte',
  'File {n}': 'File {n}',
  'Skipped, already in the app': "Saltate, già nell'app",
  'These are the same pictures as receipts you already have.': 'Sono le stesse immagini di ricevute che hai già.',
  'Everything else': 'Tutto il resto',
  'Added': 'Aggiunte',
  'Remove it again': 'Rimuovi questa ricevuta',
  'Remove all {n} again': 'Rimuovi tutte e {n}',
  'Project number': 'Numero di progetto',
  'Default — {project}': 'Predefinito: {project}',
  'No project number': 'Nessun numero di progetto',
  'Filed {date}': 'Presentata il {date}',
  'Changed since export': "Modificato dopo l'esportazione",
  'Exported {date}': 'Esportato il {date}',
  'Not exported · ended yesterday': 'Non esportato · finito ieri',
  'Not exported · ended {n} days ago': 'Non esportato · finito {n} giorni fa',
  'Brought back {n} expense, in a new report called "{report}".':
    '{n} spesa recuperata, in una nuova nota spese chiamata "{report}".',
  'Brought back {n} expenses, in a new report called "{report}".':
    '{n} spese recuperate, in una nuova nota spese chiamata "{report}".',
  'It has lost a receipt photo that is no longer on this device: {titles}. Photograph that receipt again if you can.':
    'Ha perso la foto di una ricevuta che non è più su questo dispositivo: {titles}. Se puoi, fotografa di nuovo quella ricevuta.',
  '{n} of them has lost a receipt photo that is no longer on this device: {titles}. Photograph that receipt again if you can.':
    '{n} di queste ha perso la foto di una ricevuta che non è più su questo dispositivo: {titles}. Se puoi, fotografa di nuovo quella ricevuta.',
  '{n} of them have lost a receipt photo that is no longer on this device: {titles}. Photograph those receipts again if you can.':
    '{n} di queste hanno perso la foto di una ricevuta che non è più su questo dispositivo: {titles}. Se puoi, fotografa di nuovo quelle ricevute.',
  'Discard this receipt? Its details and photo will be lost.':
    'Scartare questa ricevuta? I dati e la foto andranno persi.',
  'Backup failed — try again': 'Backup non riuscito. Riprova',
  "Couldn't bring them back. Nothing was changed. Try again.":
    'Impossibile recuperarle. Non è stato modificato nulla. Riprova.',
  "Couldn't restore: {reason}": 'Impossibile ripristinare: {reason}',
  "Couldn't read that file — is it a Fareleaf backup?": 'Impossibile leggere questo file. È un backup di Fareleaf?',
  'Restore cancelled — nothing was changed': 'Ripristino annullato. Non è stato modificato nulla',
  'Restored {reports}, {expenses}': 'Ripristinate: {reports}, {expenses}',
  '{n} report': '{n} nota spese',
  '{n} reports': '{n} note spese',
  '{n} expense': '{n} spesa',
  '{n} expenses': '{n} spese',
  '{restored} from a damaged file.': '{restored} da un file danneggiato.',
  "The profile in the backup couldn't be saved either, so this device's own is unchanged.":
    'Non è stato possibile salvare nemmeno il profilo del backup, quindi quello di questo dispositivo non è cambiato.',
  "{restored} — but the profile in the backup couldn't be saved, so this device's own is unchanged":
    '{restored}. Non è stato però possibile salvare il profilo del backup, quindi quello di questo dispositivo non è cambiato',
  "Couldn't restore: this device's storage is full. Nothing was changed. Free up space, then restore again.":
    'Impossibile ripristinare: la memoria di questo dispositivo è piena. Non è stato modificato nulla. Libera spazio, poi ripristina di nuovo.',
  "Couldn't restore: this looks like a private window, and Safari doesn't keep photos in one. Nothing was changed. Open Fareleaf in a normal window and restore there.":
    'Impossibile ripristinare: sembra una finestra privata, dove Safari non conserva le foto. Non è stato modificato nulla. Apri Fareleaf in una finestra normale e ripristina lì.',
  "Couldn't restore — try again": 'Impossibile ripristinare. Riprova',
  'Time for a weekly backup?': 'Facciamo il backup settimanale?',
  'Backup': 'Backup',
  '{n} expense added since your last backup on {date}.': "{n} spesa aggiunta dall'ultimo backup del {date}.",
  '{n} expenses added since your last backup on {date}.': "{n} spese aggiunte dall'ultimo backup del {date}.",
  'No backup yet.': 'Ancora nessun backup.',
  'Save the backup file to iCloud Drive or Google Drive, and you still have your receipts if you lose or change this device.':
    'Salva il file di backup in iCloud Drive o Google Drive e avrai ancora le tue ricevute se perdi o cambi questo dispositivo.',
  'Last backup {date}': 'Ultimo backup: {date}',
  'Backs up all reports and receipt photos to a file. New device? Tap Restore and choose that file.':
    'Salva tutte le note spese e le foto delle ricevute in un file. Nuovo dispositivo? Tocca Ripristina e scegli quel file.',
  'Save a copy elsewhere': 'Salva una copia altrove',
  'Not now': 'Non ora',
  'Restore': 'Ripristina',
  'Close search': 'Chiudi ricerca',
  'Search expenses': 'Cerca spese',
  'Menu': 'Menu',
  'Search all expenses': 'Cerca in tutte le spese',
  'Search all expenses by title, merchant, or amount…': 'Cerca in tutte le spese per titolo, esercente o importo…',
  'Clear search': 'Cancella ricerca',
  'Close menu': 'Chiudi menu',
  'Profile': 'Profilo',
  "Optional — fill in what applies and it'll appear on the summary page of your PDF exports.":
    'Facoltativo. Ciò che compili appare nella pagina di riepilogo dei PDF esportati.',
  'Name': 'Nome',
  'Employee ID': 'ID dipendente',
  'Cost Center': 'Centro di costo',
  'Cost center': 'Centro di costo',
  'Project numbers': 'Numeri di progetto',
  "Save the projects you charge to, then pick one per report — each report's PDF prints its own project number.":
    'Salva i progetti a cui addebiti le spese, poi scegline uno per nota spese. Il PDF di ogni nota spese mostra il suo numero di progetto.',
  'Default': 'Predefinito',
  'Make default': 'Usa sempre',
  'Remove project {project}': 'Rimuovi il progetto {project}',
  'Project number to add': 'Numero di progetto da aggiungere',
  'Add': 'Aggiungi',
  "New reports start on the default and can be switched from the report's own menu.":
    'Le nuove note spese partono da quello predefinito. Puoi cambiarlo dal menu di ogni nota spese.',
  "Changes the app's screens. Exported PDFs and CSVs have their own language, picked when you export a report. Receipts are read as before.":
    "Cambia le schermate dell'app. I PDF e i CSV esportati hanno una lingua propria, da scegliere quando esporti una nota spese. Le ricevute vengono lette come prima.",
  'Appearance': 'Aspetto',
  'Light or dark': 'Chiaro o scuro',
  'Automatic': 'Automatico',
  'Light': 'Chiaro',
  'Dark': 'Scuro',
  'Automatic goes by your device\'s own setting. Exported PDFs always have white pages.': '"Automatico" segue l\'impostazione del dispositivo. I PDF esportati hanno sempre pagine bianche.',
  'PDF logo': 'Logo del PDF',
  'Your logo': 'Il tuo logo',
  'None': 'Nessuno',
  'Add your logo': 'Aggiungi il tuo logo',
  'Choose another': 'Scegline un altro',
  "This picture couldn't be used. Try a PNG or JPEG.": 'Non è stato possibile usare questa immagine. Prova con un PNG o un JPEG.',
  'Printed in place of the Fareleaf logo, in every theme. It stays on this device and goes into your backups.': 'Stampato al posto del logo Fareleaf, in tutti i temi. Resta su questo dispositivo ed è incluso nei tuoi backup.',
  'PDF theme': 'Tema del PDF',
  'Sets the look of the PDFs you export. Plain has no Fareleaf logo.': 'Imposta l’aspetto dei PDF che esporti. Semplice non ha il logo Fareleaf.',
  'Forest': 'Foresta',
  'Ocean': 'Oceano',
  'Autumn': 'Autunno',
  'Blossom': 'Fiore di ciliegio',
  'Lavender': 'Lavanda',
  'Plain': 'Semplice',
  'Holiday decorations': 'Decorazioni natalizie',
  "Lights, snow and a greeting on the app's screens from November 15 to January 6. Exported PDFs never show them.":
    "Luci, neve e un saluto nelle schermate dell'app dal 15 novembre al 6 gennaio. I PDF esportati non le mostrano mai.",
  'Feedback': 'Commenti',
  'Something not working, or missing?': 'Qualcosa non funziona o manca?',
  'Send feedback': 'Invia un commento',
  "Opens an email in your mail app, with the app's version in the subject. Leave out receipts you don't want to share.":
    "Apre un'email nella tua app di posta, con la versione dell'app nell'oggetto. Non includere ricevute che non vuoi condividere.",
  'About': 'Informazioni',
  'Fareleaf scans your receipts with on-device OCR, organizes them into expense reports, and exports polished PDFs.':
    'Fareleaf scansiona le ricevute con il riconoscimento del testo sul dispositivo, le organizza in note spese ed esporta PDF curati.',
  'Everything stays on your device — receipts and reports are stored locally and are never uploaded anywhere. Use the Backup card on the home screen to keep an off-device copy.':
    'Tutto resta sul tuo dispositivo: ricevute e note spese sono salvate localmente e non vengono mai caricate altrove. Usa la scheda Backup nella schermata iniziale per tenere una copia fuori dal dispositivo.',
  "There is no copy on a server, so back up now and then. Clearing this site's data, deleting the app or changing devices can leave you without your receipts. A browser can also clear saved data to free up space or, in a Safari tab, after about a week without a visit.":
    "Non c'è una copia su un server, quindi fai un backup ogni tanto. Se cancelli i dati di questo sito, elimini l'app o cambi dispositivo, puoi restare senza ricevute. Anche il browser può cancellare i dati salvati per liberare spazio o, in un pannello di Safari, dopo circa una settimana senza visite.",
  'Privacy Policy': 'Informativa sulla privacy (in inglese)',
  'Terms of Use': "Condizioni d'uso (in inglese)",
  'Consumer Health Data Privacy Policy': 'Informativa sui dati sanitari (in inglese)',
  'Free, with no ads. The code is public, so anyone can check what the app does.':
    "Gratis e senza pubblicità. Il codice è pubblico, quindi chiunque può controllare cosa fa l'app.",
  'View the source code': 'Vedi il codice sorgente',
  'Fareleaf was called Receipts Express before version 1.27.0.':
    'Prima della versione 1.27.0, Fareleaf si chiamava Receipts Express.',
  'Version {version}': 'Versione {version}',
  'Exported PDFs are your responsibility once saved or shared outside this app.':
    'I PDF esportati sono sotto la tua responsabilità una volta salvati o condivisi fuori da questa app.',
  'Unsaved receipt': 'Ricevuta non salvata',
  '{receipt} was still open when the app closed.': "{receipt} era ancora aperta quando l'app è stata chiusa.",
  'A receipt': 'Una ricevuta',
  'Continue': 'Continua',
  'Discard': 'Scarta',
  'No matches': 'Nessun risultato',
  'Try a different title, merchant, or amount.': 'Prova con un altro titolo, esercente o importo.',
  'Unknown report': 'Nota spese sconosciuta',
  'Loading…': 'Caricamento…',
  'No reports yet': 'Ancora nessuna nota spese',
  'Scan a receipt and it starts a report for you. Already have photos of them? Tap Add many and choose them all at once.':
    "Scansiona una ricevuta e l'app crea una nota spese. Hai già le foto? Tocca Più foto e sceglile tutte insieme.",
  'Install Fareleaf first': 'Prima installa Fareleaf',
  "Add Fareleaf to your Home Screen before your first receipt. Receipts you scan in Safari don't move over by themselves.":
    'Aggiungi Fareleaf alla schermata Home prima della prima ricevuta. Le ricevute scansionate in Safari non si spostano da sole.',
  "Open Safari's menu beside the address, then tap Share.":
    "Apri il menu di Safari accanto all'indirizzo, poi tocca Condividi.",
  'Tap Add to Home Screen. It may be under View More.':
    "Tocca Aggiungi alla schermata Home. Potrebbe essere più in basso, nell'elenco completo.",
  'Open Fareleaf from its new icon.': 'Apri Fareleaf dalla nuova icona.',
  'Reports': 'Note spese',
  'Filed': 'Presentate',
  '{n} hidden expense found': '{n} spesa nascosta trovata',
  '{n} hidden expenses found': '{n} spese nascoste trovate',
  'Hidden expenses': 'Spese nascoste',
  "It was saved into a report that had been deleted in another tab, so the app couldn't show it. Bring it back in a new report, then keep or delete it there.":
    "È stata salvata in una nota spese eliminata in un altro pannello, quindi l'app non poteva mostrarla. Recuperala in una nuova nota spese, poi tienila o eliminala lì.",
  "They were saved into a report that had been deleted in another tab, so the app couldn't show them. Bring them back in a new report, then keep or delete them there.":
    "Sono state salvate in una nota spese eliminata in un altro pannello, quindi l'app non poteva mostrarle. Recuperale in una nuova nota spese, poi tienile o eliminale lì.",
  'Bring it back': 'Recuperala',
  'Bring them back': 'Recuperale',
  'OK': 'OK',
  'Report name': 'Nome della nota spese',
  'Report name — e.g. NYC Trip July': 'Nome della nota spese, es. Roma luglio',
  'Trip dates and meal allowance are optional. With no dates, the report uses the dates on its receipts.':
    "Le date del viaggio e l'indennità pasti sono facoltative. Senza date, la nota spese usa quelle delle ricevute.",
  'Trip start': 'Inizio viaggio',
  'Trip end': 'Fine viaggio',
  'Daily meal allowance': 'Indennità pasti giornaliera',
  'Allowance currency': "Valuta dell'indennità",
  'First day meals': 'Pasti del primo giorno',
  'Last day meals': "Pasti dell'ultimo giorno",
  'Breakfast amount': 'Importo colazione',
  'Lunch amount': 'Importo pranzo',
  'Dinner amount': 'Importo cena',
  "Uncheck a meal your company doesn't pay for on that day of the trip. A third of the daily allowance comes off, or the amount you enter for that meal. This goes by the trip dates you enter.":
    "Togli la spunta a un pasto che la tua azienda non paga in quel giorno del viaggio. Viene tolto un terzo dell'indennità giornaliera, o l'importo che inserisci per quel pasto. Valgono le date del viaggio inserite.",
  'Cancel': 'Annulla',
  'Create': 'Crea',
  'Scan receipt': 'Scansiona ricevuta',
  'Add many': 'Più foto',
  'Finish the trip date, or clear all of it.': 'Completa la data del viaggio o cancellala del tutto.',
  'Close the menu and keep the trip dates already saved?': 'Chiudere il menu e tenere le date del viaggio già salvate?',
  "One of the fields has something in it that can't be read.":
    'Uno dei campi contiene qualcosa che non si può leggere.',
  'Close the menu and keep what was already saved?': 'Chiudere il menu e tenere ciò che era già salvato?',
  "Couldn't create the {file} — please try again.": 'Impossibile creare il file {file}. Riprova.',
  'Meals {amount}/day': 'Pasti {amount}/giorno',
  'Back to reports': 'Torna alle note spese',
  'Exporting PDF…': 'Esportazione PDF…',
  'Exporting CSV…': 'Esportazione CSV…',
  'Export': 'Esporta',
  'Before you export': 'Prima di esportare',
  'Every expense has a date and an amount, and every one but mileage has a receipt.':
    'Ogni spesa ha una data e un importo e, tranne i rimborsi chilometrici, una ricevuta.',
  'Every expense has a date, an amount and a receipt.': 'Ogni spesa ha una data, un importo e una ricevuta.',
  'Export as PDF': 'Esporta in PDF',
  'Export as CSV': 'Esporta in CSV',
  'PDF and CSV language': 'Lingua di PDF e CSV',
  'Personal Amount': 'Importo personale',
  'Personal Amount in {currency}': 'Importo personale in {currency}',
  'Expense Report': 'Nota spese',
  '{start} to {end}': 'Dal {start} al {end}',
  'Expenses': 'Spese',
  'Prepared': 'Preparata il',
  'Business total': "Totale a carico dell'azienda",
  'Expense': 'Spesa',
  'Personal': 'Personale',
  'In {currency}': 'In {currency}',
  'No rate': 'Nessun tasso',
  'Total spent': 'Totale speso',
  'Total spent in US dollars': 'Totale speso in dollari USA',
  'Less personal charges, paid by the employee': 'Meno le spese personali, a carico del dipendente',
  'In US dollars without {currencies}: {amount}': 'In dollari USA, senza {currencies}: {amount}',
  'No exchange rate set for {currencies}, so the total is given in each currency.':
    'Nessun tasso di cambio per {currencies}, quindi il totale è indicato in ogni valuta.',
  'Exchange rates entered by the employee: {rates}': 'Tassi di cambio inseriti dal dipendente: {rates}',
  'US dollar amount charged to the card, entered by the employee: expense {numbers}':
    'Importo in dollari USA addebitato sulla carta, inserito dal dipendente: spesa {numbers}',
  'US dollar amount charged to the card, entered by the employee: expenses {numbers}':
    'Importo in dollari USA addebitato sulla carta, inserito dal dipendente: spese {numbers}',
  'page {page} of {total}': 'pagina {page} di {total}',
  'Page {page} of {total}': 'Pagina {page} di {total}',
  "This receipt's photo could not be read": 'Non è stato possibile leggere la foto di questa ricevuta',
  'No receipt image': 'Nessuna immagine della ricevuta',
  '{amount} charged to card': '{amount} addebitati sulla carta',
  '{amount} personal': '{amount} personali',
  'Receipt with expense {n}': 'Ricevuta con la spesa {n}',
  'The receipt is with expense {n}': 'La ricevuta è con la spesa {n}',
  'This receipt also covers expense {expenses}': 'Questa ricevuta copre anche la spesa {expenses}',
  'This receipt also covers expenses {expenses}': 'Questa ricevuta copre anche le spese {expenses}',
  'Report Name': 'Nome della nota spese',
  'Exchange Rate to {currency}': 'Tasso di cambio in {currency}',
  'Distance Unit': 'Unità di distanza',
  'Rate per Unit': 'Tariffa per unità',
  'Total spent in {currency}': 'Totale speso in {currency}',
  'In {currency} without {currencies}: {amount}': 'In {currency}, senza {currencies}: {amount}',
  '{currency} amount charged to the card, entered by the employee: expense {numbers}':
    'Importo in {currency} addebitato sulla carta, inserito dal dipendente: spesa {numbers}',
  '{currency} amount charged to the card, entered by the employee: expenses {numbers}':
    'Importo in {currency} addebitato sulla carta, inserito dal dipendente: spese {numbers}',
  'Copy to expense system': 'Copia nel sistema spese',
  'Tap a line to copy it, then paste it into Oracle or whichever system you use.':
    'Tocca una riga per copiarla, poi incollala in Oracle o nel sistema che usi.',
  'There are no expenses to copy in this report.': 'In questa nota spese non ci sono spese da copiare.',
  'Every expense is entered. Attach the PDF, then mark the report filed in its menu.':
    'Tutte le spese sono inserite. Allega il PDF, poi segna la nota spese come presentata nel suo menu.',
  'Expense {at} of {total}': 'Spesa {at} di {total}',
  'Entered': 'Inserita',
  'Changed since you entered it': "Modificata dopo l'inserimento",
  '{n} expense left to enter': '{n} spesa da inserire',
  '{n} expenses left to enter': '{n} spese da inserire',
  'Expense type': 'Tipo di spesa',
  'Amount in {currency}': 'Importo in {currency}',
  'Description': 'Descrizione',
  'Copied': 'Copiato',
  "Couldn't copy. Type it in instead.": 'Impossibile copiare. Scrivilo a mano.',
  "Couldn't save that. Please try again.": 'Impossibile salvare. Riprova.',
  'Your personal part, {amount}, is left out.': 'La tua parte personale, {amount}, non è inclusa.',
  'Previous': 'Precedente',
  'Next': 'Successiva',
  'Mark entered': 'Segna come inserita',
  'Not entered yet': 'Non ancora inserita',
  'Typing on another computer? Send yourself the list and copy from there.':
    'Scrivi su un altro computer? Inviati la lista e copia da lì.',
  'Send the list': 'Invia la lista',
  'List copied. Paste it into an email or a note.': "Lista copiata. Incollala in un'email o in una nota.",
  "Couldn't copy the list. Export the report as a PDF instead.":
    'Impossibile copiare la lista. Esporta invece la nota spese in PDF.',
  'Match your expense system': 'Adatta al tuo sistema spese',
  'Type each name as its list of expense types has it. They are kept for every report.':
    'Scrivi ogni nome come appare nel suo elenco dei tipi di spesa. Restano salvati per tutte le note spese.',
  'How it writes dates': 'Come scrive le date',
  '{n} expense is all personal, so it is not listed here.': '{n} spesa è tutta personale, quindi non è elencata qui.',
  '{n} expenses are all personal, so they are not listed here.':
    '{n} spese sono tutte personali, quindi non sono elencate qui.',
  'Report settings': 'Impostazioni della nota spese',
  'Printed on reports': 'Stampato sulle note spese',
  'App': 'App',
  'Help': 'Aiuto',
  'On': 'Sì',
  'Off': 'No',
  'Trip': 'Viaggio',
  'Money': 'Denaro',
  'Missing: {currencies}': 'Manca: {currencies}',
  'Not filed': 'Non presentata',
  'First and last day': 'Primo e ultimo giorno',
  'Add trip dates and meal allowance': 'Aggiungi date del viaggio e indennità pasti',
  'Exchange rates': 'Tassi di cambio',
  'Home currency': 'Valuta principale',
  "The currency of this report's totals, here and in the PDF and CSV. Each home currency has its own exchange rates and card charges, which are kept if you change it.":
    'La valuta dei totali di questa nota spese, qui, nel PDF e nel CSV. Ogni valuta principale ha i propri tassi di cambio e addebiti sulla carta, che restano salvati se la cambi.',
  'New reports give their totals in this currency. To change a report you already have, use its own menu.':
    'Le nuove note spese danno i totali in questa valuta. Per cambiare una nota spese che hai già, usa il suo menu.',
  'Excludes {currencies}: no rate set': 'esclude {currencies}: nessun tasso impostato',
  'e.g. 1.08': 'es. 1.08',
  'Trip dates': 'Date del viaggio',
  "Sets Day 1 for this report's timeline and PDF. Left blank, the report uses the dates on its receipts.":
    'Imposta il giorno 1 per la cronologia e il PDF di questa nota spese. Se vuoto, la nota spese usa le date delle ricevute.',
  'Not set': 'Non impostato',
  'Project Number': 'Numero di progetto',
  "Which project this report is charged to — it's printed on the PDF summary page.":
    'Il progetto a cui è addebitata questa nota spese. È stampato nella pagina di riepilogo del PDF.',
  'A number you add here is saved for your other reports too.': 'Un numero aggiunto qui viene salvato anche per le altre note spese.',
  'Charge to': 'Addebita a',
  'Status': 'Stato',
  'Last exported {when}.': 'Ultima esportazione: {when}.',
  'The report has changed since, so export it again to include that.':
    'Da allora la nota spese è cambiata, quindi esportala di nuovo per includere le modifiche.',
  'Not exported yet.': 'Non ancora esportato.',
  "Mark the report filed once it's in your expense system. Filed reports move to the bottom of the home screen.":
    'Segna la nota spese come presentata quando è nel sistema della tua azienda. Le note spese presentate vanno in fondo alla schermata iniziale.',
  'Delete': 'Elimina',
  "Removes this report with all its expenses and receipts. You can undo it for a few seconds afterwards; after that it's gone unless you have a backup.":
    'Rimuove questa nota spese con tutte le spese e le ricevute. Puoi annullare per qualche secondo; dopo, è persa a meno che tu non abbia un backup.',
  'Delete report': 'Elimina nota spese',
  'Search expenses in this report': 'Cerca in questa nota spese',
  'Search title, merchant, or amount…': 'Cerca titolo, esercente o importo…',
  '(rename)': '(rinomina)',
  '{shown} of {n} match': '{shown} di {n} risultato',
  '{shown} of {n} matches': '{shown} di {n} risultati',
  '{home} total needs a rate for {currencies}': 'Per il totale in {home} manca il tasso di {currencies}',
  '{amount} in {currency}': '{amount} in {currency}',
  'Personal charges to repay: <b>{amount}</b>': 'Spese personali da restituire: <b>{amount}</b>',
  'No expenses yet': 'Ancora nessuna spesa',
  'Scan your first receipt, or tap Add many to choose photos you already have.':
    'Scansiona la prima ricevuta, o tocca Più foto per scegliere foto che hai già.',
  'Add a date so it lands on the right day': 'Aggiungi una data per metterla nel giorno giusto',
  '{amount} charged': '{amount} addebitati',
  'Add expense': 'Aggiungi spesa',
  'Taken {when}': 'Creato: {when}',
  'No export date recorded': 'Nessuna data di esportazione registrata',
  'This file is damaged. {records} can be brought back from it.':
    'Questo file è danneggiato. Si possono recuperare {records}.',
  'It holds {records}.': 'Contiene {records}.',
  "{n} record already on this device will be replaced by the copy in the backup, even where this device's copy is newer. That can't be undone.":
    '{n} elemento già su questo dispositivo sarà sostituito dalla copia nel backup, anche se quello del dispositivo è più recente. Non si può annullare.',
  "{n} records already on this device will be replaced by the copy in the backup, even where this device's copy is newer. That can't be undone.":
    '{n} elementi già su questo dispositivo saranno sostituiti dalla copia nel backup, anche se quelli del dispositivo sono più recenti. Non si può annullare.',
  'No report or expense already on this device will be replaced.':
    'Nessuna nota spese e nessuna spesa già su questo dispositivo sarà sostituita.',
  "{n} receipt page the expenses refer to is not in this file, or can't be read, so it will be missing after the restore.":
    '{n} pagina di ricevuta a cui fanno riferimento le spese non è in questo file o non è leggibile, quindi mancherà dopo il ripristino.',
  "{n} receipt pages the expenses refer to are not in this file, or can't be read, so they will be missing after the restore.":
    '{n} pagine di ricevuta a cui fanno riferimento le spese non sono in questo file o non sono leggibili, quindi mancheranno dopo il ripristino.',
  '{n} receipt page the expenses refer to is not in this file, so it will be missing after the restore.':
    '{n} pagina di ricevuta a cui fanno riferimento le spese non è in questo file, quindi mancherà dopo il ripristino.',
  '{n} receipt pages the expenses refer to are not in this file, so they will be missing after the restore.':
    '{n} pagine di ricevuta a cui fanno riferimento le spese non sono in questo file, quindi mancheranno dopo il ripristino.',
  "{n} expense in this file belongs to a report the file doesn't have, so it will be left out. The app had no way to show it.":
    "{n} spesa in questo file appartiene a una nota spese che nel file non c'è, quindi sarà esclusa. L'app non aveva modo di mostrarla.",
  "{n} expenses in this file belong to a report the file doesn't have, so they will be left out. The app had no way to show them.":
    "{n} spese in questo file appartengono a una nota spese che nel file non c'è, quindi saranno escluse. L'app non aveva modo di mostrarle.",
  "{n} expense has an amount this file couldn't hold, so it will be restored as 0. Check it after the restore.":
    '{n} spesa ha un importo che questo file non poteva contenere, quindi sarà ripristinata a 0. Controllala dopo il ripristino.',
  "{n} expenses have amounts this file couldn't hold, so they will be restored as 0. Check them after the restore.":
    '{n} spese hanno importi che questo file non poteva contenere, quindi saranno ripristinate a 0. Controllale dopo il ripristino.',
  "{n} report has a daily meal allowance this file couldn't hold, so it will be restored with none. Set it again in the report menu.":
    "{n} nota spese ha un'indennità pasti che questo file non poteva contenere, quindi sarà ripristinata senza. Impostala di nuovo nel menu della nota spese.",
  "{n} reports have daily meal allowances this file couldn't hold, so they will be restored with none. Set them again in the report menu.":
    "{n} note spese hanno un'indennità pasti che questo file non poteva contenere, quindi saranno ripristinate senza. Impostala di nuovo nel menu di ogni nota spese.",
  'The name, employee ID, cost center and project numbers saved on this device will be replaced by the ones in the backup.':
    'Nome, ID dipendente, centro di costo e numeri di progetto salvati su questo dispositivo saranno sostituiti da quelli del backup.',
  'The file stops partway through its reports, so any other reports, and expenses and photos, are lost.':
    'Il file si interrompe a metà delle note spese, quindi eventuali altre note spese, le spese e le foto sono perse.',
  'The file stops partway through its expenses. Any after that point are lost, and there is no way to tell how many. So are the photos, which come after them.':
    'Il file si interrompe a metà delle spese. Quelle successive sono perse e non si può sapere quante siano. Sono perse anche le foto, che vengono dopo.',
  'The file stops partway through its photos. The reports and expenses come before the photos, so the cut lost none of those.':
    'Il file si interrompe a metà delle foto. Note spese e spese vengono prima delle foto, quindi non ne è andata persa nessuna.',
  "At least {records} in the file can't be read and will be left out.":
    'Almeno {records} nel file non si possono leggere e saranno esclusi.',
  '{n} record has the same id as an earlier one in the file. Only the first of each is used.':
    '{n} elemento ha lo stesso ID di uno precedente nel file. Si usa solo il primo di ognuno.',
  '{n} records have the same id as an earlier one in the file. Only the first of each is used.':
    '{n} elementi hanno lo stesso ID di uno precedente nel file. Si usa solo il primo di ognuno.',
  '{n} photo in the file belongs to no expense that can be read, so it will be left out.':
    '{n} foto nel file non appartiene a nessuna spesa leggibile, quindi sarà esclusa.',
  '{n} photos in the file belong to no expense that can be read, so they will be left out.':
    '{n} foto nel file non appartengono a nessuna spesa leggibile, quindi saranno escluse.',
  "If the file held your name, employee ID, cost center and project numbers, they can't be read. The ones on this device stay as they are.":
    'Se il file conteneva nome, ID dipendente, centro di costo e numeri di progetto, non si possono leggere. Quelli su questo dispositivo restano come sono.',
  '{n} expense whose report can\'t be read will go into a new report called "Recovered expenses".':
    '{n} spesa la cui nota spese non è leggibile andrà in una nuova nota spese chiamata "Spese recuperate".',
  '{n} expenses whose report can\'t be read will go into a new report called "Recovered expenses".':
    '{n} spese la cui nota spese non è leggibile andranno in una nuova nota spese chiamata "Spese recuperate".',
  '{n} expense already on this device will stay as it is, because the file has lost its photo.':
    "{n} spesa già su questo dispositivo resterà com'è, perché il file ha perso la sua foto.",
  '{n} expenses already on this device will stay as they are, because the file has lost their photos.':
    '{n} spese già su questo dispositivo resteranno come sono, perché il file ha perso le loro foto.',
  'anything after the point where the file stops': 'tutto ciò che segue il punto in cui il file si interrompe',
  'at least {records}': 'almeno {records}',
  '{n} receipt photo': '{n} foto di ricevuta',
  '{n} receipt photos': '{n} foto di ricevute',
  '{n} photo with no readable expense': '{n} foto senza una spesa leggibile',
  '{n} photos with no readable expense': '{n} foto senza una spesa leggibile',
  'any profile it held': "l'eventuale profilo che conteneva",
  'Not recovered: {list}.': 'Non recuperati: {list}.',
  'Check the amounts against your receipts, and keep the file.':
    'Confronta gli importi con le ricevute e conserva il file.',
  'Restore what can be read?': 'Ripristinare ciò che è leggibile?',
  'Restore this backup?': 'Ripristinare questo backup?',
  'Replace and restore': 'Sostituisci e ripristina',
  'Done': 'Fatto',
  'Backup failed. Try again.': 'Backup non riuscito. Riprova.',
  'Save a copy of your receipts': 'Salva una copia delle ricevute',
  "This browser can clear Fareleaf's saved data if you don't open it for about a week. A backup file keeps a copy. The Home Screen app isn't cleared that way, but it starts empty, so restore your backup there.":
    "Questo browser può cancellare i dati di Fareleaf se non lo apri per circa una settimana. Un file di backup ne conserva una copia. L'app nella schermata Home non viene cancellata così, ma parte vuota, quindi ripristina lì il tuo backup.",
  "Couldn't open — try again.": 'Impossibile aprire. Riprova.',
  "Couldn't undo — try again.": 'Impossibile annullare. Riprova.',
  'You have an unsaved expense in progress. Reloading now will discard it. Reload anyway?':
    'Hai una spesa non salvata. Se ricarichi ora, andrà persa. Ricaricare comunque?',
  'A new version is running. Reload when you have saved.': 'È in uso una nuova versione. Ricarica dopo aver salvato.',
  'A new version is ready.': 'È pronta una nuova versione.',
  'Updating…': 'Aggiornamento…',
  'Refresh': 'Aggiorna',
  'Later': 'Più tardi',
  'Flight to Denver': 'Volo per Denver',
  'Lunch': 'Pranzo',
  'Dinner': 'Cena',
  'Hotel': 'Hotel',
  'Breakfast': 'Colazione',
  'Taxi to the airport': "Taxi per l'aeroporto",
  'Sample report': 'Nota spese di esempio',
  'Denver site visit': 'Visita alla sede di Denver',
  'Trip receipts in.': 'Dentro le ricevute del viaggio.',
  'A finished expense report out.': 'Fuori una nota spese finita.',
  'Free, no ads, and the code is public. Your receipts stay on your device.':
    'Gratis, senza pubblicità e con il codice pubblico. Le ricevute restano sul tuo dispositivo.',
  'Try it': 'Provalo',
  'No account and nothing to install.': 'Nessun account e niente da installare.',
  'Scan each receipt': 'Scansiona ogni ricevuta',
  'Take a photo. Fareleaf reads the merchant, date and amount for you to check.':
    'Scatta una foto. Fareleaf legge esercente, data e importo, e tu li controlli.',
  'See the trip day by day': 'Guarda il viaggio giorno per giorno',
  'Each receipt goes under its date, with your daily meal allowance worked out.':
    "Ogni ricevuta va sotto la sua data, con l'indennità pasti giornaliera già calcolata.",
  'Send one PDF': 'Invia un solo PDF',
  'Export a report with every receipt attached, or a CSV for a spreadsheet.':
    'Esporta una nota spese con tutte le ricevute allegate, o un CSV per un foglio di calcolo.',
  'Source code': 'Codice sorgente',
  'It reads receipts in English, French, Spanish, German, Italian, Portuguese, Dutch, Japanese and Chinese. With other languages, expect to type most of it in yourself.':
    'Legge le ricevute in italiano, inglese, francese, spagnolo, tedesco, portoghese, olandese, giapponese e cinese. Nelle altre lingue dovrai inserire quasi tutto a mano.',
  'Happy Thanksgiving, and safe travels this holiday.': 'Buon Ringraziamento e buon viaggio.',
  'Happy holidays, and safe travels into the new year.': 'Buone feste e buon viaggio nel nuovo anno.',
  "Couldn't save: this looks like a private window, and Safari doesn't keep photos in one. Open Fareleaf in a normal window and add the receipt there. Anything saved in a private window is erased when it closes.":
    'Impossibile salvare: sembra una finestra privata, dove Safari non conserva le foto. Apri Fareleaf in una finestra normale e aggiungi lì la ricevuta. Tutto ciò che salvi in una finestra privata si cancella quando la chiudi.',
  'Expenses, {month}': 'Spese, {month}',
  'Recovered expenses': 'Spese recuperate',
  'Fareleaf was updated in another tab. Reload this tab to keep using it?':
    'Fareleaf è stato aggiornato in un altro pannello. Ricaricare questo pannello per continuare a usarlo?',
  'Food not totalled · meals in more than one currency': 'Pasti non sommati · in più di una valuta',
  'Food not totalled · no exchange rate for {currencies}':
    'Pasti non sommati · nessun tasso di cambio per {currencies}',
  'Food {used} used · {rest} over': 'Pasti {used} usati · {rest} in eccesso',
  'Food {used} used · {rest} left': 'Pasti {used} usati · {rest} rimasti',
  'Food {used} used of {allowance} · {rest} over': 'Pasti {used} usati su {allowance} · {rest} in eccesso',
  'Food {used} used of {allowance} · {rest} left': 'Pasti {used} usati su {allowance} · {rest} rimasti',
  'Mixed currencies': 'Valute diverse',
  'No {currencies} rate': 'Nessun tasso per {currencies}',
  'Meals today': 'Pasti di oggi',
  "Set the allowance's currency in the report's menu": "Imposta la valuta dell'indennità nel menu della nota spese",
  "Add the exchange rate in the report's menu": 'Aggiungi il tasso di cambio nel menu della nota spese',
  '{used} of {allowance} used': '{used} usati su {allowance}',
  '{amount} over': '{amount} in eccesso',
  '{amount} left': '{amount} rimasti',
  'This PDF has {n} pages — receipts are limited to {most} pages per file. Try a shorter document.':
    'Questo PDF ha {n} pagine. Le ricevute possono avere al massimo {most} pagine per file. Prova un documento più corto.',
  'No receipt': 'Nessuna ricevuta',
  'No exchange rate': 'Nessun tasso di cambio',
  '{currencies} has no exchange rate, so the {home} total leaves out {expenses}':
    '{currencies} non ha un tasso di cambio, quindi il totale in {home} esclude {expenses}',
  '{currencies} have no exchange rate, so the {home} total leaves out {expenses}':
    '{currencies} non hanno un tasso di cambio, quindi il totale in {home} esclude {expenses}',
  '{currencies} has no exchange rate, so the {home} total leaves it out':
    '{currencies} non ha un tasso di cambio, quindi il totale in {home} lo esclude',
  '{currencies} have no exchange rate, so the {home} total leaves them out':
    '{currencies} non hanno un tasso di cambio, quindi il totale in {home} li esclude',
  'The meal allowance has no currency set. Add one in the report menu':
    "L'indennità pasti non ha una valuta. Aggiungila nel menu della nota spese",
  'Meals': 'Pasti',
  'Travel': 'Viaggio',
  'Lodging': 'Alloggio',
  'Transport': 'Trasporti',
  'Supplies': 'Materiali',
  'Entertainment': 'Rappresentanza',
  'Other': 'Altro',
  'Enter the three-letter currency code, such as USD, EUR or GBP.':
    'Inserisci il codice valuta di tre lettere, come USD, EUR o GBP.',
  '{n} {currency} expense': '{n} spesa in {currency}',
  '{n} {currency} expenses': '{n} spese in {currency}',
  'Check the year in the date: it has to be between 1900 and 2099.':
    "Controlla l'anno nella data: deve essere tra 1900 e 2099.",
  'Day {n}': 'Giorno {n}',
  'Pre-trip': 'Prima del viaggio',
  'reports': 'note spese',
  'expenses': 'spese',
  'images': 'immagini',

  // The trip summary, its finish, and Everything is included
  'Trip summary': 'Riepilogo del viaggio',
  '{n} day': '{n} giorno',
  '{n} days': '{n} giorni',
  '{n} more expense to check': '{n} altra spesa da controllare',
  '{n} more expenses to check': 'Altre {n} spese da controllare',
  'By day': 'Per giorno',
  'By category': 'Per categoria',
  'Meal allowance': 'Indennità pasti',
  'The look of your PDF': "L'aspetto del tuo PDF",
  '{theme} theme, in {language}': 'Tema: {theme}, lingua: {language}',
  'Change': 'Cambia',
  'Your report is ready': 'La tua nota spese è pronta',
  '{n} expense in one PDF. The total is {total}.': '{n} spesa in un solo PDF. Il totale è {total}.',
  '{n} expenses in one PDF. The total is {total}.': '{n} spese in un solo PDF. Il totale è {total}.',
  '{n} expense in one CSV. The total is {total}.': '{n} spesa in un solo CSV. Il totale è {total}.',
  '{n} expenses in one CSV. The total is {total}.': '{n} spese in un solo CSV. Il totale è {total}.',
  'Mark as filed': 'Segna come presentata',
  'Filed. The report is now at the bottom of the home screen.':
    'Presentata. La nota spese è ora in fondo alla schermata iniziale.',
  'Export again': 'Esporta di nuovo',
  'Everything is included': 'Tutto è incluso',
  'Every feature is free, with no account and no ads.':
    'Ogni funzione è gratuita, senza account e senza pubblicità.',
  'Getting receipts in': 'Aggiungere le ricevute',
  'Reads the receipt for you': 'Legge la ricevuta per te',
  'Take a photo, or add a PDF or an email. Check what it filled in, and save.':
    "Scatta una foto, o aggiungi un PDF o un'email. Controlla ciò che ha compilato e salva.",
  'Adds a whole week at once': "Aggiunge un'intera settimana in una volta",
  'Choose all your photos together. They are sorted by date, and you see which ones need a look.':
    'Scegli tutte le foto insieme. Vengono ordinate per data e vedi quali sono da controllare.',
  '{n} receipt': '{n} ricevuta',
  '{n} receipts': '{n} ricevute',
  'Handles other currencies': 'Gestisce altre valute',
  'During the trip': 'Durante il viaggio',
  'Meal allowance, day by day': 'Indennità pasti, giorno per giorno',
  'See what is left each day, without the meals your company skips.':
    'Vedi quanto resta ogni giorno, senza i pasti che la tua azienda non copre.',
  'Hotel bill splitting': "Divisione del conto dell'hotel",
  'Move breakfast or the minibar to its own category. Both keep the receipt.':
    'Sposta la colazione o il minibar nella loro categoria. Entrambe le spese mantengono la ricevuta.',
  'Hotel bill': "Conto dell'hotel",
  "Enter the distance and your company's rate. The app never tracks where you are.":
    "Inserisci la distanza e la tariffa della tua azienda. L'app non traccia mai dove ti trovi.",
  'The finished report': 'La nota spese finita',
  'PDF themes': 'Temi del PDF',
  'A summary with the total, then a page for every receipt, in the look you choose.':
    "Un riepilogo con il totale, poi una pagina per ogni ricevuta, con l'aspetto che scegli.",
  'Your own logo': 'Il tuo logo',
  "Print your company's logo on the PDF in place of Fareleaf's.": 'Stampa sul PDF il logo della tua azienda al posto di quello di Fareleaf.',
  'Reports in other languages': 'Note spese in altre lingue',
  'Use the app in one language and send the report in another.':
    "Usa l'app in una lingua e invia la nota spese in un'altra.",
  'CSV, or copy it across': 'CSV, o copia i dati',
  "Open it in a spreadsheet, or copy each expense into your company's system.":
    'Aprilo in un foglio di calcolo, o copia ogni spesa nel sistema della tua azienda.',
  'Your receipts stay with you': 'Le tue ricevute restano con te',
  'They are read and kept on this device, and never uploaded. The app works with no signal, too.':
    "Vengono lette e conservate su questo dispositivo, e mai caricate online. L'app funziona anche senza rete.",
  "Keep a backup file, so that losing the phone doesn't lose the trip.":
    'Conserva un file di backup, così perdere il telefono non significa perdere il viaggio.',

  // Help: src/help.ts and its screens
  "What's new": 'Novità',
  'Help and FAQ': 'Aiuto e domande frequenti',
  'How to do each thing, step by step, and answers to common questions.':
    'Come fare ogni cosa, passo dopo passo, e le risposte alle domande più comuni.',
  'Common questions': 'Domande frequenti',
  "Didn't find your answer?": 'Non hai trovato la risposta?',
  'Show me how': 'Mostrami come si fa',
  'Scan a receipt': 'Scansionare una ricevuta',
  'Tap <b>Scan receipt</b> and take a photo with the whole receipt in it.':
    'Tocca <b>Scansiona ricevuta</b> e scatta una foto in cui si veda tutta la ricevuta.',
  'Check what it filled in. The amount and the date matter most.':
    "Controlla ciò che è stato compilato. L'importo e la data contano di più.",
  'Tap <b>Save expense</b>. From the home screen, it goes into the report its date belongs to, or starts a new one.':
    'Tocca <b>Salva spesa</b>. Dalla schermata iniziale, la spesa va nella nota spese a cui appartiene la sua data, o ne inizia una nuova.',
  'For a stack of paper receipts, tap <b>Save and scan next</b> instead.':
    'Per una pila di ricevute di carta, tocca invece <b>Salva e scansiona la prossima</b>.',
  'Add many receipts at once': 'Aggiungere molte ricevute in una volta',
  'Tap <b>Add many</b> and choose all the photos and PDFs together.':
    'Tocca <b>Più foto</b> e scegli tutte le foto e i PDF insieme.',
  'Open each one listed under <b>To check</b>, and compare it with its photo.':
    'Apri ogni ricevuta elencata in <b>Da controllare</b> e confrontala con la sua foto.',
  'From the home screen, they are sorted into reports by date. Inside a report, they all go into that one.':
    'Dalla schermata iniziale vengono divise nelle note spese in base alla data. Dentro una nota spese, vanno tutte in quella.',
  'In Fareleaf, tap <b>Paste an email</b> and paste it into the box.':
    "In Fareleaf, tocca <b>Incolla un'email</b> e incollala nel riquadro.",
  'Put Fareleaf on your phone': 'Mettere Fareleaf sul telefono',
  "On Android, use the install option in Chrome's menu instead.":
    "Su Android, usa invece l'opzione di installazione nel menu di Chrome.",
  'Already have receipts in Safari? Tap <b>Back up now</b> there, then <b>Restore</b> that file in the new app.':
    'Hai già ricevute in Safari? Tocca lì <b>Fai il backup ora</b>, poi <b>Ripristina</b> nella nuova app per aprire quel file.',
  'Set the trip dates and meal allowance': "Impostare le date del viaggio e l'indennità pasti",
  'Open the report, then the menu at the top of it.': 'Apri la nota spese, poi il menu in alto.',
  'Under <b>Trip dates</b>, enter the first and last day.':
    "In <b>Date del viaggio</b>, inserisci il primo e l'ultimo giorno.",
  'Under <b>Daily meal allowance</b>, enter what your company pays for a day.':
    'In <b>Indennità pasti giornaliera</b>, inserisci quanto paga la tua azienda al giorno.',
  'Enter receipts in another currency': "Inserire ricevute in un'altra valuta",
  'Enter the amount as it is on the receipt, and check the currency beside it.':
    "Inserisci l'importo così com'è sulla ricevuta e controlla la valuta accanto.",
  'If you know what your card was charged, enter that on the expense. It is used instead of the rate.':
    'Se sai quanto è stato addebitato sulla carta, inseriscilo nella spesa. Viene usato al posto del tasso.',
  'Totals are in US dollars until you choose another <b>Home currency</b> in the menu.':
    "I totali sono in dollari statunitensi finché non scegli un'altra <b>Valuta principale</b> nel menu.",
  'Split a hotel bill': "Dividere un conto dell'hotel",
  'Open the hotel expense and check that its category is <b>Lodging</b>.':
    "Apri la spesa dell'hotel e controlla che la categoria sia <b>Alloggio</b>.",
  'Tap <b>Split this bill</b>, and enter the amount, date and category of the first item, such as breakfast.':
    'Tocca <b>Dividi questo conto</b> e inserisci importo, data e categoria della prima voce, per esempio la colazione.',
  'Add any other items, then tap <b>Save expense</b>.': 'Aggiungi le altre voci, poi tocca <b>Salva spesa</b>.',
  "The items come off the hotel's amount, so the report's total stays the same. Each one keeps the receipt.":
    "Le voci vengono tolte dall'importo dell'hotel, quindi il totale della nota spese resta uguale. Ognuna mantiene la ricevuta.",
  'Add mileage': 'Aggiungere un rimborso chilometrico',
  'In a report, tap <b>Add expense</b>, then <b>Mileage</b>.':
    'In una nota spese, tocca <b>Aggiungi spesa</b>, poi <b>Rimborso chilometrico</b>.',
  'Enter the distance and the rate your company pays.': 'Inserisci la distanza e la tariffa pagata dalla tua azienda.',
  'Enter a title, such as where you drove, then tap <b>Save expense</b>.':
    'Inserisci un titolo, per esempio dove sei andato in auto, poi tocca <b>Salva spesa</b>.',
  'Leave out what you pay yourself': 'Escludere quello che paghi tu',
  'Open the expense, then <b>More details</b>.': 'Apri la spesa, poi <b>Altri dettagli</b>.',
  'Under <b>Personal amount (you repay)</b>, enter your part of it.':
    'In <b>Importo personale (da restituire)</b>, inserisci la tua parte.',
  'Tap <b>Save expense</b>. The PDF takes your part off the total your company pays.':
    'Tocca <b>Salva spesa</b>. Il PDF toglie la tua parte dal totale a carico della tua azienda.',
  'Export a finished report': 'Esportare una nota spese finita',
  'Open the report and tap <b>Export</b>.': 'Apri la nota spese e tocca <b>Esporta</b>.',
  'Fix anything listed under <b>Before you export</b>.': 'Correggi ciò che è elencato in <b>Prima di esportare</b>.',
  'Tap <b>Export as PDF</b> for a report with every receipt in it, or <b>Export as CSV</b> for a spreadsheet.':
    'Tocca <b>Esporta in PDF</b> per una nota spese con tutte le ricevute, o <b>Esporta in CSV</b> per un foglio di calcolo.',
  'Send the file, then tap <b>Mark as filed</b>.': 'Invia il file, poi tocca <b>Segna come presentata</b>.',
  'To give the file another theme or language, tap <b>Change</b> before you export.':
    "Per dare al file un altro tema o un'altra lingua, tocca <b>Cambia</b> prima di esportare.",
  'Put your name, project and logo on the PDF': 'Mettere nome, progetto e logo sul PDF',
  'On the home screen, open the menu at the top.': 'Nella schermata iniziale, apri il menu in alto.',
  'Under <b>Profile</b>, enter your name, employee ID and cost center.':
    'In <b>Profilo</b>, inserisci nome, ID dipendente e centro di costo.',
  'Under <b>Project numbers</b>, add the projects you charge to. Pick one for each report in its own menu.':
    'In <b>Numeri di progetto</b>, aggiungi i progetti a cui addebiti le spese. Scegline uno per ogni nota spese nel suo menu.',
  'Under <b>PDF theme</b> and <b>PDF logo</b>, choose how it looks.':
    'In <b>Tema del PDF</b> e <b>Logo del PDF</b>, scegli che aspetto ha.',
  'Copy expenses into Oracle or another system': 'Copiare le spese in Oracle o in un altro sistema',
  'Tap <b>Copy to expense system</b>.': 'Tocca <b>Copia nel sistema spese</b>.',
  'Tap <b>Mark entered</b> to go on to the next expense.':
    'Tocca <b>Segna come inserita</b> per passare alla spesa successiva.',
  'Keeping your receipts safe': 'Tenere al sicuro le ricevute',
  'Back up your receipts': 'Fare il backup delle ricevute',
  'On the home screen, tap <b>Back up now</b>.': 'Nella schermata iniziale, tocca <b>Fai il backup ora</b>.',
  'Save the file somewhere other than this device, such as iCloud Drive or Google Drive.':
    'Salva il file fuori da questo dispositivo, per esempio in iCloud Drive o Google Drive.',
  'One file holds every report and every receipt photo. Make a new one after each trip.':
    'Un solo file contiene tutte le note spese e tutte le foto delle ricevute. Fanne uno nuovo dopo ogni viaggio.',
  'Move to a new phone or computer': 'Passare a un nuovo telefono o computer',
  'On the old device, tap <b>Back up now</b> and save the file where both can reach it.':
    'Sul vecchio dispositivo, tocca <b>Fai il backup ora</b> e salva il file dove entrambi possono aprirlo.',
  'On the new one, open Fareleaf and tap <b>Restore</b>.': 'Su quello nuovo, apri Fareleaf e tocca <b>Ripristina</b>.',
  'Choose the file, then check that your reports are there.':
    'Scegli il file, poi controlla che le tue note spese ci siano.',
  'Reports already on the new device stay, unless the file has a copy of them.':
    'Le note spese già sul nuovo dispositivo restano, a meno che il file ne contenga una copia.',
  'Where are my receipts kept?': 'Dove sono conservate le mie ricevute?',
  'Can I lose my receipts?': 'Posso perdere le mie ricevute?',
  'Can I use it on both my phone and my computer?': 'Posso usarla sia sul telefono sia sul computer?',
  'Yes, but each keeps its own receipts. To bring them across, back up on one and restore on the other.':
    "Sì, ma ognuno conserva le proprie ricevute. Per trasferirle, fai il backup su uno e ripristinalo sull'altro.",
  'Can my company see my receipts?': 'La mia azienda può vedere le mie ricevute?',
  'Does it cost anything?': 'Costa qualcosa?',
  'Which receipts can it read?': 'Quali ricevute sa leggere?',
  'It read something wrong. What can I do?': 'Ha letto male qualcosa. Cosa posso fare?',
  'Type over it, before you save or later. A flat receipt in good light, with the photo in focus, is read best. If the photo is sideways, tap <b>Rotate</b>.':
    'Correggilo, prima di salvare o più tardi. Si legge meglio una ricevuta ben distesa, con buona luce e una foto a fuoco. Se la foto è di lato, tocca <b>Ruota</b>.',
  'Why does a total leave some expenses out?': 'Perché un totale esclude alcune spese?',
  'I deleted something by mistake. Can I get it back?': 'Ho eliminato qualcosa per sbaglio. Posso recuperarlo?',
  'Tap <b>Undo</b> within 20 seconds. After that, only a backup you made earlier can bring it back.':
    'Tocca <b>Annulla</b> entro 20 secondi. Dopo, può recuperarlo solo un backup fatto in precedenza.',
  'Where did my report go?': "Dov'è finita la mia nota spese?",
  'A report marked as filed moves to the bottom of the home screen, under <b>Filed</b>. To move it back, open its menu and change its <b>Status</b>.':
    'Una nota spese segnata come presentata va in fondo alla schermata iniziale, in <b>Presentate</b>. Per riportarla al suo posto, apri il suo menu e cambia lo <b>Stato</b>.',
  'How do I get the newest version?': 'Come ottengo la versione più recente?',
  'When the app says that a new version is ready, tap <b>Refresh</b>. Your receipts stay as they are.':
    "Quando l'app dice che è pronta una nuova versione, tocca <b>Aggiorna</b>. Le tue ricevute restano come sono.",
  'Add one from inside a report, in its settings.': 'Aggiungine uno da dentro una nota spese, nelle sue impostazioni.',
  'It is now inside each report too, and the receipt goes straight into that one.':
    'Ora è anche dentro ogni nota spese, e la ricevuta va direttamente in quella.',
  'Before you export, see what the trip came to and what is still missing.':
    'Prima di esportare, guarda quanto è costato il viaggio e cosa manca ancora.',
  'Receipts are read more accurately': 'Le ricevute vengono lette con più precisione',
  'A newer text reader gets the amount and the date right far more often. It reads Japanese and Chinese too.':
    "Un lettore di testo più recente riconosce molto più spesso l'importo e la data giusti. Legge anche il giapponese e il cinese.",
  'Totals no longer have to be in US dollars.': 'I totali non devono più essere in dollari statunitensi.',
  'Copy the email and paste it in. The merchant, date and total are filled in for you.':
    "Copia l'email e incollala. Esercente, data e totale vengono compilati per te.",
  'Dark mode': 'Modalità scura',
  'It follows your device. To choose light or dark yourself, open <b>Appearance</b> in the menu.':
    'Segue il tuo dispositivo. Per scegliere tu tra chiaro e scuro, apri <b>Aspetto</b> nel menu.',

  // Exchange rates that are looked up: src/rates.ts
  'Each expense uses the rate for its date from Frankfurter (frankfurter.dev), based on central bank rates. To use one rate for the whole report, enter what 1 unit is in {currency}. An expense with a card charge uses that instead.':
    "Ogni spesa usa il tasso della sua data fornito da Frankfurter (frankfurter.dev), basato su quelli delle banche centrali. Per usare un solo tasso in tutta la nota spese, inserisci quanto vale 1 unità in {currency}. Se in una spesa c'è l'addebito sulla carta, si usa quello.",
  'Enter what 1 unit of each currency is in {currency}. An expense with a card charge uses that instead.':
    "Inserisci quanto vale 1 unità di ogni valuta in {currency}. Se in una spesa c'è l'addebito sulla carta, si usa quello.",
  'Looking up rates…': 'Ricerca dei tassi…',
  'Look up rates': 'Cerca i tassi',
  "Couldn't get the rates. Check your connection and try again, or enter a rate.":
    'Impossibile ottenere i tassi. Controlla la connessione e riprova, oppure inserisci un tasso.',
  'No published rate was found for every date. Enter a rate for what is missing.':
    "Non c'è un tasso pubblicato per tutte le date. Inserisci quello che manca.",
  'Entered by you': 'Inseriti da te',
  'Look up exchange rates': 'Cerca i tassi di cambio',
  "Gets the rate for each expense's date from Frankfurter (frankfurter.dev), based on central bank rates. Only the currencies and dates are sent, never a receipt, a merchant or an amount.":
    'Ottiene il tasso della data di ogni spesa da Frankfurter (frankfurter.dev), basato su quelli delle banche centrali. Vengono inviate solo le valute e le date, mai una ricevuta, un esercente o un importo.',
  "Exchange rates for each expense's date from Frankfurter (frankfurter.dev), based on central bank rates":
    'Tassi di cambio della data di ogni spesa, da Frankfurter (frankfurter.dev), basati su quelli delle banche centrali',
  '<b>New in the privacy policy:</b> the app now looks up exchange rates at Frankfurter (frankfurter.dev). It sends currencies and dates, never your receipts. You can turn this off in the menu.':
    "<b>Novità nell'informativa sulla privacy:</b> ora l'app cerca i tassi di cambio su Frankfurter (frankfurter.dev). Invia valute e date, mai le tue ricevute. Puoi disattivarlo nel menu.",
  'The rate for each date is looked up for you. Or enter exactly what your card was charged.':
    "Il tasso di ogni data viene cercato per te. Oppure inserisci l'importo esatto addebitato sulla carta.",
  'Under <b>Exchange rates</b>, see the rate found for each date, or enter one of your own.':
    'In <b>Tassi di cambio</b>, controlla il tasso trovato per ogni data o inseriscine uno tuo.',
  "Rates come from Frankfurter (frankfurter.dev), based on central bank rates. Your bank's own rate will differ a little.":
    "I tassi vengono da Frankfurter (frankfurter.dev) e si basano su quelli delle banche centrali. Quello della tua banca sarà un po' diverso.",
  'Only the ones you send. Receipts and reports stay on this device until you export or share a file yourself.':
    'Solo quelle che invii. Le ricevute e le note spese restano su questo dispositivo finché non esporti o condividi tu un file.',
  "They have no exchange rate yet. Connect to the internet and open the report, and the app looks it up. Or enter one in the report's menu, under <b>Exchange rates</b>.":
    "Non hanno ancora un tasso di cambio. Collegati a Internet e apri la nota spese: l'app lo cerca. Oppure inseriscilo nel menu della nota spese, in <b>Tassi di cambio</b>.",
  'Automatic exchange rates': 'Tassi di cambio automatici',
  "Each expense in another currency gets the rate for its own date. You can still enter your own, or your card's charge.":
    "Ogni spesa in un'altra valuta usa il tasso della propria data. Puoi sempre inserire il tuo, o l'addebito sulla carta.",
}
