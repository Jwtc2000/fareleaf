import type { Key } from './es'

/** Portuguese as written in Portugal, with the formal "you" left unsaid. {names} and <marks> stay as they are in the key. */
export const ptPT: Record<Key, string> = {
  'Paste an email': 'Colar um e-mail',
  'Add a receipt from an email': 'Adicionar um recibo de um e-mail',
  'Open the email, select all of its text and copy it.': 'Abra o e-mail, selecione todo o texto e copie-o.',
  'Come back here and paste it into the box.': 'Volte aqui e cole-o na caixa.',
  'Paste the email here': 'Cole o e-mail aqui',
  'Touch and hold here, then tap Paste': 'Mantenha o dedo aqui e toque em Colar',
  'Click here and paste': 'Clique aqui e cole',
  'Read on this device. Pictures in the email are left out.':
    'Lido neste dispositivo. As imagens do e-mail ficam de fora.',
  'Is the receipt attached to the email as a PDF or a photo? Save it to this device, then choose it.':
    'O recibo está anexado ao e-mail em PDF ou fotografia? Guarde-o neste dispositivo e depois escolha-o.',
  'Choose a file': 'Escolher um ficheiro',
  "There's no amount in what you pasted. Copy the whole email and paste it again. If the receipt is attached to it, save the attachment and add that.":
    'Não há nenhum montante no que colou. Copie o e-mail completo e cole-o de novo. Se o recibo estiver anexado, guarde o anexo e adicione-o.',
  "Your mail app didn't hand over the email. Copy its text and paste it here, or save the email first and add the file.":
    'A sua app de correio não entregou o e-mail. Copie o texto e cole-o aqui, ou guarde primeiro o e-mail e adicione o ficheiro.',
  'Wait until these receipts are read, then add more.':
    'Espere que estes recibos sejam lidos e depois adicione mais.',
  'One receipt at a time here. To add several, go back and use Add many.':
    'Aqui só é possível um recibo de cada vez. Para adicionar vários, volte atrás e use Adicionar vários.',
  'Drop to add': 'Largue para adicionar',
  'Details read from the email. Check them below.': 'Dados lidos do e-mail. Verifique-os abaixo.',
  'No amount found in the email. Enter it below.':
    'Não foi encontrado nenhum montante no e-mail. Introduza-o abaixo.',
  "Fareleaf can't open this kind of Outlook file. Open the email, copy all of its text, and paste it instead.":
    'O Fareleaf não consegue abrir este tipo de ficheiro do Outlook. Abra o e-mail, copie todo o texto e cole-o.',
  "Couldn't read that email. Copy its text and paste it instead.":
    'Não foi possível ler esse e-mail. Copie o texto e cole-o.',
  'This email has {n} receipts in it. Go back and use Add many to add them all.':
    'Este e-mail tem {n} recibos. Volte atrás e use Adicionar vários para os adicionar todos.',
  "There's no text in that email. If the receipt is attached to it, save the attachment and add that.":
    'Não há texto nesse e-mail. Se o recibo estiver anexado, guarde o anexo e adicione-o.',
  'Pasted email': 'E-mail colado',
  'Language': 'Idioma',
  'Same as this device': 'O mesmo do dispositivo',
  "Couldn't load that language. Connect to the internet and try again.":
    'Não foi possível carregar este idioma. Ligue-se à Internet e tente novamente.',
  'Stop adding receipts? The ones already read stay in the app.': 'Parar de adicionar recibos? Os que já foram lidos ficam na app.',
  'Discard this expense? Your typed details and photo will be lost.':
    'Descartar esta despesa? Os dados introduzidos e a fotografia serão perdidos.',
  'Undo': 'Anular',
  'Saved to {report}. Ready for the next receipt.': 'Guardado em {report}. Pronto para o próximo recibo.',
  'Removed {n} receipt': '{n} recibo removido',
  'Removed {n} receipts': '{n} recibos removidos',
  'Added to {report}': 'Adicionado a {report}',
  'Open': 'Abrir',
  'Your receipts add up to about {n} MB, which is more than one backup file can hold. Export the reports you no longer need as PDFs, delete them here, and back up again.':
    'Os seus recibos somam cerca de {n} MB, mais do que cabe num ficheiro de cópia de segurança. Exporte em PDF os relatórios de que já não precisa, elimine-os aqui e faça novamente a cópia de segurança.',
  'Backup has two {records} with the same id': 'A cópia de segurança tem dois {records} com o mesmo ID',
  'Backup image #{n} is missing an id': 'A imagem nº {n} da cópia de segurança está sem ID',
  'Backup image "{id}" is missing its image data': 'A imagem "{id}" da cópia de segurança está sem os dados',
  'Backup image "{id}" is not an embedded image data URL': 'A imagem "{id}" da cópia de segurança não é uma imagem incorporada',
  'Backup image "{id}" exceeds the per-image size limit': 'A imagem "{id}" da cópia de segurança excede o tamanho máximo por imagem',
  'That file is larger than any Fareleaf backup can be': 'Esse ficheiro é maior do que qualquer cópia de segurança do Fareleaf',
  'That file is too large for this browser to read, or could not be opened':
    'Esse ficheiro é demasiado grande para este navegador ou não foi possível abri-lo',
  "That file isn't valid JSON, so it isn't a Fareleaf backup":
    'Esse ficheiro não é um JSON válido, por isso não é uma cópia de segurança do Fareleaf',
  'Not a Fareleaf backup file': 'Não é um ficheiro de cópia de segurança do Fareleaf',
  'This backup was made by a newer version of Fareleaf — update the app, then restore it':
    'Esta cópia de segurança foi feita numa versão mais recente do Fareleaf. Atualize a app e depois restaure-a',
  'Backup file is missing its reports list': 'Falta a lista de relatórios no ficheiro de cópia de segurança',
  'Backup file has a malformed expenses list': 'A lista de despesas do ficheiro de cópia de segurança está danificada',
  'Backup file has a malformed images list': 'A lista de imagens do ficheiro de cópia de segurança está danificada',
  'Backup file has more than {most} reports': 'O ficheiro de cópia de segurança tem mais de {most} relatórios',
  'Backup file has more than {most} expenses': 'O ficheiro de cópia de segurança tem mais de {most} despesas',
  'Backup file has too many images': 'O ficheiro de cópia de segurança tem demasiadas imagens',
  'Backup report #{n} is malformed': 'O relatório nº {n} da cópia de segurança está danificado',
  'Backup expense #{n} is malformed': 'A despesa nº {n} da cópia de segurança está danificada',
  'Backup expense #{n} lists more than {most} receipt pages': 'A despesa nº {n} da cópia de segurança tem mais de {most} páginas de recibo',
  'Backup images exceed the total size limit': 'As imagens da cópia de segurança excedem o tamanho total permitido',
  'Backup profile is malformed': 'O perfil da cópia de segurança está danificado',
  'Backup profile has more than {most} project numbers': 'O perfil da cópia de segurança tem mais de {most} números de projeto',
  'Untitled expense': 'Despesa sem título',
  'Backup file created — check it saved': 'Ficheiro de cópia de segurança criado. Verifique se ficou guardado',
  'The backup file is in the downloads on this device. Save a copy somewhere else too, such as iCloud Drive or Google Drive.':
    'O ficheiro de cópia de segurança está nas transferências deste dispositivo. Guarde também uma cópia noutro local, como o iCloud Drive ou o Google Drive.',
  '{list} and {n} more': '{list} e mais {n}',
  "Backup file created, but this browser couldn't read the receipt photo for {titles}, so it isn't in the file. Everything else is. Add the photo again, then back up once more.":
    'O ficheiro de cópia de segurança foi criado, mas este navegador não conseguiu ler a fotografia do recibo de {titles}, por isso não está no ficheiro. Tudo o resto está. Adicione novamente a fotografia e faça outra cópia de segurança.',
  "This device's storage is full, so the rest weren't added. Free up space, then add the rest.":
    'O armazenamento deste dispositivo está cheio, por isso os outros recibos não foram adicionados. Liberte espaço e adicione os restantes.',
  "Couldn't load the part of the app that reads receipts. If you're offline, connect once so it can load, then try again.":
    'Não foi possível carregar a parte da app que lê os recibos. Se está sem Internet, ligue-se uma vez para a carregar e tente novamente.',
  'Receipt': 'Recibo',
  "Couldn't save this one. Try adding it again.": 'Não foi possível guardar este recibo. Tente adicioná-lo novamente.',
  'Something went wrong, so the rest were not added.': 'Algo correu mal, por isso os outros recibos não foram adicionados.',
  'Day and month may be swapped': 'O dia e o mês podem estar trocados',
  'Outside the trip dates': 'Fora das datas da viagem',
  'Date is in the future': 'A data está no futuro',
  'Date is far from the others': 'A data está longe das outras',
  'No date': 'Sem data',
  'No amount': 'Sem montante',
  'No merchant': 'Sem comerciante',
  'Check the amount': 'Verifique o montante',
  'Check the currency': 'Verifique a moeda',
  'Or {date}?': 'Ou {date}?',
  'Possible duplicate': 'Possível duplicado',
  "Couldn't process that photo — try again, or pick a different image.":
    'Não foi possível processar essa fotografia. Tente novamente ou escolha outra imagem.',
  "Couldn't read that PDF — it may be password-protected or corrupted. Try a different file.":
    'Não foi possível ler esse PDF. Pode estar protegido por palavra-passe ou danificado. Experimente outro ficheiro.',
  "Couldn't open the PDF reader. If you're offline, connect once so it can load, then try again. Photos still work.":
    'Não foi possível abrir o leitor de PDF. Se está sem Internet, ligue-se uma vez para o carregar e tente novamente. As fotografias continuam a funcionar.',
  'Working…': 'A processar…',
  'Backup cancelled': 'Cópia de segurança cancelada',
  'Backup failed': 'A cópia de segurança falhou',
  'Something went wrong': 'Algo correu mal',
  'This screen hit an error and could not be shown. Your reports and receipts are still stored on this device. Reloading usually fixes it. If it keeps happening, back up your data first.':
    'Ocorreu um erro e não foi possível mostrar este ecrã. Os seus relatórios e recibos continuam guardados neste dispositivo. Recarregar costuma resolver. Se continuar a acontecer, faça primeiro uma cópia de segurança dos seus dados.',
  'Reload': 'Recarregar',
  'Back up now': 'Fazer cópia agora',
  '<mail>Tell us what happened</mail> by email, so it can be fixed.':
    '<mail>Conte-nos o que aconteceu</mail> por e-mail para podermos corrigir.',
  "Couldn't turn that photo. Try again.": 'Não foi possível rodar a fotografia. Tente novamente.',
  'Enter the amount on the receipt before saving.': 'Introduza o montante do recibo antes de guardar.',
  "The amount can't be negative — enter the total on the receipt.": 'O montante não pode ser negativo. Introduza o total do recibo.',
  'Enter a title or a merchant before saving.': 'Introduza um título ou um comerciante antes de guardar.',
  'Check the amount: {currency} has {n} decimal places at most.': 'Verifique o montante: {currency} tem no máximo {n} casas decimais.',
  'Finish the date, or clear all of it.': 'Complete a data ou apague-a por completo.',
  'Finish the time, or clear all of it.': 'Complete a hora ou apague-a por completo.',
  'Enter the time as hours and minutes, such as 19:05, or leave it blank.':
    'Introduza a hora com horas e minutos, como 19:05, ou deixe em branco.',
  'Enter the personal amount as a plain number, such as 1234.56.': 'Introduza o montante pessoal como um número simples, como 1234.56.',
  'For this refund, the personal amount has to be between {amount} and 0.00.':
    'Neste reembolso, o montante pessoal tem de estar entre {amount} e 0.00.',
  'The personal amount has to be a number, and not less than zero.': 'O montante pessoal tem de ser um número não inferior a zero.',
  "The personal amount can't be more than the expense total of {amount}.":
    'O montante pessoal não pode ser superior ao total da despesa, {amount}.',
  'Check the personal amount: {currency} has {n} decimal places at most.':
    'Verifique o montante pessoal: {currency} tem no máximo {n} casas decimais.',
  'Enter what your card was charged as a plain number, such as 1234.56.':
    'Introduza o montante debitado no cartão como um número simples, como 1234.56.',
  'Enter the amount on the receipt as well as what your card was charged.':
    'Introduza também o montante do recibo, além do montante debitado no cartão.',
  'What your card was charged has to be a number less than zero. Leave it blank to use the exchange rate.':
    'O montante debitado no cartão tem de ser um número inferior a zero. Deixe em branco para usar a taxa de câmbio.',
  'What your card was charged has to be a number more than zero. Leave it blank to use the exchange rate.':
    'O montante debitado no cartão tem de ser um número superior a zero. Deixe em branco para usar a taxa de câmbio.',
  'Check what your card was charged: {currency} has {n} decimal places at most.':
    'Verifique o montante debitado no cartão: {currency} tem no máximo {n} casas decimais.',
  "Couldn't save — this device's storage is full. Free up space, or remove the photo and try again.":
    'Não foi possível guardar: o armazenamento deste dispositivo está cheio. Liberte espaço, ou remova a fotografia e tente novamente.',
  "Couldn't save — something went wrong. Your details are still here; please try again.":
    'Não foi possível guardar: algo correu mal. Os seus dados continuam aqui. Tente novamente.',
  'Deleted "{name}"': '"{name}" eliminada',
  'expense': 'despesa',
  'Back': 'Voltar',
  'Edit expense': 'Editar despesa',
  'New expense': 'Nova despesa',
  'Saving…': 'A guardar…',
  'Save': 'Guardar',
  "Here's the receipt you hadn't saved yet": 'Este é o recibo que ainda não tinha guardado',
  'Receipt, page {n}': 'Recibo, página {n}',
  'Show the receipt full size': 'Mostrar o recibo em tamanho real',
  '{n} pages': '{n} páginas',
  'Split this bill': 'Dividir esta conta',
  'Is there food or anything else on this bill? Split it, and each item becomes its own expense with the same receipt.': 'Há comida ou outra coisa nesta conta? Divida-a e cada item passa a ser uma despesa própria com o mesmo recibo.',
  'Add another item': 'Adicionar outro item',
  'Item {n}': 'Item {n}',
  '{amount} stays on this expense.': '{amount} ficam nesta despesa.',
  '{amount} of this bill is already split into other expenses.': '{amount} desta conta já estão noutras despesas.',
  'This was split off "{name}". If you change or delete it, check the amount there too.': 'Esta despesa foi separada de "{name}". Se a alterar ou eliminar, verifique também o montante daquela.',
  'Enter an amount for each item, more than zero.': 'Introduza um montante superior a zero para cada item.',
  'Enter a date for each item.': 'Introduza uma data para cada item.',
  'The items come to {items}. That has to be less than the whole bill, {amount}.': 'Os itens somam {items}. Tem de ser menos do que a conta inteira, {amount}.',
  'Itemize this expense into the lines below. They add up to its amount.': 'Detalhe esta despesa nas linhas abaixo. Juntas, somam o respetivo montante.',
  'Rotate': 'Rodar',
  'Retake': 'Repetir foto',
  'Replace': 'Substituir',
  'Remove': 'Remover',
  'Scan with camera': 'Digitalizar com a câmara',
  'Choose photo or PDF': 'Escolher fotografia ou PDF',
  'Processing file…': 'A processar o ficheiro…',
  'Getting ready to read receipts. The first time can take a minute…':
    'A preparar a leitura de recibos. A primeira vez pode demorar um minuto…',
  'Reading receipt… {percent}%': 'A ler o recibo… {percent}%',
  'Details read from the PDF. Check them below.': 'Dados lidos do PDF. Verifique e corrija abaixo',
  'Receipt read. Check the details below.': 'Dados reconhecidos. Verifique e corrija abaixo',
  'No amount found. If the photo is sideways, tap Rotate. Otherwise enter the amount below.':
    'Não foi encontrado nenhum montante. Se a fotografia está de lado, toque em Rodar. Caso contrário, introduza o montante abaixo.',
  'No amount found. Check that the photo is upright and in focus, or enter the amount below.':
    'Não foi encontrado nenhum montante. Verifique se a fotografia está direita e focada, ou introduza o montante abaixo.',
  "Couldn't read the receipt. If the photo is sideways, tap Rotate. Otherwise enter the details below.":
    'Não foi possível ler o recibo. Se a fotografia está de lado, toque em Rodar. Caso contrário, introduza os dados abaixo.',
  "Couldn't read the receipt. Enter the details below.": 'Não foi possível ler o recibo. Introduza os dados à mão',
  "The part of the app that reads receipts hasn't downloaded yet. Connect to the internet and try again, or enter the details below.":
    'A parte da app que lê os recibos ainda não foi transferida. Ligue-se à Internet e tente novamente, ou introduza os dados abaixo.',
  'Try again': 'Tentar novamente',
  'Report': 'Relatório',
  'New report': 'Novo relatório',
  'Amount': 'Montante',
  'Mileage': 'Quilometragem',
  'Add a receipt instead': 'Adicionar antes um recibo',
  'Distance': 'Distância',
  'Measured in': 'Medida em',
  'Miles': 'Milhas',
  'Kilometers': 'Quilómetros',
  'Rate per mile': 'Valor por milha',
  'Rate per kilometer': 'Valor por quilómetro',
  'The rate your company pays.': 'O valor que a sua empresa paga.',
  'Enter the distance as a number more than zero, with {n} decimal places at most.':
    'Introduza a distância como um número superior a zero, com {n} casas decimais no máximo.',
  'Enter the rate as a number more than zero, with {n} decimal places at most.':
    'Introduza o valor por unidade como um número superior a zero, com {n} casas decimais no máximo.',
  'Enter a title before saving, such as where you drove.':
    'Introduza um título antes de guardar, como o trajeto que fez.',
  'e.g. Home to the airport': 'p. ex. De casa ao aeroporto',
  'Currency': 'Moeda',
  'Recent currencies': 'Moedas recentes',
  "Couldn't tell the currency from this receipt. Check that it's right.":
    'Não foi possível identificar a moeda deste recibo. Verifique se está correta.',
  'Card charge in {currency} (optional)': 'Montante debitado no cartão em {currency} (opcional)',
  'From your card statement': 'Do extrato do cartão',
  "Used for this expense instead of the report's exchange rate.": 'Usado nesta despesa em vez da taxa de câmbio do relatório.',
  'Date': 'Data',
  'Time (optional)': 'Hora (opcional)',
  'The day and month could be either way round. Which is it?': 'O dia e o mês podem estar trocados. Qual é a data correta?',
  'Merchant': 'Comerciante',
  "e.g. Joe's Diner": 'ex.: Pastelaria Central',
  'Category': 'Categoria',
  'Title': 'Título',
  'e.g. Team lunch': 'ex.: Almoço da equipa',
  'More details': 'Mais detalhes',
  'Personal amount (you repay)': 'Montante pessoal (a devolver)',
  'Notes': 'Notas',
  'Optional details for the report': 'Detalhes opcionais para o relatório',
  'Save expense': 'Guardar despesa',
  'Save and scan next': 'Guardar e digitalizar o próximo',
  'Delete expense': 'Eliminar despesa',
  'Receipt, full size': 'Recibo em tamanho real',
  'Close': 'Fechar',
  'Receipts Express is now Fareleaf': 'O Receipts Express agora é Fareleaf',
  'The terms have changed': 'Os termos mudaram',
  'The privacy policy has changed': 'A política de privacidade mudou',
  'Before you start': 'Antes de começar',
  'Your reports and receipts are all still here. An old icon on your Home Screen still works, so there is no need to replace it. If you do, back up first: deleting the icon can delete its receipts.':
    'Os seus relatórios e recibos continuam todos aqui. Um ícone antigo no ecrã principal ainda funciona, por isso não é preciso trocá-lo. Se o trocar, faça primeiro uma cópia de segurança: eliminar o ícone pode eliminar os recibos que contém.',
  '<b>New in the terms:</b> nobody may sell this app or a paid copy of it. Using it stays free, at work too.':
    '<b>Novidade nos termos:</b> ninguém pode vender esta app nem uma cópia paga dela. A utilização continua gratuita, no trabalho também.',
  "<b>New in the privacy policy:</b> it now says that the app's web host shows the author figures about visits, including IP addresses. They never include your receipts.":
    '<b>Novidade na política de privacidade:</b> agora diz que o serviço que aloja a app mostra a quem a criou dados sobre as visitas, incluindo endereços IP. Nunca incluem os seus recibos.',
  'Fareleaf keeps every receipt and report on your own device. There are no accounts, and nothing you scan is sent to anyone.':
    'O Fareleaf guarda todos os recibos e relatórios no seu próprio dispositivo. Não há contas, e nada do que digitaliza é enviado a ninguém.',
  'It is a free, independent personal project, provided as is — not a system of record. A browser can clear saved data, so export reports and save backups as you go.':
    'É um projeto pessoal gratuito e independente, fornecido tal como está, e não é um arquivo oficial. O navegador pode apagar dados guardados, por isso exporte relatórios e faça cópias de segurança regularmente.',
  'By tapping <b>I Agree</b>, you agree to the <terms>Terms of Use</terms> and the <privacy>Privacy Policy</privacy>. If you scan a receipt from a pharmacy or a medical provider, the <health>Consumer Health Data Privacy Policy</health> covers it.':
    'Ao tocar em <b>Concordo</b>, aceita os <terms>Termos de Utilização</terms> e a <privacy>Política de Privacidade</privacy> (em inglês). Se digitalizar um recibo de uma farmácia ou de um serviço médico, aplica-se a <health>Política de Privacidade de Dados de Saúde</health>.',
  'I Agree': 'Concordo',
  'Save a backup without agreeing': 'Fazer cópia sem concordar',
  'Something went wrong saving your data — your last change may not have been saved. The usual cause is this browser running out of storage room. Back up your receipts now, free up space on your device, then reopen the expense and check the change is there.':
    'Algo correu mal ao guardar os seus dados e a última alteração pode não ter ficado guardada. A causa mais comum é o navegador ficar sem espaço. Faça agora uma cópia de segurança dos recibos, liberte espaço no dispositivo, depois abra novamente a despesa e verifique se a alteração lá está.',
  'Something went wrong — your last action may not have finished. Reopen what you were working on and check it, and reload the app if this keeps happening.':
    'Algo correu mal e a sua última ação pode não ter terminado. Abra novamente o que estava a fazer e verifique, e recarregue a app se isto continuar a acontecer.',
  'Dismiss': 'Fechar',
  'Add receipts': 'Adicionar recibos',
  'Reading receipt {at} of {total}…': 'A ler o recibo {at} de {total}…',
  'Receipts read': 'Recibos lidos',
  "Keep the app open. Receipts are read on this device, and each one is saved as soon as it's read.":
    'Mantenha a app aberta. Os recibos são lidos neste dispositivo, e cada um é guardado assim que é lido.',
  'Stop': 'Parar',
  '{n} receipt added': '{n} recibo adicionado',
  '{n} receipts added': '{n} recibos adicionados',
  'No receipts added': 'Nenhum recibo adicionado',
  'Filed by the date on each receipt. Amounts are in {currencies}. Check them against the receipts before you export.':
    'Organizados pela data de cada recibo. Os montantes estão em {currencies}. Compare-os com os recibos antes de exportar.',
  '{a} and {b}': '{a} e {b}',
  'Open {report}': 'Abrir {report}',
  'Add the other {n}': 'Adicionar os outros {n}',
  'Try again ({n} receipt)': 'Tentar novamente ({n} recibo)',
  'Try again ({n} receipts)': 'Tentar novamente ({n} recibos)',
  'To check': 'A verificar',
  'Tap one to compare it with its photo.': 'Toque num para o comparar com a fotografia.',
  'Not added': 'Não adicionados',
  'File {n}': 'Ficheiro {n}',
  'Skipped, already in the app': 'Ignorados, já estão na app',
  'These are the same pictures as receipts you already have.': 'São as mesmas imagens de recibos que já tem.',
  'Everything else': 'Tudo o resto',
  'Added': 'Adicionados',
  'Remove it again': 'Remover este recibo',
  'Remove all {n} again': 'Remover todos os {n}',
  'Project number': 'Número do projeto',
  'Default — {project}': 'Predefinido: {project}',
  'No project number': 'Sem número de projeto',
  'Filed {date}': 'Entregue a {date}',
  'Changed since export': 'Alterado desde a exportação',
  'Exported {date}': 'Exportado a {date}',
  'Not exported · ended yesterday': 'Não exportado · terminou ontem',
  'Not exported · ended {n} days ago': 'Não exportado · terminou há {n} dias',
  'Brought back {n} expense, in a new report called "{report}".': '{n} despesa recuperada, num novo relatório chamado "{report}".',
  'Brought back {n} expenses, in a new report called "{report}".': '{n} despesas recuperadas, num novo relatório chamado "{report}".',
  'It has lost a receipt photo that is no longer on this device: {titles}. Photograph that receipt again if you can.':
    'Perdeu a fotografia de um recibo que já não está neste dispositivo: {titles}. Se puder, fotografe novamente esse recibo.',
  '{n} of them has lost a receipt photo that is no longer on this device: {titles}. Photograph that receipt again if you can.':
    '{n} delas perdeu a fotografia de um recibo que já não está neste dispositivo: {titles}. Se puder, fotografe novamente esse recibo.',
  '{n} of them have lost a receipt photo that is no longer on this device: {titles}. Photograph those receipts again if you can.':
    '{n} delas perderam a fotografia de um recibo que já não está neste dispositivo: {titles}. Se puder, fotografe novamente esses recibos.',
  'Discard this receipt? Its details and photo will be lost.': 'Descartar este recibo? Os dados e a fotografia serão perdidos.',
  'Backup failed — try again': 'A cópia de segurança falhou. Tente novamente',
  "Couldn't bring them back. Nothing was changed. Try again.": 'Não foi possível recuperá-las. Nada foi alterado. Tente novamente.',
  "Couldn't restore: {reason}": 'Não foi possível restaurar: {reason}',
  "Couldn't read that file — is it a Fareleaf backup?": 'Não foi possível ler esse ficheiro. É uma cópia de segurança do Fareleaf?',
  'Restore cancelled — nothing was changed': 'Restauro cancelado. Nada foi alterado',
  'Restored {reports}, {expenses}': 'Restaurados: {reports}, {expenses}',
  '{n} report': '{n} relatório',
  '{n} reports': '{n} relatórios',
  '{n} expense': '{n} despesa',
  '{n} expenses': '{n} despesas',
  '{restored} from a damaged file.': '{restored}, de um ficheiro danificado.',
  "The profile in the backup couldn't be saved either, so this device's own is unchanged.":
    'Também não foi possível guardar o perfil da cópia de segurança, por isso o deste dispositivo não mudou.',
  "{restored} — but the profile in the backup couldn't be saved, so this device's own is unchanged":
    '{restored}. Mas não foi possível guardar o perfil da cópia de segurança, por isso o deste dispositivo não mudou',
  "Couldn't restore: this device's storage is full. Nothing was changed. Free up space, then restore again.":
    'Não foi possível restaurar: o armazenamento deste dispositivo está cheio. Nada foi alterado. Liberte espaço e restaure novamente.',
  "Couldn't restore: this looks like a private window, and Safari doesn't keep photos in one. Nothing was changed. Open Fareleaf in a normal window and restore there.":
    'Não foi possível restaurar: esta parece ser uma janela privada, e o Safari não guarda fotografias nela. Nada foi alterado. Abra o Fareleaf numa janela normal e restaure lá.',
  "Couldn't restore — try again": 'Não foi possível restaurar. Tente novamente',
  'Time for a weekly backup?': 'Fazer a cópia de segurança semanal?',
  'Backup': 'Cópia de segurança',
  '{n} expense added since your last backup on {date}.': '{n} despesa adicionada desde a última cópia de segurança, a {date}.',
  '{n} expenses added since your last backup on {date}.': '{n} despesas adicionadas desde a última cópia de segurança, a {date}.',
  'No backup yet.': 'Ainda não há nenhuma cópia de segurança.',
  'Save the backup file to iCloud Drive or Google Drive, and you still have your receipts if you lose or change this device.':
    'Guarde o ficheiro de cópia de segurança no iCloud Drive ou no Google Drive e continuará a ter os seus recibos se perder ou trocar este dispositivo.',
  'Last backup {date}': 'Última cópia de segurança a {date}',
  'Backs up all reports and receipt photos to a file. New device? Tap Restore and choose that file.':
    'Guarda todos os relatórios e fotografias de recibos num ficheiro. Dispositivo novo? Toque em Restaurar e escolha esse ficheiro.',
  'Save a copy elsewhere': 'Guardar uma cópia noutro local',
  'Not now': 'Agora não',
  'Restore': 'Restaurar',
  'Close search': 'Fechar pesquisa',
  'Search expenses': 'Procurar despesas',
  'Menu': 'Menu',
  'Search all expenses': 'Procurar em todas as despesas',
  'Search all expenses by title, merchant, or amount…': 'Procurar em todas as despesas por título, comerciante ou montante…',
  'Clear search': 'Limpar pesquisa',
  'Close menu': 'Fechar menu',
  'Profile': 'Perfil',
  "Optional — fill in what applies and it'll appear on the summary page of your PDF exports.":
    'Opcional. O que preencher aparece na página de resumo dos PDF exportados.',
  'Name': 'Nome',
  'Employee ID': 'N.º de funcionário',
  'Cost Center': 'Centro de custo',
  'Cost center': 'Centro de custo',
  'Project numbers': 'Números de projeto',
  "Save the projects you charge to, then pick one per report — each report's PDF prints its own project number.":
    'Guarde os projetos a que imputa despesas e escolha um por relatório. O PDF de cada relatório mostra o número do seu próprio projeto.',
  'Default': 'Predefinido',
  'Make default': 'Predefinir',
  'Remove project {project}': 'Remover o projeto {project}',
  'Project number to add': 'Número de projeto a adicionar',
  'Add': 'Adicionar',
  "New reports start on the default and can be switched from the report's own menu.":
    'Os novos relatórios começam com o predefinido. Pode mudá-lo no menu de cada relatório.',
  "Changes the app's screens. Exported PDFs and CSVs have their own language, picked when you export a report. Receipts are read as before.":
    'Muda os ecrãs da app. Os PDF e CSV exportados têm o seu próprio idioma, escolhido ao exportar um relatório. Os recibos são lidos como antes.',
  'Appearance': 'Aspeto',
  'Light or dark': 'Claro ou escuro',
  'Automatic': 'Automático',
  'Light': 'Claro',
  'Dark': 'Escuro',
  'Automatic goes by your device\'s own setting. Exported PDFs always have white pages.': '"Automático" segue a definição do seu dispositivo. Os PDF exportados têm sempre páginas brancas.',
  'PDF logo': 'Logótipo do PDF',
  'Your logo': 'O seu logótipo',
  'None': 'Nenhum',
  'Add your logo': 'Adicionar o seu logótipo',
  'Choose another': 'Escolher outro',
  "This picture couldn't be used. Try a PNG or JPEG.": 'Não foi possível usar esta imagem. Experimente um PNG ou JPEG.',
  'Printed in place of the Fareleaf logo, in every theme. It stays on this device and goes into your backups.': 'Impresso em vez do logótipo do Fareleaf, em todos os temas. Fica neste dispositivo e é incluído nas suas cópias de segurança.',
  'PDF theme': 'Tema do PDF',
  'Sets the look of the PDFs you export. Plain has no Fareleaf logo.': 'Define o aspeto dos PDF que exporta. Simples não tem o logótipo do Fareleaf.',
  'Forest': 'Floresta',
  'Ocean': 'Oceano',
  'Autumn': 'Outono',
  'Blossom': 'Flor de cerejeira',
  'Lavender': 'Lavanda',
  'Plain': 'Simples',
  'Holiday decorations': 'Decoração festiva',
  "Lights, snow and a greeting on the app's screens from November 15 to January 6. Exported PDFs never show them.":
    'Luzes, neve e uma saudação nos ecrãs da app de 15 de novembro a 6 de janeiro. Nunca aparecem nos PDF exportados.',
  'Feedback': 'Comentários',
  'Something not working, or missing?': 'Há algo que não funciona ou que falta?',
  'Send feedback': 'Enviar comentários',
  "Opens an email in your mail app, with the app's version in the subject. Leave out receipts you don't want to share.":
    'Abre um e-mail na sua app de correio, com a versão da app no assunto. Não inclua recibos que não queira partilhar.',
  'About': 'Acerca de',
  'Fareleaf scans your receipts with on-device OCR, organizes them into expense reports, and exports polished PDFs.':
    'O Fareleaf digitaliza os seus recibos com reconhecimento de texto no próprio dispositivo, organiza-os em relatórios de despesas e exporta PDF cuidados.',
  'Everything stays on your device — receipts and reports are stored locally and are never uploaded anywhere. Use the Backup card on the home screen to keep an off-device copy.':
    'Tudo fica no seu dispositivo: os recibos e relatórios são guardados localmente e nunca são enviados para lado nenhum. Use o cartão Cópia de segurança no ecrã inicial para guardar uma cópia fora do dispositivo.',
  "There is no copy on a server, so back up now and then. Clearing this site's data, deleting the app or changing devices can leave you without your receipts. A browser can also clear saved data to free up space or, in a Safari tab, after about a week without a visit.":
    'Não há cópia num servidor, por isso faça uma cópia de segurança de vez em quando. Limpar os dados deste site, eliminar a app ou trocar de dispositivo pode fazer com que perca os recibos. O navegador também pode apagar dados guardados para libertar espaço ou, num separador do Safari, depois de cerca de uma semana sem visitas.',
  'Privacy Policy': 'Política de Privacidade (em inglês)',
  'Terms of Use': 'Termos de Utilização (em inglês)',
  'Consumer Health Data Privacy Policy': 'Política de Privacidade de Dados de Saúde (em inglês)',
  'Free, with no ads. The code is public, so anyone can check what the app does.':
    'Gratuita e sem anúncios. O código é público, por isso qualquer pessoa pode verificar o que a app faz.',
  'View the source code': 'Ver o código-fonte',
  'Fareleaf was called Receipts Express before version 1.27.0.': 'O Fareleaf chamava-se Receipts Express antes da versão 1.27.0.',
  'Version {version}': 'Versão {version}',
  'Exported PDFs are your responsibility once saved or shared outside this app.':
    'Os PDF exportados são da sua responsabilidade depois de guardados ou partilhados fora desta app.',
  'Unsaved receipt': 'Recibo não guardado',
  '{receipt} was still open when the app closed.': '{receipt} ainda estava aberto quando a app foi fechada.',
  'A receipt': 'Um recibo',
  'Continue': 'Continuar',
  'Discard': 'Descartar',
  'No matches': 'Nenhum resultado',
  'Try a different title, merchant, or amount.': 'Experimente outro título, comerciante ou montante.',
  'Unknown report': 'Relatório desconhecido',
  'Loading…': 'A carregar…',
  'No reports yet': 'Ainda não há relatórios',
  'Scan a receipt and it starts a report for you. Already have photos of them? Tap Add many and choose them all at once.':
    'Digitalize um recibo e a app cria um relatório. Já tem as fotografias? Toque em Adicionar vários e escolha-as todas de uma vez.',
  'Install Fareleaf first': 'Instale primeiro o Fareleaf',
  "Add Fareleaf to your Home Screen before your first receipt. Receipts you scan in Safari don't move over by themselves.":
    'Adicione o Fareleaf ao ecrã principal antes do primeiro recibo. Os recibos digitalizados no Safari não passam para lá sozinhos.',
  "Open Safari's menu beside the address, then tap Share.": 'Abra o menu do Safari ao lado do endereço e toque em Partilhar.',
  'Tap Add to Home Screen. It may be under View More.':
    'Toque em Adicionar ao ecrã principal. A opção pode estar mais abaixo, na lista completa.',
  'Open Fareleaf from its new icon.': 'Abra o Fareleaf a partir do novo ícone.',
  'Reports': 'Relatórios',
  'Filed': 'Entregues',
  '{n} hidden expense found': '{n} despesa oculta encontrada',
  '{n} hidden expenses found': '{n} despesas ocultas encontradas',
  'Hidden expenses': 'Despesas ocultas',
  "It was saved into a report that had been deleted in another tab, so the app couldn't show it. Bring it back in a new report, then keep or delete it there.":
    'Foi guardada num relatório que tinha sido eliminado noutro separador, por isso a app não a conseguia mostrar. Recupere-a num novo relatório e depois mantenha-a ou elimine-a lá.',
  "They were saved into a report that had been deleted in another tab, so the app couldn't show them. Bring them back in a new report, then keep or delete them there.":
    'Foram guardadas num relatório que tinha sido eliminado noutro separador, por isso a app não as conseguia mostrar. Recupere-as num novo relatório e depois mantenha-as ou elimine-as lá.',
  'Bring it back': 'Recuperar',
  'Bring them back': 'Recuperar',
  'OK': 'OK',
  'Report name': 'Nome do relatório',
  'Report name — e.g. NYC Trip July': 'Nome do relatório, ex.: Porto em julho',
  'Trip dates and meal allowance are optional. With no dates, the report uses the dates on its receipts.':
    'As datas da viagem e o subsídio de refeição são opcionais. Sem datas, o relatório usa as dos recibos.',
  'Trip start': 'Início da viagem',
  'Trip end': 'Fim da viagem',
  'Daily meal allowance': 'Subsídio de refeição diário',
  'Allowance currency': 'Moeda do subsídio',
  'First day meals': 'Refeições do primeiro dia',
  'Last day meals': 'Refeições do último dia',
  'Breakfast amount': 'Montante do pequeno-almoço',
  'Lunch amount': 'Montante do almoço',
  'Dinner amount': 'Montante do jantar',
  "Uncheck a meal your company doesn't pay for on that day of the trip. A third of the daily allowance comes off, or the amount you enter for that meal. This goes by the trip dates you enter.":
    'Desmarque uma refeição que a sua empresa não paga nesse dia da viagem. É descontado um terço do subsídio diário, ou o montante que indicar para essa refeição. Contam as datas da viagem indicadas.',
  'Cancel': 'Cancelar',
  'Create': 'Criar',
  'Scan receipt': 'Digitalizar recibo',
  'Add many': 'Adicionar vários',
  'Finish the trip date, or clear all of it.': 'Complete a data da viagem ou apague-a por completo.',
  'Close the menu and keep the trip dates already saved?': 'Fechar o menu e manter as datas da viagem já guardadas?',
  "One of the fields has something in it that can't be read.": 'Um dos campos tem algo que não é possível ler.',
  'Close the menu and keep what was already saved?': 'Fechar o menu e manter o que já estava guardado?',
  "Couldn't create the {file} — please try again.": 'Não foi possível criar o ficheiro {file}. Tente novamente.',
  'Meals {amount}/day': 'Refeições {amount}/dia',
  'Back to reports': 'Voltar aos relatórios',
  'Exporting PDF…': 'A exportar PDF…',
  'Exporting CSV…': 'A exportar CSV…',
  'Export': 'Exportar',
  'Before you export': 'Antes de exportar',
  'Every expense has a date and an amount, and every one but mileage has a receipt.':
    'Todas as despesas têm data e montante e, exceto as de quilometragem, recibo.',
  'Every expense has a date, an amount and a receipt.': 'Todas as despesas têm data, montante e recibo.',
  'Export as PDF': 'Exportar como PDF',
  'Export as CSV': 'Exportar como CSV',
  'PDF and CSV language': 'Idioma do PDF e do CSV',
  'Personal Amount': 'Montante pessoal',
  'Personal Amount in {currency}': 'Montante pessoal em {currency}',
  'Expense Report': 'Relatório de despesas',
  '{start} to {end}': '{start} a {end}',
  'Expenses': 'Despesas',
  'Prepared': 'Preparado em',
  'Business total': 'Total a cargo da empresa',
  'Expense': 'Despesa',
  'Personal': 'Pessoal',
  'In {currency}': 'Em {currency}',
  'No rate': 'Sem taxa',
  'Total spent': 'Total gasto',
  'Total spent in US dollars': 'Total gasto em dólares americanos',
  'Less personal charges, paid by the employee': 'Menos despesas pessoais, pagas pelo colaborador',
  'In US dollars without {currencies}: {amount}': 'Em dólares americanos, sem {currencies}: {amount}',
  'No exchange rate set for {currencies}, so the total is given in each currency.':
    'Não há taxa de câmbio para {currencies}, por isso o total é indicado em cada moeda.',
  'Exchange rates entered by the employee: {rates}': 'Taxas de câmbio introduzidas pelo colaborador: {rates}',
  'US dollar amount charged to the card, entered by the employee: expense {numbers}':
    'Montante em dólares americanos debitado no cartão, introduzido pelo colaborador: despesa {numbers}',
  'US dollar amount charged to the card, entered by the employee: expenses {numbers}':
    'Montante em dólares americanos debitado no cartão, introduzido pelo colaborador: despesas {numbers}',
  'page {page} of {total}': 'página {page} de {total}',
  'Page {page} of {total}': 'Página {page} de {total}',
  "This receipt's photo could not be read": 'Não foi possível ler a fotografia deste recibo',
  'No receipt image': 'Sem imagem do recibo',
  '{amount} charged to card': '{amount} debitados no cartão',
  '{amount} personal': '{amount} pessoais',
  'Receipt with expense {n}': 'Recibo na despesa {n}',
  'The receipt is with expense {n}': 'O recibo está na despesa {n}',
  'This receipt also covers expense {expenses}': 'Este recibo também cobre a despesa {expenses}',
  'This receipt also covers expenses {expenses}': 'Este recibo também cobre as despesas {expenses}',
  'Report Name': 'Nome do relatório',
  'Exchange Rate to {currency}': 'Taxa de câmbio para {currency}',
  'Distance Unit': 'Unidade de distância',
  'Rate per Unit': 'Tarifa por unidade',
  'Total spent in {currency}': 'Total gasto em {currency}',
  'In {currency} without {currencies}: {amount}': 'Em {currency}, sem {currencies}: {amount}',
  '{currency} amount charged to the card, entered by the employee: expense {numbers}':
    'Montante em {currency} debitado no cartão, introduzido pelo colaborador: despesa {numbers}',
  '{currency} amount charged to the card, entered by the employee: expenses {numbers}':
    'Montante em {currency} debitado no cartão, introduzido pelo colaborador: despesas {numbers}',
  'Copy to expense system': 'Copiar para o sistema de despesas',
  'Tap a line to copy it, then paste it into Oracle or whichever system you use.':
    'Toque numa linha para a copiar e cole-a no Oracle ou no sistema que utiliza.',
  'There are no expenses to copy in this report.': 'Não há despesas para copiar neste relatório.',
  'Every expense is entered. Attach the PDF, then mark the report filed in its menu.':
    'Todas as despesas foram introduzidas. Anexe o PDF e marque o relatório como entregue no respetivo menu.',
  'Expense {at} of {total}': 'Despesa {at} de {total}',
  'Entered': 'Introduzida',
  'Changed since you entered it': 'Alterada depois de introduzida',
  '{n} expense left to enter': 'Falta introduzir {n} despesa',
  '{n} expenses left to enter': 'Falta introduzir {n} despesas',
  'Expense type': 'Tipo de despesa',
  'Amount in {currency}': 'Montante em {currency}',
  'Description': 'Descrição',
  'Copied': 'Copiado',
  "Couldn't copy. Type it in instead.": 'Não foi possível copiar. Escreva à mão.',
  "Couldn't save that. Please try again.": 'Não foi possível guardar. Tente novamente.',
  'Your personal part, {amount}, is left out.': 'A sua parte pessoal, {amount}, não está incluída.',
  'Previous': 'Anterior',
  'Next': 'Seguinte',
  'Mark entered': 'Marcar como introduzida',
  'Not entered yet': 'Ainda não introduzida',
  'Typing on another computer? Send yourself the list and copy from there.':
    'Vai escrever noutro computador? Envie a lista a si próprio e copie a partir daí.',
  'Send the list': 'Enviar a lista',
  'List copied. Paste it into an email or a note.': 'Lista copiada. Cole-a num e-mail ou numa nota.',
  "Couldn't copy the list. Export the report as a PDF instead.":
    'Não foi possível copiar a lista. Exporte antes o relatório em PDF.',
  'Match your expense system': 'Adaptar ao seu sistema de despesas',
  'Type each name as its list of expense types has it. They are kept for every report.':
    'Escreva cada nome tal como aparece na respetiva lista de tipos de despesa. Ficam guardados para todos os relatórios.',
  'How it writes dates': 'Como escreve as datas',
  '{n} expense is all personal, so it is not listed here.':
    '{n} despesa é totalmente pessoal, por isso não aparece aqui.',
  '{n} expenses are all personal, so they are not listed here.':
    '{n} despesas são totalmente pessoais, por isso não aparecem aqui.',
  'Report settings': 'Definições do relatório',
  'Printed on reports': 'Impresso nos relatórios',
  'App': 'App',
  'Help': 'Ajuda',
  'On': 'Sim',
  'Off': 'Não',
  'Trip': 'Viagem',
  'Money': 'Dinheiro',
  'Missing: {currencies}': 'Falta: {currencies}',
  'Not filed': 'Não entregue',
  'First and last day': 'Primeiro e último dia',
  'Add trip dates and meal allowance': 'Adicionar datas da viagem e subsídio de refeição',
  'Exchange rates': 'Taxas de câmbio',
  'Home currency': 'Moeda principal',
  "The currency of this report's totals, here and in the PDF and CSV. Each home currency has its own exchange rates and card charges, which are kept if you change it.":
    'A moeda dos totais deste relatório, aqui, no PDF e no CSV. Cada moeda principal tem as suas próprias taxas de câmbio e montantes debitados no cartão, que ficam guardados se a mudar.',
  'New reports give their totals in this currency. To change a report you already have, use its own menu.':
    'Os novos relatórios apresentam os totais nesta moeda. Para alterar um relatório que já tem, use o menu desse relatório.',
  'Excludes {currencies}: no rate set': 'sem {currencies}: nenhuma taxa definida',
  'e.g. 1.08': 'ex.: 1.08',
  'Trip dates': 'Datas da viagem',
  "Sets Day 1 for this report's timeline and PDF. Left blank, the report uses the dates on its receipts.":
    'Define o Dia 1 na cronologia e no PDF deste relatório. Se ficar em branco, o relatório usa as datas dos recibos.',
  'Not set': 'Não definido',
  'Project Number': 'Número do projeto',
  "Which project this report is charged to — it's printed on the PDF summary page.":
    'O projeto a que este relatório é imputado. Aparece na página de resumo do PDF.',
  'A number you add here is saved for your other reports too.': 'O número que adicionar aqui fica guardado também para os seus outros relatórios.',
  'Charge to': 'Imputar a',
  'Status': 'Estado',
  'Last exported {when}.': 'Última exportação: {when}.',
  'The report has changed since, so export it again to include that.':
    'O relatório mudou desde então. Exporte-o novamente para incluir as alterações.',
  'Not exported yet.': 'Ainda não exportado.',
  "Mark the report filed once it's in your expense system. Filed reports move to the bottom of the home screen.":
    'Marque o relatório como entregue quando estiver no seu sistema de despesas. Os relatórios entregues vão para o fim do ecrã inicial.',
  'Delete': 'Eliminar',
  "Removes this report with all its expenses and receipts. You can undo it for a few seconds afterwards; after that it's gone unless you have a backup.":
    'Remove este relatório com todas as despesas e recibos. Pode anular durante alguns segundos; depois disso, só com uma cópia de segurança.',
  'Delete report': 'Eliminar relatório',
  'Search expenses in this report': 'Procurar despesas neste relatório',
  'Search title, merchant, or amount…': 'Procurar título, comerciante ou montante…',
  '(rename)': '(renomear)',
  '{shown} of {n} match': '{shown} de {n} resultado',
  '{shown} of {n} matches': '{shown} de {n} resultados',
  '{home} total needs a rate for {currencies}': 'O total em {home} precisa da taxa de {currencies}',
  '{amount} in {currency}': '{amount} em {currency}',
  'Personal charges to repay: <b>{amount}</b>': 'Despesas pessoais a devolver: <b>{amount}</b>',
  'No expenses yet': 'Ainda não há despesas',
  'Scan your first receipt, or tap Add many to choose photos you already have.':
    'Digitalize o seu primeiro recibo ou toque em Adicionar vários para escolher fotografias que já tem.',
  'Add a date so it lands on the right day': 'Adicione uma data para ficar no dia certo',
  '{amount} charged': '{amount} debitados',
  'Add expense': 'Adicionar despesa',
  'Taken {when}': 'Feita a {when}',
  'No export date recorded': 'Sem data de exportação registada',
  'This file is damaged. {records} can be brought back from it.': 'Este ficheiro está danificado. É possível recuperar {records}.',
  'It holds {records}.': 'Contém {records}.',
  "{n} record already on this device will be replaced by the copy in the backup, even where this device's copy is newer. That can't be undone.":
    '{n} registo que já está neste dispositivo será substituído pelo da cópia de segurança, mesmo que o deste dispositivo seja mais recente. Não é possível anular.',
  "{n} records already on this device will be replaced by the copy in the backup, even where this device's copy is newer. That can't be undone.":
    '{n} registos que já estão neste dispositivo serão substituídos pelos da cópia de segurança, mesmo que os deste dispositivo sejam mais recentes. Não é possível anular.',
  'No report or expense already on this device will be replaced.':
    'Nenhum relatório ou despesa que já está neste dispositivo será substituído.',
  "{n} receipt page the expenses refer to is not in this file, or can't be read, so it will be missing after the restore.":
    '{n} página de recibo referida nas despesas não está neste ficheiro ou não pode ser lida, por isso vai faltar depois do restauro.',
  "{n} receipt pages the expenses refer to are not in this file, or can't be read, so they will be missing after the restore.":
    '{n} páginas de recibo referidas nas despesas não estão neste ficheiro ou não podem ser lidas, por isso vão faltar depois do restauro.',
  '{n} receipt page the expenses refer to is not in this file, so it will be missing after the restore.':
    '{n} página de recibo referida nas despesas não está neste ficheiro, por isso vai faltar depois do restauro.',
  '{n} receipt pages the expenses refer to are not in this file, so they will be missing after the restore.':
    '{n} páginas de recibo referidas nas despesas não estão neste ficheiro, por isso vão faltar depois do restauro.',
  "{n} expense in this file belongs to a report the file doesn't have, so it will be left out. The app had no way to show it.":
    '{n} despesa deste ficheiro pertence a um relatório que não está nele, por isso fica de fora. A app não a podia mostrar.',
  "{n} expenses in this file belong to a report the file doesn't have, so they will be left out. The app had no way to show them.":
    '{n} despesas deste ficheiro pertencem a um relatório que não está nele, por isso ficam de fora. A app não as podia mostrar.',
  "{n} expense has an amount this file couldn't hold, so it will be restored as 0. Check it after the restore.":
    '{n} despesa tem um montante que este ficheiro não conseguiu guardar, por isso será restaurada com 0. Verifique-a depois do restauro.',
  "{n} expenses have amounts this file couldn't hold, so they will be restored as 0. Check them after the restore.":
    '{n} despesas têm montantes que este ficheiro não conseguiu guardar, por isso serão restauradas com 0. Verifique-as depois do restauro.',
  "{n} report has a daily meal allowance this file couldn't hold, so it will be restored with none. Set it again in the report menu.":
    '{n} relatório tem um subsídio de refeição que este ficheiro não conseguiu guardar, por isso será restaurado sem ele. Defina-o novamente no menu do relatório.',
  "{n} reports have daily meal allowances this file couldn't hold, so they will be restored with none. Set them again in the report menu.":
    '{n} relatórios têm subsídios de refeição que este ficheiro não conseguiu guardar, por isso serão restaurados sem eles. Defina-os novamente no menu de cada relatório.',
  'The name, employee ID, cost center and project numbers saved on this device will be replaced by the ones in the backup.':
    'O nome, o número de funcionário, o centro de custo e os números de projeto guardados neste dispositivo serão substituídos pelos da cópia de segurança.',
  'The file stops partway through its reports, so any other reports, and expenses and photos, are lost.':
    'O ficheiro para a meio dos relatórios, por isso perderam-se os restantes relatórios, as despesas e as fotografias.',
  'The file stops partway through its expenses. Any after that point are lost, and there is no way to tell how many. So are the photos, which come after them.':
    'O ficheiro para a meio das despesas. As que vinham depois perderam-se, e não há forma de saber quantas eram. As fotografias, que vêm a seguir, também.',
  'The file stops partway through its photos. The reports and expenses come before the photos, so the cut lost none of those.':
    'O ficheiro para a meio das fotografias. Os relatórios e as despesas vêm antes das fotografias, por isso nenhum se perdeu.',
  "At least {records} in the file can't be read and will be left out.":
    'Pelo menos {records} do ficheiro não podem ser lidos e ficam de fora.',
  '{n} record has the same id as an earlier one in the file. Only the first of each is used.':
    '{n} registo tem o mesmo ID de um anterior no ficheiro. Só o primeiro de cada é usado.',
  '{n} records have the same id as an earlier one in the file. Only the first of each is used.':
    '{n} registos têm o mesmo ID de um anterior no ficheiro. Só o primeiro de cada é usado.',
  '{n} photo in the file belongs to no expense that can be read, so it will be left out.':
    '{n} fotografia do ficheiro não pertence a nenhuma despesa que possa ser lida, por isso fica de fora.',
  '{n} photos in the file belong to no expense that can be read, so they will be left out.':
    '{n} fotografias do ficheiro não pertencem a nenhuma despesa que possa ser lida, por isso ficam de fora.',
  "If the file held your name, employee ID, cost center and project numbers, they can't be read. The ones on this device stay as they are.":
    'Se o ficheiro tinha o seu nome, número de funcionário, centro de custo e números de projeto, não podem ser lidos. Os deste dispositivo ficam como estão.',
  '{n} expense whose report can\'t be read will go into a new report called "Recovered expenses".':
    '{n} despesa cujo relatório não pode ser lido vai para um novo relatório chamado "Despesas recuperadas".',
  '{n} expenses whose report can\'t be read will go into a new report called "Recovered expenses".':
    '{n} despesas cujo relatório não pode ser lido vão para um novo relatório chamado "Despesas recuperadas".',
  '{n} expense already on this device will stay as it is, because the file has lost its photo.':
    '{n} despesa que já está neste dispositivo fica como está, porque o ficheiro perdeu a fotografia dela.',
  '{n} expenses already on this device will stay as they are, because the file has lost their photos.':
    '{n} despesas que já estão neste dispositivo ficam como estão, porque o ficheiro perdeu as fotografias delas.',
  'anything after the point where the file stops': 'tudo depois do ponto em que o ficheiro para',
  'at least {records}': 'pelo menos {records}',
  '{n} receipt photo': '{n} fotografia de recibo',
  '{n} receipt photos': '{n} fotografias de recibos',
  '{n} photo with no readable expense': '{n} fotografia sem despesa legível',
  '{n} photos with no readable expense': '{n} fotografias sem despesa legível',
  'any profile it held': 'o perfil, se existia',
  'Not recovered: {list}.': 'Não recuperado: {list}.',
  'Check the amounts against your receipts, and keep the file.': 'Compare os montantes com os recibos e guarde o ficheiro.',
  'Restore what can be read?': 'Restaurar o que é possível ler?',
  'Restore this backup?': 'Restaurar esta cópia de segurança?',
  'Replace and restore': 'Substituir e restaurar',
  'Done': 'Concluído',
  'Backup failed. Try again.': 'A cópia de segurança falhou. Tente novamente.',
  'Save a copy of your receipts': 'Guarde uma cópia dos seus recibos',
  "This browser can clear Fareleaf's saved data if you don't open it for about a week. A backup file keeps a copy. The Home Screen app isn't cleared that way, but it starts empty, so restore your backup there.":
    'Este navegador pode apagar os dados do Fareleaf se passar cerca de uma semana sem o abrir. Um ficheiro de cópia de segurança conserva-os. A app no ecrã principal não é apagada desta forma, mas começa vazia, por isso restaure lá a sua cópia de segurança.',
  "Couldn't open — try again.": 'Não foi possível abrir. Tente novamente.',
  "Couldn't undo — try again.": 'Não foi possível anular. Tente novamente.',
  'You have an unsaved expense in progress. Reloading now will discard it. Reload anyway?':
    'Tem uma despesa por guardar. Se recarregar agora, vai perdê-la. Recarregar mesmo assim?',
  'A new version is running. Reload when you have saved.': 'Está em uso uma nova versão. Recarregue depois de guardar.',
  'A new version is ready.': 'Está disponível uma nova versão.',
  'Updating…': 'A atualizar…',
  'Refresh': 'Atualizar',
  'Later': 'Mais tarde',
  'Flight to Denver': 'Voo para Denver',
  'Lunch': 'Almoço',
  'Dinner': 'Jantar',
  'Hotel': 'Hotel',
  'Breakfast': 'Pequeno-almoço',
  'Taxi to the airport': 'Táxi para o aeroporto',
  'Sample report': 'Relatório de exemplo',
  'Denver site visit': 'Visita às instalações de Denver',
  'Trip receipts in.': 'Entram os recibos da viagem.',
  'A finished expense report out.': 'Sai um relatório de despesas pronto.',
  'Free, no ads, and the code is public. Your receipts stay on your device.':
    'Gratuita, sem anúncios e com código público. Os seus recibos ficam no seu dispositivo.',
  'Try it': 'Experimentar',
  'No account and nothing to install.': 'Sem conta e sem nada para instalar.',
  'Scan each receipt': 'Digitalize cada recibo',
  'Take a photo. Fareleaf reads the merchant, date and amount for you to check.':
    'Tire uma fotografia. O Fareleaf lê o comerciante, a data e o montante para verificar.',
  'See the trip day by day': 'Veja a viagem dia a dia',
  'Each receipt goes under its date, with your daily meal allowance worked out.':
    'Cada recibo fica na sua data, com o subsídio de refeição diário já calculado.',
  'Send one PDF': 'Envie um só PDF',
  'Export a report with every receipt attached, or a CSV for a spreadsheet.':
    'Exporte um relatório com todos os recibos anexados, ou um CSV para uma folha de cálculo.',
  'Source code': 'Código-fonte',
  'It reads receipts in English, French, Spanish, German, Italian, Portuguese, Dutch, Japanese and Chinese. With other languages, expect to type most of it in yourself.':
    'Lê recibos em português, inglês, francês, espanhol, alemão, italiano, neerlandês, japonês e chinês. Noutros idiomas, conte com introduzir quase tudo à mão.',
  'Happy Thanksgiving, and safe travels this holiday.': 'Feliz Dia de Ação de Graças e boa viagem.',
  'Happy holidays, and safe travels into the new year.': 'Boas festas e boa viagem no ano novo.',
  "Couldn't save: this looks like a private window, and Safari doesn't keep photos in one. Open Fareleaf in a normal window and add the receipt there. Anything saved in a private window is erased when it closes.":
    'Não foi possível guardar: esta parece ser uma janela privada, e o Safari não guarda fotografias nela. Abra o Fareleaf numa janela normal e adicione lá o recibo. Tudo o que é guardado numa janela privada é apagado quando esta fecha.',
  'Expenses, {month}': 'Despesas, {month}',
  'Recovered expenses': 'Despesas recuperadas',
  'Fareleaf was updated in another tab. Reload this tab to keep using it?':
    'O Fareleaf foi atualizado noutro separador. Recarregar este separador para continuar a usá-lo?',
  'Food not totalled · meals in more than one currency': 'Refeições sem total · em mais de uma moeda',
  'Food not totalled · no exchange rate for {currencies}': 'Refeições sem total · sem taxa de câmbio para {currencies}',
  'Food {used} used · {rest} over': 'Refeições: {used} usados · {rest} a mais',
  'Food {used} used · {rest} left': 'Refeições: {used} usados · restam {rest}',
  'Food {used} used of {allowance} · {rest} over': 'Refeições: {used} usados de {allowance} · {rest} a mais',
  'Food {used} used of {allowance} · {rest} left': 'Refeições: {used} usados de {allowance} · restam {rest}',
  'Mixed currencies': 'Moedas diferentes',
  'No {currencies} rate': 'Sem taxa para {currencies}',
  'Meals today': 'Refeições de hoje',
  "Set the allowance's currency in the report's menu": 'Defina a moeda do subsídio no menu do relatório',
  "Add the exchange rate in the report's menu": 'Adicione a taxa de câmbio no menu do relatório',
  '{used} of {allowance} used': '{used} usados de {allowance}',
  '{amount} over': '{amount} a mais',
  '{amount} left': 'restam {amount}',
  'This PDF has {n} pages — receipts are limited to {most} pages per file. Try a shorter document.':
    'Este PDF tem {n} páginas. Os recibos podem ter no máximo {most} páginas por ficheiro. Experimente um documento mais pequeno.',
  'No receipt': 'Sem recibo',
  'No exchange rate': 'Sem taxa de câmbio',
  '{currencies} has no exchange rate, so the {home} total leaves out {expenses}':
    '{currencies} não tem taxa de câmbio, por isso o total em {home} não inclui {expenses}',
  '{currencies} have no exchange rate, so the {home} total leaves out {expenses}':
    '{currencies} não têm taxa de câmbio, por isso o total em {home} não inclui {expenses}',
  '{currencies} has no exchange rate, so the {home} total leaves it out':
    '{currencies} não tem taxa de câmbio, por isso fica fora do total em {home}',
  '{currencies} have no exchange rate, so the {home} total leaves them out':
    '{currencies} não têm taxa de câmbio, por isso ficam fora do total em {home}',
  'The meal allowance has no currency set. Add one in the report menu':
    'O subsídio de refeição não tem moeda. Defina-a no menu do relatório',
  'Meals': 'Refeições',
  'Travel': 'Viagem',
  'Lodging': 'Alojamento',
  'Transport': 'Transporte',
  'Supplies': 'Material de escritório',
  'Entertainment': 'Representação',
  'Other': 'Outros',
  'Enter the three-letter currency code, such as USD, EUR or GBP.': 'Introduza o código de três letras da moeda, como USD, EUR ou GBP.',
  '{n} {currency} expense': '{n} despesa em {currency}',
  '{n} {currency} expenses': '{n} despesas em {currency}',
  'Check the year in the date: it has to be between 1900 and 2099.': 'Verifique o ano da data: tem de estar entre 1900 e 2099.',
  'Day {n}': 'Dia {n}',
  'Pre-trip': 'Antes da viagem',
  'reports': 'relatórios',
  'expenses': 'despesas',
  'images': 'imagens',

  // The trip summary, its finish, and Everything is included
  'Trip summary': 'Resumo da viagem',
  '{n} day': '{n} dia',
  '{n} days': '{n} dias',
  '{n} more expense to check': 'Mais {n} despesa por verificar',
  '{n} more expenses to check': 'Mais {n} despesas por verificar',
  'By day': 'Por dia',
  'By category': 'Por categoria',
  'Meal allowance': 'Subsídio de refeição',
  'The look of your PDF': 'O aspeto do seu PDF',
  '{theme} theme, in {language}': 'Tema: {theme}, idioma: {language}',
  'Change': 'Alterar',
  'Your report is ready': 'O seu relatório está pronto',
  '{n} expense in one PDF. The total is {total}.': '{n} despesa num só PDF. O total é {total}.',
  '{n} expenses in one PDF. The total is {total}.': '{n} despesas num só PDF. O total é {total}.',
  '{n} expense in one CSV. The total is {total}.': '{n} despesa num só CSV. O total é {total}.',
  '{n} expenses in one CSV. The total is {total}.': '{n} despesas num só CSV. O total é {total}.',
  'Mark as filed': 'Marcar como entregue',
  'Filed. The report is now at the bottom of the home screen.':
    'Entregue. O relatório está agora no fim do ecrã inicial.',
  'Export again': 'Exportar novamente',
  'Everything is included': 'Está tudo incluído',
  'Every feature is free, with no account and no ads.':
    'Todas as funcionalidades são gratuitas, sem conta e sem anúncios.',
  'Getting receipts in': 'Adicionar recibos',
  'Reads the receipt for you': 'Lê o recibo por si',
  'Take a photo, or add a PDF or an email. Check what it filled in, and save.':
    'Tire uma fotografia ou adicione um PDF ou e-mail. Verifique o que foi preenchido e guarde.',
  'Adds a whole week at once': 'Adiciona uma semana inteira de uma vez',
  'Choose all your photos together. They are sorted by date, and you see which ones need a look.':
    'Escolha todas as fotografias em conjunto. São ordenadas por data, e vê quais precisam de verificação.',
  '{n} receipt': '{n} recibo',
  '{n} receipts': '{n} recibos',
  'Handles other currencies': 'Aceita outras moedas',
  'During the trip': 'Durante a viagem',
  'Meal allowance, day by day': 'Subsídio de refeição, dia a dia',
  'See what is left each day, without the meals your company skips.':
    'Veja quanto resta em cada dia, sem as refeições que a sua empresa não cobre.',
  'Hotel bill splitting': 'Divisão da conta do hotel',
  'Move breakfast or the minibar to its own category. Both keep the receipt.':
    'Passe o pequeno-almoço ou o minibar para a categoria certa. As duas despesas mantêm o recibo.',
  'Hotel bill': 'Conta do hotel',
  "Enter the distance and your company's rate. The app never tracks where you are.":
    'Introduza a distância e a taxa da sua empresa. A aplicação nunca regista onde está.',
  'The finished report': 'O relatório final',
  'PDF themes': 'Temas do PDF',
  'A summary with the total, then a page for every receipt, in the look you choose.':
    'Um resumo com o total e depois uma página para cada recibo, com o aspeto que escolher.',
  'Your own logo': 'O seu próprio logótipo',
  "Print your company's logo on the PDF in place of Fareleaf's.": 'Coloque no PDF o logótipo da sua empresa em vez do logótipo do Fareleaf.',
  'Reports in other languages': 'Relatórios noutros idiomas',
  'Use the app in one language and send the report in another.':
    'Use a aplicação num idioma e envie o relatório noutro.',
  'CSV, or copy it across': 'CSV, ou copie os dados',
  "Open it in a spreadsheet, or copy each expense into your company's system.":
    'Abra numa folha de cálculo ou copie cada despesa para o sistema da sua empresa.',
  'Your receipts stay with you': 'Os seus recibos ficam consigo',
  'They are read and kept on this device, and never uploaded. The app works with no signal, too.':
    'São lidos e guardados neste dispositivo e nunca são enviados. A aplicação também funciona sem rede.',
  "Keep a backup file, so that losing the phone doesn't lose the trip.":
    'Guarde um ficheiro de cópia de segurança, para que perder o telemóvel não signifique perder a viagem.',

  // Help: src/help.ts and its screens
  "What's new": 'Novidades',
  'Help and FAQ': 'Ajuda e perguntas frequentes',
  'How to do each thing, step by step, and answers to common questions.':
    'Como fazer cada coisa, passo a passo, e respostas às perguntas mais comuns.',
  'Common questions': 'Perguntas frequentes',
  "Didn't find your answer?": 'Não encontrou a resposta?',
  'Show me how': 'Ver como se faz',
  'Scan a receipt': 'Digitalizar um recibo',
  'Tap <b>Scan receipt</b> and take a photo with the whole receipt in it.':
    'Toque em <b>Digitalizar recibo</b> e tire uma fotografia em que apareça o recibo inteiro.',
  'Check what it filled in. The amount and the date matter most.':
    'Verifique o que foi preenchido. O montante e a data são o mais importante.',
  'Tap <b>Save expense</b>. From the home screen, it goes into the report its date belongs to, or starts a new one.':
    'Toque em <b>Guardar despesa</b>. A partir do ecrã inicial, a despesa vai para o relatório correspondente à sua data ou começa um novo.',
  'For a stack of paper receipts, tap <b>Save and scan next</b> instead.':
    'Para uma pilha de recibos em papel, toque antes em <b>Guardar e digitalizar o próximo</b>.',
  'Add many receipts at once': 'Adicionar muitos recibos de uma vez',
  'Tap <b>Add many</b> and choose all the photos and PDFs together.':
    'Toque em <b>Adicionar vários</b> e escolha todas as fotografias e PDF em conjunto.',
  'Open each one listed under <b>To check</b>, and compare it with its photo.':
    'Abra cada um dos que aparecem em <b>A verificar</b> e compare-o com a fotografia.',
  'From the home screen, they are sorted into reports by date. Inside a report, they all go into that one.':
    'A partir do ecrã inicial, são distribuídos pelos relatórios segundo a data. Dentro de um relatório, vão todos para esse.',
  'In Fareleaf, tap <b>Paste an email</b> and paste it into the box.':
    'No Fareleaf, toque em <b>Colar um e-mail</b> e cole-o na caixa.',
  'Put Fareleaf on your phone': 'Pôr o Fareleaf no telemóvel',
  "On Android, use the install option in Chrome's menu instead.":
    'No Android, use antes a opção de instalar no menu do Chrome.',
  'Already have receipts in Safari? Tap <b>Back up now</b> there, then <b>Restore</b> that file in the new app.':
    'Já tem recibos no Safari? Toque lá em <b>Fazer cópia agora</b> e depois em <b>Restaurar</b> na nova app para abrir esse ficheiro.',
  'Set the trip dates and meal allowance': 'Definir as datas da viagem e o subsídio de refeição',
  'Open the report, then the menu at the top of it.': 'Abra o relatório e depois o menu na parte de cima.',
  'Under <b>Trip dates</b>, enter the first and last day.':
    'Em <b>Datas da viagem</b>, introduza o primeiro e o último dia.',
  'Under <b>Daily meal allowance</b>, enter what your company pays for a day.':
    'Em <b>Subsídio de refeição diário</b>, introduza quanto a sua empresa paga por dia.',
  'Enter receipts in another currency': 'Introduzir recibos noutra moeda',
  'Enter the amount as it is on the receipt, and check the currency beside it.':
    'Introduza o montante tal como está no recibo e verifique a moeda ao lado.',
  'If you know what your card was charged, enter that on the expense. It is used instead of the rate.':
    'Se sabe quanto foi cobrado no cartão, introduza-o na despesa. É usado em vez da taxa.',
  'Totals are in US dollars until you choose another <b>Home currency</b> in the menu.':
    'Os totais são em dólares americanos até escolher outra <b>Moeda principal</b> no menu.',
  'Split a hotel bill': 'Dividir uma conta de hotel',
  'Open the hotel expense and check that its category is <b>Lodging</b>.':
    'Abra a despesa do hotel e verifique se a categoria é <b>Alojamento</b>.',
  'Tap <b>Split this bill</b>, and enter the amount, date and category of the first item, such as breakfast.':
    'Toque em <b>Dividir esta conta</b> e introduza o montante, a data e a categoria do primeiro item, como o pequeno-almoço.',
  'Add any other items, then tap <b>Save expense</b>.': 'Adicione os outros itens e toque em <b>Guardar despesa</b>.',
  "The items come off the hotel's amount, so the report's total stays the same. Each one keeps the receipt.":
    'Os itens são descontados do montante do hotel, por isso o total do relatório não muda. Cada um mantém o recibo.',
  'Add mileage': 'Adicionar quilometragem',
  'In a report, tap <b>Add expense</b>, then <b>Mileage</b>.':
    'Num relatório, toque em <b>Adicionar despesa</b> e depois em <b>Quilometragem</b>.',
  'Enter the distance and the rate your company pays.': 'Introduza a distância e a tarifa que a sua empresa paga.',
  'Enter a title, such as where you drove, then tap <b>Save expense</b>.':
    'Introduza um título, como o local para onde conduziu, e toque em <b>Guardar despesa</b>.',
  'Leave out what you pay yourself': 'Deixar de fora o que é pago por si',
  'Open the expense, then <b>More details</b>.': 'Abra a despesa e depois <b>Mais detalhes</b>.',
  'Under <b>Personal amount (you repay)</b>, enter your part of it.':
    'Em <b>Montante pessoal (a devolver)</b>, introduza a sua parte.',
  'Tap <b>Save expense</b>. The PDF takes your part off the total your company pays.':
    'Toque em <b>Guardar despesa</b>. O PDF desconta a sua parte do total que a empresa paga.',
  'Export a finished report': 'Exportar um relatório terminado',
  'Open the report and tap <b>Export</b>.': 'Abra o relatório e toque em <b>Exportar</b>.',
  'Fix anything listed under <b>Before you export</b>.': 'Corrija o que aparecer em <b>Antes de exportar</b>.',
  'Tap <b>Export as PDF</b> for a report with every receipt in it, or <b>Export as CSV</b> for a spreadsheet.':
    'Toque em <b>Exportar como PDF</b> para um relatório com todos os recibos ou em <b>Exportar como CSV</b> para uma folha de cálculo.',
  'Send the file, then tap <b>Mark as filed</b>.': 'Envie o ficheiro e depois toque em <b>Marcar como entregue</b>.',
  'To give the file another theme or language, tap <b>Change</b> before you export.':
    'Para dar outro tema ou idioma ao ficheiro, toque em <b>Alterar</b> antes de exportar.',
  'Put your name, project and logo on the PDF': 'Pôr o seu nome, projeto e logótipo no PDF',
  'On the home screen, open the menu at the top.': 'No ecrã inicial, abra o menu na parte de cima.',
  'Under <b>Profile</b>, enter your name, employee ID and cost center.':
    'Em <b>Perfil</b>, introduza o seu nome, ID de funcionário e centro de custo.',
  'Under <b>Project numbers</b>, add the projects you charge to. Pick one for each report in its own menu.':
    'Em <b>Números de projeto</b>, adicione os projetos a que imputa despesas. Escolha um para cada relatório no respetivo menu.',
  'Under <b>PDF theme</b> and <b>PDF logo</b>, choose how it looks.':
    'Em <b>Tema do PDF</b> e <b>Logótipo do PDF</b>, escolha o aspeto.',
  'Copy expenses into Oracle or another system': 'Copiar despesas para o Oracle ou outro sistema',
  'Tap <b>Copy to expense system</b>.': 'Toque em <b>Copiar para o sistema de despesas</b>.',
  'Tap <b>Mark entered</b> to go on to the next expense.':
    'Toque em <b>Marcar como introduzida</b> para passar à despesa seguinte.',
  'Keeping your receipts safe': 'Manter os seus recibos seguros',
  'Back up your receipts': 'Fazer uma cópia dos seus recibos',
  'On the home screen, tap <b>Back up now</b>.': 'No ecrã inicial, toque em <b>Fazer cópia agora</b>.',
  'Save the file somewhere other than this device, such as iCloud Drive or Google Drive.':
    'Guarde o ficheiro fora deste dispositivo, por exemplo no iCloud Drive ou no Google Drive.',
  'One file holds every report and every receipt photo. Make a new one after each trip.':
    'Um só ficheiro contém todos os relatórios e todas as fotografias de recibos. Faça um novo depois de cada viagem.',
  'Move to a new phone or computer': 'Mudar para um novo telemóvel ou computador',
  'On the old device, tap <b>Back up now</b> and save the file where both can reach it.':
    'No dispositivo antigo, toque em <b>Fazer cópia agora</b> e guarde o ficheiro onde ambos o possam abrir.',
  'On the new one, open Fareleaf and tap <b>Restore</b>.': 'No novo, abra o Fareleaf e toque em <b>Restaurar</b>.',
  'Choose the file, then check that your reports are there.':
    'Escolha o ficheiro e verifique se os seus relatórios estão lá.',
  'Reports already on the new device stay, unless the file has a copy of them.':
    'Os relatórios que já estão no novo dispositivo ficam, a menos que o ficheiro tenha uma cópia deles.',
  'Where are my receipts kept?': 'Onde são guardados os meus recibos?',
  'Can I lose my receipts?': 'Posso perder os meus recibos?',
  'Can I use it on both my phone and my computer?': 'Posso usá-la no telemóvel e no computador?',
  'Yes, but each keeps its own receipts. To bring them across, back up on one and restore on the other.':
    'Sim, mas cada um guarda os seus próprios recibos. Para os passar, faça uma cópia num e restaure-a no outro.',
  'Can my company see my receipts?': 'A minha empresa pode ver os meus recibos?',
  'Does it cost anything?': 'Custa alguma coisa?',
  'Which receipts can it read?': 'Que recibos consegue ler?',
  'It read something wrong. What can I do?': 'Leu algo mal. O que posso fazer?',
  'Type over it, before you save or later. A flat receipt in good light, with the photo in focus, is read best. If the photo is sideways, tap <b>Rotate</b>.':
    'Corrija, antes de guardar ou mais tarde. Lê-se melhor um recibo bem esticado, com boa luz e numa fotografia nítida. Se a fotografia estiver de lado, toque em <b>Rodar</b>.',
  'Why does a total leave some expenses out?': 'Porque é que um total deixa algumas despesas de fora?',
  'I deleted something by mistake. Can I get it back?': 'Eliminei algo por engano. Posso recuperá-lo?',
  'Tap <b>Undo</b> within 20 seconds. After that, only a backup you made earlier can bring it back.':
    'Toque em <b>Anular</b> no espaço de 20 segundos. Depois disso, só uma cópia de segurança feita antes o pode recuperar.',
  'Where did my report go?': 'Para onde foi o meu relatório?',
  'A report marked as filed moves to the bottom of the home screen, under <b>Filed</b>. To move it back, open its menu and change its <b>Status</b>.':
    'Um relatório marcado como entregue vai para o fim do ecrã inicial, em <b>Entregues</b>. Para o trazer de volta, abra o respetivo menu e mude o <b>Estado</b>.',
  'How do I get the newest version?': 'Como obtenho a versão mais recente?',
  'When the app says that a new version is ready, tap <b>Refresh</b>. Your receipts stay as they are.':
    'Quando a app disser que há uma nova versão pronta, toque em <b>Atualizar</b>. Os seus recibos ficam como estão.',
  'Add one from inside a report, in its settings.': 'Adicione um dentro de um relatório, nas respetivas definições.',
  'It is now inside each report too, and the receipt goes straight into that one.':
    'Agora também está dentro de cada relatório, e o recibo vai diretamente para esse.',
  'Before you export, see what the trip came to and what is still missing.':
    'Antes de exportar, veja quanto custou a viagem e o que ainda falta.',
  'Receipts are read more accurately': 'Os recibos são lidos com mais precisão',
  'A newer text reader gets the amount and the date right far more often. It reads Japanese and Chinese too.':
    'Um leitor de texto mais recente acerta no montante e na data com muito mais frequência. Também lê japonês e chinês.',
  'Totals no longer have to be in US dollars.': 'Os totais já não têm de ser em dólares americanos.',
  'Copy the email and paste it in. The merchant, date and total are filled in for you.':
    'Copie o e-mail e cole-o. O comerciante, a data e o total são preenchidos por si.',
  'Dark mode': 'Modo escuro',
  'It follows your device. To choose light or dark yourself, open <b>Appearance</b> in the menu.':
    'Segue o seu dispositivo. Para escolher claro ou escuro, abra <b>Aspeto</b> no menu.',

  // Exchange rates that are looked up: src/rates.ts
  'Each expense uses the rate for its date from Frankfurter (frankfurter.dev), based on central bank rates. To use one rate for the whole report, enter what 1 unit is in {currency}. An expense with a card charge uses that instead.':
    'Cada despesa usa a taxa da sua data fornecida pelo Frankfurter (frankfurter.dev), com base nas taxas dos bancos centrais. Para usar uma só taxa em todo o relatório, introduza quanto vale 1 unidade em {currency}. Se a despesa tiver o montante debitado no cartão, é esse que é usado.',
  'Enter what 1 unit of each currency is in {currency}. An expense with a card charge uses that instead.':
    'Introduza quanto vale 1 unidade de cada moeda em {currency}. Se a despesa tiver o montante debitado no cartão, é esse que é usado.',
  'Looking up rates…': 'A procurar taxas…',
  'Look up rates': 'Procurar taxas',
  "Couldn't get the rates. Check your connection and try again, or enter a rate.":
    'Não foi possível obter as taxas. Verifique a ligação e tente novamente, ou introduza uma taxa.',
  'No published rate was found for every date. Enter a rate for what is missing.':
    'Não há taxa publicada para todas as datas. Introduza a que falta.',
  'Entered by you': 'Introduzidas por si',
  'Look up exchange rates': 'Procurar taxas de câmbio',
  "Gets the rate for each expense's date from Frankfurter (frankfurter.dev), based on central bank rates. Only the currencies and dates are sent, never a receipt, a merchant or an amount.":
    'Obtém a taxa da data de cada despesa no Frankfurter (frankfurter.dev), com base nas taxas dos bancos centrais. Só são enviadas as moedas e as datas, nunca um recibo, um comerciante ou um montante.',
  "Exchange rates for each expense's date from Frankfurter (frankfurter.dev), based on central bank rates":
    'Taxas de câmbio da data de cada despesa, do Frankfurter (frankfurter.dev), com base nas taxas dos bancos centrais',
  '<b>New in the privacy policy:</b> the app now looks up exchange rates at Frankfurter (frankfurter.dev). It sends currencies and dates, never your receipts. You can turn this off in the menu.':
    '<b>Novidade na política de privacidade:</b> a app procura agora as taxas de câmbio no Frankfurter (frankfurter.dev). Envia moedas e datas, nunca os seus recibos. Pode desativar esta opção no menu.',
  'The rate for each date is looked up for you. Or enter exactly what your card was charged.':
    'A app procura a taxa de cada data por si. Ou introduza o montante exato cobrado no seu cartão.',
  'Under <b>Exchange rates</b>, see the rate found for each date, or enter one of your own.':
    'Em <b>Taxas de câmbio</b>, veja a taxa encontrada para cada data ou introduza a sua.',
  "Rates come from Frankfurter (frankfurter.dev), based on central bank rates. Your bank's own rate will differ a little.":
    'As taxas vêm do Frankfurter (frankfurter.dev) e baseiam-se nas dos bancos centrais. A do seu banco será um pouco diferente.',
  'Only the ones you send. Receipts and reports stay on this device until you export or share a file yourself.':
    'Só os que enviar. Os recibos e os relatórios ficam neste dispositivo até exportar ou partilhar um ficheiro.',
  "They have no exchange rate yet. Connect to the internet and open the report, and the app looks it up. Or enter one in the report's menu, under <b>Exchange rates</b>.":
    'Ainda não têm taxa de câmbio. Ligue-se à Internet e abra o relatório, e a app procura a taxa. Ou introduza-a no menu do relatório, em <b>Taxas de câmbio</b>.',
  'Automatic exchange rates': 'Taxas de câmbio automáticas',
  "Each expense in another currency gets the rate for its own date. You can still enter your own, or your card's charge.":
    'Cada despesa noutra moeda usa a taxa da sua própria data. Pode sempre introduzir a sua, ou o montante debitado no cartão.',
}
