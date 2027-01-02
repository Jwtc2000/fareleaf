import type { Key } from './es'

/** German, with "Sie". {names} and <marks> stay as they are in the key. */
export const de: Record<Key, string> = {
  'Paste an email': 'E-Mail einfügen',
  'Add a receipt from an email': 'Beleg aus einer E-Mail hinzufügen',
  'Open the email, select all of its text and copy it.':
    'Öffnen Sie die E-Mail, markieren Sie den gesamten Text und kopieren Sie ihn.',
  'Come back here and paste it into the box.': 'Kommen Sie hierher zurück und fügen Sie ihn in das Feld ein.',
  'Paste the email here': 'E-Mail hier einfügen',
  'Touch and hold here, then tap Paste': 'Hier gedrückt halten, dann auf Einfügen tippen',
  'Click here and paste': 'Hier klicken und einfügen',
  'Read on this device. Pictures in the email are left out.':
    'Wird auf diesem Gerät gelesen. Bilder aus der E-Mail werden weggelassen.',
  'Is the receipt attached to the email as a PDF or a photo? Save it to this device, then choose it.':
    'Hängt der Beleg als PDF oder Foto an der E-Mail? Speichern Sie ihn auf diesem Gerät und wählen Sie ihn dann aus.',
  'Choose a file': 'Datei wählen',
  "There's no amount in what you pasted. Copy the whole email and paste it again. If the receipt is attached to it, save the attachment and add that.":
    'Im eingefügten Text steht kein Betrag. Kopieren Sie die ganze E-Mail und fügen Sie sie erneut ein. Ist der Beleg angehängt, speichern Sie den Anhang und fügen Sie ihn hinzu.',
  "Your mail app didn't hand over the email. Copy its text and paste it here, or save the email first and add the file.":
    'Ihre Mail-App hat die E-Mail nicht übergeben. Kopieren Sie den Text und fügen Sie ihn hier ein, oder speichern Sie die E-Mail zuerst und fügen Sie die Datei hinzu.',
  'Wait until these receipts are read, then add more.':
    'Warten Sie, bis diese Belege gelesen sind, und fügen Sie dann weitere hinzu.',
  'One receipt at a time here. To add several, go back and use Add many.':
    'Hier geht nur ein Beleg auf einmal. Für mehrere gehen Sie zurück und tippen Sie auf „Mehrere“.',
  'Drop to add': 'Zum Hinzufügen loslassen',
  'Details read from the email. Check them below.': 'Angaben aus der E-Mail gelesen. Bitte unten prüfen.',
  'No amount found in the email. Enter it below.':
    'In der E-Mail wurde kein Betrag gefunden. Geben Sie ihn unten ein.',
  "Fareleaf can't open this kind of Outlook file. Open the email, copy all of its text, and paste it instead.":
    'Fareleaf kann diese Art von Outlook-Datei nicht öffnen. Öffnen Sie die E-Mail, kopieren Sie den gesamten Text und fügen Sie ihn ein.',
  "Couldn't read that email. Copy its text and paste it instead.":
    'Diese E-Mail konnte nicht gelesen werden. Kopieren Sie den Text und fügen Sie ihn ein.',
  'This email has {n} receipts in it. Go back and use Add many to add them all.':
    'Diese E-Mail enthält {n} Belege. Gehen Sie zurück und tippen Sie auf „Mehrere“, um alle hinzuzufügen.',
  "There's no text in that email. If the receipt is attached to it, save the attachment and add that.":
    'Diese E-Mail enthält keinen Text. Ist der Beleg angehängt, speichern Sie den Anhang und fügen Sie ihn hinzu.',
  'Pasted email': 'Eingefügte E-Mail',
  'Language': 'Sprache',
  'Same as this device': 'Wie dieses Gerät',
  "Couldn't load that language. Connect to the internet and try again.":
    'Diese Sprache konnte nicht geladen werden. Stellen Sie eine Internetverbindung her und versuchen Sie es erneut.',
  'Stop adding receipts? The ones already read stay in the app.':
    'Keine weiteren Belege hinzufügen? Die bereits gelesenen bleiben in der App.',
  'Discard this expense? Your typed details and photo will be lost.':
    'Diese Ausgabe verwerfen? Ihre Eingaben und das Foto gehen verloren.',
  'Undo': 'Rückgängig',
  'Saved to {report}. Ready for the next receipt.': 'In {report} gespeichert. Bereit für den nächsten Beleg.',
  'Removed {n} receipt': '{n} Beleg entfernt',
  'Removed {n} receipts': '{n} Belege entfernt',
  'Added to {report}': 'Zu {report} hinzugefügt',
  'Open': 'Öffnen',
  'Your receipts add up to about {n} MB, which is more than one backup file can hold. Export the reports you no longer need as PDFs, delete them here, and back up again.':
    'Ihre Belege ergeben zusammen etwa {n} MB, mehr als in eine Sicherungsdatei passt. Exportieren Sie nicht mehr benötigte Abrechnungen als PDF, löschen Sie sie hier und sichern Sie dann erneut.',
  'Backup has two {records} with the same id': 'In der Sicherung haben zwei {records} dieselbe ID',
  'Backup image #{n} is missing an id': 'Bild {n} in der Sicherung hat keine ID',
  'Backup image "{id}" is missing its image data': 'Beim Bild "{id}" in der Sicherung fehlen die Bilddaten',
  'Backup image "{id}" is not an embedded image data URL':
    'Das Bild "{id}" in der Sicherung ist kein eingebettetes Bild',
  'Backup image "{id}" exceeds the per-image size limit':
    'Das Bild "{id}" in der Sicherung überschreitet die Größe, die pro Bild erlaubt ist',
  'That file is larger than any Fareleaf backup can be':
    'Diese Datei ist größer, als eine Fareleaf-Sicherung sein kann',
  'That file is too large for this browser to read, or could not be opened':
    'Diese Datei ist zu groß für diesen Browser oder konnte nicht geöffnet werden',
  "That file isn't valid JSON, so it isn't a Fareleaf backup":
    'Diese Datei ist kein gültiges JSON und damit keine Fareleaf-Sicherung',
  'Not a Fareleaf backup file': 'Keine Fareleaf-Sicherungsdatei',
  'This backup was made by a newer version of Fareleaf — update the app, then restore it':
    'Diese Sicherung stammt aus einer neueren Version von Fareleaf. Aktualisieren Sie die App und stellen Sie sie dann wieder her',
  'Backup file is missing its reports list': 'In der Sicherungsdatei fehlt die Liste der Abrechnungen',
  'Backup file has a malformed expenses list': 'Die Liste der Ausgaben in der Sicherungsdatei ist fehlerhaft',
  'Backup file has a malformed images list': 'Die Liste der Bilder in der Sicherungsdatei ist fehlerhaft',
  'Backup file has more than {most} reports': 'Die Sicherungsdatei enthält mehr als {most} Abrechnungen',
  'Backup file has more than {most} expenses': 'Die Sicherungsdatei enthält mehr als {most} Ausgaben',
  'Backup file has too many images': 'Die Sicherungsdatei enthält zu viele Bilder',
  'Backup report #{n} is malformed': 'Abrechnung {n} in der Sicherung ist fehlerhaft',
  'Backup expense #{n} is malformed': 'Ausgabe {n} in der Sicherung ist fehlerhaft',
  'Backup expense #{n} lists more than {most} receipt pages':
    'Ausgabe {n} in der Sicherung hat mehr als {most} Belegseiten',
  'Backup images exceed the total size limit': 'Die Bilder in der Sicherung überschreiten die erlaubte Gesamtgröße',
  'Backup profile is malformed': 'Das Profil in der Sicherung ist fehlerhaft',
  'Backup profile has more than {most} project numbers':
    'Das Profil in der Sicherung hat mehr als {most} Projektnummern',
  'Untitled expense': 'Ausgabe ohne Titel',
  'Backup file created — check it saved': 'Sicherungsdatei erstellt. Prüfen Sie, ob sie gespeichert wurde',
  'The backup file is in the downloads on this device. Save a copy somewhere else too, such as iCloud Drive or Google Drive.':
    'Die Sicherungsdatei liegt in den Downloads auf diesem Gerät. Speichern Sie auch anderswo eine Kopie, zum Beispiel in iCloud Drive oder Google Drive.',
  '{list} and {n} more': '{list} und {n} weitere',
  "Backup file created, but this browser couldn't read the receipt photo for {titles}, so it isn't in the file. Everything else is. Add the photo again, then back up once more.":
    'Die Sicherungsdatei wurde erstellt, aber dieser Browser konnte das Belegfoto für {titles} nicht lesen, daher fehlt es in der Datei. Alles andere ist enthalten. Fügen Sie das Foto erneut hinzu und sichern Sie dann noch einmal.',
  "This device's storage is full, so the rest weren't added. Free up space, then add the rest.":
    'Der Speicher dieses Geräts ist voll, daher wurden die übrigen Belege nicht hinzugefügt. Geben Sie Speicherplatz frei und fügen Sie dann den Rest hinzu.',
  "Couldn't load the part of the app that reads receipts. If you're offline, connect once so it can load, then try again.":
    'Der Teil der App, der Belege liest, konnte nicht geladen werden. Falls Sie offline sind, gehen Sie einmal online, damit er geladen wird, und versuchen Sie es dann erneut.',
  'Receipt': 'Beleg',
  "Couldn't save this one. Try adding it again.":
    'Dieser Beleg konnte nicht gespeichert werden. Fügen Sie ihn erneut hinzu.',
  'Something went wrong, so the rest were not added.':
    'Etwas ist schiefgegangen, daher wurden die übrigen Belege nicht hinzugefügt.',
  'Day and month may be swapped': 'Tag und Monat sind vielleicht vertauscht',
  'Outside the trip dates': 'Außerhalb der Reisedaten',
  'Date is in the future': 'Datum liegt in der Zukunft',
  'Date is far from the others': 'Datum liegt weit von den anderen entfernt',
  'No date': 'Kein Datum',
  'No amount': 'Kein Betrag',
  'No merchant': 'Kein Händler',
  'Check the amount': 'Betrag prüfen',
  'Check the currency': 'Währung prüfen',
  'Or {date}?': 'Oder {date}?',
  'Possible duplicate': 'Vielleicht doppelt',
  "Couldn't process that photo — try again, or pick a different image.":
    'Dieses Foto konnte nicht verarbeitet werden. Versuchen Sie es erneut oder wählen Sie ein anderes Bild.',
  "Couldn't read that PDF — it may be password-protected or corrupted. Try a different file.":
    'Diese PDF konnte nicht gelesen werden. Sie ist vielleicht passwortgeschützt oder beschädigt. Versuchen Sie eine andere Datei.',
  "Couldn't open the PDF reader. If you're offline, connect once so it can load, then try again. Photos still work.":
    'Der PDF-Leser konnte nicht geöffnet werden. Falls Sie offline sind, gehen Sie einmal online, damit er geladen wird, und versuchen Sie es dann erneut. Fotos funktionieren weiterhin.',
  'Working…': 'Einen Moment…',
  'Backup cancelled': 'Sicherung abgebrochen',
  'Backup failed': 'Sicherung fehlgeschlagen',
  'Something went wrong': 'Etwas ist schiefgegangen',
  'This screen hit an error and could not be shown. Your reports and receipts are still stored on this device. Reloading usually fixes it. If it keeps happening, back up your data first.':
    'Dieser Bildschirm konnte wegen eines Fehlers nicht angezeigt werden. Ihre Abrechnungen und Belege sind weiterhin auf diesem Gerät gespeichert. Neu laden hilft meistens. Falls es öfter passiert, sichern Sie zuerst Ihre Daten.',
  'Reload': 'Neu laden',
  'Back up now': 'Jetzt sichern',
  '<mail>Tell us what happened</mail> by email, so it can be fixed.':
    '<mail>Schreiben Sie uns per E-Mail, was passiert ist</mail>, damit wir es beheben können.',
  "Couldn't turn that photo. Try again.": 'Das Foto konnte nicht gedreht werden. Versuchen Sie es erneut.',
  'Enter the amount on the receipt before saving.': 'Geben Sie vor dem Speichern den Betrag auf dem Beleg ein.',
  "The amount can't be negative — enter the total on the receipt.":
    'Der Betrag darf nicht negativ sein. Geben Sie den Gesamtbetrag auf dem Beleg ein.',
  'Enter a title or a merchant before saving.': 'Geben Sie vor dem Speichern einen Titel oder einen Händler ein.',
  'Check the amount: {currency} has {n} decimal places at most.':
    'Prüfen Sie den Betrag: {currency} hat höchstens {n} Nachkommastellen.',
  'Finish the date, or clear all of it.': 'Vervollständigen Sie das Datum oder löschen Sie es ganz.',
  'Finish the time, or clear all of it.': 'Vervollständigen Sie die Uhrzeit oder löschen Sie sie ganz.',
  'Enter the time as hours and minutes, such as 19:05, or leave it blank.':
    'Geben Sie die Uhrzeit als Stunden und Minuten ein, zum Beispiel 19:05, oder lassen Sie sie leer.',
  'Enter the personal amount as a plain number, such as 1234.56.':
    'Geben Sie den privaten Betrag als einfache Zahl ein, zum Beispiel 1234.56.',
  'For this refund, the personal amount has to be between {amount} and 0.00.':
    'Bei dieser Rückerstattung muss der private Betrag zwischen {amount} und 0.00 liegen.',
  'The personal amount has to be a number, and not less than zero.':
    'Der private Betrag muss eine Zahl sein und darf nicht unter null liegen.',
  "The personal amount can't be more than the expense total of {amount}.":
    'Der private Betrag darf nicht höher sein als der Gesamtbetrag der Ausgabe von {amount}.',
  'Check the personal amount: {currency} has {n} decimal places at most.':
    'Prüfen Sie den privaten Betrag: {currency} hat höchstens {n} Nachkommastellen.',
  'Enter what your card was charged as a plain number, such as 1234.56.':
    'Geben Sie den Betrag der Kartenabbuchung als einfache Zahl ein, zum Beispiel 1234.56.',
  'Enter the amount on the receipt as well as what your card was charged.':
    'Geben Sie außer der Kartenabbuchung auch den Betrag auf dem Beleg ein.',
  'What your card was charged has to be a number less than zero. Leave it blank to use the exchange rate.':
    'Die Kartenabbuchung muss eine Zahl unter null sein. Lassen Sie das Feld leer, um den Wechselkurs zu verwenden.',
  'What your card was charged has to be a number more than zero. Leave it blank to use the exchange rate.':
    'Die Kartenabbuchung muss eine Zahl über null sein. Lassen Sie das Feld leer, um den Wechselkurs zu verwenden.',
  'Check what your card was charged: {currency} has {n} decimal places at most.':
    'Prüfen Sie die Kartenabbuchung: {currency} hat höchstens {n} Nachkommastellen.',
  "Couldn't save — this device's storage is full. Free up space, or remove the photo and try again.":
    'Speichern nicht möglich: Der Speicher dieses Geräts ist voll. Geben Sie Speicherplatz frei oder entfernen Sie das Foto und versuchen Sie es erneut.',
  "Couldn't save — something went wrong. Your details are still here; please try again.":
    'Speichern nicht möglich: Etwas ist schiefgegangen. Ihre Eingaben sind noch da. Bitte versuchen Sie es erneut.',
  'Deleted "{name}"': '"{name}" gelöscht',
  'expense': 'Ausgabe',
  'Back': 'Zurück',
  'Edit expense': 'Ausgabe bearbeiten',
  'New expense': 'Neue Ausgabe',
  'Saving…': 'Wird gespeichert…',
  'Save': 'Speichern',
  "Here's the receipt you hadn't saved yet": 'Hier ist der Beleg, den Sie noch nicht gespeichert hatten',
  'Receipt, page {n}': 'Beleg, Seite {n}',
  'Show the receipt full size': 'Beleg in voller Größe anzeigen',
  '{n} pages': '{n} Seiten',
  'Split this bill': 'Rechnung aufteilen',
  'Is there food or anything else on this bill? Split it, and each item becomes its own expense with the same receipt.': 'Stehen Essen oder andere Posten auf dieser Rechnung? Teilen Sie sie auf, dann wird jeder Posten eine eigene Ausgabe mit demselben Beleg.',
  'Add another item': 'Weiteren Posten hinzufügen',
  'Item {n}': 'Posten {n}',
  '{amount} stays on this expense.': '{amount} bleiben bei dieser Ausgabe.',
  '{amount} of this bill is already split into other expenses.': '{amount} dieser Rechnung sind bereits auf andere Ausgaben aufgeteilt.',
  'This was split off "{name}". If you change or delete it, check the amount there too.': 'Diese Ausgabe wurde von „{name}“ abgetrennt. Wenn Sie sie ändern oder löschen, prüfen Sie auch dort den Betrag.',
  'Enter an amount for each item, more than zero.': 'Geben Sie für jeden Posten einen Betrag über null ein.',
  'Enter a date for each item.': 'Geben Sie für jeden Posten ein Datum ein.',
  'The items come to {items}. That has to be less than the whole bill, {amount}.': 'Die Posten ergeben {items}. Das muss weniger sein als die gesamte Rechnung, {amount}.',
  'Itemize this expense into the lines below. They add up to its amount.': 'Teilen Sie diese Ausgabe in die folgenden Posten auf. Zusammen ergeben sie den Betrag.',
  'Rotate': 'Drehen',
  'Retake': 'Neu aufnehmen',
  'Replace': 'Ersetzen',
  'Remove': 'Entfernen',
  'Scan with camera': 'Mit Kamera scannen',
  'Choose photo or PDF': 'Foto oder PDF wählen',
  'Processing file…': 'Datei wird verarbeitet…',
  'Getting ready to read receipts. The first time can take a minute…':
    'Das Lesen von Belegen wird vorbereitet. Beim ersten Mal kann das eine Minute dauern…',
  'Reading receipt… {percent}%': 'Beleg wird gelesen… {percent}%',
  'Details read from the PDF. Check them below.': 'Angaben aus der PDF gelesen. Bitte unten prüfen und anpassen',
  'Receipt read. Check the details below.': 'Angaben erkannt. Bitte unten prüfen und anpassen',
  'No amount found. If the photo is sideways, tap Rotate. Otherwise enter the amount below.':
    'Kein Betrag gefunden. Falls das Foto auf der Seite liegt, tippen Sie auf „Drehen“. Sonst geben Sie den Betrag unten ein.',
  'No amount found. Check that the photo is upright and in focus, or enter the amount below.':
    'Kein Betrag gefunden. Prüfen Sie, ob das Foto aufrecht und scharf ist, oder geben Sie den Betrag unten ein.',
  "Couldn't read the receipt. If the photo is sideways, tap Rotate. Otherwise enter the details below.":
    'Der Beleg konnte nicht gelesen werden. Falls das Foto auf der Seite liegt, tippen Sie auf „Drehen“. Sonst geben Sie die Angaben unten ein.',
  "Couldn't read the receipt. Enter the details below.":
    'Der Beleg konnte nicht gelesen werden. Geben Sie die Angaben von Hand ein',
  "The part of the app that reads receipts hasn't downloaded yet. Connect to the internet and try again, or enter the details below.":
    'Der Teil der App, der Belege liest, ist noch nicht heruntergeladen. Stellen Sie eine Internetverbindung her und versuchen Sie es erneut, oder geben Sie die Angaben unten ein.',
  'Try again': 'Erneut versuchen',
  'Report': 'Abrechnung',
  'New report': 'Neue Abrechnung',
  'Amount': 'Betrag',
  'Mileage': 'Kilometergeld',
  'Add a receipt instead': 'Stattdessen Beleg hinzufügen',
  'Distance': 'Strecke',
  'Measured in': 'Gemessen in',
  'Miles': 'Meilen',
  'Kilometers': 'Kilometer',
  'Rate per mile': 'Satz pro Meile',
  'Rate per kilometer': 'Satz pro Kilometer',
  'The rate your company pays.': 'Der Satz, den Ihre Firma zahlt.',
  'Enter the distance as a number more than zero, with {n} decimal places at most.':
    'Geben Sie die Strecke als Zahl größer als null mit höchstens {n} Nachkommastellen ein.',
  'Enter the rate as a number more than zero, with {n} decimal places at most.':
    'Geben Sie den Satz als Zahl größer als null mit höchstens {n} Nachkommastellen ein.',
  'Enter a title before saving, such as where you drove.':
    'Geben Sie vor dem Speichern einen Titel ein, zum Beispiel, wohin Sie gefahren sind.',
  'e.g. Home to the airport': 'z. B. Von zu Hause zum Flughafen',
  'Currency': 'Währung',
  'Recent currencies': 'Zuletzt verwendete Währungen',
  "Couldn't tell the currency from this receipt. Check that it's right.":
    'Die Währung war auf diesem Beleg nicht zu erkennen. Prüfen Sie, ob sie stimmt.',
  'Card charge in {currency} (optional)': 'Kartenabbuchung in {currency} (optional)',
  'From your card statement': 'Laut Kartenabrechnung',
  "Used for this expense instead of the report's exchange rate.":
    'Gilt für diese Ausgabe anstelle des Wechselkurses in der Abrechnung.',
  'Date': 'Datum',
  'Time (optional)': 'Uhrzeit (optional)',
  'The day and month could be either way round. Which is it?':
    'Tag und Monat könnten vertauscht sein. Welches Datum stimmt?',
  'Merchant': 'Händler',
  "e.g. Joe's Diner": 'z. B. Gasthaus Adler',
  'Category': 'Kategorie',
  'Title': 'Titel',
  'e.g. Team lunch': 'z. B. Mittagessen im Team',
  'More details': 'Weitere Angaben',
  'Personal amount (you repay)': 'Privater Betrag (zahlen Sie zurück)',
  'Notes': 'Notizen',
  'Optional details for the report': 'Optionale Angaben für die Abrechnung',
  'Save expense': 'Ausgabe speichern',
  'Save and scan next': 'Speichern und weiter scannen',
  'Delete expense': 'Ausgabe löschen',
  'Receipt, full size': 'Beleg in voller Größe',
  'Close': 'Schließen',
  'Receipts Express is now Fareleaf': 'Receipts Express heißt jetzt Fareleaf',
  'The terms have changed': 'Die Nutzungsbedingungen haben sich geändert',
  'The privacy policy has changed': 'Die Datenschutzerklärung hat sich geändert',
  'Before you start': 'Bevor Sie beginnen',
  'Your reports and receipts are all still here. An old icon on your Home Screen still works, so there is no need to replace it. If you do, back up first: deleting the icon can delete its receipts.':
    'Ihre Abrechnungen und Belege sind alle noch da. Ein altes Symbol auf Ihrem Home-Bildschirm funktioniert weiterhin, Sie müssen es also nicht ersetzen. Falls Sie es doch tun, sichern Sie zuerst: Beim Löschen des Symbols können die Belege darin gelöscht werden.',
  '<b>New in the terms:</b> nobody may sell this app or a paid copy of it. Using it stays free, at work too.':
    '<b>Neu in den Bedingungen:</b> Niemand darf diese App oder eine kostenpflichtige Kopie davon verkaufen. Die Nutzung bleibt kostenlos, auch bei der Arbeit.',
  "<b>New in the privacy policy:</b> it now says that the app's web host shows the author figures about visits, including IP addresses. They never include your receipts.":
    '<b>Neu in der Datenschutzerklärung:</b> Sie sagt jetzt, dass die Person hinter der App beim Webhoster Zahlen zu den Besuchen sehen kann, einschließlich IP-Adressen. Ihre Belege sind nie dabei.',
  'Fareleaf keeps every receipt and report on your own device. There are no accounts, and nothing you scan is sent to anyone.':
    'Fareleaf speichert alle Belege und Abrechnungen auf Ihrem eigenen Gerät. Es gibt keine Konten, und nichts, was Sie scannen, wird an jemanden gesendet.',
  'It is a free, independent personal project, provided as is — not a system of record. A browser can clear saved data, so export reports and save backups as you go.':
    'Es ist ein kostenloses, unabhängiges privates Projekt und wird ohne Gewähr bereitgestellt. Es ist kein offizielles Archiv. Ein Browser kann gespeicherte Daten löschen, also exportieren Sie Abrechnungen und legen Sie regelmäßig Sicherungen an.',
  'By tapping <b>I Agree</b>, you agree to the <terms>Terms of Use</terms> and the <privacy>Privacy Policy</privacy>. If you scan a receipt from a pharmacy or a medical provider, the <health>Consumer Health Data Privacy Policy</health> covers it.':
    'Mit <b>Ich stimme zu</b> akzeptieren Sie die <terms>Nutzungsbedingungen</terms> und die <privacy>Datenschutzerklärung</privacy> (auf Englisch). Wenn Sie einen Beleg einer Apotheke oder Arztpraxis scannen, gilt dafür die <health>Datenschutzerklärung für Gesundheitsdaten</health>.',
  'I Agree': 'Ich stimme zu',
  'Save a backup without agreeing': 'Sichern, ohne zuzustimmen',
  'Something went wrong saving your data — your last change may not have been saved. The usual cause is this browser running out of storage room. Back up your receipts now, free up space on your device, then reopen the expense and check the change is there.':
    'Beim Speichern Ihrer Daten ist etwas schiefgegangen. Ihre letzte Änderung wurde vielleicht nicht gespeichert. Meist hat der Browser keinen Speicherplatz mehr. Sichern Sie jetzt Ihre Belege, geben Sie auf dem Gerät Speicherplatz frei, öffnen Sie dann die Ausgabe erneut und prüfen Sie, ob die Änderung da ist.',
  'Something went wrong — your last action may not have finished. Reopen what you were working on and check it, and reload the app if this keeps happening.':
    'Etwas ist schiefgegangen. Ihre letzte Aktion wurde vielleicht nicht abgeschlossen. Öffnen Sie erneut, woran Sie gearbeitet haben, und prüfen Sie es. Laden Sie die App neu, falls das öfter passiert.',
  'Dismiss': 'Schließen',
  'Add receipts': 'Belege hinzufügen',
  'Reading receipt {at} of {total}…': 'Beleg {at} von {total} wird gelesen…',
  'Receipts read': 'Belege gelesen',
  "Keep the app open. Receipts are read on this device, and each one is saved as soon as it's read.":
    'Lassen Sie die App geöffnet. Belege werden auf diesem Gerät gelesen, und jeder wird gespeichert, sobald er gelesen ist.',
  'Stop': 'Stoppen',
  '{n} receipt added': '{n} Beleg hinzugefügt',
  '{n} receipts added': '{n} Belege hinzugefügt',
  'No receipts added': 'Keine Belege hinzugefügt',
  'Filed by the date on each receipt. Amounts are in {currencies}. Check them against the receipts before you export.':
    'Nach dem Datum auf jedem Beleg einsortiert. Beträge sind in {currencies}. Vergleichen Sie sie vor dem Export mit den Belegen.',
  '{a} and {b}': '{a} und {b}',
  'Open {report}': '{report} öffnen',
  'Add the other {n}': 'Die übrigen {n} hinzufügen',
  'Try again ({n} receipt)': 'Erneut versuchen ({n} Beleg)',
  'Try again ({n} receipts)': 'Erneut versuchen ({n} Belege)',
  'To check': 'Zu prüfen',
  'Tap one to compare it with its photo.': 'Tippen Sie auf einen Beleg, um ihn mit dem Foto zu vergleichen.',
  'Not added': 'Nicht hinzugefügt',
  'File {n}': 'Datei {n}',
  'Skipped, already in the app': 'Übersprungen, schon in der App',
  'These are the same pictures as receipts you already have.':
    'Das sind dieselben Bilder wie bei Belegen, die Sie schon haben.',
  'Everything else': 'Alles andere',
  'Added': 'Hinzugefügt',
  'Remove it again': 'Beleg entfernen',
  'Remove all {n} again': 'Alle {n} entfernen',
  'Project number': 'Projektnummer',
  'Default — {project}': 'Standard: {project}',
  'No project number': 'Keine Projektnummer',
  'Filed {date}': 'Eingereicht am {date}',
  'Changed since export': 'Seit dem Export geändert',
  'Exported {date}': 'Exportiert am {date}',
  'Not exported · ended yesterday': 'Nicht exportiert · gestern beendet',
  'Not exported · ended {n} days ago': 'Nicht exportiert · vor {n} Tagen beendet',
  'Brought back {n} expense, in a new report called "{report}".':
    '{n} Ausgabe zurückgeholt, in einer neuen Abrechnung namens "{report}".',
  'Brought back {n} expenses, in a new report called "{report}".':
    '{n} Ausgaben zurückgeholt, in einer neuen Abrechnung namens "{report}".',
  'It has lost a receipt photo that is no longer on this device: {titles}. Photograph that receipt again if you can.':
    'Ein Belegfoto dazu ist nicht mehr auf diesem Gerät: {titles}. Fotografieren Sie diesen Beleg nach Möglichkeit noch einmal.',
  '{n} of them has lost a receipt photo that is no longer on this device: {titles}. Photograph that receipt again if you can.':
    'Bei {n} davon ist ein Belegfoto nicht mehr auf diesem Gerät: {titles}. Fotografieren Sie diesen Beleg nach Möglichkeit noch einmal.',
  '{n} of them have lost a receipt photo that is no longer on this device: {titles}. Photograph those receipts again if you can.':
    'Bei {n} davon ist ein Belegfoto nicht mehr auf diesem Gerät: {titles}. Fotografieren Sie diese Belege nach Möglichkeit noch einmal.',
  'Discard this receipt? Its details and photo will be lost.':
    'Diesen Beleg verwerfen? Angaben und Foto gehen verloren.',
  'Backup failed — try again': 'Sicherung fehlgeschlagen. Versuchen Sie es erneut',
  "Couldn't bring them back. Nothing was changed. Try again.":
    'Die Ausgaben konnten nicht zurückgeholt werden. Es wurde nichts geändert. Versuchen Sie es erneut.',
  "Couldn't restore: {reason}": 'Wiederherstellen nicht möglich: {reason}',
  "Couldn't read that file — is it a Fareleaf backup?":
    'Diese Datei konnte nicht gelesen werden. Ist es eine Fareleaf-Sicherung?',
  'Restore cancelled — nothing was changed': 'Wiederherstellen abgebrochen. Es wurde nichts geändert',
  'Restored {reports}, {expenses}': 'Wiederhergestellt: {reports}, {expenses}',
  '{n} report': '{n} Abrechnung',
  '{n} reports': '{n} Abrechnungen',
  '{n} expense': '{n} Ausgabe',
  '{n} expenses': '{n} Ausgaben',
  '{restored} from a damaged file.': '{restored} aus einer beschädigten Datei.',
  "The profile in the backup couldn't be saved either, so this device's own is unchanged.":
    'Auch das Profil aus der Sicherung konnte nicht gespeichert werden. Das Profil auf diesem Gerät ist unverändert.',
  "{restored} — but the profile in the backup couldn't be saved, so this device's own is unchanged":
    '{restored}. Das Profil aus der Sicherung konnte aber nicht gespeichert werden. Das Profil auf diesem Gerät ist unverändert',
  "Couldn't restore: this device's storage is full. Nothing was changed. Free up space, then restore again.":
    'Wiederherstellen nicht möglich: Der Speicher dieses Geräts ist voll. Es wurde nichts geändert. Geben Sie Speicherplatz frei und versuchen Sie es dann erneut.',
  "Couldn't restore: this looks like a private window, and Safari doesn't keep photos in one. Nothing was changed. Open Fareleaf in a normal window and restore there.":
    'Wiederherstellen nicht möglich: Das scheint ein privates Fenster zu sein, und dort speichert Safari keine Fotos. Es wurde nichts geändert. Öffnen Sie Fareleaf in einem normalen Fenster und stellen Sie die Sicherung dort wieder her.',
  "Couldn't restore — try again": 'Wiederherstellen nicht möglich. Versuchen Sie es erneut',
  'Time for a weekly backup?': 'Zeit für die wöchentliche Sicherung?',
  'Backup': 'Sicherung',
  '{n} expense added since your last backup on {date}.': '{n} neue Ausgabe seit der letzten Sicherung am {date}.',
  '{n} expenses added since your last backup on {date}.': '{n} neue Ausgaben seit der letzten Sicherung am {date}.',
  'No backup yet.': 'Noch keine Sicherung.',
  'Save the backup file to iCloud Drive or Google Drive, and you still have your receipts if you lose or change this device.':
    'Speichern Sie die Sicherungsdatei in iCloud Drive oder Google Drive. Dann haben Sie Ihre Belege auch noch, wenn Sie dieses Gerät verlieren oder wechseln.',
  'Last backup {date}': 'Letzte Sicherung am {date}',
  'Backs up all reports and receipt photos to a file. New device? Tap Restore and choose that file.':
    'Sichert alle Abrechnungen und Belegfotos in einer Datei. Neues Gerät? Tippen Sie auf „Wiederherstellen“ und wählen Sie diese Datei.',
  'Save a copy elsewhere': 'Kopie anderswo speichern',
  'Not now': 'Nicht jetzt',
  'Restore': 'Wiederherstellen',
  'Close search': 'Suche schließen',
  'Search expenses': 'Ausgaben suchen',
  'Menu': 'Menü',
  'Search all expenses': 'Alle Ausgaben durchsuchen',
  'Search all expenses by title, merchant, or amount…': 'Alle Ausgaben nach Titel, Händler oder Betrag durchsuchen…',
  'Clear search': 'Suche löschen',
  'Close menu': 'Menü schließen',
  'Profile': 'Profil',
  "Optional — fill in what applies and it'll appear on the summary page of your PDF exports.":
    'Optional. Was Sie ausfüllen, steht auf der Übersichtsseite Ihrer PDF-Exporte.',
  'Name': 'Name',
  'Employee ID': 'Personalnummer',
  'Cost Center': 'Kostenstelle',
  'Cost center': 'Kostenstelle',
  'Project numbers': 'Projektnummern',
  "Save the projects you charge to, then pick one per report — each report's PDF prints its own project number.":
    'Speichern Sie die Projekte, auf die Sie abrechnen, und wählen Sie pro Abrechnung eines aus. Die PDF jeder Abrechnung zeigt deren eigene Projektnummer.',
  'Default': 'Standard',
  'Make default': 'Als Standard',
  'Remove project {project}': 'Projekt {project} entfernen',
  'Project number to add': 'Neue Projektnummer',
  'Add': 'Hinzufügen',
  "New reports start on the default and can be switched from the report's own menu.":
    'Neue Abrechnungen beginnen mit dem Standard. Sie können das im Menü der jeweiligen Abrechnung ändern.',
  "Changes the app's screens. Exported PDFs and CSVs have their own language, picked when you export a report. Receipts are read as before.":
    'Ändert die Bildschirme der App. Exportierte PDFs und CSVs haben ihre eigene Sprache, die Sie beim Exportieren einer Abrechnung wählen. Belege werden wie bisher gelesen.',
  'Appearance': 'Darstellung',
  'Light or dark': 'Hell oder dunkel',
  'Automatic': 'Automatisch',
  'Light': 'Hell',
  'Dark': 'Dunkel',
  'Automatic goes by your device\'s own setting. Exported PDFs always have white pages.': '„Automatisch“ richtet sich nach der Einstellung Ihres Geräts. Exportierte PDFs haben immer weiße Seiten.',
  'PDF logo': 'PDF-Logo',
  'Your logo': 'Ihr Logo',
  'None': 'Keines',
  'Add your logo': 'Eigenes Logo hinzufügen',
  'Choose another': 'Anderes wählen',
  "This picture couldn't be used. Try a PNG or JPEG.": 'Dieses Bild konnte nicht verwendet werden. Versuchen Sie es mit PNG oder JPEG.',
  'Printed in place of the Fareleaf logo, in every theme. It stays on this device and goes into your backups.': 'Wird in jedem Design anstelle des Fareleaf-Logos gedruckt. Es bleibt auf diesem Gerät und ist in Ihren Sicherungen enthalten.',
  'PDF theme': 'PDF-Design',
  'Sets the look of the PDFs you export. Plain has no Fareleaf logo.': 'Bestimmt das Aussehen der PDFs, die Sie exportieren. „Schlicht“ hat kein Fareleaf-Logo.',
  'Forest': 'Wald',
  'Ocean': 'Ozean',
  'Autumn': 'Herbst',
  'Blossom': 'Kirschblüte',
  'Lavender': 'Lavendel',
  'Plain': 'Schlicht',
  'Holiday decorations': 'Festtagsdekoration',
  "Lights, snow and a greeting on the app's screens from November 15 to January 6. Exported PDFs never show them.":
    'Lichter, Schnee und ein Gruß in der App vom 15. November bis 6. Januar. Exportierte PDFs zeigen sie nie.',
  'Feedback': 'Feedback',
  'Something not working, or missing?': 'Funktioniert etwas nicht oder fehlt etwas?',
  'Send feedback': 'Feedback senden',
  "Opens an email in your mail app, with the app's version in the subject. Leave out receipts you don't want to share.":
    'Öffnet eine E-Mail in Ihrer Mail-App mit der App-Version im Betreff. Fügen Sie keine Belege bei, die Sie nicht teilen möchten.',
  'About': 'Über die App',
  'Fareleaf scans your receipts with on-device OCR, organizes them into expense reports, and exports polished PDFs.':
    'Fareleaf scannt Ihre Belege per Texterkennung auf dem Gerät, ordnet sie in Spesenabrechnungen und exportiert ansprechende PDFs.',
  'Everything stays on your device — receipts and reports are stored locally and are never uploaded anywhere. Use the Backup card on the home screen to keep an off-device copy.':
    'Alles bleibt auf Ihrem Gerät: Belege und Abrechnungen werden lokal gespeichert und nie hochgeladen. Mit der Karte „Sicherung“ auf dem Startbildschirm legen Sie eine Kopie außerhalb des Geräts an.',
  "There is no copy on a server, so back up now and then. Clearing this site's data, deleting the app or changing devices can leave you without your receipts. A browser can also clear saved data to free up space or, in a Safari tab, after about a week without a visit.":
    'Es gibt keine Kopie auf einem Server, sichern Sie also ab und zu. Wenn Sie die Daten dieser Website löschen, die App löschen oder das Gerät wechseln, können Ihre Belege weg sein. Auch der Browser kann gespeicherte Daten löschen, um Platz zu schaffen, oder in einem Safari-Tab nach etwa einer Woche ohne Besuch.',
  'Privacy Policy': 'Datenschutzerklärung (auf Englisch)',
  'Terms of Use': 'Nutzungsbedingungen (auf Englisch)',
  'Consumer Health Data Privacy Policy': 'Datenschutzerklärung für Gesundheitsdaten (auf Englisch)',
  'Free, with no ads. The code is public, so anyone can check what the app does.':
    'Kostenlos und ohne Werbung. Der Code ist öffentlich, sodass jeder prüfen kann, was die App tut.',
  'View the source code': 'Quellcode ansehen',
  'Fareleaf was called Receipts Express before version 1.27.0.': 'Fareleaf hieß vor Version 1.27.0 Receipts Express.',
  'Version {version}': 'Version {version}',
  'Exported PDFs are your responsibility once saved or shared outside this app.':
    'Für exportierte PDFs sind Sie selbst verantwortlich, sobald sie außerhalb dieser App gespeichert oder geteilt werden.',
  'Unsaved receipt': 'Nicht gespeicherter Beleg',
  '{receipt} was still open when the app closed.': '{receipt} war noch offen, als die App geschlossen wurde.',
  'A receipt': 'Ein Beleg',
  'Continue': 'Fortfahren',
  'Discard': 'Verwerfen',
  'No matches': 'Keine Treffer',
  'Try a different title, merchant, or amount.': 'Versuchen Sie einen anderen Titel, Händler oder Betrag.',
  'Unknown report': 'Unbekannte Abrechnung',
  'Loading…': 'Wird geladen…',
  'No reports yet': 'Noch keine Abrechnungen',
  'Scan a receipt and it starts a report for you. Already have photos of them? Tap Add many and choose them all at once.':
    'Scannen Sie einen Beleg, und die App legt eine Abrechnung dafür an. Sie haben schon Fotos? Tippen Sie auf „Mehrere“ und wählen Sie alle auf einmal aus.',
  'Install Fareleaf first': 'Fareleaf zuerst installieren',
  "Add Fareleaf to your Home Screen before your first receipt. Receipts you scan in Safari don't move over by themselves.":
    'Legen Sie Fareleaf vor dem ersten Beleg auf Ihren Home-Bildschirm. Belege, die Sie in Safari scannen, ziehen nicht von selbst um.',
  "Open Safari's menu beside the address, then tap Share.":
    'Öffnen Sie das Safari-Menü neben der Adresse und tippen Sie auf „Teilen“.',
  'Tap Add to Home Screen. It may be under View More.':
    'Tippen Sie auf „Zu Home-Bildschirm hinzufügen“. Die Option steht vielleicht weiter unten in der vollständigen Liste.',
  'Open Fareleaf from its new icon.': 'Öffnen Sie Fareleaf über das neue Symbol.',
  'Reports': 'Abrechnungen',
  'Filed': 'Eingereicht',
  '{n} hidden expense found': '{n} verborgene Ausgabe gefunden',
  '{n} hidden expenses found': '{n} verborgene Ausgaben gefunden',
  'Hidden expenses': 'Verborgene Ausgaben',
  "It was saved into a report that had been deleted in another tab, so the app couldn't show it. Bring it back in a new report, then keep or delete it there.":
    'Sie wurde in einer Abrechnung gespeichert, die in einem anderen Tab gelöscht worden war, daher konnte die App sie nicht anzeigen. Holen Sie sie in einer neuen Abrechnung zurück und behalten oder löschen Sie sie dort.',
  "They were saved into a report that had been deleted in another tab, so the app couldn't show them. Bring them back in a new report, then keep or delete them there.":
    'Sie wurden in einer Abrechnung gespeichert, die in einem anderen Tab gelöscht worden war, daher konnte die App sie nicht anzeigen. Holen Sie sie in einer neuen Abrechnung zurück und behalten oder löschen Sie sie dort.',
  'Bring it back': 'Zurückholen',
  'Bring them back': 'Zurückholen',
  'OK': 'OK',
  'Report name': 'Name der Abrechnung',
  'Report name — e.g. NYC Trip July': 'Name der Abrechnung, z. B. Berlin im Juli',
  'Trip dates and meal allowance are optional. With no dates, the report uses the dates on its receipts.':
    'Reisedaten und Verpflegungspauschale sind optional. Ohne Reisedaten gelten die Daten auf den Belegen.',
  'Trip start': 'Reisebeginn',
  'Trip end': 'Reiseende',
  'Daily meal allowance': 'Tägliche Verpflegungspauschale',
  'Allowance currency': 'Währung der Pauschale',
  'First day meals': 'Mahlzeiten am ersten Tag',
  'Last day meals': 'Mahlzeiten am letzten Tag',
  'Breakfast amount': 'Betrag Frühstück',
  'Lunch amount': 'Betrag Mittagessen',
  'Dinner amount': 'Betrag Abendessen',
  "Uncheck a meal your company doesn't pay for on that day of the trip. A third of the daily allowance comes off, or the amount you enter for that meal. This goes by the trip dates you enter.":
    'Entfernen Sie das Häkchen bei einer Mahlzeit, die Ihr Unternehmen an diesem Reisetag nicht übernimmt. Abgezogen wird ein Drittel der Tagespauschale oder der Betrag, den Sie für die Mahlzeit eingeben. Maßgeblich sind die eingegebenen Reisedaten.',
  'Cancel': 'Abbrechen',
  'Create': 'Erstellen',
  'Scan receipt': 'Beleg scannen',
  'Add many': 'Mehrere',
  'Finish the trip date, or clear all of it.': 'Vervollständigen Sie das Reisedatum oder löschen Sie es ganz.',
  'Close the menu and keep the trip dates already saved?':
    'Menü schließen und die bereits gespeicherten Reisedaten behalten?',
  "One of the fields has something in it that can't be read.":
    'In einem der Felder steht etwas, das nicht gelesen werden kann.',
  'Close the menu and keep what was already saved?': 'Menü schließen und das bereits Gespeicherte behalten?',
  "Couldn't create the {file} — please try again.":
    'Die {file}-Datei konnte nicht erstellt werden. Bitte versuchen Sie es erneut.',
  'Meals {amount}/day': 'Verpflegung {amount}/Tag',
  'Back to reports': 'Zurück zu den Abrechnungen',
  'Exporting PDF…': 'PDF wird exportiert…',
  'Exporting CSV…': 'CSV wird exportiert…',
  'Export': 'Exportieren',
  'Before you export': 'Vor dem Export',
  'Every expense has a date and an amount, and every one but mileage has a receipt.':
    'Jede Ausgabe hat ein Datum und einen Betrag und, außer beim Kilometergeld, einen Beleg.',
  'Every expense has a date, an amount and a receipt.': 'Jede Ausgabe hat ein Datum, einen Betrag und einen Beleg.',
  'Export as PDF': 'Als PDF exportieren',
  'Export as CSV': 'Als CSV exportieren',
  'PDF and CSV language': 'Sprache von PDF und CSV',
  'Personal Amount': 'Privater Betrag',
  'Personal Amount in {currency}': 'Privater Betrag in {currency}',
  'Expense Report': 'Spesenabrechnung',
  '{start} to {end}': '{start} bis {end}',
  'Expenses': 'Ausgaben',
  'Prepared': 'Erstellt am',
  'Business total': 'Firmenanteil gesamt',
  'Expense': 'Ausgabe',
  'Personal': 'Privat',
  'In {currency}': 'In {currency}',
  'No rate': 'Kein Kurs',
  'Total spent': 'Gesamtausgaben',
  'Total spent in US dollars': 'Gesamtausgaben in US-Dollar',
  'Less personal charges, paid by the employee': 'Abzüglich privater Ausgaben, vom Mitarbeiter bezahlt',
  'In US dollars without {currencies}: {amount}': 'In US-Dollar ohne {currencies}: {amount}',
  'No exchange rate set for {currencies}, so the total is given in each currency.':
    'Für {currencies} ist kein Wechselkurs angegeben, daher steht die Summe in jeder Währung.',
  'Exchange rates entered by the employee: {rates}': 'Vom Mitarbeiter eingegebene Wechselkurse: {rates}',
  'US dollar amount charged to the card, entered by the employee: expense {numbers}':
    'Vom Mitarbeiter eingegebene Kartenbelastung in US-Dollar: Ausgabe {numbers}',
  'US dollar amount charged to the card, entered by the employee: expenses {numbers}':
    'Vom Mitarbeiter eingegebene Kartenbelastung in US-Dollar: Ausgaben {numbers}',
  'page {page} of {total}': 'Seite {page} von {total}',
  'Page {page} of {total}': 'Seite {page} von {total}',
  "This receipt's photo could not be read": 'Das Foto dieses Belegs konnte nicht gelesen werden',
  'No receipt image': 'Kein Belegbild',
  '{amount} charged to card': 'Karte: {amount}',
  '{amount} personal': '{amount} privat',
  'Receipt with expense {n}': 'Beleg bei Ausgabe {n}',
  'The receipt is with expense {n}': 'Der Beleg ist bei Ausgabe {n}',
  'This receipt also covers expense {expenses}': 'Dieser Beleg gilt auch für Ausgabe {expenses}',
  'This receipt also covers expenses {expenses}': 'Dieser Beleg gilt auch für die Ausgaben {expenses}',
  'Report Name': 'Name der Abrechnung',
  'Exchange Rate to {currency}': 'Wechselkurs in {currency}',
  'Distance Unit': 'Entfernungseinheit',
  'Rate per Unit': 'Satz pro Einheit',
  'Total spent in {currency}': 'Gesamtausgaben in {currency}',
  'In {currency} without {currencies}: {amount}': 'In {currency} ohne {currencies}: {amount}',
  '{currency} amount charged to the card, entered by the employee: expense {numbers}':
    'Vom Mitarbeiter eingegebene Kartenbelastung in {currency}: Ausgabe {numbers}',
  '{currency} amount charged to the card, entered by the employee: expenses {numbers}':
    'Vom Mitarbeiter eingegebene Kartenbelastung in {currency}: Ausgaben {numbers}',
  'Copy to expense system': 'Ins Spesensystem kopieren',
  'Tap a line to copy it, then paste it into Oracle or whichever system you use.':
    'Tippen Sie auf eine Zeile, um sie zu kopieren, und fügen Sie sie in Oracle oder Ihr eigenes System ein.',
  'There are no expenses to copy in this report.': 'In dieser Abrechnung gibt es keine Ausgaben zum Kopieren.',
  'Every expense is entered. Attach the PDF, then mark the report filed in its menu.':
    'Alle Ausgaben sind eingetragen. Hängen Sie das PDF an und markieren Sie die Abrechnung in ihrem Menü als eingereicht.',
  'Expense {at} of {total}': 'Ausgabe {at} von {total}',
  'Entered': 'Eingetragen',
  'Changed since you entered it': 'Seit dem Eintragen geändert',
  '{n} expense left to enter': 'Noch {n} Ausgabe einzutragen',
  '{n} expenses left to enter': 'Noch {n} Ausgaben einzutragen',
  'Expense type': 'Ausgabenart',
  'Amount in {currency}': 'Betrag in {currency}',
  'Description': 'Beschreibung',
  'Copied': 'Kopiert',
  "Couldn't copy. Type it in instead.": 'Kopieren nicht möglich. Bitte von Hand eingeben.',
  "Couldn't save that. Please try again.": 'Speichern nicht möglich. Bitte versuchen Sie es erneut.',
  'Your personal part, {amount}, is left out.': 'Ihr privater Anteil von {amount} ist nicht enthalten.',
  'Previous': 'Zurück',
  'Next': 'Weiter',
  'Mark entered': 'Als eingetragen markieren',
  'Not entered yet': 'Noch nicht eingetragen',
  'Typing on another computer? Send yourself the list and copy from there.':
    'Tippen Sie an einem anderen Computer? Senden Sie sich die Liste und kopieren Sie von dort.',
  'Send the list': 'Liste senden',
  'List copied. Paste it into an email or a note.': 'Liste kopiert. Fügen Sie sie in eine E-Mail oder Notiz ein.',
  "Couldn't copy the list. Export the report as a PDF instead.":
    'Die Liste konnte nicht kopiert werden. Exportieren Sie die Abrechnung stattdessen als PDF.',
  'Match your expense system': 'An Ihr Spesensystem anpassen',
  'Type each name as its list of expense types has it. They are kept for every report.':
    'Geben Sie jeden Namen so ein, wie er dort in der Liste der Ausgabenarten steht. Die Namen gelten für alle Abrechnungen.',
  'How it writes dates': 'So schreibt es Datumsangaben',
  '{n} expense is all personal, so it is not listed here.': '{n} Ausgabe ist ganz privat und steht deshalb nicht hier.',
  '{n} expenses are all personal, so they are not listed here.':
    '{n} Ausgaben sind ganz privat und stehen deshalb nicht hier.',
  'Report settings': 'Einstellungen der Abrechnung',
  'Printed on reports': 'Auf Abrechnungen gedruckt',
  'App': 'App',
  'Help': 'Hilfe',
  'On': 'Ein',
  'Off': 'Aus',
  'Trip': 'Reise',
  'Money': 'Geld',
  'Missing: {currencies}': 'Fehlt: {currencies}',
  'Not filed': 'Nicht eingereicht',
  'First and last day': 'Erster und letzter Tag',
  'Add trip dates and meal allowance': 'Reisedaten und Verpflegungspauschale hinzufügen',
  'Exchange rates': 'Wechselkurse',
  'Home currency': 'Hauswährung',
  "The currency of this report's totals, here and in the PDF and CSV. Each home currency has its own exchange rates and card charges, which are kept if you change it.":
    'Die Währung der Summen dieser Abrechnung, hier sowie in PDF und CSV. Jede Hauswährung hat eigene Wechselkurse und Kartenabbuchungen. Sie bleiben gespeichert, wenn Sie die Währung ändern.',
  'New reports give their totals in this currency. To change a report you already have, use its own menu.':
    'Neue Abrechnungen geben ihre Summen in dieser Währung an. Eine vorhandene Abrechnung ändern Sie in ihrem eigenen Menü.',
  'Excludes {currencies}: no rate set': 'ohne {currencies}: kein Kurs festgelegt',
  'e.g. 1.08': 'z. B. 1.08',
  'Trip dates': 'Reisedaten',
  "Sets Day 1 for this report's timeline and PDF. Left blank, the report uses the dates on its receipts.":
    'Legt Tag 1 für den Verlauf und die PDF dieser Abrechnung fest. Ohne Angabe gelten die Daten auf den Belegen.',
  'Not set': 'Nicht festgelegt',
  'Project Number': 'Projektnummer',
  "Which project this report is charged to — it's printed on the PDF summary page.":
    'Das Projekt, dem diese Abrechnung zugeordnet wird. Es steht auf der Übersichtsseite der PDF.',
  'A number you add here is saved for your other reports too.': 'Eine hier hinzugefügte Nummer wird auch für Ihre anderen Abrechnungen gespeichert.',
  'Charge to': 'Zuordnen zu',
  'Status': 'Status',
  'Last exported {when}.': 'Zuletzt exportiert: {when}.',
  'The report has changed since, so export it again to include that.':
    'Die Abrechnung wurde seitdem geändert. Exportieren Sie sie erneut, damit die Änderungen enthalten sind.',
  'Not exported yet.': 'Noch nicht exportiert.',
  "Mark the report filed once it's in your expense system. Filed reports move to the bottom of the home screen.":
    'Markieren Sie die Abrechnung als eingereicht, sobald sie in Ihrem Spesensystem ist. Eingereichte Abrechnungen stehen unten auf dem Startbildschirm.',
  'Delete': 'Löschen',
  "Removes this report with all its expenses and receipts. You can undo it for a few seconds afterwards; after that it's gone unless you have a backup.":
    'Entfernt diese Abrechnung mit allen Ausgaben und Belegen. Sie können das danach einige Sekunden lang rückgängig machen. Dann ist sie weg, außer Sie haben eine Sicherung.',
  'Delete report': 'Abrechnung löschen',
  'Search expenses in this report': 'Ausgaben in dieser Abrechnung suchen',
  'Search title, merchant, or amount…': 'Titel, Händler oder Betrag suchen…',
  '(rename)': '(umbenennen)',
  '{shown} of {n} match': '{shown} von {n} Treffer',
  '{shown} of {n} matches': '{shown} von {n} Treffern',
  '{home} total needs a rate for {currencies}': 'Für die Summe in {home} fehlt ein Kurs für {currencies}',
  '{amount} in {currency}': '{amount} in {currency}',
  'Personal charges to repay: <b>{amount}</b>': 'Private Ausgaben zum Zurückzahlen: <b>{amount}</b>',
  'No expenses yet': 'Noch keine Ausgaben',
  'Scan your first receipt, or tap Add many to choose photos you already have.':
    'Scannen Sie Ihren ersten Beleg oder tippen Sie auf „Mehrere“, um vorhandene Fotos auszuwählen.',
  'Add a date so it lands on the right day': 'Mit einem Datum landet die Ausgabe am richtigen Tag',
  '{amount} charged': 'Karte: {amount}',
  'Add expense': 'Ausgabe hinzufügen',
  'Taken {when}': 'Erstellt: {when}',
  'No export date recorded': 'Kein Exportdatum gespeichert',
  'This file is damaged. {records} can be brought back from it.':
    'Diese Datei ist beschädigt. Daraus lassen sich {records} zurückholen.',
  'It holds {records}.': 'Enthalten: {records}.',
  "{n} record already on this device will be replaced by the copy in the backup, even where this device's copy is newer. That can't be undone.":
    '{n} Eintrag auf diesem Gerät wird durch die Kopie aus der Sicherung ersetzt, auch wenn der Eintrag auf diesem Gerät neuer ist. Das lässt sich nicht rückgängig machen.',
  "{n} records already on this device will be replaced by the copy in the backup, even where this device's copy is newer. That can't be undone.":
    '{n} Einträge auf diesem Gerät werden durch die Kopie aus der Sicherung ersetzt, auch wenn der Eintrag auf diesem Gerät neuer ist. Das lässt sich nicht rückgängig machen.',
  'No report or expense already on this device will be replaced.':
    'Keine Abrechnung und keine Ausgabe auf diesem Gerät wird ersetzt.',
  "{n} receipt page the expenses refer to is not in this file, or can't be read, so it will be missing after the restore.":
    '{n} Belegseite, auf die Ausgaben verweisen, fehlt in dieser Datei oder ist nicht lesbar. Sie fehlt nach dem Wiederherstellen.',
  "{n} receipt pages the expenses refer to are not in this file, or can't be read, so they will be missing after the restore.":
    '{n} Belegseiten, auf die Ausgaben verweisen, fehlen in dieser Datei oder sind nicht lesbar. Sie fehlen nach dem Wiederherstellen.',
  '{n} receipt page the expenses refer to is not in this file, so it will be missing after the restore.':
    '{n} Belegseite, auf die Ausgaben verweisen, fehlt in dieser Datei. Sie fehlt nach dem Wiederherstellen.',
  '{n} receipt pages the expenses refer to are not in this file, so they will be missing after the restore.':
    '{n} Belegseiten, auf die Ausgaben verweisen, fehlen in dieser Datei. Sie fehlen nach dem Wiederherstellen.',
  "{n} expense in this file belongs to a report the file doesn't have, so it will be left out. The app had no way to show it.":
    '{n} Ausgabe in dieser Datei gehört zu einer Abrechnung, die nicht in der Datei ist, und wird daher ausgelassen. Die App konnte sie nicht anzeigen.',
  "{n} expenses in this file belong to a report the file doesn't have, so they will be left out. The app had no way to show them.":
    '{n} Ausgaben in dieser Datei gehören zu einer Abrechnung, die nicht in der Datei ist, und werden daher ausgelassen. Die App konnte sie nicht anzeigen.',
  "{n} expense has an amount this file couldn't hold, so it will be restored as 0. Check it after the restore.":
    '{n} Ausgabe hat einen Betrag, den diese Datei nicht speichern konnte, und wird daher mit 0 wiederhergestellt. Prüfen Sie sie danach.',
  "{n} expenses have amounts this file couldn't hold, so they will be restored as 0. Check them after the restore.":
    '{n} Ausgaben haben Beträge, die diese Datei nicht speichern konnte, und werden daher mit 0 wiederhergestellt. Prüfen Sie sie danach.',
  "{n} report has a daily meal allowance this file couldn't hold, so it will be restored with none. Set it again in the report menu.":
    '{n} Abrechnung hat eine Verpflegungspauschale, die diese Datei nicht speichern konnte, und wird daher ohne wiederhergestellt. Legen Sie sie im Abrechnungsmenü neu fest.',
  "{n} reports have daily meal allowances this file couldn't hold, so they will be restored with none. Set them again in the report menu.":
    '{n} Abrechnungen haben Verpflegungspauschalen, die diese Datei nicht speichern konnte, und werden daher ohne wiederhergestellt. Legen Sie sie im Abrechnungsmenü neu fest.',
  'The name, employee ID, cost center and project numbers saved on this device will be replaced by the ones in the backup.':
    'Name, Personalnummer, Kostenstelle und Projektnummern auf diesem Gerät werden durch die Angaben aus der Sicherung ersetzt.',
  'The file stops partway through its reports, so any other reports, and expenses and photos, are lost.':
    'Die Datei bricht mitten in den Abrechnungen ab. Weitere Abrechnungen sowie Ausgaben und Fotos sind verloren.',
  'The file stops partway through its expenses. Any after that point are lost, and there is no way to tell how many. So are the photos, which come after them.':
    'Die Datei bricht mitten in den Ausgaben ab. Alle danach sind verloren, und es lässt sich nicht sagen, wie viele. Auch die Fotos, die danach kommen, sind verloren.',
  'The file stops partway through its photos. The reports and expenses come before the photos, so the cut lost none of those.':
    'Die Datei bricht mitten in den Fotos ab. Abrechnungen und Ausgaben stehen vor den Fotos, davon ging also nichts verloren.',
  "At least {records} in the file can't be read and will be left out.":
    'Mindestens {records} in der Datei sind nicht lesbar und werden ausgelassen.',
  '{n} record has the same id as an earlier one in the file. Only the first of each is used.':
    '{n} Eintrag hat dieselbe ID wie ein früherer in der Datei. Nur der jeweils erste wird verwendet.',
  '{n} records have the same id as an earlier one in the file. Only the first of each is used.':
    '{n} Einträge haben dieselbe ID wie ein früherer in der Datei. Nur der jeweils erste wird verwendet.',
  '{n} photo in the file belongs to no expense that can be read, so it will be left out.':
    '{n} Foto in der Datei gehört zu keiner lesbaren Ausgabe und wird daher ausgelassen.',
  '{n} photos in the file belong to no expense that can be read, so they will be left out.':
    '{n} Fotos in der Datei gehören zu keiner lesbaren Ausgabe und werden daher ausgelassen.',
  "If the file held your name, employee ID, cost center and project numbers, they can't be read. The ones on this device stay as they are.":
    'Falls die Datei Ihren Namen, Ihre Personalnummer, Kostenstelle und Projektnummern enthielt, sind sie nicht lesbar. Die Angaben auf diesem Gerät bleiben unverändert.',
  '{n} expense whose report can\'t be read will go into a new report called "Recovered expenses".':
    '{n} Ausgabe, deren Abrechnung nicht lesbar ist, kommt in eine neue Abrechnung namens "Wiederhergestellte Ausgaben".',
  '{n} expenses whose report can\'t be read will go into a new report called "Recovered expenses".':
    '{n} Ausgaben, deren Abrechnung nicht lesbar ist, kommen in eine neue Abrechnung namens "Wiederhergestellte Ausgaben".',
  '{n} expense already on this device will stay as it is, because the file has lost its photo.':
    '{n} Ausgabe auf diesem Gerät bleibt, wie sie ist, weil ihr Foto in der Datei verloren ist.',
  '{n} expenses already on this device will stay as they are, because the file has lost their photos.':
    '{n} Ausgaben auf diesem Gerät bleiben, wie sie sind, weil ihre Fotos in der Datei verloren sind.',
  'anything after the point where the file stops': 'alles nach der Stelle, an der die Datei abbricht',
  'at least {records}': 'mindestens {records}',
  '{n} receipt photo': '{n} Belegfoto',
  '{n} receipt photos': '{n} Belegfotos',
  '{n} photo with no readable expense': '{n} Foto ohne lesbare Ausgabe',
  '{n} photos with no readable expense': '{n} Fotos ohne lesbare Ausgabe',
  'any profile it held': 'ein eventuell enthaltenes Profil',
  'Not recovered: {list}.': 'Nicht zurückgeholt: {list}.',
  'Check the amounts against your receipts, and keep the file.':
    'Vergleichen Sie die Beträge mit Ihren Belegen und bewahren Sie die Datei auf.',
  'Restore what can be read?': 'Lesbare Teile wiederherstellen?',
  'Restore this backup?': 'Diese Sicherung wiederherstellen?',
  'Replace and restore': 'Ersetzen und wiederherstellen',
  'Done': 'Fertig',
  'Backup failed. Try again.': 'Sicherung fehlgeschlagen. Versuchen Sie es erneut.',
  'Save a copy of your receipts': 'Sichern Sie Ihre Belege',
  "This browser can clear Fareleaf's saved data if you don't open it for about a week. A backup file keeps a copy. The Home Screen app isn't cleared that way, but it starts empty, so restore your backup there.":
    'Dieser Browser kann die Daten von Fareleaf löschen, wenn Sie es etwa eine Woche lang nicht öffnen. Mit einer Sicherungsdatei haben Sie eine Kopie. Die App auf dem Home-Bildschirm wird nicht so gelöscht, ist aber anfangs leer. Stellen Sie Ihre Sicherung also dort wieder her.',
  "Couldn't open — try again.": 'Öffnen nicht möglich. Versuchen Sie es erneut.',
  "Couldn't undo — try again.": 'Rückgängig machen nicht möglich. Versuchen Sie es erneut.',
  'You have an unsaved expense in progress. Reloading now will discard it. Reload anyway?':
    'Sie haben eine nicht gespeicherte Ausgabe. Beim Neuladen geht sie verloren. Trotzdem neu laden?',
  'A new version is running. Reload when you have saved.':
    'Eine neue Version läuft. Laden Sie neu, sobald Sie gespeichert haben.',
  'A new version is ready.': 'Eine neue Version ist bereit.',
  'Updating…': 'Wird aktualisiert…',
  'Refresh': 'Aktualisieren',
  'Later': 'Später',
  'Flight to Denver': 'Flug nach Denver',
  'Lunch': 'Mittagessen',
  'Dinner': 'Abendessen',
  'Hotel': 'Hotel',
  'Breakfast': 'Frühstück',
  'Taxi to the airport': 'Taxi zum Flughafen',
  'Sample report': 'Beispielabrechnung',
  'Denver site visit': 'Standortbesuch in Denver',
  'Trip receipts in.': 'Reisebelege rein.',
  'A finished expense report out.': 'Fertige Spesenabrechnung raus.',
  'Free, no ads, and the code is public. Your receipts stay on your device.':
    'Kostenlos, ohne Werbung und mit öffentlichem Code. Ihre Belege bleiben auf Ihrem Gerät.',
  'Try it': 'Ausprobieren',
  'No account and nothing to install.': 'Kein Konto und keine Installation nötig.',
  'Scan each receipt': 'Jeden Beleg scannen',
  'Take a photo. Fareleaf reads the merchant, date and amount for you to check.':
    'Machen Sie ein Foto. Fareleaf liest Händler, Datum und Betrag, und Sie prüfen sie.',
  'See the trip day by day': 'Die Reise Tag für Tag sehen',
  'Each receipt goes under its date, with your daily meal allowance worked out.':
    'Jeder Beleg steht unter seinem Datum, und Ihre tägliche Verpflegungspauschale wird berechnet.',
  'Send one PDF': 'Eine einzige PDF senden',
  'Export a report with every receipt attached, or a CSV for a spreadsheet.':
    'Exportieren Sie eine Abrechnung mit allen Belegen oder eine CSV für die Tabellenkalkulation.',
  'Source code': 'Quellcode',
  'It reads receipts in English, French, Spanish, German, Italian, Portuguese, Dutch, Japanese and Chinese. With other languages, expect to type most of it in yourself.':
    'Gelesen werden Belege auf Deutsch, Englisch, Französisch, Spanisch, Italienisch, Portugiesisch, Niederländisch, Japanisch und Chinesisch. Bei anderen Sprachen geben Sie das meiste selbst ein.',
  'Happy Thanksgiving, and safe travels this holiday.': 'Schönes Thanksgiving und gute Reise.',
  'Happy holidays, and safe travels into the new year.': 'Schöne Feiertage und gute Reise ins neue Jahr.',
  "Couldn't save: this looks like a private window, and Safari doesn't keep photos in one. Open Fareleaf in a normal window and add the receipt there. Anything saved in a private window is erased when it closes.":
    'Speichern nicht möglich: Das scheint ein privates Fenster zu sein, und dort speichert Safari keine Fotos. Öffnen Sie Fareleaf in einem normalen Fenster und fügen Sie den Beleg dort hinzu. Alles in einem privaten Fenster wird beim Schließen gelöscht.',
  'Expenses, {month}': 'Ausgaben, {month}',
  'Recovered expenses': 'Wiederhergestellte Ausgaben',
  'Fareleaf was updated in another tab. Reload this tab to keep using it?':
    'Fareleaf wurde in einem anderen Tab aktualisiert. Diesen Tab neu laden, um weiterzuarbeiten?',
  'Food not totalled · meals in more than one currency': 'Verpflegung ohne Summe · Mahlzeiten in mehreren Währungen',
  'Food not totalled · no exchange rate for {currencies}': 'Verpflegung ohne Summe · kein Wechselkurs für {currencies}',
  'Food {used} used · {rest} over': 'Verpflegung {used} verbraucht · {rest} zu viel',
  'Food {used} used · {rest} left': 'Verpflegung {used} verbraucht · {rest} übrig',
  'Food {used} used of {allowance} · {rest} over': 'Verpflegung {used} von {allowance} verbraucht · {rest} zu viel',
  'Food {used} used of {allowance} · {rest} left': 'Verpflegung {used} von {allowance} verbraucht · {rest} übrig',
  'Mixed currencies': 'Mehrere Währungen',
  'No {currencies} rate': 'Kein Kurs für {currencies}',
  'Meals today': 'Verpflegung heute',
  "Set the allowance's currency in the report's menu": 'Legen Sie die Währung der Pauschale im Abrechnungsmenü fest',
  "Add the exchange rate in the report's menu": 'Tragen Sie den Wechselkurs im Abrechnungsmenü ein',
  '{used} of {allowance} used': '{used} von {allowance} verbraucht',
  '{amount} over': '{amount} zu viel',
  '{amount} left': '{amount} übrig',
  'This PDF has {n} pages — receipts are limited to {most} pages per file. Try a shorter document.':
    'Diese PDF hat {n} Seiten. Belege dürfen höchstens {most} Seiten pro Datei haben. Versuchen Sie ein kürzeres Dokument.',
  'No receipt': 'Kein Beleg',
  'No exchange rate': 'Kein Wechselkurs',
  '{currencies} has no exchange rate, so the {home} total leaves out {expenses}':
    'Für {currencies} gibt es keinen Wechselkurs. In der Summe in {home} fehlen daher {expenses}',
  '{currencies} have no exchange rate, so the {home} total leaves out {expenses}':
    'Für {currencies} gibt es keinen Wechselkurs. In der Summe in {home} fehlen daher {expenses}',
  '{currencies} has no exchange rate, so the {home} total leaves it out':
    'Für {currencies} gibt es keinen Wechselkurs. Diese Währung fehlt daher in der Summe in {home}',
  '{currencies} have no exchange rate, so the {home} total leaves them out':
    'Für {currencies} gibt es keinen Wechselkurs. Diese Währungen fehlen daher in der Summe in {home}',
  'The meal allowance has no currency set. Add one in the report menu':
    'Für die Verpflegungspauschale ist keine Währung festgelegt. Ergänzen Sie sie im Abrechnungsmenü',
  'Meals': 'Verpflegung',
  'Travel': 'Reise',
  'Lodging': 'Unterkunft',
  'Transport': 'Fahrtkosten',
  'Supplies': 'Büromaterial',
  'Entertainment': 'Bewirtung',
  'Other': 'Sonstiges',
  'Enter the three-letter currency code, such as USD, EUR or GBP.':
    'Geben Sie den dreistelligen Währungscode ein, zum Beispiel USD, EUR oder GBP.',
  '{n} {currency} expense': '{n} Ausgabe in {currency}',
  '{n} {currency} expenses': '{n} Ausgaben in {currency}',
  'Check the year in the date: it has to be between 1900 and 2099.':
    'Prüfen Sie das Jahr im Datum: Es muss zwischen 1900 und 2099 liegen.',
  'Day {n}': 'Tag {n}',
  'Pre-trip': 'Vor der Reise',
  'reports': 'Abrechnungen',
  'expenses': 'Ausgaben',
  'images': 'Bilder',

  // The trip summary, its finish, and Everything is included
  'Trip summary': 'Reiseübersicht',
  '{n} day': '{n} Tag',
  '{n} days': '{n} Tage',
  '{n} more expense to check': '{n} weitere Ausgabe zu prüfen',
  '{n} more expenses to check': '{n} weitere Ausgaben zu prüfen',
  'By day': 'Nach Tag',
  'By category': 'Nach Kategorie',
  'Meal allowance': 'Verpflegungspauschale',
  'The look of your PDF': 'Aussehen Ihres PDFs',
  '{theme} theme, in {language}': 'Design: {theme}, Sprache: {language}',
  'Change': 'Ändern',
  'Your report is ready': 'Ihre Abrechnung ist fertig',
  '{n} expense in one PDF. The total is {total}.': '{n} Ausgabe in einem PDF. Die Summe beträgt {total}.',
  '{n} expenses in one PDF. The total is {total}.': '{n} Ausgaben in einem PDF. Die Summe beträgt {total}.',
  '{n} expense in one CSV. The total is {total}.': '{n} Ausgabe in einem CSV. Die Summe beträgt {total}.',
  '{n} expenses in one CSV. The total is {total}.': '{n} Ausgaben in einem CSV. Die Summe beträgt {total}.',
  'Mark as filed': 'Als eingereicht markieren',
  'Filed. The report is now at the bottom of the home screen.':
    'Eingereicht. Die Abrechnung steht jetzt unten auf dem Startbildschirm.',
  'Export again': 'Erneut exportieren',
  'Everything is included': 'Alles ist inklusive',
  'Every feature is free, with no account and no ads.':
    'Jede Funktion ist kostenlos, ohne Konto und ohne Werbung.',
  'Getting receipts in': 'Belege erfassen',
  'Reads the receipt for you': 'Liest den Beleg für Sie',
  'Take a photo, or add a PDF or an email. Check what it filled in, and save.':
    'Machen Sie ein Foto oder fügen Sie ein PDF oder eine E-Mail hinzu. Prüfen Sie die ausgefüllten Angaben und speichern Sie.',
  'Adds a whole week at once': 'Erfasst eine ganze Woche auf einmal',
  'Choose all your photos together. They are sorted by date, and you see which ones need a look.':
    'Wählen Sie alle Fotos zusammen aus. Sie werden nach Datum sortiert, und Sie sehen, welche Sie prüfen sollten.',
  '{n} receipt': '{n} Beleg',
  '{n} receipts': '{n} Belege',
  'Handles other currencies': 'Kommt mit anderen Währungen zurecht',
  'During the trip': 'Während der Reise',
  'Meal allowance, day by day': 'Verpflegungspauschale, Tag für Tag',
  'See what is left each day, without the meals your company skips.':
    'Sehen Sie, was jeden Tag übrig ist, ohne die Mahlzeiten, die Ihre Firma nicht zahlt.',
  'Hotel bill splitting': 'Hotelrechnung aufteilen',
  'Move breakfast or the minibar to its own category. Both keep the receipt.':
    'Verschieben Sie Frühstück oder Minibar in eine eigene Kategorie. Beide behalten den Beleg.',
  'Hotel bill': 'Hotelrechnung',
  "Enter the distance and your company's rate. The app never tracks where you are.":
    'Geben Sie die Strecke und den Satz Ihrer Firma ein. Die App verfolgt nie, wo Sie sind.',
  'The finished report': 'Die fertige Abrechnung',
  'PDF themes': 'PDF-Designs',
  'A summary with the total, then a page for every receipt, in the look you choose.':
    'Eine Übersicht mit der Summe, dann eine Seite für jeden Beleg, im Design Ihrer Wahl.',
  'Your own logo': 'Ihr eigenes Logo',
  "Print your company's logo on the PDF in place of Fareleaf's.": 'Drucken Sie das Logo Ihrer Firma auf das PDF statt das von Fareleaf.',
  'Reports in other languages': 'Abrechnungen in anderen Sprachen',
  'Use the app in one language and send the report in another.':
    'Nutzen Sie die App in einer Sprache und senden Sie die Abrechnung in einer anderen.',
  'CSV, or copy it across': 'CSV, oder direkt kopieren',
  "Open it in a spreadsheet, or copy each expense into your company's system.":
    'Öffnen Sie die Datei in einer Tabelle, oder kopieren Sie jede Ausgabe in das System Ihrer Firma.',
  'Your receipts stay with you': 'Ihre Belege bleiben bei Ihnen',
  'They are read and kept on this device, and never uploaded. The app works with no signal, too.':
    'Sie werden auf diesem Gerät gelesen und aufbewahrt und nie hochgeladen. Die App funktioniert auch ohne Empfang.',
  "Keep a backup file, so that losing the phone doesn't lose the trip.":
    'Bewahren Sie eine Sicherungsdatei auf, damit mit dem Handy nicht auch die Reise verloren geht.',

  // Help: src/help.ts and its screens
  "What's new": 'Neuigkeiten',
  'Help and FAQ': 'Hilfe und häufige Fragen',
  'How to do each thing, step by step, and answers to common questions.':
    'Wie alles geht, Schritt für Schritt, und Antworten auf häufige Fragen.',
  'Common questions': 'Häufige Fragen',
  "Didn't find your answer?": 'Keine Antwort gefunden?',
  'Show me how': "So geht's",
  'Scan a receipt': 'Einen Beleg scannen',
  'Tap <b>Scan receipt</b> and take a photo with the whole receipt in it.':
    'Tippen Sie auf <b>Beleg scannen</b> und fotografieren Sie den ganzen Beleg.',
  'Check what it filled in. The amount and the date matter most.':
    'Prüfen Sie, was ausgefüllt wurde. Am wichtigsten sind Betrag und Datum.',
  'Tap <b>Save expense</b>. From the home screen, it goes into the report its date belongs to, or starts a new one.':
    'Tippen Sie auf <b>Ausgabe speichern</b>. Vom Startbildschirm aus kommt die Ausgabe in die Abrechnung, zu der ihr Datum passt, oder in eine neue.',
  'For a stack of paper receipts, tap <b>Save and scan next</b> instead.':
    'Bei einem Stapel Papierbelege tippen Sie stattdessen auf <b>Speichern und weiter scannen</b>.',
  'Add many receipts at once': 'Viele Belege auf einmal hinzufügen',
  'Tap <b>Add many</b> and choose all the photos and PDFs together.':
    'Tippen Sie auf <b>Mehrere</b> und wählen Sie alle Fotos und PDFs zusammen aus.',
  'Open each one listed under <b>To check</b>, and compare it with its photo.':
    'Öffnen Sie jeden Beleg unter <b>Zu prüfen</b> und vergleichen Sie ihn mit seinem Foto.',
  'From the home screen, they are sorted into reports by date. Inside a report, they all go into that one.':
    'Vom Startbildschirm aus werden sie nach Datum auf die Abrechnungen verteilt. In einer Abrechnung kommen alle in diese.',
  'In Fareleaf, tap <b>Paste an email</b> and paste it into the box.':
    'Tippen Sie in Fareleaf auf <b>E-Mail einfügen</b> und fügen Sie sie in das Feld ein.',
  'Put Fareleaf on your phone': 'Fareleaf auf das Handy holen',
  "On Android, use the install option in Chrome's menu instead.":
    'Unter Android nutzen Sie stattdessen die Installationsoption im Menü von Chrome.',
  'Already have receipts in Safari? Tap <b>Back up now</b> there, then <b>Restore</b> that file in the new app.':
    'Sie haben schon Belege in Safari? Tippen Sie dort auf <b>Jetzt sichern</b> und dann in der neuen App auf <b>Wiederherstellen</b>, um diese Datei zu öffnen.',
  'Set the trip dates and meal allowance': 'Reisedaten und Verpflegungspauschale festlegen',
  'Open the report, then the menu at the top of it.': 'Öffnen Sie die Abrechnung und dann oben das Menü.',
  'Under <b>Trip dates</b>, enter the first and last day.':
    'Geben Sie unter <b>Reisedaten</b> den ersten und den letzten Tag ein.',
  'Under <b>Daily meal allowance</b>, enter what your company pays for a day.':
    'Geben Sie unter <b>Tägliche Verpflegungspauschale</b> ein, was Ihr Unternehmen pro Tag zahlt.',
  'Enter receipts in another currency': 'Belege in einer anderen Währung eingeben',
  'Enter the amount as it is on the receipt, and check the currency beside it.':
    'Geben Sie den Betrag so ein, wie er auf dem Beleg steht, und prüfen Sie die Währung daneben.',
  'If you know what your card was charged, enter that on the expense. It is used instead of the rate.':
    'Wenn Sie wissen, womit Ihre Karte belastet wurde, geben Sie das bei der Ausgabe ein. Es gilt dann anstelle des Kurses.',
  'Totals are in US dollars until you choose another <b>Home currency</b> in the menu.':
    'Summen sind in US-Dollar, bis Sie im Menü eine andere <b>Hauswährung</b> wählen.',
  'Split a hotel bill': 'Eine Hotelrechnung aufteilen',
  'Open the hotel expense and check that its category is <b>Lodging</b>.':
    'Öffnen Sie die Hotelausgabe und prüfen Sie, ob ihre Kategorie <b>Unterkunft</b> ist.',
  'Tap <b>Split this bill</b>, and enter the amount, date and category of the first item, such as breakfast.':
    'Tippen Sie auf <b>Rechnung aufteilen</b> und geben Sie Betrag, Datum und Kategorie des ersten Postens ein, zum Beispiel Frühstück.',
  'Add any other items, then tap <b>Save expense</b>.':
    'Fügen Sie weitere Posten hinzu und tippen Sie dann auf <b>Ausgabe speichern</b>.',
  "The items come off the hotel's amount, so the report's total stays the same. Each one keeps the receipt.":
    'Die Posten werden vom Hotelbetrag abgezogen, die Summe der Abrechnung bleibt also gleich. Jeder behält den Beleg.',
  'Add mileage': 'Kilometergeld hinzufügen',
  'In a report, tap <b>Add expense</b>, then <b>Mileage</b>.':
    'Tippen Sie in einer Abrechnung auf <b>Ausgabe hinzufügen</b> und dann auf <b>Kilometergeld</b>.',
  'Enter the distance and the rate your company pays.': 'Geben Sie die Entfernung und den Satz Ihres Unternehmens ein.',
  'Enter a title, such as where you drove, then tap <b>Save expense</b>.':
    'Geben Sie einen Titel ein, zum Beispiel das Fahrtziel, und tippen Sie dann auf <b>Ausgabe speichern</b>.',
  'Leave out what you pay yourself': 'Weglassen, was Sie selbst zahlen',
  'Open the expense, then <b>More details</b>.': 'Öffnen Sie die Ausgabe und dann <b>Weitere Angaben</b>.',
  'Under <b>Personal amount (you repay)</b>, enter your part of it.':
    'Geben Sie unter <b>Privater Betrag (zahlen Sie zurück)</b> Ihren Anteil ein.',
  'Tap <b>Save expense</b>. The PDF takes your part off the total your company pays.':
    'Tippen Sie auf <b>Ausgabe speichern</b>. Das PDF zieht Ihren Anteil von der Summe ab, die Ihr Unternehmen zahlt.',
  'Export a finished report': 'Eine fertige Abrechnung exportieren',
  'Open the report and tap <b>Export</b>.': 'Öffnen Sie die Abrechnung und tippen Sie auf <b>Exportieren</b>.',
  'Fix anything listed under <b>Before you export</b>.': 'Beheben Sie, was unter <b>Vor dem Export</b> steht.',
  'Tap <b>Export as PDF</b> for a report with every receipt in it, or <b>Export as CSV</b> for a spreadsheet.':
    'Tippen Sie auf <b>Als PDF exportieren</b> für eine Abrechnung mit allen Belegen oder auf <b>Als CSV exportieren</b> für eine Tabellenkalkulation.',
  'Send the file, then tap <b>Mark as filed</b>.':
    'Senden Sie die Datei und tippen Sie dann auf <b>Als eingereicht markieren</b>.',
  'To give the file another theme or language, tap <b>Change</b> before you export.':
    'Für ein anderes Design oder eine andere Sprache der Datei tippen Sie vor dem Export auf <b>Ändern</b>.',
  'Put your name, project and logo on the PDF': 'Name, Projekt und Logo auf das PDF setzen',
  'On the home screen, open the menu at the top.': 'Öffnen Sie auf dem Startbildschirm oben das Menü.',
  'Under <b>Profile</b>, enter your name, employee ID and cost center.':
    'Geben Sie unter <b>Profil</b> Name, Personalnummer und Kostenstelle ein.',
  'Under <b>Project numbers</b>, add the projects you charge to. Pick one for each report in its own menu.':
    'Fügen Sie unter <b>Projektnummern</b> die Projekte hinzu, auf die Sie abrechnen. Wählen Sie für jede Abrechnung eines in deren eigenem Menü.',
  'Under <b>PDF theme</b> and <b>PDF logo</b>, choose how it looks.':
    'Wählen Sie unter <b>PDF-Design</b> und <b>PDF-Logo</b>, wie es aussieht.',
  'Copy expenses into Oracle or another system': 'Ausgaben in Oracle oder ein anderes System kopieren',
  'Tap <b>Copy to expense system</b>.': 'Tippen Sie auf <b>Ins Spesensystem kopieren</b>.',
  'Tap <b>Mark entered</b> to go on to the next expense.':
    'Tippen Sie auf <b>Als eingetragen markieren</b>, um zur nächsten Ausgabe zu gehen.',
  'Keeping your receipts safe': 'Ihre Belege schützen',
  'Back up your receipts': 'Ihre Belege sichern',
  'On the home screen, tap <b>Back up now</b>.': 'Tippen Sie auf dem Startbildschirm auf <b>Jetzt sichern</b>.',
  'Save the file somewhere other than this device, such as iCloud Drive or Google Drive.':
    'Speichern Sie die Datei außerhalb dieses Geräts, zum Beispiel in iCloud Drive oder Google Drive.',
  'One file holds every report and every receipt photo. Make a new one after each trip.':
    'Eine Datei enthält alle Abrechnungen und alle Belegfotos. Erstellen Sie nach jeder Reise eine neue.',
  'Move to a new phone or computer': 'Auf ein neues Handy oder einen neuen Computer umziehen',
  'On the old device, tap <b>Back up now</b> and save the file where both can reach it.':
    'Tippen Sie auf dem alten Gerät auf <b>Jetzt sichern</b> und speichern Sie die Datei dort, wo beide sie öffnen können.',
  'On the new one, open Fareleaf and tap <b>Restore</b>.':
    'Öffnen Sie Fareleaf auf dem neuen Gerät und tippen Sie auf <b>Wiederherstellen</b>.',
  'Choose the file, then check that your reports are there.':
    'Wählen Sie die Datei aus und prüfen Sie dann, ob Ihre Abrechnungen da sind.',
  'Reports already on the new device stay, unless the file has a copy of them.':
    'Abrechnungen, die schon auf dem neuen Gerät sind, bleiben, außer die Datei enthält eine Kopie davon.',
  'Where are my receipts kept?': 'Wo werden meine Belege aufbewahrt?',
  'Can I lose my receipts?': 'Kann ich meine Belege verlieren?',
  'Can I use it on both my phone and my computer?': 'Kann ich die App auf dem Handy und am Computer nutzen?',
  'Yes, but each keeps its own receipts. To bring them across, back up on one and restore on the other.':
    'Ja, aber jedes Gerät hat seine eigenen Belege. Um sie zu übertragen, sichern Sie auf dem einen und stellen auf dem anderen wieder her.',
  'Can my company see my receipts?': 'Kann mein Unternehmen meine Belege sehen?',
  'Does it cost anything?': 'Kostet das etwas?',
  'Which receipts can it read?': 'Welche Belege kann die App lesen?',
  'It read something wrong. What can I do?': 'Etwas wurde falsch gelesen. Was kann ich tun?',
  'Type over it, before you save or later. A flat receipt in good light, with the photo in focus, is read best. If the photo is sideways, tap <b>Rotate</b>.':
    'Überschreiben Sie es, vor dem Speichern oder später. Am besten wird ein glatter Beleg bei gutem Licht auf einem scharfen Foto gelesen. Liegt das Foto auf der Seite, tippen Sie auf <b>Drehen</b>.',
  'Why does a total leave some expenses out?': 'Warum fehlen in einer Summe einige Ausgaben?',
  'I deleted something by mistake. Can I get it back?': 'Ich habe etwas aus Versehen gelöscht. Bekomme ich es zurück?',
  'Tap <b>Undo</b> within 20 seconds. After that, only a backup you made earlier can bring it back.':
    'Tippen Sie innerhalb von 20 Sekunden auf <b>Rückgängig</b>. Danach hilft nur eine Sicherung, die Sie vorher erstellt haben.',
  'Where did my report go?': 'Wo ist meine Abrechnung geblieben?',
  'A report marked as filed moves to the bottom of the home screen, under <b>Filed</b>. To move it back, open its menu and change its <b>Status</b>.':
    'Eine als eingereicht markierte Abrechnung steht unten auf dem Startbildschirm unter <b>Eingereicht</b>. Um sie zurückzuholen, öffnen Sie ihr Menü und ändern Sie den <b>Status</b>.',
  'How do I get the newest version?': 'Wie bekomme ich die neueste Version?',
  'When the app says that a new version is ready, tap <b>Refresh</b>. Your receipts stay as they are.':
    'Wenn die App eine neue Version meldet, tippen Sie auf <b>Aktualisieren</b>. Ihre Belege bleiben, wie sie sind.',
  'Add one from inside a report, in its settings.':
    'Fügen Sie eine direkt in einer Abrechnung hinzu, in deren Einstellungen.',
  'It is now inside each report too, and the receipt goes straight into that one.':
    'Das geht jetzt auch in jeder Abrechnung, und der Beleg kommt direkt in diese.',
  'Before you export, see what the trip came to and what is still missing.':
    'Sehen Sie vor dem Export, was die Reise gekostet hat und was noch fehlt.',
  'Receipts are read more accurately': 'Belege werden genauer gelesen',
  'A newer text reader gets the amount and the date right far more often. It reads Japanese and Chinese too.':
    'Eine neuere Texterkennung trifft Betrag und Datum weitaus öfter. Sie liest auch Japanisch und Chinesisch.',
  'Totals no longer have to be in US dollars.': 'Summen müssen nicht mehr in US-Dollar sein.',
  'Copy the email and paste it in. The merchant, date and total are filled in for you.':
    'Kopieren Sie die E-Mail und fügen Sie sie ein. Händler, Datum und Summe werden für Sie ausgefüllt.',
  'Dark mode': 'Dunkler Modus',
  'It follows your device. To choose light or dark yourself, open <b>Appearance</b> in the menu.':
    'Er richtet sich nach Ihrem Gerät. Um selbst Hell oder Dunkel zu wählen, öffnen Sie im Menü <b>Darstellung</b>.',

  // Exchange rates that are looked up: src/rates.ts
  'Each expense uses the rate for its date from Frankfurter (frankfurter.dev), based on central bank rates. To use one rate for the whole report, enter what 1 unit is in {currency}. An expense with a card charge uses that instead.':
    'Für jede Ausgabe gilt der Kurs ihres Datums von Frankfurter (frankfurter.dev), der auf Kursen von Zentralbanken beruht. Für einen einzigen Kurs in der ganzen Abrechnung geben Sie ein, wie viel 1 Einheit in {currency} wert ist. Ist bei einer Ausgabe die Kartenabbuchung eingegeben, gilt diese.',
  'Enter what 1 unit of each currency is in {currency}. An expense with a card charge uses that instead.':
    'Geben Sie ein, wie viel 1 Einheit jeder Währung in {currency} wert ist. Ist bei einer Ausgabe die Kartenabbuchung eingegeben, gilt diese.',
  'Looking up rates…': 'Kurse werden abgerufen…',
  'Look up rates': 'Kurse abrufen',
  "Couldn't get the rates. Check your connection and try again, or enter a rate.":
    'Die Kurse konnten nicht abgerufen werden. Prüfen Sie die Verbindung und versuchen Sie es erneut, oder geben Sie einen Kurs ein.',
  'No published rate was found for every date. Enter a rate for what is missing.':
    'Nicht für jedes Datum gibt es einen veröffentlichten Kurs. Geben Sie den fehlenden ein.',
  'Entered by you': 'Von Ihnen eingegeben',
  'Look up exchange rates': 'Wechselkurse abrufen',
  "Gets the rate for each expense's date from Frankfurter (frankfurter.dev), based on central bank rates. Only the currencies and dates are sent, never a receipt, a merchant or an amount.":
    'Ruft den Kurs für das Datum jeder Ausgabe von Frankfurter (frankfurter.dev) ab, der auf Kursen von Zentralbanken beruht. Gesendet werden nur Währungen und Datumsangaben, niemals ein Beleg, ein Händler oder ein Betrag.',
  "Exchange rates for each expense's date from Frankfurter (frankfurter.dev), based on central bank rates":
    'Wechselkurse zum Datum jeder Ausgabe von Frankfurter (frankfurter.dev), auf Grundlage von Zentralbankkursen',
  '<b>New in the privacy policy:</b> the app now looks up exchange rates at Frankfurter (frankfurter.dev). It sends currencies and dates, never your receipts. You can turn this off in the menu.':
    '<b>Neu in der Datenschutzerklärung:</b> Die App ruft jetzt Wechselkurse bei Frankfurter (frankfurter.dev) ab. Sie sendet Währungen und Datumsangaben, niemals Ihre Belege. Im Menü können Sie das ausschalten.',
  'The rate for each date is looked up for you. Or enter exactly what your card was charged.':
    'Der Kurs für jedes Datum wird für Sie abgerufen. Oder geben Sie genau den Betrag ein, mit dem Ihre Karte belastet wurde.',
  'Under <b>Exchange rates</b>, see the rate found for each date, or enter one of your own.':
    'Unter <b>Wechselkurse</b> sehen Sie den Kurs für jedes Datum oder geben einen eigenen ein.',
  "Rates come from Frankfurter (frankfurter.dev), based on central bank rates. Your bank's own rate will differ a little.":
    'Die Kurse kommen von Frankfurter (frankfurter.dev) und beruhen auf Kursen von Zentralbanken. Der Kurs Ihrer Bank weicht etwas davon ab.',
  'Only the ones you send. Receipts and reports stay on this device until you export or share a file yourself.':
    'Nur die, die Sie senden. Belege und Abrechnungen bleiben auf diesem Gerät, bis Sie selbst eine Datei exportieren oder teilen.',
  "They have no exchange rate yet. Connect to the internet and open the report, and the app looks it up. Or enter one in the report's menu, under <b>Exchange rates</b>.":
    'Für sie gibt es noch keinen Wechselkurs. Stellen Sie eine Internetverbindung her und öffnen Sie die Abrechnung, dann ruft die App ihn ab. Oder geben Sie ihn im Menü der Abrechnung unter <b>Wechselkurse</b> ein.',
  'Automatic exchange rates': 'Automatische Wechselkurse',
  "Each expense in another currency gets the rate for its own date. You can still enter your own, or your card's charge.":
    'Jede Ausgabe in einer anderen Währung erhält den Kurs ihres eigenen Datums. Sie können weiterhin einen eigenen Kurs oder die Kartenabbuchung eingeben.',
}
