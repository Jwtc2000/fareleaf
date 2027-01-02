import type { Key } from './es'

/** Portuguese as written in Brazil, with "você". Also shown for Portugal. {names} and <marks> stay as they are in the key. */
export const pt: Record<Key, string> = {
  'Paste an email': 'Colar um e-mail',
  'Add a receipt from an email': 'Adicionar um recibo de um e-mail',
  'Open the email, select all of its text and copy it.': 'Abra o e-mail, selecione todo o texto e copie.',
  'Come back here and paste it into the box.': 'Volte aqui e cole no quadro.',
  'Paste the email here': 'Cole o e-mail aqui',
  'Touch and hold here, then tap Paste': 'Mantenha o dedo aqui e toque em Colar',
  'Click here and paste': 'Clique aqui e cole',
  'Read on this device. Pictures in the email are left out.':
    'Lido neste aparelho. As imagens do e-mail ficam de fora.',
  'Is the receipt attached to the email as a PDF or a photo? Save it to this device, then choose it.':
    'O recibo está anexado ao e-mail em PDF ou foto? Salve-o neste aparelho e depois escolha o arquivo.',
  'Choose a file': 'Escolher um arquivo',
  "There's no amount in what you pasted. Copy the whole email and paste it again. If the receipt is attached to it, save the attachment and add that.":
    'Não há nenhum valor no que você colou. Copie o e-mail inteiro e cole de novo. Se o recibo estiver anexado, salve o anexo e adicione-o.',
  "Your mail app didn't hand over the email. Copy its text and paste it here, or save the email first and add the file.":
    'Seu app de e-mail não entregou o e-mail. Copie o texto e cole aqui, ou salve o e-mail primeiro e adicione o arquivo.',
  'Wait until these receipts are read, then add more.':
    'Espere a leitura destes recibos e depois adicione mais.',
  'One receipt at a time here. To add several, go back and use Add many.':
    'Aqui é um recibo por vez. Para adicionar vários, volte e use Adicionar vários.',
  'Drop to add': 'Solte para adicionar',
  'Details read from the email. Check them below.': 'Dados lidos do e-mail. Confira abaixo.',
  'No amount found in the email. Enter it below.': 'Nenhum valor encontrado no e-mail. Digite-o abaixo.',
  "Fareleaf can't open this kind of Outlook file. Open the email, copy all of its text, and paste it instead.":
    'O Fareleaf não consegue abrir este tipo de arquivo do Outlook. Abra o e-mail, copie todo o texto e cole.',
  "Couldn't read that email. Copy its text and paste it instead.":
    'Não foi possível ler esse e-mail. Copie o texto e cole.',
  'This email has {n} receipts in it. Go back and use Add many to add them all.':
    'Este e-mail tem {n} recibos. Volte e use Adicionar vários para adicionar todos.',
  "There's no text in that email. If the receipt is attached to it, save the attachment and add that.":
    'Não há texto nesse e-mail. Se o recibo estiver anexado, salve o anexo e adicione-o.',
  'Pasted email': 'E-mail colado',
  'Language': 'Idioma',
  'Same as this device': 'O mesmo do aparelho',
  "Couldn't load that language. Connect to the internet and try again.":
    'Não foi possível carregar esse idioma. Conecte-se à internet e tente de novo.',
  'Stop adding receipts? The ones already read stay in the app.':
    'Parar de adicionar recibos? Os que já foram lidos continuam no app.',
  'Discard this expense? Your typed details and photo will be lost.':
    'Descartar esta despesa? Os dados digitados e a foto serão perdidos.',
  'Undo': 'Desfazer',
  'Saved to {report}. Ready for the next receipt.': 'Salvo em {report}. Pronto para o próximo recibo.',
  'Removed {n} receipt': '{n} recibo removido',
  'Removed {n} receipts': '{n} recibos removidos',
  'Added to {report}': 'Adicionado a {report}',
  'Open': 'Abrir',
  'Your receipts add up to about {n} MB, which is more than one backup file can hold. Export the reports you no longer need as PDFs, delete them here, and back up again.':
    'Seus recibos somam cerca de {n} MB, mais do que cabe em um arquivo de backup. Exporte em PDF os relatórios de que você não precisa mais, exclua-os aqui e faça o backup de novo.',
  'Backup has two {records} with the same id': 'O backup tem dois {records} com o mesmo ID',
  'Backup image #{n} is missing an id': 'A imagem nº {n} do backup está sem ID',
  'Backup image "{id}" is missing its image data': 'A imagem "{id}" do backup está sem os dados',
  'Backup image "{id}" is not an embedded image data URL': 'A imagem "{id}" do backup não é uma imagem incorporada',
  'Backup image "{id}" exceeds the per-image size limit':
    'A imagem "{id}" do backup passa do tamanho máximo por imagem',
  'That file is larger than any Fareleaf backup can be': 'Esse arquivo é maior do que qualquer backup do Fareleaf',
  'That file is too large for this browser to read, or could not be opened':
    'Esse arquivo é grande demais para este navegador ou não pôde ser aberto',
  "That file isn't valid JSON, so it isn't a Fareleaf backup":
    'Esse arquivo não é um JSON válido, então não é um backup do Fareleaf',
  'Not a Fareleaf backup file': 'Não é um arquivo de backup do Fareleaf',
  'This backup was made by a newer version of Fareleaf — update the app, then restore it':
    'Este backup foi feito em uma versão mais nova do Fareleaf. Atualize o app e depois restaure',
  'Backup file is missing its reports list': 'Falta a lista de relatórios no arquivo de backup',
  'Backup file has a malformed expenses list': 'A lista de despesas do arquivo de backup está danificada',
  'Backup file has a malformed images list': 'A lista de imagens do arquivo de backup está danificada',
  'Backup file has more than {most} reports': 'O arquivo de backup tem mais de {most} relatórios',
  'Backup file has more than {most} expenses': 'O arquivo de backup tem mais de {most} despesas',
  'Backup file has too many images': 'O arquivo de backup tem imagens demais',
  'Backup report #{n} is malformed': 'O relatório nº {n} do backup está danificado',
  'Backup expense #{n} is malformed': 'A despesa nº {n} do backup está danificada',
  'Backup expense #{n} lists more than {most} receipt pages':
    'A despesa nº {n} do backup tem mais de {most} páginas de recibo',
  'Backup images exceed the total size limit': 'As imagens do backup passam do tamanho total permitido',
  'Backup profile is malformed': 'O perfil do backup está danificado',
  'Backup profile has more than {most} project numbers': 'O perfil do backup tem mais de {most} números de projeto',
  'Untitled expense': 'Despesa sem título',
  'Backup file created — check it saved': 'Arquivo de backup criado. Confira se ele foi salvo',
  'The backup file is in the downloads on this device. Save a copy somewhere else too, such as iCloud Drive or Google Drive.':
    'O arquivo de backup está nos downloads deste aparelho. Salve também uma cópia em outro lugar, como o iCloud Drive ou o Google Drive.',
  '{list} and {n} more': '{list} e mais {n}',
  "Backup file created, but this browser couldn't read the receipt photo for {titles}, so it isn't in the file. Everything else is. Add the photo again, then back up once more.":
    'O arquivo de backup foi criado, mas este navegador não conseguiu ler a foto do recibo de {titles}, então ela não está no arquivo. Todo o resto está. Adicione a foto de novo e faça outro backup.',
  "This device's storage is full, so the rest weren't added. Free up space, then add the rest.":
    'O armazenamento deste aparelho está cheio, então os outros recibos não foram adicionados. Libere espaço e adicione o restante.',
  "Couldn't load the part of the app that reads receipts. If you're offline, connect once so it can load, then try again.":
    'Não foi possível carregar a parte do app que lê os recibos. Se você está sem internet, conecte-se uma vez para carregá-la e tente de novo.',
  'Receipt': 'Recibo',
  "Couldn't save this one. Try adding it again.": 'Não foi possível salvar este recibo. Tente adicioná-lo de novo.',
  'Something went wrong, so the rest were not added.':
    'Algo deu errado, então os outros recibos não foram adicionados.',
  'Day and month may be swapped': 'O dia e o mês podem estar trocados',
  'Outside the trip dates': 'Fora das datas da viagem',
  'Date is in the future': 'A data está no futuro',
  'Date is far from the others': 'A data está longe das outras',
  'No date': 'Sem data',
  'No amount': 'Sem valor',
  'No merchant': 'Sem estabelecimento',
  'Check the amount': 'Confira o valor',
  'Check the currency': 'Confira a moeda',
  'Or {date}?': 'Ou {date}?',
  'Possible duplicate': 'Possível duplicado',
  "Couldn't process that photo — try again, or pick a different image.":
    'Não foi possível processar essa foto. Tente de novo ou escolha outra imagem.',
  "Couldn't read that PDF — it may be password-protected or corrupted. Try a different file.":
    'Não foi possível ler esse PDF. Ele pode ter senha ou estar corrompido. Tente outro arquivo.',
  "Couldn't open the PDF reader. If you're offline, connect once so it can load, then try again. Photos still work.":
    'Não foi possível abrir o leitor de PDF. Se você está sem internet, conecte-se uma vez para carregá-lo e tente de novo. As fotos continuam funcionando.',
  'Working…': 'Aguarde…',
  'Backup cancelled': 'Backup cancelado',
  'Backup failed': 'Falha no backup',
  'Something went wrong': 'Algo deu errado',
  'This screen hit an error and could not be shown. Your reports and receipts are still stored on this device. Reloading usually fixes it. If it keeps happening, back up your data first.':
    'Houve um erro e esta tela não pôde ser mostrada. Seus relatórios e recibos continuam salvos neste aparelho. Recarregar costuma resolver. Se continuar acontecendo, faça antes um backup dos seus dados.',
  'Reload': 'Recarregar',
  'Back up now': 'Fazer backup agora',
  '<mail>Tell us what happened</mail> by email, so it can be fixed.':
    '<mail>Conte o que aconteceu</mail> por e-mail para podermos corrigir.',
  "Couldn't turn that photo. Try again.": 'Não foi possível girar a foto. Tente de novo.',
  'Enter the amount on the receipt before saving.': 'Digite o valor do recibo antes de salvar.',
  "The amount can't be negative — enter the total on the receipt.":
    'O valor não pode ser negativo. Digite o total do recibo.',
  'Enter a title or a merchant before saving.': 'Digite um título ou um estabelecimento antes de salvar.',
  'Check the amount: {currency} has {n} decimal places at most.':
    'Confira o valor: {currency} tem no máximo {n} casas decimais.',
  'Finish the date, or clear all of it.': 'Complete a data ou apague-a por inteiro.',
  'Finish the time, or clear all of it.': 'Complete a hora ou apague-a por inteiro.',
  'Enter the time as hours and minutes, such as 19:05, or leave it blank.':
    'Digite a hora com horas e minutos, como 19:05, ou deixe em branco.',
  'Enter the personal amount as a plain number, such as 1234.56.':
    'Digite o valor pessoal como um número simples, como 1234.56.',
  'For this refund, the personal amount has to be between {amount} and 0.00.':
    'Neste reembolso, o valor pessoal precisa estar entre {amount} e 0.00.',
  'The personal amount has to be a number, and not less than zero.':
    'O valor pessoal precisa ser um número, e não menor que zero.',
  "The personal amount can't be more than the expense total of {amount}.":
    'O valor pessoal não pode ser maior que o total da despesa, {amount}.',
  'Check the personal amount: {currency} has {n} decimal places at most.':
    'Confira o valor pessoal: {currency} tem no máximo {n} casas decimais.',
  'Enter what your card was charged as a plain number, such as 1234.56.':
    'Digite o valor cobrado no cartão como um número simples, como 1234.56.',
  'Enter the amount on the receipt as well as what your card was charged.':
    'Digite também o valor do recibo, além do valor cobrado no cartão.',
  'What your card was charged has to be a number less than zero. Leave it blank to use the exchange rate.':
    'O valor cobrado no cartão precisa ser um número menor que zero. Deixe em branco para usar a taxa de câmbio.',
  'What your card was charged has to be a number more than zero. Leave it blank to use the exchange rate.':
    'O valor cobrado no cartão precisa ser um número maior que zero. Deixe em branco para usar a taxa de câmbio.',
  'Check what your card was charged: {currency} has {n} decimal places at most.':
    'Confira o valor cobrado no cartão: {currency} tem no máximo {n} casas decimais.',
  "Couldn't save — this device's storage is full. Free up space, or remove the photo and try again.":
    'Não foi possível salvar: o armazenamento deste aparelho está cheio. Libere espaço, ou remova a foto e tente de novo.',
  "Couldn't save — something went wrong. Your details are still here; please try again.":
    'Não foi possível salvar: algo deu errado. Seus dados continuam aqui. Tente de novo.',
  'Deleted "{name}"': '"{name}" excluída',
  'expense': 'despesa',
  'Back': 'Voltar',
  'Edit expense': 'Editar despesa',
  'New expense': 'Nova despesa',
  'Saving…': 'Salvando…',
  'Save': 'Salvar',
  "Here's the receipt you hadn't saved yet": 'Este é o recibo que você ainda não tinha salvado',
  'Receipt, page {n}': 'Recibo, página {n}',
  'Show the receipt full size': 'Mostrar o recibo em tamanho real',
  '{n} pages': '{n} páginas',
  'Split this bill': 'Dividir esta conta',
  'Is there food or anything else on this bill? Split it, and each item becomes its own expense with the same receipt.': 'Há comida ou outra coisa nesta conta? Divida-a e cada item vira uma despesa própria com o mesmo recibo.',
  'Add another item': 'Adicionar outro item',
  'Item {n}': 'Item {n}',
  '{amount} stays on this expense.': '{amount} ficam nesta despesa.',
  '{amount} of this bill is already split into other expenses.': '{amount} desta conta já estão em outras despesas.',
  'This was split off "{name}". If you change or delete it, check the amount there too.': 'Esta despesa foi separada de "{name}". Se você a alterar ou excluir, confira também o valor daquela.',
  'Enter an amount for each item, more than zero.': 'Informe um valor maior que zero para cada item.',
  'Enter a date for each item.': 'Informe uma data para cada item.',
  'The items come to {items}. That has to be less than the whole bill, {amount}.': 'Os itens somam {items}. Precisa ser menos que a conta inteira, {amount}.',
  'Itemize this expense into the lines below. They add up to its amount.': 'Detalhe esta despesa nas linhas abaixo. Juntas, elas somam o valor dela.',
  'Rotate': 'Girar',
  'Retake': 'Refazer foto',
  'Replace': 'Substituir',
  'Remove': 'Remover',
  'Scan with camera': 'Escanear com a câmera',
  'Choose photo or PDF': 'Escolher foto ou PDF',
  'Processing file…': 'Processando arquivo…',
  'Getting ready to read receipts. The first time can take a minute…':
    'Preparando a leitura de recibos. A primeira vez pode levar um minuto…',
  'Reading receipt… {percent}%': 'Lendo o recibo… {percent}%',
  'Details read from the PDF. Check them below.': 'Dados lidos do PDF. Confira e ajuste abaixo',
  'Receipt read. Check the details below.': 'Dados reconhecidos. Confira e ajuste abaixo',
  'No amount found. If the photo is sideways, tap Rotate. Otherwise enter the amount below.':
    'Nenhum valor encontrado. Se a foto está de lado, toque em Girar. Se não, digite o valor abaixo.',
  'No amount found. Check that the photo is upright and in focus, or enter the amount below.':
    'Nenhum valor encontrado. Confira se a foto está em pé e em foco, ou digite o valor abaixo.',
  "Couldn't read the receipt. If the photo is sideways, tap Rotate. Otherwise enter the details below.":
    'Não foi possível ler o recibo. Se a foto está de lado, toque em Girar. Se não, digite os dados abaixo.',
  "Couldn't read the receipt. Enter the details below.": 'Não foi possível ler o recibo. Digite os dados à mão',
  "The part of the app that reads receipts hasn't downloaded yet. Connect to the internet and try again, or enter the details below.":
    'A parte do app que lê os recibos ainda não foi baixada. Conecte-se à internet e tente de novo, ou digite os dados abaixo.',
  'Try again': 'Tentar de novo',
  'Report': 'Relatório',
  'New report': 'Novo relatório',
  'Amount': 'Valor',
  'Mileage': 'Quilometragem',
  'Add a receipt instead': 'Adicionar um recibo em vez disso',
  'Distance': 'Distância',
  'Measured in': 'Medida em',
  'Miles': 'Milhas',
  'Kilometers': 'Quilômetros',
  'Rate per mile': 'Valor por milha',
  'Rate per kilometer': 'Valor por quilômetro',
  'The rate your company pays.': 'O valor que sua empresa paga.',
  'Enter the distance as a number more than zero, with {n} decimal places at most.':
    'Digite a distância como um número maior que zero, com no máximo {n} casas decimais.',
  'Enter the rate as a number more than zero, with {n} decimal places at most.':
    'Digite o valor por unidade como um número maior que zero, com no máximo {n} casas decimais.',
  'Enter a title before saving, such as where you drove.':
    'Digite um título antes de salvar, como o trajeto que você fez.',
  'e.g. Home to the airport': 'ex.: De casa ao aeroporto',
  'Currency': 'Moeda',
  'Recent currencies': 'Moedas recentes',
  "Couldn't tell the currency from this receipt. Check that it's right.":
    'Não deu para identificar a moeda deste recibo. Confira se está certa.',
  'Card charge in {currency} (optional)': 'Valor cobrado no cartão em {currency} (opcional)',
  'From your card statement': 'Da fatura do cartão',
  "Used for this expense instead of the report's exchange rate.":
    'Usado nesta despesa no lugar da taxa de câmbio do relatório.',
  'Date': 'Data',
  'Time (optional)': 'Hora (opcional)',
  'The day and month could be either way round. Which is it?':
    'O dia e o mês podem estar trocados. Qual é a data certa?',
  'Merchant': 'Estabelecimento',
  "e.g. Joe's Diner": 'ex.: Padaria do Zé',
  'Category': 'Categoria',
  'Title': 'Título',
  'e.g. Team lunch': 'ex.: Almoço da equipe',
  'More details': 'Mais detalhes',
  'Personal amount (you repay)': 'Valor pessoal (você devolve)',
  'Notes': 'Observações',
  'Optional details for the report': 'Detalhes opcionais para o relatório',
  'Save expense': 'Salvar despesa',
  'Save and scan next': 'Salvar e escanear o próximo',
  'Delete expense': 'Excluir despesa',
  'Receipt, full size': 'Recibo em tamanho real',
  'Close': 'Fechar',
  'Receipts Express is now Fareleaf': 'O Receipts Express agora é Fareleaf',
  'The terms have changed': 'Os termos mudaram',
  'The privacy policy has changed': 'A política de privacidade mudou',
  'Before you start': 'Antes de começar',
  'Your reports and receipts are all still here. An old icon on your Home Screen still works, so there is no need to replace it. If you do, back up first: deleting the icon can delete its receipts.':
    'Seus relatórios e recibos continuam todos aqui. Um ícone antigo na Tela de Início ainda funciona, então não é preciso trocá-lo. Se trocar, faça um backup antes: excluir o ícone pode excluir os recibos dele.',
  '<b>New in the terms:</b> nobody may sell this app or a paid copy of it. Using it stays free, at work too.':
    '<b>Novidade nos termos:</b> ninguém pode vender este app nem uma cópia paga dele. Usar continua grátis, no trabalho também.',
  "<b>New in the privacy policy:</b> it now says that the app's web host shows the author figures about visits, including IP addresses. They never include your receipts.":
    '<b>Novidade na política de privacidade:</b> agora ela diz que o serviço que hospeda o app mostra a quem o criou dados sobre as visitas, incluindo endereços IP. Seus recibos nunca fazem parte deles.',
  'Fareleaf keeps every receipt and report on your own device. There are no accounts, and nothing you scan is sent to anyone.':
    'O Fareleaf guarda todos os recibos e relatórios no seu próprio aparelho. Não há contas, e nada do que você escaneia é enviado a ninguém.',
  'It is a free, independent personal project, provided as is — not a system of record. A browser can clear saved data, so export reports and save backups as you go.':
    'É um projeto pessoal gratuito e independente, oferecido no estado em que está, e não é um arquivo oficial. O navegador pode apagar dados salvos, então exporte relatórios e faça backups ao longo do uso.',
  'By tapping <b>I Agree</b>, you agree to the <terms>Terms of Use</terms> and the <privacy>Privacy Policy</privacy>. If you scan a receipt from a pharmacy or a medical provider, the <health>Consumer Health Data Privacy Policy</health> covers it.':
    'Ao tocar em <b>Concordo</b>, você aceita os <terms>Termos de Uso</terms> e a <privacy>Política de Privacidade</privacy> (em inglês). Se você escanear um recibo de farmácia ou de serviço médico, vale a <health>Política de Privacidade de Dados de Saúde</health>.',
  'I Agree': 'Concordo',
  'Save a backup without agreeing': 'Fazer backup sem concordar',
  'Something went wrong saving your data — your last change may not have been saved. The usual cause is this browser running out of storage room. Back up your receipts now, free up space on your device, then reopen the expense and check the change is there.':
    'Algo deu errado ao salvar seus dados e a última alteração pode não ter sido salva. A causa mais comum é o navegador ficar sem espaço. Faça um backup dos recibos agora, libere espaço no aparelho, depois abra a despesa de novo e confira se a alteração está lá.',
  'Something went wrong — your last action may not have finished. Reopen what you were working on and check it, and reload the app if this keeps happening.':
    'Algo deu errado e sua última ação pode não ter terminado. Abra de novo o que você estava fazendo e confira, e recarregue o app se isso continuar acontecendo.',
  'Dismiss': 'Fechar',
  'Add receipts': 'Adicionar recibos',
  'Reading receipt {at} of {total}…': 'Lendo o recibo {at} de {total}…',
  'Receipts read': 'Recibos lidos',
  "Keep the app open. Receipts are read on this device, and each one is saved as soon as it's read.":
    'Mantenha o app aberto. Os recibos são lidos neste aparelho, e cada um é salvo assim que é lido.',
  'Stop': 'Parar',
  '{n} receipt added': '{n} recibo adicionado',
  '{n} receipts added': '{n} recibos adicionados',
  'No receipts added': 'Nenhum recibo adicionado',
  'Filed by the date on each receipt. Amounts are in {currencies}. Check them against the receipts before you export.':
    'Organizados pela data de cada recibo. Os valores estão em {currencies}. Compare com os recibos antes de exportar.',
  '{a} and {b}': '{a} e {b}',
  'Open {report}': 'Abrir {report}',
  'Add the other {n}': 'Adicionar os outros {n}',
  'Try again ({n} receipt)': 'Tentar de novo ({n} recibo)',
  'Try again ({n} receipts)': 'Tentar de novo ({n} recibos)',
  'To check': 'Para conferir',
  'Tap one to compare it with its photo.': 'Toque em um para comparar com a foto.',
  'Not added': 'Não adicionados',
  'File {n}': 'Arquivo {n}',
  'Skipped, already in the app': 'Ignorados, já estão no app',
  'These are the same pictures as receipts you already have.': 'São as mesmas imagens de recibos que você já tem.',
  'Everything else': 'Todo o resto',
  'Added': 'Adicionados',
  'Remove it again': 'Remover este recibo',
  'Remove all {n} again': 'Remover todos os {n}',
  'Project number': 'Número do projeto',
  'Default — {project}': 'Padrão: {project}',
  'No project number': 'Sem número de projeto',
  'Filed {date}': 'Entregue em {date}',
  'Changed since export': 'Alterado desde a exportação',
  'Exported {date}': 'Exportado em {date}',
  'Not exported · ended yesterday': 'Não exportado · terminou ontem',
  'Not exported · ended {n} days ago': 'Não exportado · terminou há {n} dias',
  'Brought back {n} expense, in a new report called "{report}".':
    '{n} despesa recuperada, em um novo relatório chamado "{report}".',
  'Brought back {n} expenses, in a new report called "{report}".':
    '{n} despesas recuperadas, em um novo relatório chamado "{report}".',
  'It has lost a receipt photo that is no longer on this device: {titles}. Photograph that receipt again if you can.':
    'Ela perdeu a foto de um recibo que não está mais neste aparelho: {titles}. Se puder, fotografe esse recibo de novo.',
  '{n} of them has lost a receipt photo that is no longer on this device: {titles}. Photograph that receipt again if you can.':
    '{n} delas perdeu a foto de um recibo que não está mais neste aparelho: {titles}. Se puder, fotografe esse recibo de novo.',
  '{n} of them have lost a receipt photo that is no longer on this device: {titles}. Photograph those receipts again if you can.':
    '{n} delas perderam a foto de um recibo que não está mais neste aparelho: {titles}. Se puder, fotografe esses recibos de novo.',
  'Discard this receipt? Its details and photo will be lost.':
    'Descartar este recibo? Os dados e a foto serão perdidos.',
  'Backup failed — try again': 'Falha no backup. Tente de novo',
  "Couldn't bring them back. Nothing was changed. Try again.":
    'Não foi possível recuperá-las. Nada foi alterado. Tente de novo.',
  "Couldn't restore: {reason}": 'Não foi possível restaurar: {reason}',
  "Couldn't read that file — is it a Fareleaf backup?": 'Não foi possível ler esse arquivo. É um backup do Fareleaf?',
  'Restore cancelled — nothing was changed': 'Restauração cancelada. Nada foi alterado',
  'Restored {reports}, {expenses}': 'Restaurados: {reports}, {expenses}',
  '{n} report': '{n} relatório',
  '{n} reports': '{n} relatórios',
  '{n} expense': '{n} despesa',
  '{n} expenses': '{n} despesas',
  '{restored} from a damaged file.': '{restored}, de um arquivo danificado.',
  "The profile in the backup couldn't be saved either, so this device's own is unchanged.":
    'O perfil do backup também não pôde ser salvo, então o deste aparelho não mudou.',
  "{restored} — but the profile in the backup couldn't be saved, so this device's own is unchanged":
    '{restored}. Mas o perfil do backup não pôde ser salvo, então o deste aparelho não mudou',
  "Couldn't restore: this device's storage is full. Nothing was changed. Free up space, then restore again.":
    'Não foi possível restaurar: o armazenamento deste aparelho está cheio. Nada foi alterado. Libere espaço e restaure de novo.',
  "Couldn't restore: this looks like a private window, and Safari doesn't keep photos in one. Nothing was changed. Open Fareleaf in a normal window and restore there.":
    'Não foi possível restaurar: esta parece ser uma janela privada, e o Safari não guarda fotos nela. Nada foi alterado. Abra o Fareleaf em uma janela normal e restaure lá.',
  "Couldn't restore — try again": 'Não foi possível restaurar. Tente de novo',
  'Time for a weekly backup?': 'Hora do backup semanal?',
  'Backup': 'Backup',
  '{n} expense added since your last backup on {date}.': '{n} despesa adicionada desde o último backup, em {date}.',
  '{n} expenses added since your last backup on {date}.': '{n} despesas adicionadas desde o último backup, em {date}.',
  'No backup yet.': 'Nenhum backup ainda.',
  'Save the backup file to iCloud Drive or Google Drive, and you still have your receipts if you lose or change this device.':
    'Salve o arquivo de backup no iCloud Drive ou no Google Drive e você ainda terá seus recibos se perder ou trocar este aparelho.',
  'Last backup {date}': 'Último backup em {date}',
  'Backs up all reports and receipt photos to a file. New device? Tap Restore and choose that file.':
    'Salva todos os relatórios e fotos de recibos em um arquivo. Aparelho novo? Toque em Restaurar e escolha esse arquivo.',
  'Save a copy elsewhere': 'Salvar uma cópia em outro lugar',
  'Not now': 'Agora não',
  'Restore': 'Restaurar',
  'Close search': 'Fechar busca',
  'Search expenses': 'Buscar despesas',
  'Menu': 'Menu',
  'Search all expenses': 'Buscar em todas as despesas',
  'Search all expenses by title, merchant, or amount…':
    'Buscar em todas as despesas por título, estabelecimento ou valor…',
  'Clear search': 'Limpar busca',
  'Close menu': 'Fechar menu',
  'Profile': 'Perfil',
  "Optional — fill in what applies and it'll appear on the summary page of your PDF exports.":
    'Opcional. O que você preencher aparece na página de resumo dos PDFs exportados.',
  'Name': 'Nome',
  'Employee ID': 'Matrícula',
  'Cost Center': 'Centro de custo',
  'Cost center': 'Centro de custo',
  'Project numbers': 'Números de projeto',
  "Save the projects you charge to, then pick one per report — each report's PDF prints its own project number.":
    'Salve os projetos em que você lança despesas e escolha um por relatório. O PDF de cada relatório mostra o número do próprio projeto.',
  'Default': 'Padrão',
  'Make default': 'Tornar padrão',
  'Remove project {project}': 'Remover o projeto {project}',
  'Project number to add': 'Número de projeto a adicionar',
  'Add': 'Adicionar',
  "New reports start on the default and can be switched from the report's own menu.":
    'Novos relatórios começam com o padrão. Você pode trocar no menu de cada relatório.',
  "Changes the app's screens. Exported PDFs and CSVs have their own language, picked when you export a report. Receipts are read as before.":
    'Muda as telas do app. Os PDFs e CSVs exportados têm seu próprio idioma, escolhido ao exportar um relatório. Os recibos são lidos como antes.',
  'Appearance': 'Aparência',
  'Light or dark': 'Claro ou escuro',
  'Automatic': 'Automático',
  'Light': 'Claro',
  'Dark': 'Escuro',
  'Automatic goes by your device\'s own setting. Exported PDFs always have white pages.': '"Automático" segue a configuração do seu aparelho. Os PDFs exportados sempre têm páginas brancas.',
  'PDF logo': 'Logotipo do PDF',
  'Your logo': 'Seu logotipo',
  'None': 'Nenhum',
  'Add your logo': 'Adicionar seu logotipo',
  'Choose another': 'Escolher outro',
  "This picture couldn't be used. Try a PNG or JPEG.": 'Não foi possível usar esta imagem. Tente um PNG ou JPEG.',
  'Printed in place of the Fareleaf logo, in every theme. It stays on this device and goes into your backups.': 'Impresso no lugar do logotipo do Fareleaf, em todos os temas. Fica neste dispositivo e entra nos seus backups.',
  'PDF theme': 'Tema do PDF',
  'Sets the look of the PDFs you export. Plain has no Fareleaf logo.': 'Define o visual dos PDFs que você exporta. Simples não tem o logotipo do Fareleaf.',
  'Forest': 'Floresta',
  'Ocean': 'Oceano',
  'Autumn': 'Outono',
  'Blossom': 'Flor de cerejeira',
  'Lavender': 'Lavanda',
  'Plain': 'Simples',
  'Holiday decorations': 'Decoração de fim de ano',
  "Lights, snow and a greeting on the app's screens from November 15 to January 6. Exported PDFs never show them.":
    'Luzes, neve e uma saudação nas telas do app de 15 de novembro a 6 de janeiro. Os PDFs exportados nunca mostram isso.',
  'Feedback': 'Feedback',
  'Something not working, or missing?': 'Algo não funciona ou está faltando?',
  'Send feedback': 'Enviar feedback',
  "Opens an email in your mail app, with the app's version in the subject. Leave out receipts you don't want to share.":
    'Abre um e-mail no seu app de e-mail, com a versão do app no assunto. Não inclua recibos que você não quer compartilhar.',
  'About': 'Sobre',
  'Fareleaf scans your receipts with on-device OCR, organizes them into expense reports, and exports polished PDFs.':
    'O Fareleaf escaneia seus recibos com reconhecimento de texto no próprio aparelho, organiza tudo em relatórios de despesas e exporta PDFs caprichados.',
  'Everything stays on your device — receipts and reports are stored locally and are never uploaded anywhere. Use the Backup card on the home screen to keep an off-device copy.':
    'Tudo fica no seu aparelho: recibos e relatórios são guardados localmente e nunca são enviados a lugar nenhum. Use o cartão Backup na tela inicial para guardar uma cópia fora do aparelho.',
  "There is no copy on a server, so back up now and then. Clearing this site's data, deleting the app or changing devices can leave you without your receipts. A browser can also clear saved data to free up space or, in a Safari tab, after about a week without a visit.":
    'Não há cópia em um servidor, então faça um backup de vez em quando. Limpar os dados deste site, excluir o app ou trocar de aparelho pode deixar você sem os recibos. O navegador também pode apagar dados salvos para liberar espaço ou, em uma aba do Safari, depois de cerca de uma semana sem visita.',
  'Privacy Policy': 'Política de Privacidade (em inglês)',
  'Terms of Use': 'Termos de Uso (em inglês)',
  'Consumer Health Data Privacy Policy': 'Política de Privacidade de Dados de Saúde (em inglês)',
  'Free, with no ads. The code is public, so anyone can check what the app does.':
    'Grátis, sem anúncios. O código é público, então qualquer pessoa pode conferir o que o app faz.',
  'View the source code': 'Ver o código-fonte',
  'Fareleaf was called Receipts Express before version 1.27.0.':
    'O Fareleaf se chamava Receipts Express antes da versão 1.27.0.',
  'Version {version}': 'Versão {version}',
  'Exported PDFs are your responsibility once saved or shared outside this app.':
    'Os PDFs exportados são sua responsabilidade depois de salvos ou compartilhados fora deste app.',
  'Unsaved receipt': 'Recibo não salvo',
  '{receipt} was still open when the app closed.': '{receipt} ainda estava aberto quando o app foi fechado.',
  'A receipt': 'Um recibo',
  'Continue': 'Continuar',
  'Discard': 'Descartar',
  'No matches': 'Nenhum resultado',
  'Try a different title, merchant, or amount.': 'Tente outro título, estabelecimento ou valor.',
  'Unknown report': 'Relatório desconhecido',
  'Loading…': 'Carregando…',
  'No reports yet': 'Nenhum relatório ainda',
  'Scan a receipt and it starts a report for you. Already have photos of them? Tap Add many and choose them all at once.':
    'Escaneie um recibo e o app cria um relatório para você. Já tem as fotos? Toque em Adicionar vários e escolha todas de uma vez.',
  'Install Fareleaf first': 'Instale o Fareleaf primeiro',
  "Add Fareleaf to your Home Screen before your first receipt. Receipts you scan in Safari don't move over by themselves.":
    'Adicione o Fareleaf à Tela de Início antes do primeiro recibo. Os recibos escaneados no Safari não passam para lá sozinhos.',
  "Open Safari's menu beside the address, then tap Share.":
    'Abra o menu do Safari ao lado do endereço e toque em Compartilhar.',
  'Tap Add to Home Screen. It may be under View More.':
    'Toque em Adicionar à Tela de Início. A opção pode estar mais abaixo, na lista completa.',
  'Open Fareleaf from its new icon.': 'Abra o Fareleaf pelo novo ícone.',
  'Reports': 'Relatórios',
  'Filed': 'Entregues',
  '{n} hidden expense found': '{n} despesa oculta encontrada',
  '{n} hidden expenses found': '{n} despesas ocultas encontradas',
  'Hidden expenses': 'Despesas ocultas',
  "It was saved into a report that had been deleted in another tab, so the app couldn't show it. Bring it back in a new report, then keep or delete it there.":
    'Ela foi salva em um relatório que tinha sido excluído em outra aba, então o app não conseguia mostrá-la. Recupere-a em um novo relatório e depois mantenha ou exclua lá.',
  "They were saved into a report that had been deleted in another tab, so the app couldn't show them. Bring them back in a new report, then keep or delete them there.":
    'Elas foram salvas em um relatório que tinha sido excluído em outra aba, então o app não conseguia mostrá-las. Recupere-as em um novo relatório e depois mantenha ou exclua lá.',
  'Bring it back': 'Recuperar',
  'Bring them back': 'Recuperar',
  'OK': 'OK',
  'Report name': 'Nome do relatório',
  'Report name — e.g. NYC Trip July': 'Nome do relatório, ex.: Recife em julho',
  'Trip dates and meal allowance are optional. With no dates, the report uses the dates on its receipts.':
    'As datas da viagem e a diária de alimentação são opcionais. Sem datas, o relatório usa as dos recibos.',
  'Trip start': 'Início da viagem',
  'Trip end': 'Fim da viagem',
  'Daily meal allowance': 'Diária de alimentação',
  'Allowance currency': 'Moeda da diária',
  'First day meals': 'Refeições do primeiro dia',
  'Last day meals': 'Refeições do último dia',
  'Breakfast amount': 'Valor do café da manhã',
  'Lunch amount': 'Valor do almoço',
  'Dinner amount': 'Valor do jantar',
  "Uncheck a meal your company doesn't pay for on that day of the trip. A third of the daily allowance comes off, or the amount you enter for that meal. This goes by the trip dates you enter.":
    'Desmarque uma refeição que a sua empresa não paga nesse dia da viagem. É descontado um terço da diária, ou o valor que você informar para essa refeição. Valem as datas da viagem informadas.',
  'Cancel': 'Cancelar',
  'Create': 'Criar',
  'Scan receipt': 'Escanear recibo',
  'Add many': 'Adicionar vários',
  'Finish the trip date, or clear all of it.': 'Complete a data da viagem ou apague-a por inteiro.',
  'Close the menu and keep the trip dates already saved?': 'Fechar o menu e manter as datas da viagem já salvas?',
  "One of the fields has something in it that can't be read.": 'Um dos campos tem algo que não pode ser lido.',
  'Close the menu and keep what was already saved?': 'Fechar o menu e manter o que já estava salvo?',
  "Couldn't create the {file} — please try again.": 'Não foi possível criar o arquivo {file}. Tente de novo.',
  'Meals {amount}/day': 'Refeições {amount}/dia',
  'Back to reports': 'Voltar aos relatórios',
  'Exporting PDF…': 'Exportando PDF…',
  'Exporting CSV…': 'Exportando CSV…',
  'Export': 'Exportar',
  'Before you export': 'Antes de exportar',
  'Every expense has a date and an amount, and every one but mileage has a receipt.':
    'Todas as despesas têm data e valor e, exceto as de quilometragem, recibo.',
  'Every expense has a date, an amount and a receipt.': 'Todas as despesas têm data, valor e recibo.',
  'Export as PDF': 'Exportar como PDF',
  'Export as CSV': 'Exportar como CSV',
  'PDF and CSV language': 'Idioma do PDF e do CSV',
  'Personal Amount': 'Valor pessoal',
  'Personal Amount in {currency}': 'Valor pessoal em {currency}',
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
  'Less personal charges, paid by the employee': 'Menos gastos pessoais, pagos pelo funcionário',
  'In US dollars without {currencies}: {amount}': 'Em dólares americanos, sem {currencies}: {amount}',
  'No exchange rate set for {currencies}, so the total is given in each currency.':
    'Não há taxa de câmbio para {currencies}, por isso o total é dado em cada moeda.',
  'Exchange rates entered by the employee: {rates}': 'Taxas de câmbio informadas pelo funcionário: {rates}',
  'US dollar amount charged to the card, entered by the employee: expense {numbers}':
    'Valor em dólares americanos cobrado no cartão, informado pelo funcionário: despesa {numbers}',
  'US dollar amount charged to the card, entered by the employee: expenses {numbers}':
    'Valor em dólares americanos cobrado no cartão, informado pelo funcionário: despesas {numbers}',
  'page {page} of {total}': 'página {page} de {total}',
  'Page {page} of {total}': 'Página {page} de {total}',
  "This receipt's photo could not be read": 'Não foi possível ler a foto deste recibo',
  'No receipt image': 'Sem imagem do recibo',
  '{amount} charged to card': '{amount} cobrados no cartão',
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
    'Valor em {currency} cobrado no cartão, informado pelo funcionário: despesa {numbers}',
  '{currency} amount charged to the card, entered by the employee: expenses {numbers}':
    'Valor em {currency} cobrado no cartão, informado pelo funcionário: despesas {numbers}',
  'Copy to expense system': 'Copiar para o sistema de despesas',
  'Tap a line to copy it, then paste it into Oracle or whichever system you use.':
    'Toque em uma linha para copiá-la e cole no Oracle ou no sistema que você usa.',
  'There are no expenses to copy in this report.': 'Não há despesas para copiar neste relatório.',
  'Every expense is entered. Attach the PDF, then mark the report filed in its menu.':
    'Todas as despesas foram lançadas. Anexe o PDF e marque o relatório como entregue no menu dele.',
  'Expense {at} of {total}': 'Despesa {at} de {total}',
  'Entered': 'Lançada',
  'Changed since you entered it': 'Alterada depois de lançada',
  '{n} expense left to enter': 'Falta lançar {n} despesa',
  '{n} expenses left to enter': 'Falta lançar {n} despesas',
  'Expense type': 'Tipo de despesa',
  'Amount in {currency}': 'Valor em {currency}',
  'Description': 'Descrição',
  'Copied': 'Copiado',
  "Couldn't copy. Type it in instead.": 'Não foi possível copiar. Digite à mão.',
  "Couldn't save that. Please try again.": 'Não foi possível salvar. Tente de novo.',
  'Your personal part, {amount}, is left out.': 'Sua parte pessoal, {amount}, não está incluída.',
  'Previous': 'Anterior',
  'Next': 'Próxima',
  'Mark entered': 'Marcar como lançada',
  'Not entered yet': 'Ainda não lançada',
  'Typing on another computer? Send yourself the list and copy from there.':
    'Vai digitar em outro computador? Envie a lista para você e copie de lá.',
  'Send the list': 'Enviar a lista',
  'List copied. Paste it into an email or a note.': 'Lista copiada. Cole em um e-mail ou uma nota.',
  "Couldn't copy the list. Export the report as a PDF instead.":
    'Não foi possível copiar a lista. Exporte o relatório em PDF.',
  'Match your expense system': 'Adaptar ao seu sistema de despesas',
  'Type each name as its list of expense types has it. They are kept for every report.':
    'Digite cada nome como aparece na lista de tipos de despesa dele. Eles ficam salvos para todos os relatórios.',
  'How it writes dates': 'Como ele escreve as datas',
  '{n} expense is all personal, so it is not listed here.': '{n} despesa é toda pessoal, por isso não aparece aqui.',
  '{n} expenses are all personal, so they are not listed here.':
    '{n} despesas são todas pessoais, por isso não aparecem aqui.',
  'Report settings': 'Configurações do relatório',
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
  'Add trip dates and meal allowance': 'Adicionar datas da viagem e diária de alimentação',
  'Exchange rates': 'Taxas de câmbio',
  'Home currency': 'Moeda principal',
  "The currency of this report's totals, here and in the PDF and CSV. Each home currency has its own exchange rates and card charges, which are kept if you change it.":
    'A moeda dos totais deste relatório, aqui, no PDF e no CSV. Cada moeda principal tem suas próprias taxas de câmbio e valores cobrados no cartão, que continuam salvos se você trocar de moeda.',
  'New reports give their totals in this currency. To change a report you already have, use its own menu.':
    'Os novos relatórios mostram os totais nesta moeda. Para mudar um relatório que você já tem, use o menu dele.',
  'Excludes {currencies}: no rate set': 'sem {currencies}: nenhuma taxa definida',
  'e.g. 1.08': 'ex.: 1.08',
  'Trip dates': 'Datas da viagem',
  "Sets Day 1 for this report's timeline and PDF. Left blank, the report uses the dates on its receipts.":
    'Define o Dia 1 na linha do tempo e no PDF deste relatório. Se ficar em branco, o relatório usa as datas dos recibos.',
  'Not set': 'Não definido',
  'Project Number': 'Número do projeto',
  "Which project this report is charged to — it's printed on the PDF summary page.":
    'O projeto em que este relatório é lançado. Ele aparece na página de resumo do PDF.',
  'A number you add here is saved for your other reports too.': 'O número que você adicionar aqui fica salvo também para os seus outros relatórios.',
  'Charge to': 'Lançar em',
  'Status': 'Situação',
  'Last exported {when}.': 'Última exportação: {when}.',
  'The report has changed since, so export it again to include that.':
    'O relatório mudou desde então, exporte de novo para incluir as mudanças.',
  'Not exported yet.': 'Ainda não exportado.',
  "Mark the report filed once it's in your expense system. Filed reports move to the bottom of the home screen.":
    'Marque o relatório como entregue quando ele estiver no seu sistema de despesas. Os relatórios entregues vão para o fim da tela inicial.',
  'Delete': 'Excluir',
  "Removes this report with all its expenses and receipts. You can undo it for a few seconds afterwards; after that it's gone unless you have a backup.":
    'Remove este relatório com todas as despesas e recibos. Você pode desfazer por alguns segundos; depois disso, só com um backup.',
  'Delete report': 'Excluir relatório',
  'Search expenses in this report': 'Buscar despesas neste relatório',
  'Search title, merchant, or amount…': 'Buscar título, estabelecimento ou valor…',
  '(rename)': '(renomear)',
  '{shown} of {n} match': '{shown} de {n} resultado',
  '{shown} of {n} matches': '{shown} de {n} resultados',
  '{home} total needs a rate for {currencies}': 'O total em {home} precisa da taxa de {currencies}',
  '{amount} in {currency}': '{amount} em {currency}',
  'Personal charges to repay: <b>{amount}</b>': 'Gastos pessoais a devolver: <b>{amount}</b>',
  'No expenses yet': 'Nenhuma despesa ainda',
  'Scan your first receipt, or tap Add many to choose photos you already have.':
    'Escaneie seu primeiro recibo ou toque em Adicionar vários para escolher fotos que você já tem.',
  'Add a date so it lands on the right day': 'Adicione uma data para ficar no dia certo',
  '{amount} charged': '{amount} cobrados',
  'Add expense': 'Adicionar despesa',
  'Taken {when}': 'Feito em {when}',
  'No export date recorded': 'Sem data de exportação registrada',
  'This file is damaged. {records} can be brought back from it.':
    'Este arquivo está danificado. É possível recuperar {records}.',
  'It holds {records}.': 'Ele contém {records}.',
  "{n} record already on this device will be replaced by the copy in the backup, even where this device's copy is newer. That can't be undone.":
    '{n} registro que já está neste aparelho será substituído pela cópia do backup, mesmo que o deste aparelho seja mais recente. Isso não pode ser desfeito.',
  "{n} records already on this device will be replaced by the copy in the backup, even where this device's copy is newer. That can't be undone.":
    '{n} registros que já estão neste aparelho serão substituídos pela cópia do backup, mesmo que os deste aparelho sejam mais recentes. Isso não pode ser desfeito.',
  'No report or expense already on this device will be replaced.':
    'Nenhum relatório ou despesa que já está neste aparelho será substituído.',
  "{n} receipt page the expenses refer to is not in this file, or can't be read, so it will be missing after the restore.":
    '{n} página de recibo citada nas despesas não está neste arquivo ou não pode ser lida, então vai faltar depois da restauração.',
  "{n} receipt pages the expenses refer to are not in this file, or can't be read, so they will be missing after the restore.":
    '{n} páginas de recibo citadas nas despesas não estão neste arquivo ou não podem ser lidas, então vão faltar depois da restauração.',
  '{n} receipt page the expenses refer to is not in this file, so it will be missing after the restore.':
    '{n} página de recibo citada nas despesas não está neste arquivo, então vai faltar depois da restauração.',
  '{n} receipt pages the expenses refer to are not in this file, so they will be missing after the restore.':
    '{n} páginas de recibo citadas nas despesas não estão neste arquivo, então vão faltar depois da restauração.',
  "{n} expense in this file belongs to a report the file doesn't have, so it will be left out. The app had no way to show it.":
    '{n} despesa deste arquivo pertence a um relatório que não está nele, então ficará de fora. O app não tinha como mostrá-la.',
  "{n} expenses in this file belong to a report the file doesn't have, so they will be left out. The app had no way to show them.":
    '{n} despesas deste arquivo pertencem a um relatório que não está nele, então ficarão de fora. O app não tinha como mostrá-las.',
  "{n} expense has an amount this file couldn't hold, so it will be restored as 0. Check it after the restore.":
    '{n} despesa tem um valor que este arquivo não conseguiu guardar, então será restaurada com 0. Confira depois da restauração.',
  "{n} expenses have amounts this file couldn't hold, so they will be restored as 0. Check them after the restore.":
    '{n} despesas têm valores que este arquivo não conseguiu guardar, então serão restauradas com 0. Confira depois da restauração.',
  "{n} report has a daily meal allowance this file couldn't hold, so it will be restored with none. Set it again in the report menu.":
    '{n} relatório tem uma diária de alimentação que este arquivo não conseguiu guardar, então será restaurado sem ela. Defina-a de novo no menu do relatório.',
  "{n} reports have daily meal allowances this file couldn't hold, so they will be restored with none. Set them again in the report menu.":
    '{n} relatórios têm diárias de alimentação que este arquivo não conseguiu guardar, então serão restaurados sem elas. Defina-as de novo no menu de cada relatório.',
  'The name, employee ID, cost center and project numbers saved on this device will be replaced by the ones in the backup.':
    'O nome, a matrícula, o centro de custo e os números de projeto salvos neste aparelho serão substituídos pelos do backup.',
  'The file stops partway through its reports, so any other reports, and expenses and photos, are lost.':
    'O arquivo para no meio dos relatórios, então os outros relatórios, as despesas e as fotos se perderam.',
  'The file stops partway through its expenses. Any after that point are lost, and there is no way to tell how many. So are the photos, which come after them.':
    'O arquivo para no meio das despesas. As que vinham depois se perderam, e não há como saber quantas. As fotos, que vêm em seguida, também.',
  'The file stops partway through its photos. The reports and expenses come before the photos, so the cut lost none of those.':
    'O arquivo para no meio das fotos. Os relatórios e as despesas vêm antes das fotos, então nenhum deles se perdeu.',
  "At least {records} in the file can't be read and will be left out.":
    'Pelo menos {records} do arquivo não podem ser lidos e ficarão de fora.',
  '{n} record has the same id as an earlier one in the file. Only the first of each is used.':
    '{n} registro tem o mesmo ID de um anterior no arquivo. Só o primeiro de cada é usado.',
  '{n} records have the same id as an earlier one in the file. Only the first of each is used.':
    '{n} registros têm o mesmo ID de um anterior no arquivo. Só o primeiro de cada é usado.',
  '{n} photo in the file belongs to no expense that can be read, so it will be left out.':
    '{n} foto do arquivo não pertence a nenhuma despesa que possa ser lida, então ficará de fora.',
  '{n} photos in the file belong to no expense that can be read, so they will be left out.':
    '{n} fotos do arquivo não pertencem a nenhuma despesa que possa ser lida, então ficarão de fora.',
  "If the file held your name, employee ID, cost center and project numbers, they can't be read. The ones on this device stay as they are.":
    'Se o arquivo tinha seu nome, matrícula, centro de custo e números de projeto, eles não podem ser lidos. Os deste aparelho continuam como estão.',
  '{n} expense whose report can\'t be read will go into a new report called "Recovered expenses".':
    '{n} despesa cujo relatório não pode ser lido vai para um novo relatório chamado "Despesas recuperadas".',
  '{n} expenses whose report can\'t be read will go into a new report called "Recovered expenses".':
    '{n} despesas cujo relatório não pode ser lido vão para um novo relatório chamado "Despesas recuperadas".',
  '{n} expense already on this device will stay as it is, because the file has lost its photo.':
    '{n} despesa que já está neste aparelho ficará como está, porque o arquivo perdeu a foto dela.',
  '{n} expenses already on this device will stay as they are, because the file has lost their photos.':
    '{n} despesas que já estão neste aparelho ficarão como estão, porque o arquivo perdeu as fotos delas.',
  'anything after the point where the file stops': 'tudo depois do ponto em que o arquivo para',
  'at least {records}': 'pelo menos {records}',
  '{n} receipt photo': '{n} foto de recibo',
  '{n} receipt photos': '{n} fotos de recibos',
  '{n} photo with no readable expense': '{n} foto sem despesa legível',
  '{n} photos with no readable expense': '{n} fotos sem despesa legível',
  'any profile it held': 'o perfil, se havia um',
  'Not recovered: {list}.': 'Não recuperado: {list}.',
  'Check the amounts against your receipts, and keep the file.':
    'Compare os valores com os recibos e guarde o arquivo.',
  'Restore what can be read?': 'Restaurar o que pode ser lido?',
  'Restore this backup?': 'Restaurar este backup?',
  'Replace and restore': 'Substituir e restaurar',
  'Done': 'Pronto',
  'Backup failed. Try again.': 'Falha no backup. Tente de novo.',
  'Save a copy of your receipts': 'Salve uma cópia dos seus recibos',
  "This browser can clear Fareleaf's saved data if you don't open it for about a week. A backup file keeps a copy. The Home Screen app isn't cleared that way, but it starts empty, so restore your backup there.":
    'Este navegador pode apagar os dados do Fareleaf se você passar cerca de uma semana sem abri-lo. Um arquivo de backup guarda uma cópia. O app na Tela de Início não é apagado assim, mas começa vazio, então restaure seu backup lá.',
  "Couldn't open — try again.": 'Não foi possível abrir. Tente de novo.',
  "Couldn't undo — try again.": 'Não foi possível desfazer. Tente de novo.',
  'You have an unsaved expense in progress. Reloading now will discard it. Reload anyway?':
    'Você tem uma despesa não salva. Se recarregar agora, ela será perdida. Recarregar mesmo assim?',
  'A new version is running. Reload when you have saved.': 'Uma nova versão está em uso. Recarregue depois de salvar.',
  'A new version is ready.': 'Há uma nova versão pronta.',
  'Updating…': 'Atualizando…',
  'Refresh': 'Atualizar',
  'Later': 'Depois',
  'Flight to Denver': 'Voo para Denver',
  'Lunch': 'Almoço',
  'Dinner': 'Jantar',
  'Hotel': 'Hotel',
  'Breakfast': 'Café da manhã',
  'Taxi to the airport': 'Táxi para o aeroporto',
  'Sample report': 'Relatório de exemplo',
  'Denver site visit': 'Visita à unidade de Denver',
  'Trip receipts in.': 'Entram os recibos da viagem.',
  'A finished expense report out.': 'Sai um relatório de despesas pronto.',
  'Free, no ads, and the code is public. Your receipts stay on your device.':
    'Grátis, sem anúncios e com código público. Seus recibos ficam no seu aparelho.',
  'Try it': 'Experimentar',
  'No account and nothing to install.': 'Sem conta e sem nada para instalar.',
  'Scan each receipt': 'Escaneie cada recibo',
  'Take a photo. Fareleaf reads the merchant, date and amount for you to check.':
    'Tire uma foto. O Fareleaf lê o estabelecimento, a data e o valor para você conferir.',
  'See the trip day by day': 'Veja a viagem dia a dia',
  'Each receipt goes under its date, with your daily meal allowance worked out.':
    'Cada recibo fica na sua data, com a diária de alimentação já calculada.',
  'Send one PDF': 'Envie um só PDF',
  'Export a report with every receipt attached, or a CSV for a spreadsheet.':
    'Exporte um relatório com todos os recibos anexados, ou um CSV para uma planilha.',
  'Source code': 'Código-fonte',
  'It reads receipts in English, French, Spanish, German, Italian, Portuguese, Dutch, Japanese and Chinese. With other languages, expect to type most of it in yourself.':
    'Lê recibos em português, inglês, francês, espanhol, alemão, italiano, holandês, japonês e chinês. Em outros idiomas, você vai precisar digitar quase tudo.',
  'Happy Thanksgiving, and safe travels this holiday.': 'Feliz Dia de Ação de Graças e boa viagem.',
  'Happy holidays, and safe travels into the new year.': 'Boas festas e boa viagem no ano novo.',
  "Couldn't save: this looks like a private window, and Safari doesn't keep photos in one. Open Fareleaf in a normal window and add the receipt there. Anything saved in a private window is erased when it closes.":
    'Não foi possível salvar: esta parece ser uma janela privada, e o Safari não guarda fotos nela. Abra o Fareleaf em uma janela normal e adicione o recibo lá. Tudo o que é salvo em uma janela privada é apagado quando ela fecha.',
  'Expenses, {month}': 'Despesas, {month}',
  'Recovered expenses': 'Despesas recuperadas',
  'Fareleaf was updated in another tab. Reload this tab to keep using it?':
    'O Fareleaf foi atualizado em outra aba. Recarregar esta aba para continuar usando?',
  'Food not totalled · meals in more than one currency': 'Refeições sem total · em mais de uma moeda',
  'Food not totalled · no exchange rate for {currencies}': 'Refeições sem total · sem taxa de câmbio para {currencies}',
  'Food {used} used · {rest} over': 'Refeições: {used} usados · {rest} a mais',
  'Food {used} used · {rest} left': 'Refeições: {used} usados · restam {rest}',
  'Food {used} used of {allowance} · {rest} over': 'Refeições: {used} usados de {allowance} · {rest} a mais',
  'Food {used} used of {allowance} · {rest} left': 'Refeições: {used} usados de {allowance} · restam {rest}',
  'Mixed currencies': 'Moedas diferentes',
  'No {currencies} rate': 'Sem taxa para {currencies}',
  'Meals today': 'Refeições de hoje',
  "Set the allowance's currency in the report's menu": 'Defina a moeda da diária no menu do relatório',
  "Add the exchange rate in the report's menu": 'Adicione a taxa de câmbio no menu do relatório',
  '{used} of {allowance} used': '{used} usados de {allowance}',
  '{amount} over': '{amount} a mais',
  '{amount} left': 'restam {amount}',
  'This PDF has {n} pages — receipts are limited to {most} pages per file. Try a shorter document.':
    'Este PDF tem {n} páginas. Os recibos podem ter no máximo {most} páginas por arquivo. Tente um documento menor.',
  'No receipt': 'Sem recibo',
  'No exchange rate': 'Sem taxa de câmbio',
  '{currencies} has no exchange rate, so the {home} total leaves out {expenses}':
    '{currencies} está sem taxa de câmbio, então o total em {home} não inclui {expenses}',
  '{currencies} have no exchange rate, so the {home} total leaves out {expenses}':
    '{currencies} estão sem taxa de câmbio, então o total em {home} não inclui {expenses}',
  '{currencies} has no exchange rate, so the {home} total leaves it out':
    '{currencies} está sem taxa de câmbio, então fica fora do total em {home}',
  '{currencies} have no exchange rate, so the {home} total leaves them out':
    '{currencies} estão sem taxa de câmbio, então ficam fora do total em {home}',
  'The meal allowance has no currency set. Add one in the report menu':
    'A diária de alimentação está sem moeda. Defina uma no menu do relatório',
  'Meals': 'Refeições',
  'Travel': 'Viagem',
  'Lodging': 'Hospedagem',
  'Transport': 'Transporte',
  'Supplies': 'Material de escritório',
  'Entertainment': 'Representação',
  'Other': 'Outros',
  'Enter the three-letter currency code, such as USD, EUR or GBP.':
    'Digite o código de três letras da moeda, como USD, EUR ou GBP.',
  '{n} {currency} expense': '{n} despesa em {currency}',
  '{n} {currency} expenses': '{n} despesas em {currency}',
  'Check the year in the date: it has to be between 1900 and 2099.':
    'Confira o ano da data: ele precisa estar entre 1900 e 2099.',
  'Day {n}': 'Dia {n}',
  'Pre-trip': 'Antes da viagem',
  'reports': 'relatórios',
  'expenses': 'despesas',
  'images': 'imagens',

  // The trip summary, its finish, and Everything is included
  'Trip summary': 'Resumo da viagem',
  '{n} day': '{n} dia',
  '{n} days': '{n} dias',
  '{n} more expense to check': 'Mais {n} despesa para conferir',
  '{n} more expenses to check': 'Mais {n} despesas para conferir',
  'By day': 'Por dia',
  'By category': 'Por categoria',
  'Meal allowance': 'Diária de alimentação',
  'The look of your PDF': 'A aparência do seu PDF',
  '{theme} theme, in {language}': 'Tema: {theme}, idioma: {language}',
  'Change': 'Alterar',
  'Your report is ready': 'Seu relatório está pronto',
  '{n} expense in one PDF. The total is {total}.': '{n} despesa em um só PDF. O total é {total}.',
  '{n} expenses in one PDF. The total is {total}.': '{n} despesas em um só PDF. O total é {total}.',
  '{n} expense in one CSV. The total is {total}.': '{n} despesa em um só CSV. O total é {total}.',
  '{n} expenses in one CSV. The total is {total}.': '{n} despesas em um só CSV. O total é {total}.',
  'Mark as filed': 'Marcar como entregue',
  'Filed. The report is now at the bottom of the home screen.':
    'Entregue. O relatório agora está no fim da tela inicial.',
  'Export again': 'Exportar de novo',
  'Everything is included': 'Tudo está incluído',
  'Every feature is free, with no account and no ads.':
    'Todos os recursos são gratuitos, sem conta e sem anúncios.',
  'Getting receipts in': 'Adicionar recibos',
  'Reads the receipt for you': 'Lê o recibo para você',
  'Take a photo, or add a PDF or an email. Check what it filled in, and save.':
    'Tire uma foto ou adicione um PDF ou e-mail. Confira o que foi preenchido e salve.',
  'Adds a whole week at once': 'Adiciona uma semana inteira de uma vez',
  'Choose all your photos together. They are sorted by date, and you see which ones need a look.':
    'Escolha todas as fotos juntas. Elas são ordenadas por data, e você vê quais precisam ser conferidas.',
  '{n} receipt': '{n} recibo',
  '{n} receipts': '{n} recibos',
  'Handles other currencies': 'Aceita outras moedas',
  'During the trip': 'Durante a viagem',
  'Meal allowance, day by day': 'Diária de alimentação, dia a dia',
  'See what is left each day, without the meals your company skips.':
    'Veja quanto resta a cada dia, sem as refeições que sua empresa não cobre.',
  'Hotel bill splitting': 'Divisão da conta do hotel',
  'Move breakfast or the minibar to its own category. Both keep the receipt.':
    'Passe o café da manhã ou o frigobar para a categoria certa. As duas despesas mantêm o recibo.',
  'Hotel bill': 'Conta do hotel',
  "Enter the distance and your company's rate. The app never tracks where you are.":
    'Informe a distância e a taxa da sua empresa. O app nunca rastreia onde você está.',
  'The finished report': 'O relatório pronto',
  'PDF themes': 'Temas do PDF',
  'A summary with the total, then a page for every receipt, in the look you choose.':
    'Um resumo com o total e depois uma página para cada recibo, com a aparência que você escolher.',
  'Your own logo': 'Seu próprio logotipo',
  "Print your company's logo on the PDF in place of Fareleaf's.": 'Coloque no PDF o logotipo da sua empresa no lugar do logotipo do Fareleaf.',
  'Reports in other languages': 'Relatórios em outros idiomas',
  'Use the app in one language and send the report in another.':
    'Use o app em um idioma e envie o relatório em outro.',
  'CSV, or copy it across': 'CSV, ou copie os dados',
  "Open it in a spreadsheet, or copy each expense into your company's system.":
    'Abra em uma planilha ou copie cada despesa para o sistema da sua empresa.',
  'Your receipts stay with you': 'Seus recibos ficam com você',
  'They are read and kept on this device, and never uploaded. The app works with no signal, too.':
    'Eles são lidos e guardados neste dispositivo e nunca são enviados. O app também funciona sem sinal.',
  "Keep a backup file, so that losing the phone doesn't lose the trip.":
    'Guarde um arquivo de backup, para que perder o celular não signifique perder a viagem.',

  // Help: src/help.ts and its screens
  "What's new": 'Novidades',
  'Help and FAQ': 'Ajuda e perguntas frequentes',
  'How to do each thing, step by step, and answers to common questions.':
    'Como fazer cada coisa, passo a passo, e respostas às perguntas mais comuns.',
  'Common questions': 'Perguntas frequentes',
  "Didn't find your answer?": 'Não encontrou a resposta?',
  'Show me how': 'Ver como fazer',
  'Scan a receipt': 'Escanear um recibo',
  'Tap <b>Scan receipt</b> and take a photo with the whole receipt in it.':
    'Toque em <b>Escanear recibo</b> e tire uma foto em que apareça o recibo inteiro.',
  'Check what it filled in. The amount and the date matter most.':
    'Confira o que foi preenchido. O valor e a data são o mais importante.',
  'Tap <b>Save expense</b>. From the home screen, it goes into the report its date belongs to, or starts a new one.':
    'Toque em <b>Salvar despesa</b>. Na tela inicial, a despesa vai para o relatório correspondente à data dela ou começa um novo.',
  'For a stack of paper receipts, tap <b>Save and scan next</b> instead.':
    'Para uma pilha de recibos em papel, toque em <b>Salvar e escanear o próximo</b>.',
  'Add many receipts at once': 'Adicionar muitos recibos de uma vez',
  'Tap <b>Add many</b> and choose all the photos and PDFs together.':
    'Toque em <b>Adicionar vários</b> e escolha todas as fotos e PDFs juntos.',
  'Open each one listed under <b>To check</b>, and compare it with its photo.':
    'Abra cada um dos que aparecem em <b>Para conferir</b> e compare com a foto.',
  'From the home screen, they are sorted into reports by date. Inside a report, they all go into that one.':
    'Na tela inicial, eles são separados em relatórios pela data. Dentro de um relatório, todos vão para ele.',
  'In Fareleaf, tap <b>Paste an email</b> and paste it into the box.':
    'No Fareleaf, toque em <b>Colar um e-mail</b> e cole no quadro.',
  'Put Fareleaf on your phone': 'Colocar o Fareleaf no seu celular',
  "On Android, use the install option in Chrome's menu instead.":
    'No Android, use a opção de instalar no menu do Chrome.',
  'Already have receipts in Safari? Tap <b>Back up now</b> there, then <b>Restore</b> that file in the new app.':
    'Já tem recibos no Safari? Toque lá em <b>Fazer backup agora</b> e depois em <b>Restaurar</b> no novo app para abrir esse arquivo.',
  'Set the trip dates and meal allowance': 'Definir as datas da viagem e a diária de alimentação',
  'Open the report, then the menu at the top of it.': 'Abra o relatório e depois o menu na parte de cima.',
  'Under <b>Trip dates</b>, enter the first and last day.':
    'Em <b>Datas da viagem</b>, informe o primeiro e o último dia.',
  'Under <b>Daily meal allowance</b>, enter what your company pays for a day.':
    'Em <b>Diária de alimentação</b>, informe quanto a sua empresa paga por dia.',
  'Enter receipts in another currency': 'Adicionar recibos em outra moeda',
  'Enter the amount as it is on the receipt, and check the currency beside it.':
    'Informe o valor como está no recibo e confira a moeda ao lado.',
  'If you know what your card was charged, enter that on the expense. It is used instead of the rate.':
    'Se você sabe quanto foi cobrado no cartão, informe na despesa. Esse valor é usado no lugar da taxa.',
  'Totals are in US dollars until you choose another <b>Home currency</b> in the menu.':
    'Os totais ficam em dólares americanos até você escolher outra <b>Moeda principal</b> no menu.',
  'Split a hotel bill': 'Dividir uma conta de hotel',
  'Open the hotel expense and check that its category is <b>Lodging</b>.':
    'Abra a despesa do hotel e confira se a categoria é <b>Hospedagem</b>.',
  'Tap <b>Split this bill</b>, and enter the amount, date and category of the first item, such as breakfast.':
    'Toque em <b>Dividir esta conta</b> e informe o valor, a data e a categoria do primeiro item, como o café da manhã.',
  'Add any other items, then tap <b>Save expense</b>.': 'Adicione os outros itens e toque em <b>Salvar despesa</b>.',
  "The items come off the hotel's amount, so the report's total stays the same. Each one keeps the receipt.":
    'Os itens são descontados do valor do hotel, então o total do relatório não muda. Cada um mantém o recibo.',
  'Add mileage': 'Adicionar quilometragem',
  'In a report, tap <b>Add expense</b>, then <b>Mileage</b>.':
    'Em um relatório, toque em <b>Adicionar despesa</b> e depois em <b>Quilometragem</b>.',
  'Enter the distance and the rate your company pays.': 'Informe a distância e a tarifa que a sua empresa paga.',
  'Enter a title, such as where you drove, then tap <b>Save expense</b>.':
    'Informe um título, como o lugar aonde você foi, e toque em <b>Salvar despesa</b>.',
  'Leave out what you pay yourself': 'Deixar de fora o que você paga',
  'Open the expense, then <b>More details</b>.': 'Abra a despesa e depois <b>Mais detalhes</b>.',
  'Under <b>Personal amount (you repay)</b>, enter your part of it.':
    'Em <b>Valor pessoal (você devolve)</b>, informe a sua parte.',
  'Tap <b>Save expense</b>. The PDF takes your part off the total your company pays.':
    'Toque em <b>Salvar despesa</b>. O PDF desconta a sua parte do total que a empresa paga.',
  'Export a finished report': 'Exportar um relatório pronto',
  'Open the report and tap <b>Export</b>.': 'Abra o relatório e toque em <b>Exportar</b>.',
  'Fix anything listed under <b>Before you export</b>.': 'Corrija o que aparecer em <b>Antes de exportar</b>.',
  'Tap <b>Export as PDF</b> for a report with every receipt in it, or <b>Export as CSV</b> for a spreadsheet.':
    'Toque em <b>Exportar como PDF</b> para um relatório com todos os recibos ou em <b>Exportar como CSV</b> para uma planilha.',
  'Send the file, then tap <b>Mark as filed</b>.': 'Envie o arquivo e toque em <b>Marcar como entregue</b>.',
  'To give the file another theme or language, tap <b>Change</b> before you export.':
    'Para dar outro tema ou idioma ao arquivo, toque em <b>Alterar</b> antes de exportar.',
  'Put your name, project and logo on the PDF': 'Colocar seu nome, projeto e logotipo no PDF',
  'On the home screen, open the menu at the top.': 'Na tela inicial, abra o menu na parte de cima.',
  'Under <b>Profile</b>, enter your name, employee ID and cost center.':
    'Em <b>Perfil</b>, informe seu nome, ID de funcionário e centro de custo.',
  'Under <b>Project numbers</b>, add the projects you charge to. Pick one for each report in its own menu.':
    'Em <b>Números de projeto</b>, adicione os projetos em que você lança despesas. Escolha um para cada relatório no menu dele.',
  'Under <b>PDF theme</b> and <b>PDF logo</b>, choose how it looks.':
    'Em <b>Tema do PDF</b> e <b>Logotipo do PDF</b>, escolha a aparência.',
  'Copy expenses into Oracle or another system': 'Copiar despesas para o Oracle ou outro sistema',
  'Tap <b>Copy to expense system</b>.': 'Toque em <b>Copiar para o sistema de despesas</b>.',
  'Tap <b>Mark entered</b> to go on to the next expense.':
    'Toque em <b>Marcar como lançada</b> para ir para a próxima despesa.',
  'Keeping your receipts safe': 'Manter seus recibos seguros',
  'Back up your receipts': 'Fazer backup dos seus recibos',
  'On the home screen, tap <b>Back up now</b>.': 'Na tela inicial, toque em <b>Fazer backup agora</b>.',
  'Save the file somewhere other than this device, such as iCloud Drive or Google Drive.':
    'Salve o arquivo fora deste aparelho, por exemplo no iCloud Drive ou no Google Drive.',
  'One file holds every report and every receipt photo. Make a new one after each trip.':
    'Um só arquivo guarda todos os relatórios e todas as fotos de recibos. Faça um novo depois de cada viagem.',
  'Move to a new phone or computer': 'Mudar para um novo celular ou computador',
  'On the old device, tap <b>Back up now</b> and save the file where both can reach it.':
    'No aparelho antigo, toque em <b>Fazer backup agora</b> e salve o arquivo onde os dois possam abri-lo.',
  'On the new one, open Fareleaf and tap <b>Restore</b>.': 'No novo, abra o Fareleaf e toque em <b>Restaurar</b>.',
  'Choose the file, then check that your reports are there.':
    'Escolha o arquivo e confira se os seus relatórios estão lá.',
  'Reports already on the new device stay, unless the file has a copy of them.':
    'Os relatórios que já estão no aparelho novo ficam, a menos que o arquivo tenha uma cópia deles.',
  'Where are my receipts kept?': 'Onde ficam os meus recibos?',
  'Can I lose my receipts?': 'Posso perder os meus recibos?',
  'Can I use it on both my phone and my computer?': 'Posso usar no celular e no computador?',
  'Yes, but each keeps its own receipts. To bring them across, back up on one and restore on the other.':
    'Sim, mas cada um guarda os próprios recibos. Para passá-los, faça backup em um e restaure no outro.',
  'Can my company see my receipts?': 'A minha empresa pode ver os meus recibos?',
  'Does it cost anything?': 'Custa alguma coisa?',
  'Which receipts can it read?': 'Quais recibos ele consegue ler?',
  'It read something wrong. What can I do?': 'Ele leu algo errado. O que posso fazer?',
  'Type over it, before you save or later. A flat receipt in good light, with the photo in focus, is read best. If the photo is sideways, tap <b>Rotate</b>.':
    'Corrija, antes de salvar ou depois. Um recibo bem esticado, com boa luz e foto nítida, é lido melhor. Se a foto estiver de lado, toque em <b>Girar</b>.',
  'Why does a total leave some expenses out?': 'Por que um total deixa algumas despesas de fora?',
  'I deleted something by mistake. Can I get it back?': 'Excluí algo por engano. Posso recuperar?',
  'Tap <b>Undo</b> within 20 seconds. After that, only a backup you made earlier can bring it back.':
    'Toque em <b>Desfazer</b> em até 20 segundos. Depois disso, só um backup feito antes pode trazer de volta.',
  'Where did my report go?': 'Para onde foi o meu relatório?',
  'A report marked as filed moves to the bottom of the home screen, under <b>Filed</b>. To move it back, open its menu and change its <b>Status</b>.':
    'Um relatório marcado como entregue vai para o fim da tela inicial, em <b>Entregues</b>. Para trazê-lo de volta, abra o menu dele e mude a <b>Situação</b>.',
  'How do I get the newest version?': 'Como obtenho a versão mais nova?',
  'When the app says that a new version is ready, tap <b>Refresh</b>. Your receipts stay as they are.':
    'Quando o app disser que há uma nova versão pronta, toque em <b>Atualizar</b>. Os seus recibos ficam como estão.',
  'Add one from inside a report, in its settings.': 'Adicione um dentro de um relatório, nas configurações dele.',
  'It is now inside each report too, and the receipt goes straight into that one.':
    'Agora também está dentro de cada relatório, e o recibo vai direto para ele.',
  'Before you export, see what the trip came to and what is still missing.':
    'Antes de exportar, veja quanto a viagem custou e o que ainda falta.',
  'Receipts are read more accurately': 'Os recibos são lidos com mais precisão',
  'A newer text reader gets the amount and the date right far more often. It reads Japanese and Chinese too.':
    'Um leitor de texto mais novo acerta o valor e a data com muito mais frequência. Ele também lê japonês e chinês.',
  'Totals no longer have to be in US dollars.': 'Os totais não precisam mais ser em dólares americanos.',
  'Copy the email and paste it in. The merchant, date and total are filled in for you.':
    'Copie o e-mail e cole. O estabelecimento, a data e o total são preenchidos para você.',
  'Dark mode': 'Modo escuro',
  'It follows your device. To choose light or dark yourself, open <b>Appearance</b> in the menu.':
    'Ele segue o seu aparelho. Para escolher claro ou escuro, abra <b>Aparência</b> no menu.',

  // Exchange rates that are looked up: src/rates.ts
  'Each expense uses the rate for its date from Frankfurter (frankfurter.dev), based on central bank rates. To use one rate for the whole report, enter what 1 unit is in {currency}. An expense with a card charge uses that instead.':
    'Cada despesa usa a taxa da sua data fornecida pelo Frankfurter (frankfurter.dev), com base nas taxas dos bancos centrais. Para usar uma só taxa em todo o relatório, informe quanto vale 1 unidade em {currency}. Se a despesa tiver o valor cobrado no cartão, ele é usado.',
  'Enter what 1 unit of each currency is in {currency}. An expense with a card charge uses that instead.':
    'Informe quanto vale 1 unidade de cada moeda em {currency}. Se a despesa tiver o valor cobrado no cartão, ele é usado.',
  'Looking up rates…': 'Buscando taxas…',
  'Look up rates': 'Buscar taxas',
  "Couldn't get the rates. Check your connection and try again, or enter a rate.":
    'Não foi possível obter as taxas. Verifique a conexão e tente de novo, ou informe uma taxa.',
  'No published rate was found for every date. Enter a rate for what is missing.':
    'Não há taxa publicada para todas as datas. Informe a que falta.',
  'Entered by you': 'Informadas por você',
  'Look up exchange rates': 'Buscar taxas de câmbio',
  "Gets the rate for each expense's date from Frankfurter (frankfurter.dev), based on central bank rates. Only the currencies and dates are sent, never a receipt, a merchant or an amount.":
    'Obtém a taxa da data de cada despesa no Frankfurter (frankfurter.dev), com base nas taxas dos bancos centrais. Só as moedas e as datas são enviadas, nunca um recibo, um estabelecimento ou um valor.',
  "Exchange rates for each expense's date from Frankfurter (frankfurter.dev), based on central bank rates":
    'Taxas de câmbio da data de cada despesa, do Frankfurter (frankfurter.dev), com base nas taxas dos bancos centrais',
  '<b>New in the privacy policy:</b> the app now looks up exchange rates at Frankfurter (frankfurter.dev). It sends currencies and dates, never your receipts. You can turn this off in the menu.':
    '<b>Novidade na política de privacidade:</b> agora o app busca as taxas de câmbio no Frankfurter (frankfurter.dev). Ele envia moedas e datas, nunca seus recibos. Você pode desativar isso no menu.',
  'The rate for each date is looked up for you. Or enter exactly what your card was charged.':
    'O app busca a taxa de cada data para você. Ou informe o valor exato cobrado no seu cartão.',
  'Under <b>Exchange rates</b>, see the rate found for each date, or enter one of your own.':
    'Em <b>Taxas de câmbio</b>, veja a taxa encontrada para cada data ou informe a sua.',
  "Rates come from Frankfurter (frankfurter.dev), based on central bank rates. Your bank's own rate will differ a little.":
    'As taxas vêm do Frankfurter (frankfurter.dev) e se baseiam nas dos bancos centrais. A do seu banco será um pouco diferente.',
  'Only the ones you send. Receipts and reports stay on this device until you export or share a file yourself.':
    'Só os que você enviar. Os recibos e relatórios ficam neste aparelho até você mesmo exportar ou compartilhar um arquivo.',
  "They have no exchange rate yet. Connect to the internet and open the report, and the app looks it up. Or enter one in the report's menu, under <b>Exchange rates</b>.":
    'Elas ainda não têm taxa de câmbio. Conecte-se à internet e abra o relatório, e o app busca a taxa. Ou informe-a no menu do relatório, em <b>Taxas de câmbio</b>.',
  'Automatic exchange rates': 'Taxas de câmbio automáticas',
  "Each expense in another currency gets the rate for its own date. You can still enter your own, or your card's charge.":
    'Cada despesa em outra moeda usa a taxa da própria data. Você ainda pode informar a sua, ou o valor cobrado no cartão.',
}
