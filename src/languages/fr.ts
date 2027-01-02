import type { Key } from './es'

/** French, with "vous". {names} and <marks> stay as they are in the key. */
export const fr: Record<Key, string> = {
  'Paste an email': 'Coller un e-mail',
  'Add a receipt from an email': 'Ajouter un reçu depuis un e-mail',
  'Open the email, select all of its text and copy it.':
    "Ouvrez l'e-mail, sélectionnez tout son texte et copiez-le.",
  'Come back here and paste it into the box.': 'Revenez ici et collez-le dans le cadre.',
  'Paste the email here': "Collez l'e-mail ici",
  'Touch and hold here, then tap Paste': 'Maintenez le doigt ici, puis touchez Coller',
  'Click here and paste': 'Cliquez ici et collez',
  'Read on this device. Pictures in the email are left out.':
    "Lu sur cet appareil. Les images de l'e-mail ne sont pas reprises.",
  'Is the receipt attached to the email as a PDF or a photo? Save it to this device, then choose it.':
    "Le reçu est joint à l'e-mail en PDF ou en photo ? Enregistrez-le sur cet appareil, puis choisissez-le.",
  'Choose a file': 'Choisir un fichier',
  "There's no amount in what you pasted. Copy the whole email and paste it again. If the receipt is attached to it, save the attachment and add that.":
    "Il n'y a aucun montant dans ce que vous avez collé. Copiez l'e-mail en entier et collez-le de nouveau. Si le reçu est en pièce jointe, enregistrez-la et ajoutez-la.",
  "Your mail app didn't hand over the email. Copy its text and paste it here, or save the email first and add the file.":
    "Votre app de messagerie n'a pas transmis l'e-mail. Copiez son texte et collez-le ici, ou enregistrez d'abord l'e-mail et ajoutez le fichier.",
  'Wait until these receipts are read, then add more.':
    "Attendez que ces reçus soient lus avant d'en ajouter d'autres.",
  'One receipt at a time here. To add several, go back and use Add many.':
    'Un seul reçu à la fois ici. Pour en ajouter plusieurs, revenez en arrière et utilisez Ajout multiple.',
  'Drop to add': 'Déposez pour ajouter',
  'Details read from the email. Check them below.': "Informations lues dans l'e-mail. Vérifiez-les ci-dessous.",
  'No amount found in the email. Enter it below.':
    "Aucun montant trouvé dans l'e-mail. Saisissez-le ci-dessous.",
  "Fareleaf can't open this kind of Outlook file. Open the email, copy all of its text, and paste it instead.":
    "Fareleaf ne peut pas ouvrir ce type de fichier Outlook. Ouvrez l'e-mail, copiez tout son texte et collez-le.",
  "Couldn't read that email. Copy its text and paste it instead.":
    'Impossible de lire cet e-mail. Copiez son texte et collez-le.',
  'This email has {n} receipts in it. Go back and use Add many to add them all.':
    'Cet e-mail contient {n} reçus. Revenez en arrière et utilisez Ajout multiple pour tous les ajouter.',
  "There's no text in that email. If the receipt is attached to it, save the attachment and add that.":
    'Cet e-mail ne contient pas de texte. Si le reçu est en pièce jointe, enregistrez-la et ajoutez-la.',
  'Pasted email': 'E-mail collé',
  'Language': 'Langue',
  'Same as this device': 'Celle de cet appareil',
  "Couldn't load that language. Connect to the internet and try again.":
    'Impossible de charger cette langue. Connectez-vous à Internet et réessayez.',
  'Stop adding receipts? The ones already read stay in the app.':
    "Arrêter l'ajout de reçus ? Ceux déjà lus restent dans l'app.",
  'Discard this expense? Your typed details and photo will be lost.':
    'Abandonner cette dépense ? Les informations saisies et la photo seront perdues.',
  'Undo': 'Annuler',
  'Saved to {report}. Ready for the next receipt.': 'Enregistré dans {report}. Prêt pour le reçu suivant.',
  'Removed {n} receipt': '{n} reçu retiré',
  'Removed {n} receipts': '{n} reçus retirés',
  'Added to {report}': 'Ajouté à {report}',
  'Open': 'Ouvrir',
  'Your receipts add up to about {n} MB, which is more than one backup file can hold. Export the reports you no longer need as PDFs, delete them here, and back up again.':
    "Vos reçus pèsent environ {n} Mo, plus que ce que peut contenir un fichier de sauvegarde. Exportez en PDF les rapports dont vous n'avez plus besoin, supprimez-les ici, puis refaites la sauvegarde.",
  'Backup has two {records} with the same id': 'La sauvegarde contient deux {records} avec le même identifiant',
  'Backup image #{n} is missing an id': "L'image n° {n} de la sauvegarde n'a pas d'identifiant",
  'Backup image "{id}" is missing its image data': 'Les données de l\'image "{id}" de la sauvegarde sont absentes',
  'Backup image "{id}" is not an embedded image data URL':
    'L\'image "{id}" de la sauvegarde n\'est pas une image intégrée',
  'Backup image "{id}" exceeds the per-image size limit':
    'L\'image "{id}" de la sauvegarde dépasse la taille maximale par image',
  'That file is larger than any Fareleaf backup can be':
    "Ce fichier est plus gros que n'importe quelle sauvegarde Fareleaf",
  'That file is too large for this browser to read, or could not be opened':
    "Ce fichier est trop gros pour ce navigateur, ou n'a pas pu être ouvert",
  "That file isn't valid JSON, so it isn't a Fareleaf backup":
    "Ce fichier n'est pas un JSON valide, ce n'est donc pas une sauvegarde Fareleaf",
  'Not a Fareleaf backup file': "Ce n'est pas un fichier de sauvegarde Fareleaf",
  'This backup was made by a newer version of Fareleaf — update the app, then restore it':
    "Cette sauvegarde vient d'une version plus récente de Fareleaf. Mettez l'app à jour, puis restaurez-la",
  'Backup file is missing its reports list': 'La liste des rapports est absente du fichier de sauvegarde',
  'Backup file has a malformed expenses list': 'La liste des dépenses du fichier de sauvegarde est endommagée',
  'Backup file has a malformed images list': 'La liste des images du fichier de sauvegarde est endommagée',
  'Backup file has more than {most} reports': 'Le fichier de sauvegarde contient plus de {most} rapports',
  'Backup file has more than {most} expenses': 'Le fichier de sauvegarde contient plus de {most} dépenses',
  'Backup file has too many images': "Le fichier de sauvegarde contient trop d'images",
  'Backup report #{n} is malformed': 'Le rapport n° {n} de la sauvegarde est endommagé',
  'Backup expense #{n} is malformed': 'La dépense n° {n} de la sauvegarde est endommagée',
  'Backup expense #{n} lists more than {most} receipt pages':
    'La dépense n° {n} de la sauvegarde a plus de {most} pages de reçu',
  'Backup images exceed the total size limit': 'Les images de la sauvegarde dépassent la taille totale autorisée',
  'Backup profile is malformed': 'Le profil de la sauvegarde est endommagé',
  'Backup profile has more than {most} project numbers':
    'Le profil de la sauvegarde contient plus de {most} numéros de projet',
  'Untitled expense': 'Dépense sans titre',
  'Backup file created — check it saved': "Fichier de sauvegarde créé. Vérifiez qu'il est bien enregistré",
  'The backup file is in the downloads on this device. Save a copy somewhere else too, such as iCloud Drive or Google Drive.':
    'Le fichier de sauvegarde est dans les téléchargements de cet appareil. Enregistrez aussi une copie ailleurs, par exemple dans iCloud Drive ou Google Drive.',
  '{list} and {n} more': '{list} et {n} de plus',
  "Backup file created, but this browser couldn't read the receipt photo for {titles}, so it isn't in the file. Everything else is. Add the photo again, then back up once more.":
    "Le fichier de sauvegarde est créé, mais ce navigateur n'a pas pu lire la photo du reçu de {titles} : elle n'est pas dans le fichier. Tout le reste y est. Ajoutez de nouveau la photo, puis refaites la sauvegarde.",
  "This device's storage is full, so the rest weren't added. Free up space, then add the rest.":
    "Le stockage de cet appareil est plein, les autres reçus n'ont donc pas été ajoutés. Libérez de l'espace, puis ajoutez le reste.",
  "Couldn't load the part of the app that reads receipts. If you're offline, connect once so it can load, then try again.":
    "Impossible de charger la partie de l'app qui lit les reçus. Si vous êtes hors ligne, connectez-vous une fois pour qu'elle se charge, puis réessayez.",
  'Receipt': 'Reçu',
  "Couldn't save this one. Try adding it again.":
    "Impossible d'enregistrer celui-ci. Essayez de l'ajouter à nouveau.",
  'Something went wrong, so the rest were not added.':
    "Un problème est survenu, les autres reçus n'ont donc pas été ajoutés.",
  'Day and month may be swapped': 'Jour et mois peut-être inversés',
  'Outside the trip dates': 'Hors des dates du voyage',
  'Date is in the future': 'La date est dans le futur',
  'Date is far from the others': 'La date est loin des autres',
  'No date': 'Pas de date',
  'No amount': 'Pas de montant',
  'No merchant': 'Pas de commerçant',
  'Check the amount': 'Vérifiez le montant',
  'Check the currency': 'Vérifiez la devise',
  'Or {date}?': 'Ou {date} ?',
  'Possible duplicate': 'Doublon possible',
  "Couldn't process that photo — try again, or pick a different image.":
    'Impossible de traiter cette photo. Réessayez ou choisissez une autre image.',
  "Couldn't read that PDF — it may be password-protected or corrupted. Try a different file.":
    'Impossible de lire ce PDF. Il est peut-être protégé par un mot de passe ou endommagé. Essayez un autre fichier.',
  "Couldn't open the PDF reader. If you're offline, connect once so it can load, then try again. Photos still work.":
    "Impossible d'ouvrir le lecteur de PDF. Si vous êtes hors ligne, connectez-vous une fois pour qu'il se charge, puis réessayez. Les photos fonctionnent toujours.",
  'Working…': 'Un instant…',
  'Backup cancelled': 'Sauvegarde annulée',
  'Backup failed': 'La sauvegarde a échoué',
  'Something went wrong': 'Un problème est survenu',
  'This screen hit an error and could not be shown. Your reports and receipts are still stored on this device. Reloading usually fixes it. If it keeps happening, back up your data first.':
    "Une erreur a empêché l'affichage de cet écran. Vos rapports et vos reçus sont toujours sur cet appareil. Recharger suffit en général. Si le problème persiste, sauvegardez d'abord vos données.",
  'Reload': 'Recharger',
  'Back up now': 'Sauvegarder',
  '<mail>Tell us what happened</mail> by email, so it can be fixed.':
    "<mail>Dites-nous ce qui s'est passé</mail> par e-mail pour que nous puissions corriger le problème.",
  "Couldn't turn that photo. Try again.": 'Impossible de faire pivoter cette photo. Réessayez.',
  'Enter the amount on the receipt before saving.': "Saisissez le montant du reçu avant d'enregistrer.",
  "The amount can't be negative — enter the total on the receipt.":
    'Le montant ne peut pas être négatif. Saisissez le total du reçu.',
  'Enter a title or a merchant before saving.': "Saisissez un titre ou un commerçant avant d'enregistrer.",
  'Check the amount: {currency} has {n} decimal places at most.':
    'Vérifiez le montant : {currency} a {n} décimales au maximum.',
  'Finish the date, or clear all of it.': 'Complétez la date ou effacez-la entièrement.',
  'Finish the time, or clear all of it.': "Complétez l'heure ou effacez-la entièrement.",
  'Enter the time as hours and minutes, such as 19:05, or leave it blank.':
    "Saisissez l'heure en heures et minutes, comme 19:05, ou laissez vide.",
  'Enter the personal amount as a plain number, such as 1234.56.':
    'Saisissez le montant personnel comme un nombre simple, comme 1234.56.',
  'For this refund, the personal amount has to be between {amount} and 0.00.':
    'Pour ce remboursement, le montant personnel doit être compris entre {amount} et 0.00.',
  'The personal amount has to be a number, and not less than zero.':
    'Le montant personnel doit être un nombre supérieur ou égal à zéro.',
  "The personal amount can't be more than the expense total of {amount}.":
    'Le montant personnel ne peut pas dépasser le total de la dépense, soit {amount}.',
  'Check the personal amount: {currency} has {n} decimal places at most.':
    'Vérifiez le montant personnel : {currency} a {n} décimales au maximum.',
  'Enter what your card was charged as a plain number, such as 1234.56.':
    'Saisissez le montant débité sur votre carte comme un nombre simple, comme 1234.56.',
  'Enter the amount on the receipt as well as what your card was charged.':
    'Saisissez le montant du reçu en plus du montant débité sur votre carte.',
  'What your card was charged has to be a number less than zero. Leave it blank to use the exchange rate.':
    'Le montant débité sur votre carte doit être un nombre inférieur à zéro. Laissez vide pour utiliser le taux de change.',
  'What your card was charged has to be a number more than zero. Leave it blank to use the exchange rate.':
    'Le montant débité sur votre carte doit être un nombre supérieur à zéro. Laissez vide pour utiliser le taux de change.',
  'Check what your card was charged: {currency} has {n} decimal places at most.':
    'Vérifiez le montant débité sur votre carte : {currency} a {n} décimales au maximum.',
  "Couldn't save — this device's storage is full. Free up space, or remove the photo and try again.":
    "Enregistrement impossible : le stockage de cet appareil est plein. Libérez de l'espace ou retirez la photo, puis réessayez.",
  "Couldn't save — something went wrong. Your details are still here; please try again.":
    'Enregistrement impossible : un problème est survenu. Vos informations sont toujours là, réessayez.',
  'Deleted "{name}"': '"{name}" supprimé',
  'expense': 'dépense',
  'Back': 'Retour',
  'Edit expense': 'Modifier la dépense',
  'New expense': 'Nouvelle dépense',
  'Saving…': 'Enregistrement…',
  'Save': 'Enregistrer',
  "Here's the receipt you hadn't saved yet": "Voici le reçu que vous n'aviez pas encore enregistré",
  'Receipt, page {n}': 'Reçu, page {n}',
  'Show the receipt full size': 'Afficher le reçu en taille réelle',
  '{n} pages': '{n} pages',
  'Split this bill': 'Répartir cette facture',
  'Is there food or anything else on this bill? Split it, and each item becomes its own expense with the same receipt.': 'Y a-t-il un repas ou autre chose sur cette facture ? Répartissez-la : chaque élément devient une dépense à part, avec le même reçu.',
  'Add another item': 'Ajouter un autre élément',
  'Item {n}': 'Élément {n}',
  '{amount} stays on this expense.': '{amount} restent sur cette dépense.',
  '{amount} of this bill is already split into other expenses.': '{amount} de cette facture sont déjà répartis dans d’autres dépenses.',
  'This was split off "{name}". If you change or delete it, check the amount there too.': 'Cette dépense a été détachée de « {name} ». Si vous la modifiez ou la supprimez, vérifiez aussi le montant de celle-ci.',
  'Enter an amount for each item, more than zero.': 'Saisissez un montant supérieur à zéro pour chaque élément.',
  'Enter a date for each item.': 'Saisissez une date pour chaque élément.',
  'The items come to {items}. That has to be less than the whole bill, {amount}.': 'Les éléments totalisent {items}. Ce doit être moins que la facture entière, {amount}.',
  'Itemize this expense into the lines below. They add up to its amount.': 'Détaillez cette dépense avec les lignes ci-dessous. Leur total correspond à son montant.',
  'Rotate': 'Pivoter',
  'Retake': 'Reprendre la photo',
  'Replace': 'Remplacer',
  'Remove': 'Retirer',
  'Scan with camera': "Scanner avec l'appareil photo",
  'Choose photo or PDF': 'Choisir une photo ou un PDF',
  'Processing file…': 'Traitement du fichier…',
  'Getting ready to read receipts. The first time can take a minute…':
    'Préparation de la lecture des reçus. La première fois peut prendre une minute…',
  'Reading receipt… {percent}%': 'Lecture du reçu… {percent} %',
  'Details read from the PDF. Check them below.':
    'Informations lues dans le PDF. Vérifiez et corrigez ci-dessous',
  'Receipt read. Check the details below.': 'Informations lues. Vérifiez et corrigez ci-dessous',
  'No amount found. If the photo is sideways, tap Rotate. Otherwise enter the amount below.':
    'Montant introuvable. Si la photo est de côté, touchez Pivoter. Sinon, saisissez le montant ci-dessous.',
  'No amount found. Check that the photo is upright and in focus, or enter the amount below.':
    'Montant introuvable. Vérifiez que la photo est droite et nette, ou saisissez le montant ci-dessous.',
  "Couldn't read the receipt. If the photo is sideways, tap Rotate. Otherwise enter the details below.":
    'Impossible de lire le reçu. Si la photo est de côté, touchez Pivoter. Sinon, saisissez les informations ci-dessous.',
  "Couldn't read the receipt. Enter the details below.":
    'Impossible de lire le reçu. Saisissez les informations à la main',
  "The part of the app that reads receipts hasn't downloaded yet. Connect to the internet and try again, or enter the details below.":
    "La partie de l'app qui lit les reçus n'est pas encore téléchargée. Connectez-vous à Internet et réessayez, ou saisissez les informations ci-dessous.",
  'Try again': 'Réessayer',
  'Report': 'Rapport',
  'New report': 'Nouveau rapport',
  'Amount': 'Montant',
  'Mileage': 'Frais kilométriques',
  'Add a receipt instead': 'Ajouter plutôt un reçu',
  'Distance': 'Distance',
  'Measured in': 'Mesurée en',
  'Miles': 'Miles',
  'Kilometers': 'Kilomètres',
  'Rate per mile': 'Taux par mile',
  'Rate per kilometer': 'Taux par kilomètre',
  'The rate your company pays.': 'Le taux que paie votre entreprise.',
  'Enter the distance as a number more than zero, with {n} decimal places at most.':
    'Saisissez la distance sous forme de nombre supérieur à zéro, avec {n} décimales au maximum.',
  'Enter the rate as a number more than zero, with {n} decimal places at most.':
    'Saisissez le taux sous forme de nombre supérieur à zéro, avec {n} décimales au maximum.',
  'Enter a title before saving, such as where you drove.':
    "Saisissez un titre avant d'enregistrer, par exemple le trajet effectué.",
  'e.g. Home to the airport': "p. ex. Du domicile à l'aéroport",
  'Currency': 'Devise',
  'Recent currencies': 'Devises récentes',
  "Couldn't tell the currency from this receipt. Check that it's right.":
    "Impossible de reconnaître la devise de ce reçu. Vérifiez qu'elle est correcte.",
  'Card charge in {currency} (optional)': 'Débit de la carte en {currency} (facultatif)',
  'From your card statement': "D'après votre relevé de carte",
  "Used for this expense instead of the report's exchange rate.":
    'Utilisé pour cette dépense à la place du taux de change du rapport.',
  'Date': 'Date',
  'Time (optional)': 'Heure (facultatif)',
  'The day and month could be either way round. Which is it?':
    "Le jour et le mois peuvent être dans un sens ou dans l'autre. Quelle est la bonne date ?",
  'Merchant': 'Commerçant',
  "e.g. Joe's Diner": 'p. ex. Café de la Gare',
  'Category': 'Catégorie',
  'Title': 'Titre',
  'e.g. Team lunch': "p. ex. Déjeuner d'équipe",
  'More details': "Plus d'informations",
  'Personal amount (you repay)': 'Montant personnel (à rembourser)',
  'Notes': 'Notes',
  'Optional details for the report': 'Précisions facultatives pour le rapport',
  'Save expense': 'Enregistrer la dépense',
  'Save and scan next': 'Enregistrer et scanner le suivant',
  'Delete expense': 'Supprimer la dépense',
  'Receipt, full size': 'Reçu en taille réelle',
  'Close': 'Fermer',
  'Receipts Express is now Fareleaf': "Receipts Express s'appelle maintenant Fareleaf",
  'The terms have changed': 'Les conditions ont changé',
  'The privacy policy has changed': 'La politique de confidentialité a changé',
  'Before you start': 'Avant de commencer',
  'Your reports and receipts are all still here. An old icon on your Home Screen still works, so there is no need to replace it. If you do, back up first: deleting the icon can delete its receipts.':
    "Vos rapports et vos reçus sont tous là. Une ancienne icône sur votre écran d'accueil fonctionne toujours, inutile de la remplacer. Si vous le faites, sauvegardez d'abord : supprimer l'icône peut supprimer ses reçus.",
  '<b>New in the terms:</b> nobody may sell this app or a paid copy of it. Using it stays free, at work too.':
    '<b>Nouveau dans les conditions :</b> personne ne peut vendre cette app ni une copie payante de celle-ci. Son utilisation reste gratuite, y compris au travail.',
  "<b>New in the privacy policy:</b> it now says that the app's web host shows the author figures about visits, including IP addresses. They never include your receipts.":
    "<b>Nouveau dans la politique de confidentialité :</b> elle précise désormais que l'hébergeur de l'app montre à la personne qui l'a créée des chiffres sur les visites, y compris des adresses IP. Vos reçus n'y figurent jamais.",
  'Fareleaf keeps every receipt and report on your own device. There are no accounts, and nothing you scan is sent to anyone.':
    "Fareleaf conserve tous les reçus et rapports sur votre propre appareil. Il n'y a pas de compte, et rien de ce que vous scannez n'est envoyé à qui que ce soit.",
  'It is a free, independent personal project, provided as is — not a system of record. A browser can clear saved data, so export reports and save backups as you go.':
    "C'est un projet personnel, gratuit et indépendant, fourni tel quel. Ce n'est pas un système d'archivage officiel. Un navigateur peut effacer les données enregistrées : exportez vos rapports et faites des sauvegardes au fur et à mesure.",
  'By tapping <b>I Agree</b>, you agree to the <terms>Terms of Use</terms> and the <privacy>Privacy Policy</privacy>. If you scan a receipt from a pharmacy or a medical provider, the <health>Consumer Health Data Privacy Policy</health> covers it.':
    "En touchant <b>J'accepte</b>, vous acceptez les <terms>Conditions d'utilisation (en anglais)</terms> et la <privacy>Politique de confidentialité (en anglais)</privacy>. Si vous scannez un reçu de pharmacie ou de soins médicaux, la <health>Politique de confidentialité des données de santé des consommateurs (en anglais)</health> s'applique.",
  'I Agree': "J'accepte",
  'Save a backup without agreeing': 'Sauvegarder sans accepter',
  'Something went wrong saving your data — your last change may not have been saved. The usual cause is this browser running out of storage room. Back up your receipts now, free up space on your device, then reopen the expense and check the change is there.':
    "Un problème est survenu à l'enregistrement et votre dernière modification n'a peut-être pas été conservée. Le plus souvent, ce navigateur manque d'espace de stockage. Sauvegardez vos reçus maintenant, libérez de l'espace sur votre appareil, puis rouvrez la dépense pour vérifier que la modification y est.",
  'Something went wrong — your last action may not have finished. Reopen what you were working on and check it, and reload the app if this keeps happening.':
    "Un problème est survenu et votre dernière action n'est peut-être pas terminée. Rouvrez ce que vous faisiez pour vérifier, et rechargez l'app si cela se reproduit.",
  'Dismiss': 'Fermer le message',
  'Add receipts': 'Ajouter des reçus',
  'Reading receipt {at} of {total}…': 'Lecture du reçu {at} sur {total}…',
  'Receipts read': 'Reçus lus',
  "Keep the app open. Receipts are read on this device, and each one is saved as soon as it's read.":
    "Gardez l'app ouverte. Les reçus sont lus sur cet appareil et chacun est enregistré dès qu'il est lu.",
  'Stop': 'Arrêter',
  '{n} receipt added': '{n} reçu ajouté',
  '{n} receipts added': '{n} reçus ajoutés',
  'No receipts added': 'Aucun reçu ajouté',
  'Filed by the date on each receipt. Amounts are in {currencies}. Check them against the receipts before you export.':
    "Classés selon la date de chaque reçu. Les montants sont en {currencies}. Comparez-les aux reçus avant d'exporter.",
  '{a} and {b}': '{a} et {b}',
  'Open {report}': 'Ouvrir {report}',
  'Add the other {n}': 'Ajouter les {n} autres',
  'Try again ({n} receipt)': 'Réessayer ({n} reçu)',
  'Try again ({n} receipts)': 'Réessayer ({n} reçus)',
  'To check': 'À vérifier',
  'Tap one to compare it with its photo.': 'Touchez-en un pour le comparer à sa photo.',
  'Not added': 'Non ajoutés',
  'File {n}': 'Fichier {n}',
  'Skipped, already in the app': "Ignorés, déjà dans l'app",
  'These are the same pictures as receipts you already have.':
    'Ce sont les mêmes images que des reçus que vous avez déjà.',
  'Everything else': 'Tout le reste',
  'Added': 'Ajoutés',
  'Remove it again': 'Retirer ce reçu',
  'Remove all {n} again': 'Retirer les {n} reçus',
  'Project number': 'Numéro de projet',
  'Default — {project}': 'Par défaut : {project}',
  'No project number': 'Pas de numéro de projet',
  'Filed {date}': 'Soumis le {date}',
  'Changed since export': "Modifié depuis l'export",
  'Exported {date}': 'Exporté le {date}',
  'Not exported · ended yesterday': 'Non exporté · terminé hier',
  'Not exported · ended {n} days ago': 'Non exporté · terminé il y a {n} jours',
  'Brought back {n} expense, in a new report called "{report}".':
    '{n} dépense récupérée dans un nouveau rapport appelé "{report}".',
  'Brought back {n} expenses, in a new report called "{report}".':
    '{n} dépenses récupérées dans un nouveau rapport appelé "{report}".',
  'It has lost a receipt photo that is no longer on this device: {titles}. Photograph that receipt again if you can.':
    "Elle a perdu une photo de reçu qui n'est plus sur cet appareil : {titles}. Photographiez de nouveau ce reçu si vous le pouvez.",
  '{n} of them has lost a receipt photo that is no longer on this device: {titles}. Photograph that receipt again if you can.':
    "{n} d'entre elles a perdu une photo de reçu qui n'est plus sur cet appareil : {titles}. Photographiez de nouveau ce reçu si vous le pouvez.",
  '{n} of them have lost a receipt photo that is no longer on this device: {titles}. Photograph those receipts again if you can.':
    "{n} d'entre elles ont perdu une photo de reçu qui n'est plus sur cet appareil : {titles}. Photographiez de nouveau ces reçus si vous le pouvez.",
  'Discard this receipt? Its details and photo will be lost.':
    'Abandonner ce reçu ? Ses informations et sa photo seront perdues.',
  'Backup failed — try again': 'La sauvegarde a échoué. Réessayez',
  "Couldn't bring them back. Nothing was changed. Try again.":
    "Impossible de les récupérer. Rien n'a été modifié. Réessayez.",
  "Couldn't restore: {reason}": 'Restauration impossible : {reason}',
  "Couldn't read that file — is it a Fareleaf backup?":
    'Impossible de lire ce fichier. Est-ce une sauvegarde Fareleaf ?',
  'Restore cancelled — nothing was changed': "Restauration annulée. Rien n'a été modifié",
  'Restored {reports}, {expenses}': 'Restauré : {reports}, {expenses}',
  '{n} report': '{n} rapport',
  '{n} reports': '{n} rapports',
  '{n} expense': '{n} dépense',
  '{n} expenses': '{n} dépenses',
  '{restored} from a damaged file.': "{restored}, à partir d'un fichier endommagé.",
  "The profile in the backup couldn't be saved either, so this device's own is unchanged.":
    "Le profil de la sauvegarde n'a pas pu être enregistré non plus, celui de cet appareil est donc inchangé.",
  "{restored} — but the profile in the backup couldn't be saved, so this device's own is unchanged":
    "{restored}, mais le profil de la sauvegarde n'a pas pu être enregistré, celui de cet appareil est donc inchangé",
  "Couldn't restore: this device's storage is full. Nothing was changed. Free up space, then restore again.":
    "Restauration impossible : le stockage de cet appareil est plein. Rien n'a été modifié. Libérez de l'espace, puis restaurez de nouveau.",
  "Couldn't restore: this looks like a private window, and Safari doesn't keep photos in one. Nothing was changed. Open Fareleaf in a normal window and restore there.":
    "Restauration impossible : il s'agit sans doute d'une fenêtre privée, et Safari n'y conserve pas les photos. Rien n'a été modifié. Ouvrez Fareleaf dans une fenêtre normale et restaurez-y la sauvegarde.",
  "Couldn't restore — try again": 'Restauration impossible. Réessayez',
  'Time for a weekly backup?': "L'heure de la sauvegarde hebdomadaire ?",
  'Backup': 'Sauvegarde',
  '{n} expense added since your last backup on {date}.':
    '{n} dépense ajoutée depuis votre dernière sauvegarde, le {date}.',
  '{n} expenses added since your last backup on {date}.':
    '{n} dépenses ajoutées depuis votre dernière sauvegarde, le {date}.',
  'No backup yet.': "Aucune sauvegarde pour l'instant.",
  'Save the backup file to iCloud Drive or Google Drive, and you still have your receipts if you lose or change this device.':
    'Enregistrez le fichier de sauvegarde dans iCloud Drive ou Google Drive : vous aurez toujours vos reçus si vous perdez ou changez cet appareil.',
  'Last backup {date}': 'Dernière sauvegarde : {date}',
  'Backs up all reports and receipt photos to a file. New device? Tap Restore and choose that file.':
    'Enregistre tous les rapports et photos de reçus dans un fichier. Nouvel appareil ? Touchez Restaurer et choisissez ce fichier.',
  'Save a copy elsewhere': 'Enregistrer une copie ailleurs',
  'Not now': 'Pas maintenant',
  'Restore': 'Restaurer',
  'Close search': 'Fermer la recherche',
  'Search expenses': 'Rechercher des dépenses',
  'Menu': 'Menu',
  'Search all expenses': 'Rechercher dans toutes les dépenses',
  'Search all expenses by title, merchant, or amount…': 'Rechercher par titre, commerçant ou montant…',
  'Clear search': 'Effacer la recherche',
  'Close menu': 'Fermer le menu',
  'Profile': 'Profil',
  "Optional — fill in what applies and it'll appear on the summary page of your PDF exports.":
    'Facultatif. Remplissez ce qui vous concerne : cela apparaîtra sur la page de résumé de vos PDF.',
  'Name': 'Nom',
  'Employee ID': "N° d'employé",
  'Cost Center': 'Centre de coûts',
  'Cost center': 'Centre de coûts',
  'Project numbers': 'Numéros de projet',
  "Save the projects you charge to, then pick one per report — each report's PDF prints its own project number.":
    'Enregistrez les projets auxquels vous imputez des frais, puis choisissez-en un par rapport. Le PDF de chaque rapport affiche son propre numéro de projet.',
  'Default': 'Par défaut',
  'Make default': 'Utiliser',
  'Remove project {project}': 'Retirer le projet {project}',
  'Project number to add': 'Numéro de projet à ajouter',
  'Add': 'Ajouter',
  "New reports start on the default and can be switched from the report's own menu.":
    'Les nouveaux rapports utilisent le numéro par défaut. Vous pouvez le changer dans le menu de chaque rapport.',
  "Changes the app's screens. Exported PDFs and CSVs have their own language, picked when you export a report. Receipts are read as before.":
    "Change les écrans de l'app. Les PDF et CSV exportés ont leur propre langue, à choisir au moment d'exporter un rapport. Les reçus sont lus comme avant.",
  'Appearance': 'Apparence',
  'Light or dark': 'Clair ou sombre',
  'Automatic': 'Automatique',
  'Light': 'Clair',
  'Dark': 'Sombre',
  'Automatic goes by your device\'s own setting. Exported PDFs always have white pages.': '« Automatique » suit le réglage de votre appareil. Les PDF exportés ont toujours des pages blanches.',
  'PDF logo': 'Logo du PDF',
  'Your logo': 'Votre logo',
  'None': 'Aucun',
  'Add your logo': 'Ajouter votre logo',
  'Choose another': 'En choisir un autre',
  "This picture couldn't be used. Try a PNG or JPEG.": 'Cette image n’a pas pu être utilisée. Essayez un PNG ou un JPEG.',
  'Printed in place of the Fareleaf logo, in every theme. It stays on this device and goes into your backups.': 'Imprimé à la place du logo Fareleaf, dans tous les thèmes. Il reste sur cet appareil et figure dans vos sauvegardes.',
  'PDF theme': 'Thème du PDF',
  'Sets the look of the PDFs you export. Plain has no Fareleaf logo.': 'Définit l’apparence des PDF que vous exportez. Sobre n’a pas le logo Fareleaf.',
  'Forest': 'Forêt',
  'Ocean': 'Océan',
  'Autumn': 'Automne',
  'Blossom': 'Fleur de cerisier',
  'Lavender': 'Lavande',
  'Plain': 'Sobre',
  'Holiday decorations': 'Décorations de fêtes',
  "Lights, snow and a greeting on the app's screens from November 15 to January 6. Exported PDFs never show them.":
    "Des lumières, de la neige et un message sur les écrans de l'app du 15 novembre au 6 janvier. Les PDF exportés ne les montrent jamais.",
  'Feedback': 'Commentaires',
  'Something not working, or missing?': 'Quelque chose ne marche pas, ou manque ?',
  'Send feedback': 'Envoyer un commentaire',
  "Opens an email in your mail app, with the app's version in the subject. Leave out receipts you don't want to share.":
    "Ouvre un message dans votre app de messagerie, avec la version de l'app dans l'objet. N'incluez pas de reçus que vous ne voulez pas partager.",
  'About': 'À propos',
  'Fareleaf scans your receipts with on-device OCR, organizes them into expense reports, and exports polished PDFs.':
    'Fareleaf lit vos reçus sur votre appareil, les classe en notes de frais et exporte des PDF soignés.',
  'Everything stays on your device — receipts and reports are stored locally and are never uploaded anywhere. Use the Backup card on the home screen to keep an off-device copy.':
    "Tout reste sur votre appareil : les reçus et les rapports y sont stockés et ne sont jamais envoyés ailleurs. Utilisez la carte Sauvegarde de l'écran d'accueil pour garder une copie en dehors de l'appareil.",
  "There is no copy on a server, so back up now and then. Clearing this site's data, deleting the app or changing devices can leave you without your receipts. A browser can also clear saved data to free up space or, in a Safari tab, after about a week without a visit.":
    "Il n'y a aucune copie sur un serveur, pensez donc à sauvegarder de temps en temps. Effacer les données de ce site, supprimer l'app ou changer d'appareil peut vous faire perdre vos reçus. Un navigateur peut aussi effacer les données pour libérer de l'espace ou, dans un onglet Safari, après environ une semaine sans visite.",
  'Privacy Policy': 'Politique de confidentialité (en anglais)',
  'Terms of Use': "Conditions d'utilisation (en anglais)",
  'Consumer Health Data Privacy Policy':
    'Politique de confidentialité des données de santé des consommateurs (en anglais)',
  'Free, with no ads. The code is public, so anyone can check what the app does.':
    "Gratuit et sans publicité. Le code est public, chacun peut donc vérifier ce que fait l'app.",
  'View the source code': 'Voir le code source',
  'Fareleaf was called Receipts Express before version 1.27.0.':
    "Fareleaf s'appelait Receipts Express avant la version 1.27.0.",
  'Version {version}': 'Version {version}',
  'Exported PDFs are your responsibility once saved or shared outside this app.':
    'Les PDF exportés sont sous votre responsabilité une fois enregistrés ou partagés en dehors de cette app.',
  'Unsaved receipt': 'Reçu non enregistré',
  '{receipt} was still open when the app closed.': "{receipt} était encore ouvert quand l'app s'est fermée.",
  'A receipt': 'Un reçu',
  'Continue': 'Continuer',
  'Discard': 'Abandonner',
  'No matches': 'Aucun résultat',
  'Try a different title, merchant, or amount.': 'Essayez un autre titre, commerçant ou montant.',
  'Unknown report': 'Rapport inconnu',
  'Loading…': 'Chargement…',
  'No reports yet': "Aucun rapport pour l'instant",
  'Scan a receipt and it starts a report for you. Already have photos of them? Tap Add many and choose them all at once.':
    'Scannez un reçu et un rapport sera créé pour vous. Vous avez déjà des photos ? Touchez Ajout multiple et choisissez-les toutes à la fois.',
  'Install Fareleaf first': "Installez d'abord Fareleaf",
  "Add Fareleaf to your Home Screen before your first receipt. Receipts you scan in Safari don't move over by themselves.":
    "Ajoutez Fareleaf à votre écran d'accueil avant votre premier reçu. Les reçus scannés dans Safari ne suivent pas d'eux-mêmes.",
  "Open Safari's menu beside the address, then tap Share.":
    "Ouvrez le menu de Safari à côté de l'adresse, puis touchez Partager.",
  'Tap Add to Home Screen. It may be under View More.':
    "Touchez « Sur l'écran d'accueil ». L'option peut se trouver plus bas, dans la liste complète.",
  'Open Fareleaf from its new icon.': 'Ouvrez Fareleaf depuis sa nouvelle icône.',
  'Reports': 'Rapports',
  'Filed': 'Soumis',
  '{n} hidden expense found': '{n} dépense masquée trouvée',
  '{n} hidden expenses found': '{n} dépenses masquées trouvées',
  'Hidden expenses': 'Dépenses masquées',
  "It was saved into a report that had been deleted in another tab, so the app couldn't show it. Bring it back in a new report, then keep or delete it there.":
    "Elle a été enregistrée dans un rapport supprimé dans un autre onglet, l'app ne pouvait donc pas l'afficher. Récupérez-la dans un nouveau rapport, puis gardez-la ou supprimez-la.",
  "They were saved into a report that had been deleted in another tab, so the app couldn't show them. Bring them back in a new report, then keep or delete them there.":
    "Elles ont été enregistrées dans un rapport supprimé dans un autre onglet, l'app ne pouvait donc pas les afficher. Récupérez-les dans un nouveau rapport, puis gardez-les ou supprimez-les.",
  'Bring it back': 'La récupérer',
  'Bring them back': 'Les récupérer',
  'OK': 'OK',
  'Report name': 'Nom du rapport',
  'Report name — e.g. NYC Trip July': 'Nom du rapport, p. ex. Voyage à Lyon, juillet',
  'Trip dates and meal allowance are optional. With no dates, the report uses the dates on its receipts.':
    "Les dates du voyage et l'indemnité repas sont facultatives. Sans dates, le rapport utilise celles de ses reçus.",
  'Trip start': 'Début du voyage',
  'Trip end': 'Fin du voyage',
  'Daily meal allowance': 'Indemnité repas par jour',
  'Allowance currency': "Devise de l'indemnité",
  'First day meals': 'Repas du premier jour',
  'Last day meals': 'Repas du dernier jour',
  'Breakfast amount': 'Montant du petit-déjeuner',
  'Lunch amount': 'Montant du déjeuner',
  'Dinner amount': 'Montant du dîner',
  "Uncheck a meal your company doesn't pay for on that day of the trip. A third of the daily allowance comes off, or the amount you enter for that meal. This goes by the trip dates you enter.":
    "Décochez un repas que votre entreprise ne paie pas ce jour-là. Un tiers de l'indemnité par jour est déduit, ou le montant que vous indiquez pour ce repas. Ce sont les dates de voyage saisies qui comptent.",
  'Cancel': 'Annuler',
  'Create': 'Créer',
  'Scan receipt': 'Scanner un reçu',
  'Add many': 'Ajout multiple',
  'Finish the trip date, or clear all of it.': 'Complétez la date du voyage ou effacez-la entièrement.',
  'Close the menu and keep the trip dates already saved?':
    'Fermer le menu et garder les dates de voyage déjà enregistrées ?',
  "One of the fields has something in it that can't be read.":
    "L'un des champs contient quelque chose d'illisible.",
  'Close the menu and keep what was already saved?': 'Fermer le menu et garder ce qui était déjà enregistré ?',
  "Couldn't create the {file} — please try again.": 'Impossible de créer le {file}. Réessayez.',
  'Meals {amount}/day': 'Repas {amount}/jour',
  'Back to reports': 'Retour aux rapports',
  'Exporting PDF…': 'Export du PDF…',
  'Exporting CSV…': 'Export du CSV…',
  'Export': 'Exporter',
  'Before you export': "Avant d'exporter",
  'Every expense has a date and an amount, and every one but mileage has a receipt.':
    'Chaque dépense a une date et un montant, et un reçu sauf pour les frais kilométriques.',
  'Every expense has a date, an amount and a receipt.': 'Chaque dépense a une date, un montant et un reçu.',
  'Export as PDF': 'Exporter en PDF',
  'Export as CSV': 'Exporter en CSV',
  'PDF and CSV language': 'Langue du PDF et du CSV',
  'Personal Amount': 'Montant personnel',
  'Personal Amount in {currency}': 'Montant personnel en {currency}',
  'Expense Report': 'Note de frais',
  '{start} to {end}': 'Du {start} au {end}',
  'Expenses': 'Dépenses',
  'Prepared': 'Établi le',
  'Business total': "Total à la charge de l'entreprise",
  'Expense': 'Dépense',
  'Personal': 'Personnel',
  'In {currency}': 'En {currency}',
  'No rate': 'Pas de taux',
  'Total spent': 'Total dépensé',
  'Total spent in US dollars': 'Total dépensé en dollars américains',
  'Less personal charges, paid by the employee': "Moins les dépenses personnelles, à la charge de l'employé",
  'In US dollars without {currencies}: {amount}': 'En dollars américains, sans {currencies} : {amount}',
  'No exchange rate set for {currencies}, so the total is given in each currency.':
    'Aucun taux de change pour {currencies} : le total est donc donné dans chaque devise.',
  'Exchange rates entered by the employee: {rates}': "Taux de change saisis par l'employé : {rates}",
  'US dollar amount charged to the card, entered by the employee: expense {numbers}':
    "Montant en dollars américains débité sur la carte, saisi par l'employé : dépense {numbers}",
  'US dollar amount charged to the card, entered by the employee: expenses {numbers}':
    "Montant en dollars américains débité sur la carte, saisi par l'employé : dépenses {numbers}",
  'page {page} of {total}': 'page {page} sur {total}',
  'Page {page} of {total}': 'Page {page} sur {total}',
  "This receipt's photo could not be read": "La photo de ce reçu n'a pas pu être lue",
  'No receipt image': "Pas d'image du reçu",
  '{amount} charged to card': '{amount} débités sur la carte',
  '{amount} personal': '{amount} personnels',
  'Receipt with expense {n}': 'Reçu avec la dépense {n}',
  'The receipt is with expense {n}': 'Le reçu se trouve avec la dépense {n}',
  'This receipt also covers expense {expenses}': 'Ce reçu couvre aussi la dépense {expenses}',
  'This receipt also covers expenses {expenses}': 'Ce reçu couvre aussi les dépenses {expenses}',
  'Report Name': 'Nom du rapport',
  'Exchange Rate to {currency}': 'Taux de change vers {currency}',
  'Distance Unit': 'Unité de distance',
  'Rate per Unit': 'Tarif par unité',
  'Total spent in {currency}': 'Total dépensé en {currency}',
  'In {currency} without {currencies}: {amount}': 'En {currency}, sans {currencies} : {amount}',
  '{currency} amount charged to the card, entered by the employee: expense {numbers}':
    "Montant en {currency} débité sur la carte, saisi par l'employé : dépense {numbers}",
  '{currency} amount charged to the card, entered by the employee: expenses {numbers}':
    "Montant en {currency} débité sur la carte, saisi par l'employé : dépenses {numbers}",
  'Copy to expense system': 'Copier vers le système de frais',
  'Tap a line to copy it, then paste it into Oracle or whichever system you use.':
    'Touchez une ligne pour la copier, puis collez-la dans Oracle ou dans le système que vous utilisez.',
  'There are no expenses to copy in this report.': "Ce rapport n'a aucune dépense à copier.",
  'Every expense is entered. Attach the PDF, then mark the report filed in its menu.':
    'Toutes les dépenses sont saisies. Joignez le PDF, puis marquez le rapport comme soumis dans son menu.',
  'Expense {at} of {total}': 'Dépense {at} sur {total}',
  'Entered': 'Saisie',
  'Changed since you entered it': 'Modifiée depuis la saisie',
  '{n} expense left to enter': '{n} dépense à saisir',
  '{n} expenses left to enter': '{n} dépenses à saisir',
  'Expense type': 'Type de dépense',
  'Amount in {currency}': 'Montant en {currency}',
  'Description': 'Description',
  'Copied': 'Copié',
  "Couldn't copy. Type it in instead.": 'Copie impossible. Saisissez la valeur à la main.',
  "Couldn't save that. Please try again.": "Impossible d'enregistrer. Réessayez.",
  'Your personal part, {amount}, is left out.': "Votre part personnelle, {amount}, n'est pas comprise.",
  'Previous': 'Précédente',
  'Next': 'Suivante',
  'Mark entered': 'Marquer comme saisie',
  'Not entered yet': 'Pas encore saisie',
  'Typing on another computer? Send yourself the list and copy from there.':
    'Vous saisissez sur un autre ordinateur ? Envoyez-vous la liste et copiez à partir de là.',
  'Send the list': 'Envoyer la liste',
  'List copied. Paste it into an email or a note.': 'Liste copiée. Collez-la dans un e-mail ou une note.',
  "Couldn't copy the list. Export the report as a PDF instead.":
    'Impossible de copier la liste. Exportez plutôt le rapport en PDF.',
  'Match your expense system': 'Adapter à votre système de frais',
  'Type each name as its list of expense types has it. They are kept for every report.':
    "Écrivez chaque nom tel qu'il figure dans sa liste de types de dépenses. Ils sont conservés pour tous les rapports.",
  'How it writes dates': 'Comment il écrit les dates',
  '{n} expense is all personal, so it is not listed here.':
    "{n} dépense est entièrement personnelle et n'apparaît donc pas ici.",
  '{n} expenses are all personal, so they are not listed here.':
    "{n} dépenses sont entièrement personnelles et n'apparaissent donc pas ici.",
  'Report settings': 'Réglages du rapport',
  'Printed on reports': 'Imprimé sur les rapports',
  'App': 'App',
  'Help': 'Aide',
  'On': 'Oui',
  'Off': 'Non',
  'Trip': 'Voyage',
  'Money': 'Argent',
  'Missing: {currencies}': 'Manque : {currencies}',
  'Not filed': 'Non soumis',
  'First and last day': 'Premier et dernier jour',
  'Add trip dates and meal allowance': "Ajouter les dates du voyage et l'indemnité repas",
  'Exchange rates': 'Taux de change',
  'Home currency': 'Devise principale',
  "The currency of this report's totals, here and in the PDF and CSV. Each home currency has its own exchange rates and card charges, which are kept if you change it.":
    'La devise des totaux de ce rapport, ici et dans le PDF et le CSV. Chaque devise principale a ses propres taux de change et débits de carte, conservés si vous en changez.',
  'New reports give their totals in this currency. To change a report you already have, use its own menu.':
    'Les nouveaux rapports donnent leurs totaux dans cette devise. Pour modifier un rapport existant, utilisez son propre menu.',
  'Excludes {currencies}: no rate set': 'sans {currencies} : aucun taux défini',
  'e.g. 1.08': 'p. ex. 1.08',
  'Trip dates': 'Dates du voyage',
  "Sets Day 1 for this report's timeline and PDF. Left blank, the report uses the dates on its receipts.":
    'Fixe le jour 1 de ce rapport et de son PDF. Sans date, le rapport utilise celles de ses reçus.',
  'Not set': 'Non définie',
  'Project Number': 'Numéro de projet',
  "Which project this report is charged to — it's printed on the PDF summary page.":
    'Le projet auquel ce rapport est imputé. Il est imprimé sur la page de résumé du PDF.',
  'A number you add here is saved for your other reports too.': 'Un numéro ajouté ici est aussi enregistré pour vos autres rapports.',
  'Charge to': 'Imputer à',
  'Status': 'Statut',
  'Last exported {when}.': 'Dernier export : {when}.',
  'The report has changed since, so export it again to include that.':
    'Le rapport a changé depuis, exportez-le de nouveau pour en tenir compte.',
  'Not exported yet.': 'Pas encore exporté.',
  "Mark the report filed once it's in your expense system. Filed reports move to the bottom of the home screen.":
    "Marquez le rapport comme soumis une fois qu'il est dans votre système de notes de frais. Les rapports soumis passent en bas de l'écran d'accueil.",
  'Delete': 'Suppression',
  "Removes this report with all its expenses and receipts. You can undo it for a few seconds afterwards; after that it's gone unless you have a backup.":
    'Supprime ce rapport avec toutes ses dépenses et ses reçus. Vous pouvez annuler pendant quelques secondes ; ensuite il est perdu, sauf si vous avez une sauvegarde.',
  'Delete report': 'Supprimer le rapport',
  'Search expenses in this report': 'Rechercher des dépenses dans ce rapport',
  'Search title, merchant, or amount…': 'Rechercher un titre, un commerçant ou un montant…',
  '(rename)': '(renommer)',
  '{shown} of {n} match': '{shown} sur {n} correspond',
  '{shown} of {n} matches': '{shown} résultats sur {n}',
  '{home} total needs a rate for {currencies}': 'Il manque le taux de {currencies} pour le total en {home}',
  '{amount} in {currency}': '{amount} en {currency}',
  'Personal charges to repay: <b>{amount}</b>': 'Dépenses personnelles à rembourser : <b>{amount}</b>',
  'No expenses yet': "Aucune dépense pour l'instant",
  'Scan your first receipt, or tap Add many to choose photos you already have.':
    'Scannez votre premier reçu, ou touchez Ajout multiple pour choisir des photos que vous avez déjà.',
  'Add a date so it lands on the right day': 'Ajoutez une date pour la classer au bon jour',
  '{amount} charged': '{amount} débités',
  'Add expense': 'Ajouter une dépense',
  'Taken {when}': 'Créée le {when}',
  'No export date recorded': 'Aucune date de sauvegarde indiquée',
  'This file is damaged. {records} can be brought back from it.':
    'Ce fichier est endommagé. On peut en récupérer {records}.',
  'It holds {records}.': 'Il contient {records}.',
  "{n} record already on this device will be replaced by the copy in the backup, even where this device's copy is newer. That can't be undone.":
    "{n} élément déjà sur cet appareil sera remplacé par celui de la sauvegarde, même si celui de l'appareil est plus récent. C'est irréversible.",
  "{n} records already on this device will be replaced by the copy in the backup, even where this device's copy is newer. That can't be undone.":
    "{n} éléments déjà sur cet appareil seront remplacés par ceux de la sauvegarde, même si ceux de l'appareil sont plus récents. C'est irréversible.",
  'No report or expense already on this device will be replaced.':
    'Aucun rapport ni aucune dépense de cet appareil ne sera remplacé.',
  "{n} receipt page the expenses refer to is not in this file, or can't be read, so it will be missing after the restore.":
    "{n} page de reçu liée aux dépenses n'est pas dans ce fichier, ou est illisible. Elle manquera après la restauration.",
  "{n} receipt pages the expenses refer to are not in this file, or can't be read, so they will be missing after the restore.":
    '{n} pages de reçu liées aux dépenses ne sont pas dans ce fichier, ou sont illisibles. Elles manqueront après la restauration.',
  '{n} receipt page the expenses refer to is not in this file, so it will be missing after the restore.':
    "{n} page de reçu liée aux dépenses n'est pas dans ce fichier. Elle manquera après la restauration.",
  '{n} receipt pages the expenses refer to are not in this file, so they will be missing after the restore.':
    '{n} pages de reçu liées aux dépenses ne sont pas dans ce fichier. Elles manqueront après la restauration.',
  "{n} expense in this file belongs to a report the file doesn't have, so it will be left out. The app had no way to show it.":
    "{n} dépense de ce fichier appartient à un rapport qui n'y figure pas, elle sera donc laissée de côté. L'app n'avait aucun moyen de l'afficher.",
  "{n} expenses in this file belong to a report the file doesn't have, so they will be left out. The app had no way to show them.":
    "{n} dépenses de ce fichier appartiennent à un rapport qui n'y figure pas, elles seront donc laissées de côté. L'app n'avait aucun moyen de les afficher.",
  "{n} expense has an amount this file couldn't hold, so it will be restored as 0. Check it after the restore.":
    "{n} dépense a un montant que ce fichier n'a pas pu conserver, elle sera donc restaurée à 0. Vérifiez-la après la restauration.",
  "{n} expenses have amounts this file couldn't hold, so they will be restored as 0. Check them after the restore.":
    "{n} dépenses ont des montants que ce fichier n'a pas pu conserver, elles seront donc restaurées à 0. Vérifiez-les après la restauration.",
  "{n} report has a daily meal allowance this file couldn't hold, so it will be restored with none. Set it again in the report menu.":
    "{n} rapport a une indemnité repas que ce fichier n'a pas pu conserver, il sera donc restauré sans elle. Saisissez-la de nouveau dans le menu du rapport.",
  "{n} reports have daily meal allowances this file couldn't hold, so they will be restored with none. Set them again in the report menu.":
    "{n} rapports ont des indemnités repas que ce fichier n'a pas pu conserver, ils seront donc restaurés sans elles. Saisissez-les de nouveau dans le menu du rapport.",
  'The name, employee ID, cost center and project numbers saved on this device will be replaced by the ones in the backup.':
    "Le nom, le n° d'employé, le centre de coûts et les numéros de projet de cet appareil seront remplacés par ceux de la sauvegarde.",
  'The file stops partway through its reports, so any other reports, and expenses and photos, are lost.':
    "Le fichier s'arrête au milieu des rapports : les autres rapports, les dépenses et les photos sont perdus.",
  'The file stops partway through its expenses. Any after that point are lost, and there is no way to tell how many. So are the photos, which come after them.':
    "Le fichier s'arrête au milieu des dépenses. Celles qui suivaient sont perdues, sans moyen de savoir combien. Les photos, qui viennent après, le sont aussi.",
  'The file stops partway through its photos. The reports and expenses come before the photos, so the cut lost none of those.':
    "Le fichier s'arrête au milieu des photos. Les rapports et les dépenses viennent avant les photos, la coupure n'en a donc perdu aucun.",
  "At least {records} in the file can't be read and will be left out.":
    'Au moins {records} du fichier sont illisibles et seront laissés de côté.',
  '{n} record has the same id as an earlier one in the file. Only the first of each is used.':
    "{n} élément a le même identifiant qu'un autre plus haut dans le fichier. Seul le premier de chaque est utilisé.",
  '{n} records have the same id as an earlier one in the file. Only the first of each is used.':
    "{n} éléments ont le même identifiant qu'un autre plus haut dans le fichier. Seul le premier de chaque est utilisé.",
  '{n} photo in the file belongs to no expense that can be read, so it will be left out.':
    "{n} photo du fichier n'appartient à aucune dépense lisible, elle sera donc laissée de côté.",
  '{n} photos in the file belong to no expense that can be read, so they will be left out.':
    "{n} photos du fichier n'appartiennent à aucune dépense lisible, elles seront donc laissées de côté.",
  "If the file held your name, employee ID, cost center and project numbers, they can't be read. The ones on this device stay as they are.":
    "Si le fichier contenait vos nom, n° d'employé, centre de coûts et numéros de projet, ils sont illisibles. Ceux de cet appareil restent inchangés.",
  '{n} expense whose report can\'t be read will go into a new report called "Recovered expenses".':
    '{n} dépense dont le rapport est illisible ira dans un nouveau rapport appelé "Dépenses récupérées".',
  '{n} expenses whose report can\'t be read will go into a new report called "Recovered expenses".':
    '{n} dépenses dont le rapport est illisible iront dans un nouveau rapport appelé "Dépenses récupérées".',
  '{n} expense already on this device will stay as it is, because the file has lost its photo.':
    '{n} dépense déjà sur cet appareil restera telle quelle, car le fichier a perdu sa photo.',
  '{n} expenses already on this device will stay as they are, because the file has lost their photos.':
    '{n} dépenses déjà sur cet appareil resteront telles quelles, car le fichier a perdu leurs photos.',
  'anything after the point where the file stops': "tout ce qui suivait l'endroit où le fichier s'arrête",
  'at least {records}': 'au moins {records}',
  '{n} receipt photo': '{n} photo de reçu',
  '{n} receipt photos': '{n} photos de reçus',
  '{n} photo with no readable expense': '{n} photo sans dépense lisible',
  '{n} photos with no readable expense': '{n} photos sans dépense lisible',
  'any profile it held': 'le profil éventuel',
  'Not recovered: {list}.': 'Non récupéré : {list}.',
  'Check the amounts against your receipts, and keep the file.':
    'Comparez les montants à vos reçus et conservez le fichier.',
  'Restore what can be read?': 'Restaurer ce qui est lisible ?',
  'Restore this backup?': 'Restaurer cette sauvegarde ?',
  'Replace and restore': 'Remplacer et restaurer',
  'Done': 'Terminé',
  'Backup failed. Try again.': 'La sauvegarde a échoué. Réessayez.',
  'Save a copy of your receipts': 'Gardez une copie de vos reçus',
  "This browser can clear Fareleaf's saved data if you don't open it for about a week. A backup file keeps a copy. The Home Screen app isn't cleared that way, but it starts empty, so restore your backup there.":
    "Ce navigateur peut effacer les données de Fareleaf si vous ne l'ouvrez pas pendant environ une semaine. Un fichier de sauvegarde en garde une copie. L'app de l'écran d'accueil n'est pas effacée de cette façon, mais elle commence vide : restaurez-y votre sauvegarde.",
  "Couldn't open — try again.": "Impossible d'ouvrir. Réessayez.",
  "Couldn't undo — try again.": "Impossible d'annuler. Réessayez.",
  'You have an unsaved expense in progress. Reloading now will discard it. Reload anyway?':
    'Vous avez une dépense non enregistrée. Recharger maintenant la perdra. Recharger quand même ?',
  'A new version is running. Reload when you have saved.':
    'Une nouvelle version est en service. Rechargez quand vous aurez enregistré.',
  'A new version is ready.': 'Une nouvelle version est prête.',
  'Updating…': 'Mise à jour…',
  'Refresh': 'Actualiser',
  'Later': 'Plus tard',
  'Flight to Denver': 'Vol pour Denver',
  'Lunch': 'Déjeuner',
  'Dinner': 'Dîner',
  'Hotel': 'Hôtel',
  'Breakfast': 'Petit-déjeuner',
  'Taxi to the airport': "Taxi pour l'aéroport",
  'Sample report': 'Exemple de rapport',
  'Denver site visit': 'Visite à Denver',
  'Trip receipts in.': 'Vos reçus de voyage entrent.',
  'A finished expense report out.': 'Une note de frais complète en sort.',
  'Free, no ads, and the code is public. Your receipts stay on your device.':
    'Gratuit, sans publicité, et le code est public. Vos reçus restent sur votre appareil.',
  'Try it': 'Essayer',
  'No account and nothing to install.': 'Sans compte et sans rien à installer.',
  'Scan each receipt': 'Scannez chaque reçu',
  'Take a photo. Fareleaf reads the merchant, date and amount for you to check.':
    'Prenez une photo. Fareleaf lit le commerçant, la date et le montant, que vous vérifiez.',
  'See the trip day by day': 'Suivez le voyage jour par jour',
  'Each receipt goes under its date, with your daily meal allowance worked out.':
    'Chaque reçu se range sous sa date, avec votre indemnité repas déjà calculée.',
  'Send one PDF': 'Envoyez un seul PDF',
  'Export a report with every receipt attached, or a CSV for a spreadsheet.':
    'Exportez un rapport avec tous les reçus joints, ou un CSV pour un tableur.',
  'Source code': 'Code source',
  'It reads receipts in English, French, Spanish, German, Italian, Portuguese, Dutch, Japanese and Chinese. With other languages, expect to type most of it in yourself.':
    'Les reçus sont lus en français, anglais, espagnol, allemand, italien, portugais, néerlandais, japonais et chinois. Dans les autres langues, vous saisissez presque tout vous-même.',
  'Happy Thanksgiving, and safe travels this holiday.':
    'Joyeux Thanksgiving et bon voyage en cette période de fêtes.',
  'Happy holidays, and safe travels into the new year.': 'Joyeuses fêtes et bons voyages pour la nouvelle année.',
  "Couldn't save: this looks like a private window, and Safari doesn't keep photos in one. Open Fareleaf in a normal window and add the receipt there. Anything saved in a private window is erased when it closes.":
    "Enregistrement impossible : il s'agit sans doute d'une fenêtre privée, et Safari n'y conserve pas les photos. Ouvrez Fareleaf dans une fenêtre normale et ajoutez-y le reçu. Tout ce qui est enregistré dans une fenêtre privée est effacé à sa fermeture.",
  'Expenses, {month}': 'Frais, {month}',
  'Recovered expenses': 'Dépenses récupérées',
  'Fareleaf was updated in another tab. Reload this tab to keep using it?':
    'Fareleaf a été mis à jour dans un autre onglet. Recharger celui-ci pour continuer ?',
  'Food not totalled · meals in more than one currency': 'Repas non totalisés · plusieurs devises',
  'Food not totalled · no exchange rate for {currencies}':
    'Repas non totalisés · pas de taux de change pour {currencies}',
  'Food {used} used · {rest} over': 'Repas : {used} utilisés · {rest} en trop',
  'Food {used} used · {rest} left': 'Repas : {used} utilisés · {rest} restants',
  'Food {used} used of {allowance} · {rest} over': 'Repas : {used} utilisés sur {allowance} · {rest} en trop',
  'Food {used} used of {allowance} · {rest} left': 'Repas : {used} utilisés sur {allowance} · {rest} restants',
  'Mixed currencies': 'Plusieurs devises',
  'No {currencies} rate': 'Pas de taux {currencies}',
  'Meals today': "Repas aujourd'hui",
  "Set the allowance's currency in the report's menu": "Indiquez la devise de l'indemnité dans le menu du rapport",
  "Add the exchange rate in the report's menu": 'Ajoutez le taux de change dans le menu du rapport',
  '{used} of {allowance} used': '{used} utilisés sur {allowance}',
  '{amount} over': '{amount} en trop',
  '{amount} left': '{amount} restants',
  'This PDF has {n} pages — receipts are limited to {most} pages per file. Try a shorter document.':
    'Ce PDF a {n} pages, et un reçu est limité à {most} pages par fichier. Essayez un document plus court.',
  'No receipt': 'Pas de reçu',
  'No exchange rate': 'Pas de taux de change',
  '{currencies} has no exchange rate, so the {home} total leaves out {expenses}':
    "{currencies} n'a pas de taux de change, le total en {home} ne compte donc pas {expenses}",
  '{currencies} have no exchange rate, so the {home} total leaves out {expenses}':
    "{currencies} n'ont pas de taux de change, le total en {home} ne compte donc pas {expenses}",
  '{currencies} has no exchange rate, so the {home} total leaves it out':
    "{currencies} n'a pas de taux de change, le total en {home} n'en tient donc pas compte",
  '{currencies} have no exchange rate, so the {home} total leaves them out':
    "{currencies} n'ont pas de taux de change, le total en {home} n'en tient donc pas compte",
  'The meal allowance has no currency set. Add one in the report menu':
    "L'indemnité repas n'a pas de devise. Ajoutez-en une dans le menu du rapport",
  'Meals': 'Repas',
  'Travel': 'Voyage',
  'Lodging': 'Hébergement',
  'Transport': 'Transport',
  'Supplies': 'Fournitures',
  'Entertainment': 'Représentation',
  'Other': 'Autre',
  'Enter the three-letter currency code, such as USD, EUR or GBP.':
    'Saisissez le code de devise à trois lettres, comme USD, EUR ou GBP.',
  '{n} {currency} expense': '{n} dépense en {currency}',
  '{n} {currency} expenses': '{n} dépenses en {currency}',
  'Check the year in the date: it has to be between 1900 and 2099.':
    "Vérifiez l'année de la date : elle doit être comprise entre 1900 et 2099.",
  'Day {n}': 'Jour {n}',
  'Pre-trip': 'Avant le voyage',
  'reports': 'rapports',
  'expenses': 'dépenses',
  'images': 'images',

  // The trip summary, its finish, and Everything is included
  'Trip summary': 'Résumé du voyage',
  '{n} day': '{n} jour',
  '{n} days': '{n} jours',
  '{n} more expense to check': '{n} autre dépense à vérifier',
  '{n} more expenses to check': '{n} autres dépenses à vérifier',
  'By day': 'Par jour',
  'By category': 'Par catégorie',
  'Meal allowance': 'Indemnité repas',
  'The look of your PDF': "L'apparence de votre PDF",
  '{theme} theme, in {language}': 'Thème : {theme}, langue : {language}',
  'Change': 'Modifier',
  'Your report is ready': 'Votre rapport est prêt',
  '{n} expense in one PDF. The total is {total}.': '{n} dépense dans un seul PDF. Le total est de {total}.',
  '{n} expenses in one PDF. The total is {total}.':
    '{n} dépenses dans un seul PDF. Le total est de {total}.',
  '{n} expense in one CSV. The total is {total}.': '{n} dépense dans un seul CSV. Le total est de {total}.',
  '{n} expenses in one CSV. The total is {total}.':
    '{n} dépenses dans un seul CSV. Le total est de {total}.',
  'Mark as filed': 'Marquer comme soumis',
  'Filed. The report is now at the bottom of the home screen.':
    "Soumis. Le rapport se trouve maintenant en bas de l'écran d'accueil.",
  'Export again': 'Exporter à nouveau',
  'Everything is included': 'Tout est inclus',
  'Every feature is free, with no account and no ads.':
    'Toutes les fonctions sont gratuites, sans compte ni publicité.',
  'Getting receipts in': 'Ajouter des reçus',
  'Reads the receipt for you': 'Lit le reçu pour vous',
  'Take a photo, or add a PDF or an email. Check what it filled in, and save.':
    'Prenez une photo, ou ajoutez un PDF ou un e-mail. Vérifiez ce qui a été rempli, puis enregistrez.',
  'Adds a whole week at once': "Ajoute une semaine entière d'un coup",
  'Choose all your photos together. They are sorted by date, and you see which ones need a look.':
    'Choisissez toutes vos photos ensemble. Elles sont triées par date, et vous voyez lesquelles sont à vérifier.',
  '{n} receipt': '{n} reçu',
  '{n} receipts': '{n} reçus',
  'Handles other currencies': 'Gère les autres devises',
  'During the trip': 'Pendant le voyage',
  'Meal allowance, day by day': 'Indemnité repas, jour par jour',
  'See what is left each day, without the meals your company skips.':
    'Voyez ce qui reste chaque jour, sans les repas que votre entreprise ne prend pas en charge.',
  'Hotel bill splitting': "Répartition de la note d'hôtel",
  'Move breakfast or the minibar to its own category. Both keep the receipt.':
    'Placez le petit-déjeuner ou le minibar dans sa propre catégorie. Les deux dépenses gardent le reçu.',
  'Hotel bill': "Note d'hôtel",
  "Enter the distance and your company's rate. The app never tracks where you are.":
    "Saisissez la distance et le taux de votre entreprise. L'application ne suit jamais votre position.",
  'The finished report': 'Le rapport terminé',
  'PDF themes': 'Thèmes de PDF',
  'A summary with the total, then a page for every receipt, in the look you choose.':
    "Un résumé avec le total, puis une page par reçu, avec l'apparence de votre choix.",
  'Your own logo': 'Votre propre logo',
  "Print your company's logo on the PDF in place of Fareleaf's.": 'Mettez le logo de votre entreprise sur le PDF à la place de celui de Fareleaf.',
  'Reports in other languages': "Rapports dans d'autres langues",
  'Use the app in one language and send the report in another.':
    "Utilisez l'application dans une langue et envoyez le rapport dans une autre.",
  'CSV, or copy it across': 'CSV, ou copie les données',
  "Open it in a spreadsheet, or copy each expense into your company's system.":
    'Ouvrez-le dans un tableur, ou copiez chaque dépense dans le système de votre entreprise.',
  'Your receipts stay with you': 'Vos reçus restent avec vous',
  'They are read and kept on this device, and never uploaded. The app works with no signal, too.':
    "Ils sont lus et conservés sur cet appareil, et jamais envoyés en ligne. L'application fonctionne aussi sans réseau.",
  "Keep a backup file, so that losing the phone doesn't lose the trip.":
    'Gardez un fichier de sauvegarde, pour que perdre le téléphone ne fasse pas perdre le voyage.',

  // Help: src/help.ts and its screens
  "What's new": 'Nouveautés',
  'Help and FAQ': 'Aide et questions fréquentes',
  'How to do each thing, step by step, and answers to common questions.':
    'Comment faire chaque chose, étape par étape, et les réponses aux questions courantes.',
  'Common questions': 'Questions fréquentes',
  "Didn't find your answer?": "Vous n'avez pas trouvé la réponse ?",
  'Show me how': 'Voir comment faire',
  'Scan a receipt': 'Scanner un reçu',
  'Tap <b>Scan receipt</b> and take a photo with the whole receipt in it.':
    "Touchez <b>Scanner un reçu</b> et prenez une photo où l'on voit le reçu en entier.",
  'Check what it filled in. The amount and the date matter most.':
    'Vérifiez ce qui a été rempli. Le montant et la date comptent le plus.',
  'Tap <b>Save expense</b>. From the home screen, it goes into the report its date belongs to, or starts a new one.':
    "Touchez <b>Enregistrer la dépense</b>. Depuis l'écran d'accueil, la dépense va dans le rapport qui correspond à sa date, ou en commence un nouveau.",
  'For a stack of paper receipts, tap <b>Save and scan next</b> instead.':
    'Pour une pile de reçus papier, touchez plutôt <b>Enregistrer et scanner le suivant</b>.',
  'Add many receipts at once': 'Ajouter plusieurs reçus à la fois',
  'Tap <b>Add many</b> and choose all the photos and PDFs together.':
    'Touchez <b>Ajout multiple</b> et choisissez toutes les photos et tous les PDF ensemble.',
  'Open each one listed under <b>To check</b>, and compare it with its photo.':
    'Ouvrez chaque reçu indiqué sous <b>À vérifier</b> et comparez-le avec sa photo.',
  'From the home screen, they are sorted into reports by date. Inside a report, they all go into that one.':
    "Depuis l'écran d'accueil, ils sont répartis dans les rapports selon leur date. Dans un rapport, ils vont tous dans celui-ci.",
  'In Fareleaf, tap <b>Paste an email</b> and paste it into the box.':
    'Dans Fareleaf, touchez <b>Coller un e-mail</b> et collez-le dans le cadre.',
  'Put Fareleaf on your phone': 'Mettre Fareleaf sur votre téléphone',
  "On Android, use the install option in Chrome's menu instead.":
    "Sur Android, utilisez l'option d'installation du menu de Chrome.",
  'Already have receipts in Safari? Tap <b>Back up now</b> there, then <b>Restore</b> that file in the new app.':
    'Vous avez déjà des reçus dans Safari ? Touchez-y <b>Sauvegarder</b>, puis <b>Restaurer</b> dans la nouvelle app pour ouvrir ce fichier.',
  'Set the trip dates and meal allowance': "Indiquer les dates du voyage et l'indemnité repas",
  'Open the report, then the menu at the top of it.': "Ouvrez le rapport, puis le menu en haut de l'écran.",
  'Under <b>Trip dates</b>, enter the first and last day.':
    'Sous <b>Dates du voyage</b>, saisissez le premier et le dernier jour.',
  'Under <b>Daily meal allowance</b>, enter what your company pays for a day.':
    'Sous <b>Indemnité repas par jour</b>, saisissez ce que votre entreprise paie par jour.',
  'Enter receipts in another currency': 'Saisir des reçus dans une autre devise',
  'Enter the amount as it is on the receipt, and check the currency beside it.':
    "Saisissez le montant tel qu'il figure sur le reçu et vérifiez la devise à côté.",
  'If you know what your card was charged, enter that on the expense. It is used instead of the rate.':
    'Si vous savez combien votre carte a été débitée, saisissez-le dans la dépense. Ce montant remplace le taux.',
  'Totals are in US dollars until you choose another <b>Home currency</b> in the menu.':
    'Les totaux sont en dollars américains tant que vous ne choisissez pas une autre <b>Devise principale</b> dans le menu.',
  'Split a hotel bill': "Répartir une facture d'hôtel",
  'Open the hotel expense and check that its category is <b>Lodging</b>.':
    "Ouvrez la dépense de l'hôtel et vérifiez que sa catégorie est <b>Hébergement</b>.",
  'Tap <b>Split this bill</b>, and enter the amount, date and category of the first item, such as breakfast.':
    'Touchez <b>Répartir cette facture</b>, puis saisissez le montant, la date et la catégorie du premier élément, par exemple le petit-déjeuner.',
  'Add any other items, then tap <b>Save expense</b>.':
    'Ajoutez les autres éléments, puis touchez <b>Enregistrer la dépense</b>.',
  "The items come off the hotel's amount, so the report's total stays the same. Each one keeps the receipt.":
    "Les éléments sont déduits du montant de l'hôtel, le total du rapport ne change donc pas. Chacun garde le reçu.",
  'Add mileage': 'Ajouter des frais kilométriques',
  'In a report, tap <b>Add expense</b>, then <b>Mileage</b>.':
    'Dans un rapport, touchez <b>Ajouter une dépense</b>, puis <b>Frais kilométriques</b>.',
  'Enter the distance and the rate your company pays.': 'Saisissez la distance et le taux que paie votre entreprise.',
  'Enter a title, such as where you drove, then tap <b>Save expense</b>.':
    'Saisissez un titre, par exemple votre destination, puis touchez <b>Enregistrer la dépense</b>.',
  'Leave out what you pay yourself': 'Retirer ce que vous payez vous-même',
  'Open the expense, then <b>More details</b>.': "Ouvrez la dépense, puis <b>Plus d'informations</b>.",
  'Under <b>Personal amount (you repay)</b>, enter your part of it.':
    'Sous <b>Montant personnel (à rembourser)</b>, saisissez votre part.',
  'Tap <b>Save expense</b>. The PDF takes your part off the total your company pays.':
    'Touchez <b>Enregistrer la dépense</b>. Le PDF retire votre part du total payé par votre entreprise.',
  'Export a finished report': 'Exporter un rapport terminé',
  'Open the report and tap <b>Export</b>.': 'Ouvrez le rapport et touchez <b>Exporter</b>.',
  'Fix anything listed under <b>Before you export</b>.': "Corrigez ce qui est indiqué sous <b>Avant d'exporter</b>.",
  'Tap <b>Export as PDF</b> for a report with every receipt in it, or <b>Export as CSV</b> for a spreadsheet.':
    'Touchez <b>Exporter en PDF</b> pour un rapport avec tous les reçus, ou <b>Exporter en CSV</b> pour un tableur.',
  'Send the file, then tap <b>Mark as filed</b>.': 'Envoyez le fichier, puis touchez <b>Marquer comme soumis</b>.',
  'To give the file another theme or language, tap <b>Change</b> before you export.':
    "Pour donner au fichier un autre thème ou une autre langue, touchez <b>Modifier</b> avant d'exporter.",
  'Put your name, project and logo on the PDF': 'Mettre votre nom, votre projet et votre logo sur le PDF',
  'On the home screen, open the menu at the top.': "Sur l'écran d'accueil, ouvrez le menu en haut.",
  'Under <b>Profile</b>, enter your name, employee ID and cost center.':
    'Sous <b>Profil</b>, saisissez votre nom, votre matricule et votre centre de coûts.',
  'Under <b>Project numbers</b>, add the projects you charge to. Pick one for each report in its own menu.':
    'Sous <b>Numéros de projet</b>, ajoutez les projets auxquels vous imputez des frais. Choisissez-en un pour chaque rapport dans son propre menu.',
  'Under <b>PDF theme</b> and <b>PDF logo</b>, choose how it looks.':
    'Sous <b>Thème du PDF</b> et <b>Logo du PDF</b>, choisissez son apparence.',
  'Copy expenses into Oracle or another system': 'Copier les dépenses dans Oracle ou un autre système',
  'Tap <b>Copy to expense system</b>.': 'Touchez <b>Copier vers le système de frais</b>.',
  'Tap <b>Mark entered</b> to go on to the next expense.':
    'Touchez <b>Marquer comme saisie</b> pour passer à la dépense suivante.',
  'Keeping your receipts safe': 'Protéger vos reçus',
  'Back up your receipts': 'Sauvegarder vos reçus',
  'On the home screen, tap <b>Back up now</b>.': "Sur l'écran d'accueil, touchez <b>Sauvegarder</b>.",
  'Save the file somewhere other than this device, such as iCloud Drive or Google Drive.':
    'Enregistrez le fichier ailleurs que sur cet appareil, par exemple dans iCloud Drive ou Google Drive.',
  'One file holds every report and every receipt photo. Make a new one after each trip.':
    'Un seul fichier contient tous les rapports et toutes les photos de reçus. Faites-en un nouveau après chaque voyage.',
  'Move to a new phone or computer': 'Passer à un nouveau téléphone ou ordinateur',
  'On the old device, tap <b>Back up now</b> and save the file where both can reach it.':
    "Sur l'ancien appareil, touchez <b>Sauvegarder</b> et enregistrez le fichier là où les deux peuvent y accéder.",
  'On the new one, open Fareleaf and tap <b>Restore</b>.':
    'Sur le nouveau, ouvrez Fareleaf et touchez <b>Restaurer</b>.',
  'Choose the file, then check that your reports are there.':
    'Choisissez le fichier, puis vérifiez que vos rapports sont là.',
  'Reports already on the new device stay, unless the file has a copy of them.':
    'Les rapports déjà présents sur le nouvel appareil restent, sauf si le fichier en contient une copie.',
  'Where are my receipts kept?': 'Où sont conservés mes reçus ?',
  'Can I lose my receipts?': 'Puis-je perdre mes reçus ?',
  'Can I use it on both my phone and my computer?':
    "Puis-je l'utiliser à la fois sur mon téléphone et sur mon ordinateur ?",
  'Yes, but each keeps its own receipts. To bring them across, back up on one and restore on the other.':
    "Oui, mais chacun garde ses propres reçus. Pour les transférer, faites une sauvegarde sur l'un et restaurez-la sur l'autre.",
  'Can my company see my receipts?': 'Mon entreprise peut-elle voir mes reçus ?',
  'Does it cost anything?': 'Est-ce payant ?',
  'Which receipts can it read?': "Quels reçus l'app peut-elle lire ?",
  'It read something wrong. What can I do?': "L'app a mal lu quelque chose. Que faire ?",
  'Type over it, before you save or later. A flat receipt in good light, with the photo in focus, is read best. If the photo is sideways, tap <b>Rotate</b>.':
    "Corrigez-le, avant d'enregistrer ou plus tard. Un reçu bien à plat, avec un bon éclairage et une photo nette, est lu le mieux. Si la photo est de côté, touchez <b>Pivoter</b>.",
  'Why does a total leave some expenses out?': 'Pourquoi un total ne compte-t-il pas certaines dépenses ?',
  'I deleted something by mistake. Can I get it back?':
    "J'ai supprimé quelque chose par erreur. Puis-je le récupérer ?",
  'Tap <b>Undo</b> within 20 seconds. After that, only a backup you made earlier can bring it back.':
    'Touchez <b>Annuler</b> dans les 20 secondes. Ensuite, seule une sauvegarde faite auparavant permet de le récupérer.',
  'Where did my report go?': 'Où est passé mon rapport ?',
  'A report marked as filed moves to the bottom of the home screen, under <b>Filed</b>. To move it back, open its menu and change its <b>Status</b>.':
    "Un rapport marqué comme soumis passe en bas de l'écran d'accueil, sous <b>Soumis</b>. Pour le remettre à sa place, ouvrez son menu et changez son <b>Statut</b>.",
  'How do I get the newest version?': 'Comment obtenir la dernière version ?',
  'When the app says that a new version is ready, tap <b>Refresh</b>. Your receipts stay as they are.':
    "Quand l'app indique qu'une nouvelle version est prête, touchez <b>Actualiser</b>. Vos reçus restent tels quels.",
  'Add one from inside a report, in its settings.': 'Ajoutez-en un depuis un rapport, dans ses réglages.',
  'It is now inside each report too, and the receipt goes straight into that one.':
    'Cette fonction est maintenant aussi dans chaque rapport, et le reçu va directement dans celui-ci.',
  'Before you export, see what the trip came to and what is still missing.':
    "Avant d'exporter, voyez ce que le voyage a coûté et ce qui manque encore.",
  'Receipts are read more accurately': 'Les reçus sont lus avec plus de précision',
  'A newer text reader gets the amount and the date right far more often. It reads Japanese and Chinese too.':
    'Un lecteur de texte plus récent trouve bien plus souvent le bon montant et la bonne date. Il lit aussi le japonais et le chinois.',
  'Totals no longer have to be in US dollars.': 'Les totaux ne sont plus forcément en dollars américains.',
  'Copy the email and paste it in. The merchant, date and total are filled in for you.':
    "Copiez l'e-mail et collez-le. Le commerçant, la date et le total sont remplis pour vous.",
  'Dark mode': 'Mode sombre',
  'It follows your device. To choose light or dark yourself, open <b>Appearance</b> in the menu.':
    'Il suit votre appareil. Pour choisir vous-même le mode clair ou sombre, ouvrez <b>Apparence</b> dans le menu.',

  // Exchange rates that are looked up: src/rates.ts
  'Each expense uses the rate for its date from Frankfurter (frankfurter.dev), based on central bank rates. To use one rate for the whole report, enter what 1 unit is in {currency}. An expense with a card charge uses that instead.':
    "Chaque dépense utilise le taux de sa date fourni par Frankfurter (frankfurter.dev), d'après les taux des banques centrales. Pour un taux unique dans tout le rapport, saisissez ce que vaut 1 unité en {currency}. Si le montant débité sur la carte est saisi dans une dépense, c'est lui qui sert.",
  'Enter what 1 unit of each currency is in {currency}. An expense with a card charge uses that instead.':
    "Saisissez ce que vaut 1 unité de chaque devise en {currency}. Si le montant débité sur la carte est saisi dans une dépense, c'est lui qui sert.",
  'Looking up rates…': 'Recherche des taux…',
  'Look up rates': 'Rechercher les taux',
  "Couldn't get the rates. Check your connection and try again, or enter a rate.":
    "Impossible d'obtenir les taux. Vérifiez votre connexion et réessayez, ou saisissez un taux.",
  'No published rate was found for every date. Enter a rate for what is missing.':
    "Aucun taux publié n'a été trouvé pour certaines dates. Saisissez celui qui manque.",
  'Entered by you': 'Saisis par vous',
  'Look up exchange rates': 'Rechercher les taux de change',
  "Gets the rate for each expense's date from Frankfurter (frankfurter.dev), based on central bank rates. Only the currencies and dates are sent, never a receipt, a merchant or an amount.":
    "Obtient le taux à la date de chaque dépense auprès de Frankfurter (frankfurter.dev), d'après les taux des banques centrales. Seules les devises et les dates sont envoyées, jamais un reçu, un commerçant ou un montant.",
  "Exchange rates for each expense's date from Frankfurter (frankfurter.dev), based on central bank rates":
    "Taux de change à la date de chaque dépense, fournis par Frankfurter (frankfurter.dev) d'après les taux des banques centrales",
  '<b>New in the privacy policy:</b> the app now looks up exchange rates at Frankfurter (frankfurter.dev). It sends currencies and dates, never your receipts. You can turn this off in the menu.':
    "<b>Nouveau dans la politique de confidentialité :</b> l'app recherche désormais les taux de change auprès de Frankfurter (frankfurter.dev). Elle envoie des devises et des dates, jamais vos reçus. Vous pouvez désactiver cette recherche dans le menu.",
  'The rate for each date is looked up for you. Or enter exactly what your card was charged.':
    'Le taux de chaque date est recherché pour vous. Ou saisissez le montant exact débité sur votre carte.',
  'Under <b>Exchange rates</b>, see the rate found for each date, or enter one of your own.':
    'Sous <b>Taux de change</b>, consultez le taux trouvé pour chaque date, ou saisissez le vôtre.',
  "Rates come from Frankfurter (frankfurter.dev), based on central bank rates. Your bank's own rate will differ a little.":
    "Les taux viennent de Frankfurter (frankfurter.dev), d'après ceux des banques centrales. Celui de votre banque sera un peu différent.",
  'Only the ones you send. Receipts and reports stay on this device until you export or share a file yourself.':
    "Seulement ceux que vous envoyez. Les reçus et les rapports restent sur cet appareil tant que vous n'exportez ou ne partagez pas vous-même un fichier.",
  "They have no exchange rate yet. Connect to the internet and open the report, and the app looks it up. Or enter one in the report's menu, under <b>Exchange rates</b>.":
    "Elles n'ont pas encore de taux de change. Connectez-vous à Internet et ouvrez le rapport : l'app le recherche. Ou saisissez-le dans le menu du rapport, sous <b>Taux de change</b>.",
  'Automatic exchange rates': 'Taux de change automatiques',
  "Each expense in another currency gets the rate for its own date. You can still enter your own, or your card's charge.":
    'Chaque dépense dans une autre devise utilise le taux de sa propre date. Vous pouvez toujours saisir le vôtre, ou le montant débité sur votre carte.',
}
