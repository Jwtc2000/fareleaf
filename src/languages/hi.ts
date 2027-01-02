import type { Key } from './es'

/** Hindi, with "आप". {names} and <marks> stay as they are in the key. */
export const hi: Record<Key, string> = {
  'Paste an email': 'ईमेल पेस्ट करें',
  'Add a receipt from an email': 'ईमेल से रसीद जोड़ें',
  'Open the email, select all of its text and copy it.': 'ईमेल खोलें, उसका पूरा टेक्स्ट चुनें और कॉपी करें।',
  'Come back here and paste it into the box.': 'यहाँ वापस आएँ और उसे बॉक्स में पेस्ट करें।',
  'Paste the email here': 'ईमेल यहाँ पेस्ट करें',
  'Touch and hold here, then tap Paste': 'यहाँ दबाकर रखें, फिर पेस्ट पर टैप करें',
  'Click here and paste': 'यहाँ क्लिक करें और पेस्ट करें',
  'Read on this device. Pictures in the email are left out.':
    'इसी डिवाइस पर पढ़ा जाता है। ईमेल की तस्वीरें शामिल नहीं होतीं।',
  'Is the receipt attached to the email as a PDF or a photo? Save it to this device, then choose it.':
    'क्या रसीद ईमेल के साथ PDF या फ़ोटो के रूप में लगी है? उसे इस डिवाइस पर सेव करें, फिर चुनें।',
  'Choose a file': 'फ़ाइल चुनें',
  "There's no amount in what you pasted. Copy the whole email and paste it again. If the receipt is attached to it, save the attachment and add that.":
    'आपने जो पेस्ट किया उसमें कोई रकम नहीं है। पूरा ईमेल कॉपी करके फिर से पेस्ट करें। अगर रसीद अटैचमेंट में है, तो अटैचमेंट सेव करें और उसे जोड़ें।',
  "Your mail app didn't hand over the email. Copy its text and paste it here, or save the email first and add the file.":
    'आपके मेल ऐप ने ईमेल नहीं दिया। उसका टेक्स्ट कॉपी करके यहाँ पेस्ट करें, या पहले ईमेल सेव करें और फ़ाइल जोड़ें।',
  'Wait until these receipts are read, then add more.': 'इन रसीदों के पढ़े जाने तक रुकें, फिर और जोड़ें।',
  'One receipt at a time here. To add several, go back and use Add many.':
    'यहाँ एक बार में एक ही रसीद जुड़ती है। कई रसीदें जोड़ने के लिए वापस जाएँ और “कई जोड़ें” इस्तेमाल करें।',
  'Drop to add': 'जोड़ने के लिए छोड़ें',
  'Details read from the email. Check them below.': 'ईमेल से जानकारी पढ़ ली गई है। नीचे जाँचें।',
  'No amount found in the email. Enter it below.': 'ईमेल में रकम नहीं मिली। नीचे भरें।',
  "Fareleaf can't open this kind of Outlook file. Open the email, copy all of its text, and paste it instead.":
    'Fareleaf इस तरह की Outlook फ़ाइल नहीं खोल सकता। ईमेल खोलें, उसका पूरा टेक्स्ट कॉपी करें और पेस्ट करें।',
  "Couldn't read that email. Copy its text and paste it instead.":
    'यह ईमेल नहीं पढ़ा जा सका। उसका टेक्स्ट कॉपी करके पेस्ट करें।',
  'This email has {n} receipts in it. Go back and use Add many to add them all.':
    'इस ईमेल में {n} रसीदें हैं। सभी जोड़ने के लिए वापस जाएँ और “कई जोड़ें” इस्तेमाल करें।',
  "There's no text in that email. If the receipt is attached to it, save the attachment and add that.":
    'इस ईमेल में कोई टेक्स्ट नहीं है। अगर रसीद अटैचमेंट में है, तो अटैचमेंट सेव करें और उसे जोड़ें।',
  'Pasted email': 'पेस्ट किया गया ईमेल',
  'Language': 'भाषा',
  'Same as this device': 'इस डिवाइस जैसी',
  "Couldn't load that language. Connect to the internet and try again.":
    'यह भाषा लोड नहीं हो सकी। इंटरनेट से कनेक्ट करके फिर से कोशिश करें।',
  'Stop adding receipts? The ones already read stay in the app.':
    'रसीदें जोड़ना रोकें? जो पढ़ी जा चुकी हैं, वे ऐप में रहेंगी।',
  'Discard this expense? Your typed details and photo will be lost.':
    'यह खर्च हटा दें? आपकी भरी हुई जानकारी और फ़ोटो चली जाएगी।',
  'Undo': 'पहले जैसा करें',
  'Saved to {report}. Ready for the next receipt.': '{report} में सेव हो गया। अगली रसीद स्कैन कर सकते हैं।',
  'Removed {n} receipt': '{n} रसीद हटाई गई',
  'Removed {n} receipts': '{n} रसीदें हटाई गईं',
  'Added to {report}': '{report} में जोड़ा गया',
  'Open': 'खोलें',
  'Your receipts add up to about {n} MB, which is more than one backup file can hold. Export the reports you no longer need as PDFs, delete them here, and back up again.':
    'आपकी रसीदें कुल मिलाकर लगभग {n} MB की हैं, जो एक बैकअप फ़ाइल में नहीं समा सकतीं। जिन रिपोर्ट की ज़रूरत नहीं है, उन्हें PDF में एक्सपोर्ट करें, यहाँ से हटाएँ और फिर से बैकअप लें।',
  'Backup has two {records} with the same id': 'बैकअप में दो {records} की ID एक जैसी है',
  'Backup image #{n} is missing an id': 'बैकअप की इमेज {n} में ID नहीं है',
  'Backup image "{id}" is missing its image data': 'बैकअप की इमेज "{id}" में इमेज डेटा नहीं है',
  'Backup image "{id}" is not an embedded image data URL': 'बैकअप की इमेज "{id}" एम्बेड की हुई इमेज नहीं है',
  'Backup image "{id}" exceeds the per-image size limit': 'बैकअप की इमेज "{id}" एक इमेज की अधिकतम सीमा से बड़ी है',
  'That file is larger than any Fareleaf backup can be': 'यह फ़ाइल Fareleaf के किसी भी बैकअप से बड़ी है',
  'That file is too large for this browser to read, or could not be opened':
    'यह फ़ाइल इस ब्राउज़र के लिए बहुत बड़ी है या खोली नहीं जा सकी',
  "That file isn't valid JSON, so it isn't a Fareleaf backup":
    'यह फ़ाइल सही JSON नहीं है, इसलिए यह Fareleaf का बैकअप नहीं है',
  'Not a Fareleaf backup file': 'यह Fareleaf की बैकअप फ़ाइल नहीं है',
  'This backup was made by a newer version of Fareleaf — update the app, then restore it':
    'यह बैकअप Fareleaf के नए वर्शन में बना है। पहले ऐप अपडेट करें, फिर इसे रिस्टोर करें',
  'Backup file is missing its reports list': 'बैकअप फ़ाइल में रिपोर्ट की सूची नहीं है',
  'Backup file has a malformed expenses list': 'बैकअप फ़ाइल में खर्चों की सूची खराब है',
  'Backup file has a malformed images list': 'बैकअप फ़ाइल में इमेज की सूची खराब है',
  'Backup file has more than {most} reports': 'बैकअप फ़ाइल में {most} से ज़्यादा रिपोर्ट हैं',
  'Backup file has more than {most} expenses': 'बैकअप फ़ाइल में {most} से ज़्यादा खर्च हैं',
  'Backup file has too many images': 'बैकअप फ़ाइल में बहुत ज़्यादा इमेज हैं',
  'Backup report #{n} is malformed': 'बैकअप की रिपोर्ट {n} खराब है',
  'Backup expense #{n} is malformed': 'बैकअप का खर्च {n} खराब है',
  'Backup expense #{n} lists more than {most} receipt pages': 'बैकअप के खर्च {n} में रसीद के {most} से ज़्यादा पेज हैं',
  'Backup images exceed the total size limit': 'बैकअप की इमेज कुल आकार की सीमा से ज़्यादा हैं',
  'Backup profile is malformed': 'बैकअप की प्रोफ़ाइल खराब है',
  'Backup profile has more than {most} project numbers': 'बैकअप की प्रोफ़ाइल में {most} से ज़्यादा प्रोजेक्ट नंबर हैं',
  'Untitled expense': 'बिना शीर्षक का खर्च',
  'Backup file created — check it saved': 'बैकअप फ़ाइल बन गई है। देख लें कि वह सेव हुई है',
  'The backup file is in the downloads on this device. Save a copy somewhere else too, such as iCloud Drive or Google Drive.':
    'बैकअप फ़ाइल इस डिवाइस के डाउनलोड में है। एक कॉपी कहीं और भी सेव करें, जैसे iCloud Drive या Google Drive में।',
  '{list} and {n} more': '{list} और {n} अन्य',
  "Backup file created, but this browser couldn't read the receipt photo for {titles}, so it isn't in the file. Everything else is. Add the photo again, then back up once more.":
    'बैकअप फ़ाइल बन गई है, लेकिन यह ब्राउज़र {titles} की रसीद की फ़ोटो नहीं पढ़ सका, इसलिए वह फ़ाइल में नहीं है। बाकी सब कुछ है। फ़ोटो फिर से जोड़ें, फिर एक बार और बैकअप लें।',
  "This device's storage is full, so the rest weren't added. Free up space, then add the rest.":
    'इस डिवाइस का स्टोरेज भर गया है, इसलिए बाकी रसीदें नहीं जुड़ीं। जगह खाली करें, फिर बाकी जोड़ें।',
  "Couldn't load the part of the app that reads receipts. If you're offline, connect once so it can load, then try again.":
    'ऐप का रसीद पढ़ने वाला हिस्सा लोड नहीं हो सका। अगर आप ऑफ़लाइन हैं, तो एक बार इंटरनेट से कनेक्ट करें ताकि यह लोड हो जाए, फिर से कोशिश करें।',
  'Receipt': 'रसीद',
  "Couldn't save this one. Try adding it again.": 'यह रसीद सेव नहीं हो सकी। इसे फिर से जोड़कर देखें।',
  'Something went wrong, so the rest were not added.': 'कुछ गड़बड़ हो गई, इसलिए बाकी रसीदें नहीं जुड़ीं।',
  'Day and month may be swapped': 'दिन और महीना आपस में बदले हो सकते हैं',
  'Outside the trip dates': 'यात्रा की तारीखों से बाहर',
  'Date is in the future': 'तारीख भविष्य की है',
  'Date is far from the others': 'तारीख बाकी से काफ़ी दूर है',
  'No date': 'तारीख नहीं है',
  'No amount': 'रकम नहीं है',
  'No merchant': 'विक्रेता का नाम नहीं है',
  'Check the amount': 'रकम जाँचें',
  'Check the currency': 'मुद्रा जाँचें',
  'Or {date}?': 'या {date}?',
  'Possible duplicate': 'शायद दोहराई गई',
  "Couldn't process that photo — try again, or pick a different image.":
    'यह फ़ोटो प्रोसेस नहीं हो सकी। फिर से कोशिश करें या कोई दूसरी इमेज चुनें।',
  "Couldn't read that PDF — it may be password-protected or corrupted. Try a different file.":
    'यह PDF नहीं पढ़ी जा सकी। हो सकता है कि इस पर पासवर्ड हो या यह खराब हो। कोई दूसरी फ़ाइल आज़माएँ।',
  "Couldn't open the PDF reader. If you're offline, connect once so it can load, then try again. Photos still work.":
    'PDF रीडर नहीं खुल सका। अगर आप ऑफ़लाइन हैं, तो एक बार इंटरनेट से कनेक्ट करें ताकि यह लोड हो जाए, फिर से कोशिश करें। फ़ोटो अब भी काम करती हैं।',
  'Working…': 'काम चल रहा है…',
  'Backup cancelled': 'बैकअप रद्द किया गया',
  'Backup failed': 'बैकअप नहीं हो सका',
  'Something went wrong': 'कुछ गड़बड़ हो गई',
  'This screen hit an error and could not be shown. Your reports and receipts are still stored on this device. Reloading usually fixes it. If it keeps happening, back up your data first.':
    'गड़बड़ी के कारण यह स्क्रीन नहीं दिखाई जा सकी। आपकी रिपोर्ट और रसीदें अब भी इस डिवाइस पर सेव हैं। फिर से लोड करने पर यह अक्सर ठीक हो जाता है। अगर ऐसा बार-बार हो, तो पहले अपने डेटा का बैकअप लें।',
  'Reload': 'फिर से लोड करें',
  'Back up now': 'अभी बैकअप लें',
  '<mail>Tell us what happened</mail> by email, so it can be fixed.':
    '<mail>ईमेल से बताएँ कि क्या हुआ</mail>, ताकि इसे ठीक किया जा सके।',
  "Couldn't turn that photo. Try again.": 'फ़ोटो घुमाई नहीं जा सकी। फिर से कोशिश करें।',
  'Enter the amount on the receipt before saving.': 'सेव करने से पहले रसीद की रकम भरें।',
  "The amount can't be negative — enter the total on the receipt.":
    'रकम शून्य से कम नहीं हो सकती। रसीद की कुल रकम भरें।',
  'Enter a title or a merchant before saving.': 'सेव करने से पहले शीर्षक या विक्रेता का नाम भरें।',
  'Check the amount: {currency} has {n} decimal places at most.':
    'रकम जाँचें: {currency} में दशमलव के बाद ज़्यादा से ज़्यादा {n} अंक होते हैं।',
  'Finish the date, or clear all of it.': 'तारीख पूरी भरें या पूरी हटा दें।',
  'Finish the time, or clear all of it.': 'समय पूरा भरें या पूरा हटा दें।',
  'Enter the time as hours and minutes, such as 19:05, or leave it blank.':
    'समय घंटे और मिनट में भरें, जैसे 19:05, या खाली छोड़ दें।',
  'Enter the personal amount as a plain number, such as 1234.56.': 'निजी रकम सादे अंकों में भरें, जैसे 1234.56।',
  'For this refund, the personal amount has to be between {amount} and 0.00.':
    'इस रिफ़ंड के लिए निजी रकम {amount} और 0.00 के बीच होनी चाहिए।',
  'The personal amount has to be a number, and not less than zero.':
    'निजी रकम एक संख्या होनी चाहिए, जो शून्य से कम न हो।',
  "The personal amount can't be more than the expense total of {amount}.":
    'निजी रकम खर्च की कुल रकम {amount} से ज़्यादा नहीं हो सकती।',
  'Check the personal amount: {currency} has {n} decimal places at most.':
    'निजी रकम जाँचें: {currency} में दशमलव के बाद ज़्यादा से ज़्यादा {n} अंक होते हैं।',
  'Enter what your card was charged as a plain number, such as 1234.56.':
    'कार्ड से कटी रकम सादे अंकों में भरें, जैसे 1234.56।',
  'Enter the amount on the receipt as well as what your card was charged.':
    'कार्ड से कटी रकम के साथ रसीद की रकम भी भरें।',
  'What your card was charged has to be a number less than zero. Leave it blank to use the exchange rate.':
    'कार्ड से कटी रकम शून्य से कम होनी चाहिए। विनिमय दर इस्तेमाल करने के लिए इसे खाली छोड़ दें।',
  'What your card was charged has to be a number more than zero. Leave it blank to use the exchange rate.':
    'कार्ड से कटी रकम शून्य से ज़्यादा होनी चाहिए। विनिमय दर इस्तेमाल करने के लिए इसे खाली छोड़ दें।',
  'Check what your card was charged: {currency} has {n} decimal places at most.':
    'कार्ड से कटी रकम जाँचें: {currency} में दशमलव के बाद ज़्यादा से ज़्यादा {n} अंक होते हैं।',
  "Couldn't save — this device's storage is full. Free up space, or remove the photo and try again.":
    'सेव नहीं हो सका: इस डिवाइस का स्टोरेज भर गया है। जगह खाली करें, या फ़ोटो हटाकर फिर से कोशिश करें।',
  "Couldn't save — something went wrong. Your details are still here; please try again.":
    'सेव नहीं हो सका: कुछ गड़बड़ हो गई। आपकी जानकारी अब भी यहीं है। फिर से कोशिश करें।',
  'Deleted "{name}"': '"{name}" हटाया गया',
  'expense': 'खर्च',
  'Back': 'वापस',
  'Edit expense': 'खर्च बदलें',
  'New expense': 'नया खर्च',
  'Saving…': 'सेव हो रहा है…',
  'Save': 'सेव करें',
  "Here's the receipt you hadn't saved yet": 'यह वह रसीद है जो आपने अभी तक सेव नहीं की थी',
  'Receipt, page {n}': 'रसीद, पेज {n}',
  'Show the receipt full size': 'रसीद पूरे आकार में दिखाएँ',
  '{n} pages': '{n} पेज',
  'Split this bill': 'इस बिल को बाँटें',
  'Is there food or anything else on this bill? Split it, and each item becomes its own expense with the same receipt.': 'क्या इस बिल में खाना या कुछ और भी है? इसे बाँटें, तो हर मद उसी रसीद के साथ अलग खर्च बन जाएगी।',
  'Add another item': 'एक और मद जोड़ें',
  'Item {n}': 'मद {n}',
  '{amount} stays on this expense.': '{amount} इस खर्च में रहेंगे।',
  '{amount} of this bill is already split into other expenses.': 'इस बिल के {amount} पहले ही दूसरे खर्चों में बाँटे जा चुके हैं।',
  'This was split off "{name}". If you change or delete it, check the amount there too.': 'यह खर्च "{name}" से अलग किया गया है। इसे बदलें या हटाएँ, तो उसकी रकम भी जाँच लें।',
  'Enter an amount for each item, more than zero.': 'हर मद के लिए शून्य से ज़्यादा रकम डालें।',
  'Enter a date for each item.': 'हर मद के लिए तारीख डालें।',
  'The items come to {items}. That has to be less than the whole bill, {amount}.': 'मदों का जोड़ {items} है। यह पूरे बिल {amount} से कम होना चाहिए।',
  'Itemize this expense into the lines below. They add up to its amount.': 'इस खर्च को नीचे दी गई मदों में बाँटकर दर्ज करें। इनका जोड़ खर्च की रकम के बराबर है।',
  'Rotate': 'घुमाएँ',
  'Retake': 'फिर से खींचें',
  'Replace': 'बदलें',
  'Remove': 'हटाएँ',
  'Scan with camera': 'कैमरे से स्कैन करें',
  'Choose photo or PDF': 'फ़ोटो या PDF चुनें',
  'Processing file…': 'फ़ाइल प्रोसेस हो रही है…',
  'Getting ready to read receipts. The first time can take a minute…':
    'रसीदें पढ़ने की तैयारी हो रही है। पहली बार एक मिनट लग सकता है…',
  'Reading receipt… {percent}%': 'रसीद पढ़ी जा रही है… {percent}%',
  'Details read from the PDF. Check them below.':
    'PDF से जानकारी पढ़ ली गई है। नीचे जाँचें और ज़रूरत हो तो सुधारें',
  'Receipt read. Check the details below.': 'जानकारी पढ़ ली गई है। नीचे जाँचें और ज़रूरत हो तो सुधारें',
  'No amount found. If the photo is sideways, tap Rotate. Otherwise enter the amount below.':
    'रकम नहीं मिली। अगर फ़ोटो आड़ी है, तो "घुमाएँ" पर टैप करें। नहीं तो नीचे रकम भरें।',
  'No amount found. Check that the photo is upright and in focus, or enter the amount below.':
    'रकम नहीं मिली। देखें कि फ़ोटो सीधी और साफ़ है, या नीचे रकम भरें।',
  "Couldn't read the receipt. If the photo is sideways, tap Rotate. Otherwise enter the details below.":
    'रसीद नहीं पढ़ी जा सकी। अगर फ़ोटो आड़ी है, तो "घुमाएँ" पर टैप करें। नहीं तो नीचे जानकारी भरें।',
  "Couldn't read the receipt. Enter the details below.": 'रसीद नहीं पढ़ी जा सकी। जानकारी खुद भरें',
  "The part of the app that reads receipts hasn't downloaded yet. Connect to the internet and try again, or enter the details below.":
    'ऐप का रसीद पढ़ने वाला हिस्सा अभी डाउनलोड नहीं हुआ है। इंटरनेट से कनेक्ट करके फिर से कोशिश करें, या नीचे जानकारी भरें।',
  'Try again': 'फिर से कोशिश करें',
  'Report': 'रिपोर्ट',
  'New report': 'नई रिपोर्ट',
  'Amount': 'रकम',
  'Mileage': 'अपनी गाड़ी से सफ़र',
  'Add a receipt instead': 'इसके बजाय रसीद जोड़ें',
  'Distance': 'दूरी',
  'Measured in': 'किसमें नापी गई',
  'Miles': 'मील',
  'Kilometers': 'किलोमीटर',
  'Rate per mile': 'प्रति मील दर',
  'Rate per kilometer': 'प्रति किलोमीटर दर',
  'The rate your company pays.': 'वह दर जो आपकी कंपनी देती है।',
  'Enter the distance as a number more than zero, with {n} decimal places at most.':
    'दूरी शून्य से बड़ी संख्या में भरें, दशमलव के बाद ज़्यादा से ज़्यादा {n} अंक।',
  'Enter the rate as a number more than zero, with {n} decimal places at most.':
    'दर शून्य से बड़ी संख्या में भरें, दशमलव के बाद ज़्यादा से ज़्यादा {n} अंक।',
  'Enter a title before saving, such as where you drove.':
    'सेव करने से पहले शीर्षक भरें, जैसे आप गाड़ी से कहाँ गए।',
  'e.g. Home to the airport': 'जैसे घर से हवाई अड्डा',
  'Currency': 'मुद्रा',
  'Recent currencies': 'हाल की मुद्राएँ',
  "Couldn't tell the currency from this receipt. Check that it's right.":
    'इस रसीद से मुद्रा पता नहीं चली। देख लें कि यह सही है।',
  'Card charge in {currency} (optional)': 'कार्ड से कटी रकम {currency} में (वैकल्पिक)',
  'From your card statement': 'आपके कार्ड स्टेटमेंट से',
  "Used for this expense instead of the report's exchange rate.":
    'इस खर्च के लिए रिपोर्ट की विनिमय दर की जगह यही रकम इस्तेमाल होगी।',
  'Date': 'तारीख',
  'Time (optional)': 'समय (वैकल्पिक)',
  'The day and month could be either way round. Which is it?':
    'दिन और महीना किसी भी क्रम में हो सकते हैं। सही तारीख कौन सी है?',
  'Merchant': 'विक्रेता',
  "e.g. Joe's Diner": 'जैसे शर्मा भोजनालय',
  'Category': 'श्रेणी',
  'Title': 'शीर्षक',
  'e.g. Team lunch': 'जैसे टीम का लंच',
  'More details': 'और जानकारी',
  'Personal amount (you repay)': 'निजी रकम (आप लौटाएँगे)',
  'Notes': 'नोट',
  'Optional details for the report': 'रिपोर्ट के लिए वैकल्पिक जानकारी',
  'Save expense': 'खर्च सेव करें',
  'Save and scan next': 'सेव करें और अगली स्कैन करें',
  'Delete expense': 'खर्च हटाएँ',
  'Receipt, full size': 'रसीद, पूरे आकार में',
  'Close': 'बंद करें',
  'Receipts Express is now Fareleaf': 'Receipts Express अब Fareleaf है',
  'The terms have changed': 'शर्तें बदल गई हैं',
  'The privacy policy has changed': 'निजता नीति बदल गई है',
  'Before you start': 'शुरू करने से पहले',
  'Your reports and receipts are all still here. An old icon on your Home Screen still works, so there is no need to replace it. If you do, back up first: deleting the icon can delete its receipts.':
    'आपकी सभी रिपोर्ट और रसीदें यहीं हैं। होम स्क्रीन का पुराना आइकन अब भी काम करता है, इसलिए उसे बदलने की ज़रूरत नहीं है। अगर बदलें, तो पहले बैकअप लें: आइकन हटाने से उसकी रसीदें भी हट सकती हैं।',
  '<b>New in the terms:</b> nobody may sell this app or a paid copy of it. Using it stays free, at work too.':
    '<b>शर्तों में नया:</b> कोई भी इस ऐप को या इसकी पैसे वाली कॉपी को नहीं बेच सकता। इसका इस्तेमाल मुफ़्त रहेगा, काम पर भी।',
  "<b>New in the privacy policy:</b> it now says that the app's web host shows the author figures about visits, including IP addresses. They never include your receipts.":
    '<b>निजता नीति में नया:</b> अब इसमें लिखा है कि जिस कंपनी के सर्वर पर यह ऐप है, वह ऐप के डेवलपर को विज़िट के आँकड़े दिखाती है, जिनमें IP पते भी होते हैं। आपकी रसीदें इनमें कभी नहीं होतीं।',
  'Fareleaf keeps every receipt and report on your own device. There are no accounts, and nothing you scan is sent to anyone.':
    'Fareleaf हर रसीद और रिपोर्ट आपके अपने डिवाइस पर रखता है। कोई खाता नहीं है, और आप जो स्कैन करते हैं वह किसी को नहीं भेजा जाता।',
  'It is a free, independent personal project, provided as is — not a system of record. A browser can clear saved data, so export reports and save backups as you go.':
    'यह एक मुफ़्त, स्वतंत्र निजी प्रोजेक्ट है, जो जैसा है वैसा ही दिया जाता है। यह आधिकारिक रिकॉर्ड नहीं है। ब्राउज़र सेव किया हुआ डेटा मिटा सकता है, इसलिए समय-समय पर रिपोर्ट एक्सपोर्ट करें और बैकअप लें।',
  'By tapping <b>I Agree</b>, you agree to the <terms>Terms of Use</terms> and the <privacy>Privacy Policy</privacy>. If you scan a receipt from a pharmacy or a medical provider, the <health>Consumer Health Data Privacy Policy</health> covers it.':
    '<b>मैं सहमत हूँ</b> पर टैप करके आप <terms>उपयोग की शर्तों</terms> और <privacy>निजता नीति</privacy> (अंग्रेज़ी में) से सहमत होते हैं। अगर आप किसी दवा की दुकान या अस्पताल की रसीद स्कैन करते हैं, तो उस पर <health>स्वास्थ्य डेटा निजता नीति</health> लागू होती है।',
  'I Agree': 'मैं सहमत हूँ',
  'Save a backup without agreeing': 'सहमत हुए बिना बैकअप लें',
  'Something went wrong saving your data — your last change may not have been saved. The usual cause is this browser running out of storage room. Back up your receipts now, free up space on your device, then reopen the expense and check the change is there.':
    'डेटा सेव करने में गड़बड़ हुई और हो सकता है कि आपका पिछला बदलाव सेव न हुआ हो। आम तौर पर ऐसा तब होता है जब ब्राउज़र में जगह खत्म हो जाती है। अभी अपनी रसीदों का बैकअप लें, डिवाइस पर जगह खाली करें, फिर खर्च दोबारा खोलकर देखें कि बदलाव मौजूद है।',
  'Something went wrong — your last action may not have finished. Reopen what you were working on and check it, and reload the app if this keeps happening.':
    'कुछ गड़बड़ हो गई और हो सकता है कि आपका पिछला काम पूरा न हुआ हो। आप जिस पर काम कर रहे थे उसे फिर से खोलकर जाँचें, और अगर ऐसा होता रहे तो ऐप फिर से लोड करें।',
  'Dismiss': 'बंद करें',
  'Add receipts': 'रसीदें जोड़ें',
  'Reading receipt {at} of {total}…': '{total} में से रसीद {at} पढ़ी जा रही है…',
  'Receipts read': 'पढ़ी गई रसीदें',
  "Keep the app open. Receipts are read on this device, and each one is saved as soon as it's read.":
    'ऐप खुला रखें। रसीदें इसी डिवाइस पर पढ़ी जाती हैं और हर रसीद पढ़ते ही सेव हो जाती है।',
  'Stop': 'रोकें',
  '{n} receipt added': '{n} रसीद जोड़ी गई',
  '{n} receipts added': '{n} रसीदें जोड़ी गईं',
  'No receipts added': 'कोई रसीद नहीं जोड़ी गई',
  'Filed by the date on each receipt. Amounts are in {currencies}. Check them against the receipts before you export.':
    'हर रसीद की तारीख के हिसाब से रखी गईं। रकम {currencies} में है। एक्सपोर्ट करने से पहले रसीदों से मिला लें।',
  '{a} and {b}': '{a} और {b}',
  'Open {report}': '{report} खोलें',
  'Add the other {n}': 'बाकी {n} जोड़ें',
  'Try again ({n} receipt)': 'फिर से कोशिश करें ({n} रसीद)',
  'Try again ({n} receipts)': 'फिर से कोशिश करें ({n} रसीदें)',
  'To check': 'जाँचने के लिए',
  'Tap one to compare it with its photo.': 'फ़ोटो से मिलाने के लिए किसी एक पर टैप करें।',
  'Not added': 'नहीं जोड़ी गईं',
  'File {n}': 'फ़ाइल {n}',
  'Skipped, already in the app': 'छोड़ी गईं, पहले से ऐप में हैं',
  'These are the same pictures as receipts you already have.': 'ये वही फ़ोटो हैं जिनकी रसीदें आपके पास पहले से हैं।',
  'Everything else': 'बाकी सब',
  'Added': 'जोड़ी गईं',
  'Remove it again': 'यह रसीद हटाएँ',
  'Remove all {n} again': 'सभी {n} हटाएँ',
  'Project number': 'प्रोजेक्ट नंबर',
  'Default — {project}': 'डिफ़ॉल्ट: {project}',
  'No project number': 'कोई प्रोजेक्ट नंबर नहीं',
  'Filed {date}': '{date} को जमा की गई',
  'Changed since export': 'एक्सपोर्ट के बाद बदली गई',
  'Exported {date}': '{date} को एक्सपोर्ट की गई',
  'Not exported · ended yesterday': 'एक्सपोर्ट नहीं हुई · कल खत्म हुई',
  'Not exported · ended {n} days ago': 'एक्सपोर्ट नहीं हुई · {n} दिन पहले खत्म हुई',
  'Brought back {n} expense, in a new report called "{report}".':
    '{n} खर्च "{report}" नाम की नई रिपोर्ट में वापस लाया गया।',
  'Brought back {n} expenses, in a new report called "{report}".':
    '{n} खर्च "{report}" नाम की नई रिपोर्ट में वापस लाए गए।',
  'It has lost a receipt photo that is no longer on this device: {titles}. Photograph that receipt again if you can.':
    'इसकी रसीद की फ़ोटो अब इस डिवाइस पर नहीं है: {titles}। हो सके तो उस रसीद की फ़ोटो फिर से खींचें।',
  '{n} of them has lost a receipt photo that is no longer on this device: {titles}. Photograph that receipt again if you can.':
    'इनमें से {n} की रसीद की फ़ोटो अब इस डिवाइस पर नहीं है: {titles}। हो सके तो उस रसीद की फ़ोटो फिर से खींचें।',
  '{n} of them have lost a receipt photo that is no longer on this device: {titles}. Photograph those receipts again if you can.':
    'इनमें से {n} की रसीद की फ़ोटो अब इस डिवाइस पर नहीं हैं: {titles}। हो सके तो उन रसीदों की फ़ोटो फिर से खींचें।',
  'Discard this receipt? Its details and photo will be lost.': 'यह रसीद हटा दें? इसकी जानकारी और फ़ोटो चली जाएगी।',
  'Backup failed — try again': 'बैकअप नहीं हो सका। फिर से कोशिश करें',
  "Couldn't bring them back. Nothing was changed. Try again.":
    'इन्हें वापस नहीं लाया जा सका। कुछ भी नहीं बदला गया। फिर से कोशिश करें।',
  "Couldn't restore: {reason}": 'रिस्टोर नहीं हो सका: {reason}',
  "Couldn't read that file — is it a Fareleaf backup?": 'यह फ़ाइल नहीं पढ़ी जा सकी। क्या यह Fareleaf का बैकअप है?',
  'Restore cancelled — nothing was changed': 'रिस्टोर रद्द किया गया। कुछ भी नहीं बदला गया',
  'Restored {reports}, {expenses}': '{reports}, {expenses} रिस्टोर किए गए',
  '{n} report': '{n} रिपोर्ट',
  '{n} reports': '{n} रिपोर्ट',
  '{n} expense': '{n} खर्च',
  '{n} expenses': '{n} खर्च',
  '{restored} from a damaged file.': '{restored}, एक खराब फ़ाइल से।',
  "The profile in the backup couldn't be saved either, so this device's own is unchanged.":
    'बैकअप की प्रोफ़ाइल भी सेव नहीं हो सकी, इसलिए इस डिवाइस की प्रोफ़ाइल नहीं बदली।',
  "{restored} — but the profile in the backup couldn't be saved, so this device's own is unchanged":
    '{restored}। लेकिन बैकअप की प्रोफ़ाइल सेव नहीं हो सकी, इसलिए इस डिवाइस की प्रोफ़ाइल नहीं बदली',
  "Couldn't restore: this device's storage is full. Nothing was changed. Free up space, then restore again.":
    'रिस्टोर नहीं हो सका: इस डिवाइस का स्टोरेज भर गया है। कुछ भी नहीं बदला गया। जगह खाली करें, फिर से रिस्टोर करें।',
  "Couldn't restore: this looks like a private window, and Safari doesn't keep photos in one. Nothing was changed. Open Fareleaf in a normal window and restore there.":
    'रिस्टोर नहीं हो सका: यह प्राइवेट विंडो लगती है और Safari उसमें फ़ोटो नहीं रखता। कुछ भी नहीं बदला गया। Fareleaf को सामान्य विंडो में खोलकर वहाँ रिस्टोर करें।',
  "Couldn't restore — try again": 'रिस्टोर नहीं हो सका। फिर से कोशिश करें',
  'Time for a weekly backup?': 'हफ़्ते का बैकअप ले लें?',
  'Backup': 'बैकअप',
  '{n} expense added since your last backup on {date}.': '{date} के पिछले बैकअप के बाद {n} खर्च जोड़ा गया।',
  '{n} expenses added since your last backup on {date}.': '{date} के पिछले बैकअप के बाद {n} खर्च जोड़े गए।',
  'No backup yet.': 'अभी तक कोई बैकअप नहीं है।',
  'Save the backup file to iCloud Drive or Google Drive, and you still have your receipts if you lose or change this device.':
    'बैकअप फ़ाइल को iCloud Drive या Google Drive में सेव करें, ताकि डिवाइस खो जाए या बदल जाए, तो भी आपकी रसीदें आपके पास रहें।',
  'Last backup {date}': 'पिछला बैकअप {date}',
  'Backs up all reports and receipt photos to a file. New device? Tap Restore and choose that file.':
    'सभी रिपोर्ट और रसीदों की फ़ोटो का एक फ़ाइल में बैकअप लेता है। नया डिवाइस है? “रिस्टोर करें” पर टैप करें और वही फ़ाइल चुनें।',
  'Save a copy elsewhere': 'कहीं और एक कॉपी सेव करें',
  'Not now': 'अभी नहीं',
  'Restore': 'रिस्टोर करें',
  'Close search': 'खोज बंद करें',
  'Search expenses': 'खर्च खोजें',
  'Menu': 'मेन्यू',
  'Search all expenses': 'सभी खर्च खोजें',
  'Search all expenses by title, merchant, or amount…': 'शीर्षक, विक्रेता या रकम से सभी खर्च खोजें…',
  'Clear search': 'खोज मिटाएँ',
  'Close menu': 'मेन्यू बंद करें',
  'Profile': 'प्रोफ़ाइल',
  "Optional — fill in what applies and it'll appear on the summary page of your PDF exports.":
    'वैकल्पिक। आप जो भरेंगे, वह आपके PDF एक्सपोर्ट के सारांश पेज पर दिखेगा।',
  'Name': 'नाम',
  'Employee ID': 'कर्मचारी ID',
  'Cost Center': 'कॉस्ट सेंटर',
  'Cost center': 'कॉस्ट सेंटर',
  'Project numbers': 'प्रोजेक्ट नंबर',
  "Save the projects you charge to, then pick one per report — each report's PDF prints its own project number.":
    'जिन प्रोजेक्ट में खर्च डालते हैं उन्हें सेव करें, फिर हर रिपोर्ट के लिए एक चुनें। हर रिपोर्ट की PDF पर उसका अपना प्रोजेक्ट नंबर छपता है।',
  'Default': 'डिफ़ॉल्ट',
  'Make default': 'डिफ़ॉल्ट बनाएँ',
  'Remove project {project}': 'प्रोजेक्ट {project} हटाएँ',
  'Project number to add': 'जोड़ने के लिए प्रोजेक्ट नंबर',
  'Add': 'जोड़ें',
  "New reports start on the default and can be switched from the report's own menu.":
    'नई रिपोर्ट डिफ़ॉल्ट से शुरू होती हैं। इसे हर रिपोर्ट के मेन्यू से बदला जा सकता है।',
  "Changes the app's screens. Exported PDFs and CSVs have their own language, picked when you export a report. Receipts are read as before.":
    'ऐप की स्क्रीन की भाषा बदलता है। एक्सपोर्ट की गई PDF और CSV की भाषा अलग होती है, जिसे रिपोर्ट एक्सपोर्ट करते समय चुना जाता है। रसीदें पहले की तरह पढ़ी जाती हैं।',
  'Appearance': 'दिखावट',
  'Light or dark': 'लाइट या डार्क',
  'Automatic': 'ऑटोमैटिक',
  'Light': 'लाइट',
  'Dark': 'डार्क',
  'Automatic goes by your device\'s own setting. Exported PDFs always have white pages.': '“ऑटोमैटिक” आपके डिवाइस की सेटिंग के अनुसार चलता है। एक्सपोर्ट की गई PDF के पेज हमेशा सफ़ेद होते हैं।',
  'PDF logo': 'PDF का लोगो',
  'Your logo': 'आपका लोगो',
  'None': 'कोई नहीं',
  'Add your logo': 'अपना लोगो जोड़ें',
  'Choose another': 'दूसरा चुनें',
  "This picture couldn't be used. Try a PNG or JPEG.": 'इस तस्वीर का उपयोग नहीं हो सका। PNG या JPEG आज़माएँ।',
  'Printed in place of the Fareleaf logo, in every theme. It stays on this device and goes into your backups.': 'हर थीम में Fareleaf के लोगो की जगह छपता है। यह इसी डिवाइस पर रहता है और आपके बैकअप में शामिल होता है।',
  'PDF theme': 'PDF की थीम',
  'Sets the look of the PDFs you export. Plain has no Fareleaf logo.': 'आपके एक्सपोर्ट किए गए PDF का रूप तय करती है। “सादा” में Fareleaf का लोगो नहीं होता।',
  'Forest': 'जंगल',
  'Ocean': 'महासागर',
  'Autumn': 'पतझड़',
  'Blossom': 'चेरी के फूल',
  'Lavender': 'लैवेंडर',
  'Plain': 'सादा',
  'Holiday decorations': 'त्योहार की सजावट',
  "Lights, snow and a greeting on the app's screens from November 15 to January 6. Exported PDFs never show them.":
    '15 नवंबर से 6 जनवरी तक ऐप की स्क्रीन पर रोशनी, बर्फ़ और एक शुभकामना। एक्सपोर्ट की गई PDF में ये कभी नहीं दिखते।',
  'Feedback': 'सुझाव',
  'Something not working, or missing?': 'कुछ काम नहीं कर रहा या कुछ कमी है?',
  'Send feedback': 'सुझाव भेजें',
  "Opens an email in your mail app, with the app's version in the subject. Leave out receipts you don't want to share.":
    'आपके मेल ऐप में एक ईमेल खुलता है, जिसके विषय में ऐप का वर्शन होता है। जो रसीदें आप साझा नहीं करना चाहते, उन्हें न जोड़ें।',
  'About': 'ऐप के बारे में',
  'Fareleaf scans your receipts with on-device OCR, organizes them into expense reports, and exports polished PDFs.':
    'Fareleaf आपकी रसीदें डिवाइस पर ही अक्षर पहचानकर स्कैन करता है, उन्हें खर्च रिपोर्ट में सजाता है और साफ़-सुथरी PDF एक्सपोर्ट करता है।',
  'Everything stays on your device — receipts and reports are stored locally and are never uploaded anywhere. Use the Backup card on the home screen to keep an off-device copy.':
    'सब कुछ आपके डिवाइस पर रहता है: रसीदें और रिपोर्ट यहीं सेव होती हैं और कहीं अपलोड नहीं होतीं। डिवाइस के बाहर एक कॉपी रखने के लिए होम स्क्रीन पर बैकअप कार्ड इस्तेमाल करें।',
  "There is no copy on a server, so back up now and then. Clearing this site's data, deleting the app or changing devices can leave you without your receipts. A browser can also clear saved data to free up space or, in a Safari tab, after about a week without a visit.":
    'किसी सर्वर पर कॉपी नहीं है, इसलिए समय-समय पर बैकअप लें। इस साइट का डेटा मिटाने, ऐप हटाने या डिवाइस बदलने से आपकी रसीदें जा सकती हैं। ब्राउज़र भी जगह खाली करने के लिए सेव किया हुआ डेटा मिटा सकता है, और Safari के टैब में लगभग एक हफ़्ते तक न खोलने पर भी ऐसा हो सकता है।',
  'Privacy Policy': 'निजता नीति (अंग्रेज़ी में)',
  'Terms of Use': 'उपयोग की शर्तें (अंग्रेज़ी में)',
  'Consumer Health Data Privacy Policy': 'स्वास्थ्य डेटा निजता नीति (अंग्रेज़ी में)',
  'Free, with no ads. The code is public, so anyone can check what the app does.':
    'मुफ़्त, बिना विज्ञापन के। कोड सार्वजनिक है, इसलिए कोई भी देख सकता है कि ऐप क्या करता है।',
  'View the source code': 'सोर्स कोड देखें',
  'Fareleaf was called Receipts Express before version 1.27.0.':
    'वर्शन 1.27.0 से पहले Fareleaf का नाम Receipts Express था।',
  'Version {version}': 'वर्शन {version}',
  'Exported PDFs are your responsibility once saved or shared outside this app.':
    'इस ऐप के बाहर सेव या साझा करने के बाद एक्सपोर्ट की गई PDF की ज़िम्मेदारी आपकी है।',
  'Unsaved receipt': 'सेव नहीं की गई रसीद',
  '{receipt} was still open when the app closed.': 'ऐप बंद होते समय {receipt} खुली थी।',
  'A receipt': 'एक रसीद',
  'Continue': 'जारी रखें',
  'Discard': 'हटा दें',
  'No matches': 'कुछ नहीं मिला',
  'Try a different title, merchant, or amount.': 'कोई दूसरा शीर्षक, विक्रेता या रकम आज़माएँ।',
  'Unknown report': 'अज्ञात रिपोर्ट',
  'Loading…': 'लोड हो रहा है…',
  'No reports yet': 'अभी तक कोई रिपोर्ट नहीं है',
  'Scan a receipt and it starts a report for you. Already have photos of them? Tap Add many and choose them all at once.':
    'रसीद स्कैन करें और आपके लिए रिपोर्ट बन जाएगी। पहले से फ़ोटो हैं? "कई जोड़ें" पर टैप करके सबको एक साथ चुनें।',
  'Install Fareleaf first': 'पहले Fareleaf इंस्टॉल करें',
  "Add Fareleaf to your Home Screen before your first receipt. Receipts you scan in Safari don't move over by themselves.":
    'पहली रसीद से पहले Fareleaf को होम स्क्रीन पर जोड़ें। Safari में स्कैन की गई रसीदें अपने आप वहाँ नहीं जातीं।',
  "Open Safari's menu beside the address, then tap Share.":
    'पते के पास Safari का मेन्यू खोलें, फिर "शेयर करें" पर टैप करें।',
  'Tap Add to Home Screen. It may be under View More.':
    '"होम स्क्रीन पर जोड़ें" पर टैप करें। यह पूरी सूची में नीचे हो सकता है।',
  'Open Fareleaf from its new icon.': 'Fareleaf को उसके नए आइकन से खोलें।',
  'Reports': 'रिपोर्ट',
  'Filed': 'जमा की गईं',
  '{n} hidden expense found': '{n} छिपा हुआ खर्च मिला',
  '{n} hidden expenses found': '{n} छिपे हुए खर्च मिले',
  'Hidden expenses': 'छिपे हुए खर्च',
  "It was saved into a report that had been deleted in another tab, so the app couldn't show it. Bring it back in a new report, then keep or delete it there.":
    'यह ऐसी रिपोर्ट में सेव हुआ था जो किसी दूसरे टैब में हटा दी गई थी, इसलिए ऐप इसे दिखा नहीं सका। इसे नई रिपोर्ट में वापस लाएँ, फिर वहाँ रखें या हटाएँ।',
  "They were saved into a report that had been deleted in another tab, so the app couldn't show them. Bring them back in a new report, then keep or delete them there.":
    'ये ऐसी रिपोर्ट में सेव हुए थे जो किसी दूसरे टैब में हटा दी गई थी, इसलिए ऐप इन्हें दिखा नहीं सका। इन्हें नई रिपोर्ट में वापस लाएँ, फिर वहाँ रखें या हटाएँ।',
  'Bring it back': 'वापस लाएँ',
  'Bring them back': 'वापस लाएँ',
  'OK': 'ठीक है',
  'Report name': 'रिपोर्ट का नाम',
  'Report name — e.g. NYC Trip July': 'रिपोर्ट का नाम, जैसे मुंबई यात्रा जुलाई',
  'Trip dates and meal allowance are optional. With no dates, the report uses the dates on its receipts.':
    'यात्रा की तारीखें और भोजन भत्ता वैकल्पिक हैं। तारीखें न होने पर रिपोर्ट रसीदों की तारीखें लेती है।',
  'Trip start': 'यात्रा की शुरुआत',
  'Trip end': 'यात्रा का अंत',
  'Daily meal allowance': 'रोज़ का भोजन भत्ता',
  'Allowance currency': 'भत्ते की मुद्रा',
  'First day meals': 'पहले दिन के भोजन',
  'Last day meals': 'आखिरी दिन के भोजन',
  'Breakfast amount': 'नाश्ते की रकम',
  'Lunch amount': 'दोपहर के खाने की रकम',
  'Dinner amount': 'रात के खाने की रकम',
  "Uncheck a meal your company doesn't pay for on that day of the trip. A third of the daily allowance comes off, or the amount you enter for that meal. This goes by the trip dates you enter.":
    'यात्रा के उस दिन जिस भोजन का खर्च आपकी कंपनी नहीं देती, उसका निशान हटाएँ। रोज़ के भत्ते का एक तिहाई घटेगा, या वह रकम जो आप उस भोजन के लिए दर्ज करें। इसमें आपकी दर्ज की गई यात्रा की तारीखें देखी जाती हैं।',
  'Cancel': 'रद्द करें',
  'Create': 'बनाएँ',
  'Scan receipt': 'रसीद स्कैन करें',
  'Add many': 'कई जोड़ें',
  'Finish the trip date, or clear all of it.': 'यात्रा की तारीख पूरी भरें या पूरी हटा दें।',
  'Close the menu and keep the trip dates already saved?': 'मेन्यू बंद करें और पहले से सेव यात्रा की तारीखें रखें?',
  "One of the fields has something in it that can't be read.": 'किसी एक खाने में ऐसा कुछ है जो पढ़ा नहीं जा सकता।',
  'Close the menu and keep what was already saved?': 'मेन्यू बंद करें और जो पहले से सेव था वही रखें?',
  "Couldn't create the {file} — please try again.": '{file} नहीं बन सकी। फिर से कोशिश करें।',
  'Meals {amount}/day': 'भोजन {amount}/दिन',
  'Back to reports': 'रिपोर्ट सूची पर वापस',
  'Exporting PDF…': 'PDF एक्सपोर्ट हो रही है…',
  'Exporting CSV…': 'CSV एक्सपोर्ट हो रही है…',
  'Export': 'एक्सपोर्ट',
  'Before you export': 'एक्सपोर्ट करने से पहले',
  'Every expense has a date and an amount, and every one but mileage has a receipt.':
    'हर खर्च में तारीख और रकम है, और अपनी गाड़ी से सफ़र को छोड़कर हर खर्च में रसीद है।',
  'Every expense has a date, an amount and a receipt.': 'हर खर्च में तारीख, रकम और रसीद है।',
  'Export as PDF': 'PDF में एक्सपोर्ट करें',
  'Export as CSV': 'CSV में एक्सपोर्ट करें',
  'PDF and CSV language': 'PDF और CSV की भाषा',
  'Personal Amount': 'निजी रकम',
  'Personal Amount in {currency}': '{currency} में निजी रकम',
  'Expense Report': 'खर्च रिपोर्ट',
  '{start} to {end}': '{start} से {end}',
  'Expenses': 'खर्च',
  'Prepared': 'तैयार करने की तारीख',
  'Business total': 'कंपनी का कुल खर्च',
  'Expense': 'खर्च',
  'Personal': 'निजी',
  'In {currency}': '{currency} में',
  'No rate': 'दर नहीं',
  'Total spent': 'कुल खर्च',
  'Total spent in US dollars': 'कुल खर्च अमेरिकी डॉलर में',
  'Less personal charges, paid by the employee': 'घटाएँ: निजी खर्च, जो कर्मचारी देगा',
  'In US dollars without {currencies}: {amount}': '{currencies} को छोड़कर अमेरिकी डॉलर में: {amount}',
  'No exchange rate set for {currencies}, so the total is given in each currency.':
    '{currencies} की विनिमय दर नहीं दी गई है, इसलिए कुल रकम हर मुद्रा में अलग दी गई है।',
  'Exchange rates entered by the employee: {rates}': 'कर्मचारी की भरी हुई विनिमय दरें: {rates}',
  'US dollar amount charged to the card, entered by the employee: expense {numbers}':
    'कार्ड से अमेरिकी डॉलर में कटी रकम, कर्मचारी की भरी हुई: खर्च {numbers}',
  'US dollar amount charged to the card, entered by the employee: expenses {numbers}':
    'कार्ड से अमेरिकी डॉलर में कटी रकम, कर्मचारी की भरी हुई: खर्च {numbers}',
  'page {page} of {total}': '{total} में से पेज {page}',
  'Page {page} of {total}': '{total} में से पेज {page}',
  "This receipt's photo could not be read": 'इस रसीद की फ़ोटो पढ़ी नहीं जा सकी',
  'No receipt image': 'रसीद की तस्वीर नहीं है',
  '{amount} charged to card': 'कार्ड से {amount} कटे',
  '{amount} personal': '{amount} निजी',
  'Receipt with expense {n}': 'रसीद खर्च {n} के साथ है',
  'The receipt is with expense {n}': 'इसकी रसीद खर्च {n} के साथ है',
  'This receipt also covers expense {expenses}': 'इस रसीद में खर्च {expenses} भी शामिल है',
  'This receipt also covers expenses {expenses}': 'इस रसीद में खर्च {expenses} भी शामिल हैं',
  'Report Name': 'रिपोर्ट का नाम',
  'Exchange Rate to {currency}': '{currency} में विनिमय दर',
  'Distance Unit': 'दूरी की इकाई',
  'Rate per Unit': 'प्रति इकाई दर',
  'Total spent in {currency}': 'कुल खर्च {currency} में',
  'In {currency} without {currencies}: {amount}': '{currencies} को छोड़कर {currency} में: {amount}',
  '{currency} amount charged to the card, entered by the employee: expense {numbers}':
    'कार्ड से {currency} में कटी रकम, कर्मचारी की भरी हुई: खर्च {numbers}',
  '{currency} amount charged to the card, entered by the employee: expenses {numbers}':
    'कार्ड से {currency} में कटी रकम, कर्मचारी की भरी हुई: खर्च {numbers}',
  'Copy to expense system': 'खर्च सिस्टम में कॉपी करें',
  'Tap a line to copy it, then paste it into Oracle or whichever system you use.':
    'कॉपी करने के लिए किसी पंक्ति पर टैप करें, फिर उसे Oracle या अपने सिस्टम में पेस्ट करें।',
  'There are no expenses to copy in this report.': 'इस रिपोर्ट में कॉपी करने के लिए कोई खर्च नहीं है।',
  'Every expense is entered. Attach the PDF, then mark the report filed in its menu.':
    'सभी खर्च दर्ज हो गए हैं। PDF जोड़ें, फिर रिपोर्ट के मेन्यू में उसे जमा की गई के रूप में चिह्नित करें।',
  'Expense {at} of {total}': 'खर्च {at} / {total}',
  'Entered': 'दर्ज किया गया',
  'Changed since you entered it': 'दर्ज करने के बाद बदला गया',
  '{n} expense left to enter': '{n} खर्च दर्ज करना बाकी है',
  '{n} expenses left to enter': '{n} खर्च दर्ज करने बाकी हैं',
  'Expense type': 'खर्च का प्रकार',
  'Amount in {currency}': '{currency} में रकम',
  'Description': 'विवरण',
  'Copied': 'कॉपी किया गया',
  "Couldn't copy. Type it in instead.": 'कॉपी नहीं हो सका। इसे टाइप करके भरें।',
  "Couldn't save that. Please try again.": 'सेव नहीं हो सका। फिर से कोशिश करें।',
  'Your personal part, {amount}, is left out.': 'आपका निजी हिस्सा, {amount}, इसमें शामिल नहीं है।',
  'Previous': 'पिछला',
  'Next': 'अगला',
  'Mark entered': 'दर्ज किया गया चिह्नित करें',
  'Not entered yet': 'अभी दर्ज नहीं किया',
  'Typing on another computer? Send yourself the list and copy from there.':
    'किसी दूसरे कंप्यूटर पर टाइप कर रहे हैं? सूची खुद को भेजें और वहाँ से कॉपी करें।',
  'Send the list': 'सूची भेजें',
  'List copied. Paste it into an email or a note.': 'सूची कॉपी हो गई। इसे ईमेल या नोट में पेस्ट करें।',
  "Couldn't copy the list. Export the report as a PDF instead.":
    'सूची कॉपी नहीं हो सकी। इसके बजाय रिपोर्ट को PDF में एक्सपोर्ट करें।',
  'Match your expense system': 'अपने खर्च सिस्टम से मिलाएँ',
  'Type each name as its list of expense types has it. They are kept for every report.':
    'हर नाम वैसे ही लिखें जैसे उसकी खर्च के प्रकारों की सूची में है। ये सभी रिपोर्ट के लिए सेव रहते हैं।',
  'How it writes dates': 'वह तारीख कैसे लिखता है',
  '{n} expense is all personal, so it is not listed here.': '{n} खर्च पूरी तरह निजी है, इसलिए यहाँ नहीं दिखता।',
  '{n} expenses are all personal, so they are not listed here.': '{n} खर्च पूरी तरह निजी हैं, इसलिए यहाँ नहीं दिखते।',
  'Report settings': 'रिपोर्ट सेटिंग',
  'Printed on reports': 'रिपोर्ट पर छपता है',
  'App': 'ऐप',
  'Help': 'मदद',
  'On': 'चालू',
  'Off': 'बंद',
  'Trip': 'यात्रा',
  'Money': 'राशि',
  'Missing: {currencies}': 'बाकी: {currencies}',
  'Not filed': 'जमा नहीं की गई',
  'First and last day': 'पहला और आखिरी दिन',
  'Add trip dates and meal allowance': 'यात्रा की तारीखें और भोजन भत्ता जोड़ें',
  'Exchange rates': 'विनिमय दरें',
  'Home currency': 'मुख्य मुद्रा',
  "The currency of this report's totals, here and in the PDF and CSV. Each home currency has its own exchange rates and card charges, which are kept if you change it.":
    'इस रिपोर्ट की कुल रकम की मुद्रा, यहाँ और PDF व CSV में। हर मुख्य मुद्रा की अपनी विनिमय दरें और कार्ड से कटी रकम होती हैं, जो मुद्रा बदलने पर भी सहेजी रहती हैं।',
  'New reports give their totals in this currency. To change a report you already have, use its own menu.':
    'नई रिपोर्ट की कुल रकम इस मुद्रा में दिखती है। पहले से मौजूद रिपोर्ट को बदलने के लिए उसका अपना मेन्यू इस्तेमाल करें।',
  'Excludes {currencies}: no rate set': '{currencies} शामिल नहीं: दर तय नहीं है',
  'e.g. 1.08': 'जैसे 1.08',
  'Trip dates': 'यात्रा की तारीखें',
  "Sets Day 1 for this report's timeline and PDF. Left blank, the report uses the dates on its receipts.":
    'इस रिपोर्ट की टाइमलाइन और PDF का दिन 1 तय करता है। खाली छोड़ने पर रिपोर्ट रसीदों की तारीखें लेती है।',
  'Not set': 'तय नहीं',
  'Project Number': 'प्रोजेक्ट नंबर',
  "Which project this report is charged to — it's printed on the PDF summary page.":
    'जिस प्रोजेक्ट में यह रिपोर्ट डाली जाती है। यह PDF के सारांश पेज पर छपता है।',
  'A number you add here is saved for your other reports too.': 'यहाँ जोड़ा गया नंबर आपकी दूसरी रिपोर्टों के लिए भी सेव हो जाता है।',
  'Charge to': 'इसमें डालें',
  'Status': 'स्थिति',
  'Last exported {when}.': 'पिछला एक्सपोर्ट: {when}।',
  'The report has changed since, so export it again to include that.':
    'उसके बाद रिपोर्ट बदली है, इसलिए बदलाव शामिल करने के लिए फिर से एक्सपोर्ट करें।',
  'Not exported yet.': 'अभी तक एक्सपोर्ट नहीं हुई।',
  "Mark the report filed once it's in your expense system. Filed reports move to the bottom of the home screen.":
    'रिपोर्ट आपके खर्च सिस्टम में पहुँच जाए, तो उसे जमा की गई के रूप में चिह्नित करें। ऐसी रिपोर्ट होम स्क्रीन में सबसे नीचे चली जाती हैं।',
  'Delete': 'हटाएँ',
  "Removes this report with all its expenses and receipts. You can undo it for a few seconds afterwards; after that it's gone unless you have a backup.":
    'यह रिपोर्ट अपने सभी खर्चों और रसीदों के साथ हट जाएगी। कुछ सेकंड तक इसे वापस ला सकते हैं; उसके बाद बैकअप के बिना यह नहीं मिलेगी।',
  'Delete report': 'रिपोर्ट हटाएँ',
  'Search expenses in this report': 'इस रिपोर्ट में खर्च खोजें',
  'Search title, merchant, or amount…': 'शीर्षक, विक्रेता या रकम खोजें…',
  '(rename)': '(नाम बदलें)',
  '{shown} of {n} match': '{n} में से {shown} मिला',
  '{shown} of {n} matches': '{n} में से {shown} मिले',
  '{home} total needs a rate for {currencies}': '{home} में कुल रकम के लिए {currencies} की दर चाहिए',
  '{amount} in {currency}': '{currency} में {amount}',
  'Personal charges to repay: <b>{amount}</b>': 'लौटाने वाला निजी खर्च: <b>{amount}</b>',
  'No expenses yet': 'अभी तक कोई खर्च नहीं है',
  'Scan your first receipt, or tap Add many to choose photos you already have.':
    'अपनी पहली रसीद स्कैन करें, या पहले से मौजूद फ़ोटो चुनने के लिए "कई जोड़ें" पर टैप करें।',
  'Add a date so it lands on the right day': 'तारीख जोड़ें ताकि यह सही दिन में आए',
  '{amount} charged': '{amount} कटे',
  'Add expense': 'खर्च जोड़ें',
  'Taken {when}': '{when} को लिया गया',
  'No export date recorded': 'एक्सपोर्ट की तारीख दर्ज नहीं है',
  'This file is damaged. {records} can be brought back from it.':
    'यह फ़ाइल खराब है। इससे {records} वापस लाए जा सकते हैं।',
  'It holds {records}.': 'इसमें {records} हैं।',
  "{n} record already on this device will be replaced by the copy in the backup, even where this device's copy is newer. That can't be undone.":
    'इस डिवाइस पर पहले से मौजूद {n} रिकॉर्ड बैकअप की कॉपी से बदल जाएगा, भले ही इस डिवाइस वाला ज़्यादा नया हो। इसे पहले जैसा नहीं किया जा सकता।',
  "{n} records already on this device will be replaced by the copy in the backup, even where this device's copy is newer. That can't be undone.":
    'इस डिवाइस पर पहले से मौजूद {n} रिकॉर्ड बैकअप की कॉपी से बदल जाएँगे, भले ही इस डिवाइस वाले ज़्यादा नए हों। इसे पहले जैसा नहीं किया जा सकता।',
  'No report or expense already on this device will be replaced.':
    'इस डिवाइस पर पहले से मौजूद कोई रिपोर्ट या खर्च नहीं बदलेगा।',
  "{n} receipt page the expenses refer to is not in this file, or can't be read, so it will be missing after the restore.":
    'खर्चों से जुड़ा रसीद का {n} पेज इस फ़ाइल में नहीं है या पढ़ा नहीं जा सकता, इसलिए रिस्टोर के बाद वह नहीं मिलेगा।',
  "{n} receipt pages the expenses refer to are not in this file, or can't be read, so they will be missing after the restore.":
    'खर्चों से जुड़े रसीद के {n} पेज इस फ़ाइल में नहीं हैं या पढ़े नहीं जा सकते, इसलिए रिस्टोर के बाद वे नहीं मिलेंगे।',
  '{n} receipt page the expenses refer to is not in this file, so it will be missing after the restore.':
    'खर्चों से जुड़ा रसीद का {n} पेज इस फ़ाइल में नहीं है, इसलिए रिस्टोर के बाद वह नहीं मिलेगा।',
  '{n} receipt pages the expenses refer to are not in this file, so they will be missing after the restore.':
    'खर्चों से जुड़े रसीद के {n} पेज इस फ़ाइल में नहीं हैं, इसलिए रिस्टोर के बाद वे नहीं मिलेंगे।',
  "{n} expense in this file belongs to a report the file doesn't have, so it will be left out. The app had no way to show it.":
    'इस फ़ाइल का {n} खर्च ऐसी रिपोर्ट का है जो फ़ाइल में नहीं है, इसलिए उसे छोड़ दिया जाएगा। ऐप उसे दिखा भी नहीं सकता था।',
  "{n} expenses in this file belong to a report the file doesn't have, so they will be left out. The app had no way to show them.":
    'इस फ़ाइल के {n} खर्च ऐसी रिपोर्ट के हैं जो फ़ाइल में नहीं है, इसलिए उन्हें छोड़ दिया जाएगा। ऐप उन्हें दिखा भी नहीं सकता था।',
  "{n} expense has an amount this file couldn't hold, so it will be restored as 0. Check it after the restore.":
    '{n} खर्च की रकम इस फ़ाइल में नहीं आ सकी, इसलिए वह 0 के साथ रिस्टोर होगा। रिस्टोर के बाद उसे जाँचें।',
  "{n} expenses have amounts this file couldn't hold, so they will be restored as 0. Check them after the restore.":
    '{n} खर्चों की रकम इस फ़ाइल में नहीं आ सकी, इसलिए वे 0 के साथ रिस्टोर होंगे। रिस्टोर के बाद उन्हें जाँचें।',
  "{n} report has a daily meal allowance this file couldn't hold, so it will be restored with none. Set it again in the report menu.":
    '{n} रिपोर्ट का रोज़ का भोजन भत्ता इस फ़ाइल में नहीं आ सका, इसलिए वह बिना भत्ते के रिस्टोर होगी। रिपोर्ट मेन्यू में इसे फिर से तय करें।',
  "{n} reports have daily meal allowances this file couldn't hold, so they will be restored with none. Set them again in the report menu.":
    '{n} रिपोर्ट का रोज़ का भोजन भत्ता इस फ़ाइल में नहीं आ सका, इसलिए वे बिना भत्ते के रिस्टोर होंगी। रिपोर्ट मेन्यू में इसे फिर से तय करें।',
  'The name, employee ID, cost center and project numbers saved on this device will be replaced by the ones in the backup.':
    'इस डिवाइस पर सेव नाम, कर्मचारी ID, कॉस्ट सेंटर और प्रोजेक्ट नंबर बैकअप वाले से बदल जाएँगे।',
  'The file stops partway through its reports, so any other reports, and expenses and photos, are lost.':
    'फ़ाइल रिपोर्ट के बीच में ही रुक जाती है, इसलिए बाकी रिपोर्ट, खर्च और फ़ोटो चले गए हैं।',
  'The file stops partway through its expenses. Any after that point are lost, and there is no way to tell how many. So are the photos, which come after them.':
    'फ़ाइल खर्चों के बीच में ही रुक जाती है। उसके बाद के खर्च चले गए हैं और यह पता नहीं चल सकता कि वे कितने थे। उनके बाद आने वाली फ़ोटो भी चली गई हैं।',
  'The file stops partway through its photos. The reports and expenses come before the photos, so the cut lost none of those.':
    'फ़ाइल फ़ोटो के बीच में ही रुक जाती है। रिपोर्ट और खर्च फ़ोटो से पहले आते हैं, इसलिए उनमें से कुछ नहीं गया।',
  "At least {records} in the file can't be read and will be left out.":
    'फ़ाइल के कम से कम {records} नहीं पढ़े जा सकते और छोड़ दिए जाएँगे।',
  '{n} record has the same id as an earlier one in the file. Only the first of each is used.':
    '{n} रिकॉर्ड की ID फ़ाइल के किसी पिछले रिकॉर्ड जैसी है। हर एक का सिर्फ़ पहला रिकॉर्ड इस्तेमाल होगा।',
  '{n} records have the same id as an earlier one in the file. Only the first of each is used.':
    '{n} रिकॉर्ड की ID फ़ाइल के किसी पिछले रिकॉर्ड जैसी हैं। हर एक का सिर्फ़ पहला रिकॉर्ड इस्तेमाल होगा।',
  '{n} photo in the file belongs to no expense that can be read, so it will be left out.':
    'फ़ाइल की {n} फ़ोटो किसी पढ़े जा सकने वाले खर्च की नहीं है, इसलिए उसे छोड़ दिया जाएगा।',
  '{n} photos in the file belong to no expense that can be read, so they will be left out.':
    'फ़ाइल की {n} फ़ोटो किसी पढ़े जा सकने वाले खर्च की नहीं हैं, इसलिए उन्हें छोड़ दिया जाएगा।',
  "If the file held your name, employee ID, cost center and project numbers, they can't be read. The ones on this device stay as they are.":
    'अगर फ़ाइल में आपका नाम, कर्मचारी ID, कॉस्ट सेंटर और प्रोजेक्ट नंबर थे, तो वे पढ़े नहीं जा सकते। इस डिवाइस वाले जैसे हैं वैसे ही रहेंगे।',
  '{n} expense whose report can\'t be read will go into a new report called "Recovered expenses".':
    '{n} खर्च, जिसकी रिपोर्ट पढ़ी नहीं जा सकती, "वापस लाए गए खर्च" नाम की नई रिपोर्ट में जाएगा।',
  '{n} expenses whose report can\'t be read will go into a new report called "Recovered expenses".':
    '{n} खर्च, जिनकी रिपोर्ट पढ़ी नहीं जा सकती, "वापस लाए गए खर्च" नाम की नई रिपोर्ट में जाएँगे।',
  '{n} expense already on this device will stay as it is, because the file has lost its photo.':
    'इस डिवाइस पर पहले से मौजूद {n} खर्च जैसा है वैसा ही रहेगा, क्योंकि फ़ाइल में उसकी फ़ोटो नहीं बची।',
  '{n} expenses already on this device will stay as they are, because the file has lost their photos.':
    'इस डिवाइस पर पहले से मौजूद {n} खर्च जैसे हैं वैसे ही रहेंगे, क्योंकि फ़ाइल में उनकी फ़ोटो नहीं बचीं।',
  'anything after the point where the file stops': 'जहाँ फ़ाइल रुकती है, उसके बाद का सब कुछ',
  'at least {records}': 'कम से कम {records}',
  '{n} receipt photo': 'रसीद की {n} फ़ोटो',
  '{n} receipt photos': 'रसीदों की {n} फ़ोटो',
  '{n} photo with no readable expense': '{n} फ़ोटो, जिसका खर्च पढ़ा नहीं जा सकता',
  '{n} photos with no readable expense': '{n} फ़ोटो, जिनके खर्च पढ़े नहीं जा सकते',
  'any profile it held': 'उसमें रही कोई प्रोफ़ाइल',
  'Not recovered: {list}.': 'वापस नहीं आए: {list}।',
  'Check the amounts against your receipts, and keep the file.': 'रकम को अपनी रसीदों से मिलाएँ और फ़ाइल सँभालकर रखें।',
  'Restore what can be read?': 'जो पढ़ा जा सकता है उसे रिस्टोर करें?',
  'Restore this backup?': 'यह बैकअप रिस्टोर करें?',
  'Replace and restore': 'बदलें और रिस्टोर करें',
  'Done': 'हो गया',
  'Backup failed. Try again.': 'बैकअप नहीं हो सका। फिर से कोशिश करें।',
  'Save a copy of your receipts': 'अपनी रसीदों की एक कॉपी सेव करें',
  "This browser can clear Fareleaf's saved data if you don't open it for about a week. A backup file keeps a copy. The Home Screen app isn't cleared that way, but it starts empty, so restore your backup there.":
    'अगर आप लगभग एक हफ़्ते तक Fareleaf न खोलें, तो यह ब्राउज़र उसका सेव किया हुआ डेटा मिटा सकता है। बैकअप फ़ाइल में एक कॉपी रहती है। होम स्क्रीन वाला ऐप इस तरह नहीं मिटता, लेकिन शुरू में खाली होता है, इसलिए अपना बैकअप वहाँ रिस्टोर करें।',
  "Couldn't open — try again.": 'नहीं खुल सका। फिर से कोशिश करें।',
  "Couldn't undo — try again.": 'पहले जैसा नहीं हो सका। फिर से कोशिश करें।',
  'You have an unsaved expense in progress. Reloading now will discard it. Reload anyway?':
    'आपका एक खर्च अभी सेव नहीं हुआ है। अभी फिर से लोड करने पर वह चला जाएगा। फिर भी लोड करें?',
  'A new version is running. Reload when you have saved.': 'नया वर्शन चल रहा है। सेव करने के बाद फिर से लोड करें।',
  'A new version is ready.': 'नया वर्शन तैयार है।',
  'Updating…': 'अपडेट हो रहा है…',
  'Refresh': 'अपडेट करें',
  'Later': 'बाद में',
  'Flight to Denver': 'डेनवर की फ़्लाइट',
  'Lunch': 'दोपहर का खाना',
  'Dinner': 'रात का खाना',
  'Hotel': 'होटल',
  'Breakfast': 'नाश्ता',
  'Taxi to the airport': 'हवाई अड्डे तक टैक्सी',
  'Sample report': 'नमूना रिपोर्ट',
  'Denver site visit': 'डेनवर साइट का दौरा',
  'Trip receipts in.': 'यात्रा की रसीदें डालें।',
  'A finished expense report out.': 'तैयार खर्च रिपोर्ट पाएँ।',
  'Free, no ads, and the code is public. Your receipts stay on your device.':
    'मुफ़्त, बिना विज्ञापन के, और कोड सार्वजनिक है। आपकी रसीदें आपके डिवाइस पर रहती हैं।',
  'Try it': 'आज़माएँ',
  'No account and nothing to install.': 'न खाता चाहिए, न कुछ इंस्टॉल करना है।',
  'Scan each receipt': 'हर रसीद स्कैन करें',
  'Take a photo. Fareleaf reads the merchant, date and amount for you to check.':
    'एक फ़ोटो खींचें। Fareleaf विक्रेता का नाम, तारीख और रकम पढ़ता है, आप बस जाँच लें।',
  'See the trip day by day': 'यात्रा को दिन के हिसाब से देखें',
  'Each receipt goes under its date, with your daily meal allowance worked out.':
    'हर रसीद अपनी तारीख के नीचे आती है और रोज़ का भोजन भत्ता गिन लिया जाता है।',
  'Send one PDF': 'एक ही PDF भेजें',
  'Export a report with every receipt attached, or a CSV for a spreadsheet.':
    'सभी रसीदों के साथ रिपोर्ट एक्सपोर्ट करें, या स्प्रेडशीट के लिए CSV।',
  'Source code': 'सोर्स कोड',
  'It reads receipts in English, French, Spanish, German, Italian, Portuguese, Dutch, Japanese and Chinese. With other languages, expect to type most of it in yourself.':
    'यह अंग्रेज़ी, फ़्रेंच, स्पैनिश, जर्मन, इतालवी, पुर्तगाली, डच, जापानी और चीनी में छपी रसीदें पढ़ता है। हिन्दी और दूसरी भाषाओं की रसीदों की ज़्यादातर जानकारी आपको खुद भरनी होगी।',
  'Happy Thanksgiving, and safe travels this holiday.': 'थैंक्सगिविंग की शुभकामनाएँ, आपकी यात्रा सुरक्षित हो।',
  'Happy holidays, and safe travels into the new year.':
    'त्योहारों की शुभकामनाएँ, नए साल में आपकी यात्राएँ सुरक्षित हों।',
  "Couldn't save: this looks like a private window, and Safari doesn't keep photos in one. Open Fareleaf in a normal window and add the receipt there. Anything saved in a private window is erased when it closes.":
    'सेव नहीं हो सका: यह प्राइवेट विंडो लगती है और Safari उसमें फ़ोटो नहीं रखता। Fareleaf को सामान्य विंडो में खोलकर रसीद वहाँ जोड़ें। प्राइवेट विंडो में सेव की गई हर चीज़ उसे बंद करते ही मिट जाती है।',
  'Expenses, {month}': 'खर्च, {month}',
  'Recovered expenses': 'वापस लाए गए खर्च',
  'Fareleaf was updated in another tab. Reload this tab to keep using it?':
    'Fareleaf किसी दूसरे टैब में अपडेट हो गया है। इसे इस्तेमाल करते रहने के लिए यह टैब फिर से लोड करें?',
  'Food not totalled · meals in more than one currency': 'भोजन का जोड़ नहीं · एक से ज़्यादा मुद्राओं में',
  'Food not totalled · no exchange rate for {currencies}': 'भोजन का जोड़ नहीं · {currencies} की विनिमय दर नहीं है',
  'Food {used} used · {rest} over': 'भोजन पर {used} खर्च · {rest} ज़्यादा',
  'Food {used} used · {rest} left': 'भोजन पर {used} खर्च · {rest} बाकी',
  'Food {used} used of {allowance} · {rest} over': 'भोजन पर {allowance} में से {used} खर्च · {rest} ज़्यादा',
  'Food {used} used of {allowance} · {rest} left': 'भोजन पर {allowance} में से {used} खर्च · {rest} बाकी',
  'Mixed currencies': 'अलग-अलग मुद्राएँ',
  'No {currencies} rate': '{currencies} की दर नहीं है',
  'Meals today': 'आज का भोजन',
  "Set the allowance's currency in the report's menu": 'रिपोर्ट मेन्यू में भत्ते की मुद्रा दर्ज करें',
  "Add the exchange rate in the report's menu": 'रिपोर्ट मेन्यू में विनिमय दर जोड़ें',
  '{used} of {allowance} used': '{allowance} में से {used} खर्च',
  '{amount} over': '{amount} ज़्यादा',
  '{amount} left': '{amount} बाकी',
  'This PDF has {n} pages — receipts are limited to {most} pages per file. Try a shorter document.':
    'इस PDF में {n} पेज हैं। रसीद की एक फ़ाइल में ज़्यादा से ज़्यादा {most} पेज हो सकते हैं। कोई छोटा दस्तावेज़ आज़माएँ।',
  'No receipt': 'रसीद नहीं है',
  'No exchange rate': 'विनिमय दर नहीं है',
  '{currencies} has no exchange rate, so the {home} total leaves out {expenses}':
    '{currencies} की विनिमय दर नहीं है, इसलिए {home} की कुल रकम में {expenses} शामिल नहीं',
  '{currencies} have no exchange rate, so the {home} total leaves out {expenses}':
    '{currencies} की विनिमय दरें नहीं हैं, इसलिए {home} की कुल रकम में {expenses} शामिल नहीं',
  '{currencies} has no exchange rate, so the {home} total leaves it out':
    '{currencies} की विनिमय दर नहीं है, इसलिए यह {home} की कुल रकम में शामिल नहीं',
  '{currencies} have no exchange rate, so the {home} total leaves them out':
    '{currencies} की विनिमय दरें नहीं हैं, इसलिए ये {home} की कुल रकम में शामिल नहीं',
  'The meal allowance has no currency set. Add one in the report menu':
    'भोजन भत्ते की मुद्रा तय नहीं है। रिपोर्ट मेन्यू में जोड़ें',
  'Meals': 'भोजन',
  'Travel': 'यात्रा',
  'Lodging': 'आवास',
  'Transport': 'परिवहन',
  'Supplies': 'ऑफ़िस का सामान',
  'Entertainment': 'अतिथि सत्कार',
  'Other': 'अन्य',
  'Enter the three-letter currency code, such as USD, EUR or GBP.':
    'मुद्रा का तीन अक्षरों वाला कोड भरें, जैसे USD, EUR या GBP।',
  '{n} {currency} expense': '{currency} में {n} खर्च',
  '{n} {currency} expenses': '{currency} में {n} खर्च',
  'Check the year in the date: it has to be between 1900 and 2099.':
    'तारीख में साल जाँचें: यह 1900 और 2099 के बीच होना चाहिए।',
  'Day {n}': 'दिन {n}',
  'Pre-trip': 'यात्रा से पहले',
  'reports': 'रिपोर्ट',
  'expenses': 'खर्च',
  'images': 'इमेज',

  // The trip summary, its finish, and Everything is included
  'Trip summary': 'यात्रा का सारांश',
  '{n} day': '{n} दिन',
  '{n} days': '{n} दिन',
  '{n} more expense to check': '{n} और खर्च जाँचना है',
  '{n} more expenses to check': '{n} और खर्च जाँचने हैं',
  'By day': 'दिन के हिसाब से',
  'By category': 'श्रेणी के हिसाब से',
  'Meal allowance': 'भोजन भत्ता',
  'The look of your PDF': 'आपकी PDF का रूप',
  '{theme} theme, in {language}': 'थीम: {theme}, भाषा: {language}',
  'Change': 'बदलें',
  'Your report is ready': 'आपकी रिपोर्ट तैयार है',
  '{n} expense in one PDF. The total is {total}.': 'एक ही PDF में {n} खर्च। कुल रकम {total} है।',
  '{n} expenses in one PDF. The total is {total}.': 'एक ही PDF में {n} खर्च। कुल रकम {total} है।',
  '{n} expense in one CSV. The total is {total}.': 'एक ही CSV में {n} खर्च। कुल रकम {total} है।',
  '{n} expenses in one CSV. The total is {total}.': 'एक ही CSV में {n} खर्च। कुल रकम {total} है।',
  'Mark as filed': 'जमा की गई के रूप में चिह्नित करें',
  'Filed. The report is now at the bottom of the home screen.':
    'जमा हो गई। रिपोर्ट अब होम स्क्रीन में सबसे नीचे है।',
  'Export again': 'फिर से एक्सपोर्ट करें',
  'Everything is included': 'सब कुछ शामिल है',
  'Every feature is free, with no account and no ads.':
    'हर सुविधा मुफ़्त है, बिना खाते और बिना विज्ञापन के।',
  'Getting receipts in': 'रसीदें जोड़ना',
  'Reads the receipt for you': 'रसीद आपके लिए पढ़ता है',
  'Take a photo, or add a PDF or an email. Check what it filled in, and save.':
    'फ़ोटो लें, या PDF या ईमेल जोड़ें। जो भरा गया है उसे जाँचें और सेव करें।',
  'Adds a whole week at once': 'पूरा हफ़्ता एक साथ जोड़ता है',
  'Choose all your photos together. They are sorted by date, and you see which ones need a look.':
    'अपनी सारी फ़ोटो एक साथ चुनें। वे तारीख के हिसाब से लग जाती हैं, और दिखता है कि किन्हें जाँचना है।',
  '{n} receipt': '{n} रसीद',
  '{n} receipts': '{n} रसीदें',
  'Handles other currencies': 'दूसरी मुद्राएँ भी सँभालता है',
  'During the trip': 'यात्रा के दौरान',
  'Meal allowance, day by day': 'भोजन भत्ता, हर दिन का',
  'See what is left each day, without the meals your company skips.':
    'देखें कि हर दिन कितना बचा है, उन भोजनों को छोड़कर जिनका खर्च आपकी कंपनी नहीं देती।',
  'Hotel bill splitting': 'होटल का बिल बाँटना',
  'Move breakfast or the minibar to its own category. Both keep the receipt.':
    'नाश्ते या मिनीबार को उसकी अपनी श्रेणी में डालें। रसीद दोनों के साथ रहती है।',
  'Hotel bill': 'होटल का बिल',
  "Enter the distance and your company's rate. The app never tracks where you are.":
    'दूरी और अपनी कंपनी की दर डालें। ऐप कभी यह ट्रैक नहीं करता कि आप कहाँ हैं।',
  'The finished report': 'तैयार रिपोर्ट',
  'PDF themes': 'PDF की थीम',
  'A summary with the total, then a page for every receipt, in the look you choose.':
    'कुल रकम वाला सारांश, फिर हर रसीद के लिए एक पेज, आपके चुने हुए रूप में।',
  'Your own logo': 'आपका अपना लोगो',
  "Print your company's logo on the PDF in place of Fareleaf's.": 'PDF पर Fareleaf के लोगो की जगह अपनी कंपनी का लोगो छापें।',
  'Reports in other languages': 'दूसरी भाषाओं में रिपोर्ट',
  'Use the app in one language and send the report in another.':
    'ऐप एक भाषा में इस्तेमाल करें और रिपोर्ट दूसरी में भेजें।',
  'CSV, or copy it across': 'CSV, या सीधे कॉपी करें',
  "Open it in a spreadsheet, or copy each expense into your company's system.":
    'इसे स्प्रेडशीट में खोलें, या हर खर्च को अपनी कंपनी के सिस्टम में कॉपी करें।',
  'Your receipts stay with you': 'आपकी रसीदें आपके पास रहती हैं',
  'They are read and kept on this device, and never uploaded. The app works with no signal, too.':
    'वे इसी डिवाइस पर पढ़ी और रखी जाती हैं, और कभी अपलोड नहीं होतीं। ऐप बिना नेटवर्क के भी चलता है।',
  "Keep a backup file, so that losing the phone doesn't lose the trip.":
    'एक बैकअप फ़ाइल रखें, ताकि फ़ोन खोने पर यात्रा का हिसाब न खोए।',

  // Help: src/help.ts and its screens
  "What's new": 'नया क्या है',
  'Help and FAQ': 'मदद और आम सवाल',
  'How to do each thing, step by step, and answers to common questions.':
    'हर काम करने का तरीका, एक-एक कदम करके, और आम सवालों के जवाब।',
  'Common questions': 'आम सवाल',
  "Didn't find your answer?": 'जवाब नहीं मिला?',
  'Show me how': 'तरीका देखें',
  'Scan a receipt': 'रसीद स्कैन करना',
  'Tap <b>Scan receipt</b> and take a photo with the whole receipt in it.':
    '<b>रसीद स्कैन करें</b> पर टैप करें और ऐसी फ़ोटो लें जिसमें पूरी रसीद दिखे।',
  'Check what it filled in. The amount and the date matter most.':
    'जो भरा गया है उसे जाँचें। रकम और तारीख सबसे ज़रूरी हैं।',
  'Tap <b>Save expense</b>. From the home screen, it goes into the report its date belongs to, or starts a new one.':
    '<b>खर्च सेव करें</b> पर टैप करें। होम स्क्रीन से जोड़ने पर खर्च अपनी तारीख वाली रिपोर्ट में जाता है, या नई रिपोर्ट शुरू होती है।',
  'For a stack of paper receipts, tap <b>Save and scan next</b> instead.':
    'कागज़ की कई रसीदें हों, तो इसकी जगह <b>सेव करें और अगली स्कैन करें</b> पर टैप करें।',
  'Add many receipts at once': 'एक साथ कई रसीदें जोड़ना',
  'Tap <b>Add many</b> and choose all the photos and PDFs together.':
    '<b>कई जोड़ें</b> पर टैप करें और सभी फ़ोटो और PDF एक साथ चुनें।',
  'Open each one listed under <b>To check</b>, and compare it with its photo.':
    '<b>जाँचने के लिए</b> के नीचे दी गई हर रसीद खोलें और उसकी फ़ोटो से मिलाएँ।',
  'From the home screen, they are sorted into reports by date. Inside a report, they all go into that one.':
    'होम स्क्रीन से जोड़ने पर वे तारीख के हिसाब से रिपोर्ट में बँट जाती हैं। किसी रिपोर्ट के अंदर से जोड़ने पर सब उसी में जाती हैं।',
  'In Fareleaf, tap <b>Paste an email</b> and paste it into the box.':
    'Fareleaf में <b>ईमेल पेस्ट करें</b> पर टैप करें और उसे बॉक्स में पेस्ट करें।',
  'Put Fareleaf on your phone': 'अपने फ़ोन पर Fareleaf लगाना',
  "On Android, use the install option in Chrome's menu instead.":
    'Android पर इसकी जगह Chrome के मेन्यू में इंस्टॉल का विकल्प इस्तेमाल करें।',
  'Already have receipts in Safari? Tap <b>Back up now</b> there, then <b>Restore</b> that file in the new app.':
    'Safari में पहले से रसीदें हैं? वहाँ <b>अभी बैकअप लें</b> पर टैप करें, फिर नए ऐप में <b>रिस्टोर करें</b> पर टैप करके वह फ़ाइल चुनें।',
  'Set the trip dates and meal allowance': 'यात्रा की तारीखें और भोजन भत्ता डालना',
  'Open the report, then the menu at the top of it.': 'रिपोर्ट खोलें, फिर ऊपर का मेन्यू खोलें।',
  'Under <b>Trip dates</b>, enter the first and last day.': '<b>यात्रा की तारीखें</b> में पहला और आखिरी दिन डालें।',
  'Under <b>Daily meal allowance</b>, enter what your company pays for a day.':
    '<b>रोज़ का भोजन भत्ता</b> में वह रकम डालें जो आपकी कंपनी एक दिन के लिए देती है।',
  'Enter receipts in another currency': 'दूसरी मुद्रा की रसीदें डालना',
  'Enter the amount as it is on the receipt, and check the currency beside it.':
    'रकम वैसे ही डालें जैसी रसीद पर है, और उसके पास की मुद्रा जाँचें।',
  'If you know what your card was charged, enter that on the expense. It is used instead of the rate.':
    'अगर आपको पता है कि कार्ड से कितनी रकम कटी, तो उसे खर्च में डालें। दर की जगह वही इस्तेमाल होती है।',
  'Totals are in US dollars until you choose another <b>Home currency</b> in the menu.':
    'जब तक आप मेन्यू में दूसरी <b>मुख्य मुद्रा</b> नहीं चुनते, कुल रकम अमेरिकी डॉलर में रहती है।',
  'Split a hotel bill': 'होटल का बिल बाँटना',
  'Open the hotel expense and check that its category is <b>Lodging</b>.':
    'होटल का खर्च खोलें और जाँचें कि उसकी श्रेणी <b>आवास</b> है।',
  'Tap <b>Split this bill</b>, and enter the amount, date and category of the first item, such as breakfast.':
    '<b>इस बिल को बाँटें</b> पर टैप करें, और पहली चीज़, जैसे नाश्ता, की रकम, तारीख और श्रेणी डालें।',
  'Add any other items, then tap <b>Save expense</b>.': 'बाकी चीज़ें जोड़ें, फिर <b>खर्च सेव करें</b> पर टैप करें।',
  "The items come off the hotel's amount, so the report's total stays the same. Each one keeps the receipt.":
    'ये चीज़ें होटल की रकम में से घटती हैं, इसलिए रिपोर्ट का कुल वही रहता है। रसीद हर एक के साथ रहती है।',
  'Add mileage': 'अपनी गाड़ी से सफ़र जोड़ना',
  'In a report, tap <b>Add expense</b>, then <b>Mileage</b>.':
    'रिपोर्ट में <b>खर्च जोड़ें</b> पर टैप करें, फिर <b>अपनी गाड़ी से सफ़र</b> पर।',
  'Enter the distance and the rate your company pays.': 'दूरी और वह दर डालें जो आपकी कंपनी देती है।',
  'Enter a title, such as where you drove, then tap <b>Save expense</b>.':
    'शीर्षक डालें, जैसे आप गाड़ी से कहाँ गए, फिर <b>खर्च सेव करें</b> पर टैप करें।',
  'Leave out what you pay yourself': 'जो आप खुद देते हैं उसे अलग रखना',
  'Open the expense, then <b>More details</b>.': 'खर्च खोलें, फिर <b>और जानकारी</b> खोलें।',
  'Under <b>Personal amount (you repay)</b>, enter your part of it.':
    '<b>निजी रकम (आप लौटाएँगे)</b> में अपना हिस्सा डालें।',
  'Tap <b>Save expense</b>. The PDF takes your part off the total your company pays.':
    '<b>खर्च सेव करें</b> पर टैप करें। PDF में आपका हिस्सा कंपनी के दिए जाने वाले कुल में से घट जाता है।',
  'Export a finished report': 'तैयार रिपोर्ट एक्सपोर्ट करना',
  'Open the report and tap <b>Export</b>.': 'रिपोर्ट खोलें और <b>एक्सपोर्ट</b> पर टैप करें।',
  'Fix anything listed under <b>Before you export</b>.': '<b>एक्सपोर्ट करने से पहले</b> के नीचे जो दिखे उसे ठीक करें।',
  'Tap <b>Export as PDF</b> for a report with every receipt in it, or <b>Export as CSV</b> for a spreadsheet.':
    'सभी रसीदों वाली रिपोर्ट के लिए <b>PDF में एक्सपोर्ट करें</b> पर टैप करें, या स्प्रेडशीट के लिए <b>CSV में एक्सपोर्ट करें</b> पर।',
  'Send the file, then tap <b>Mark as filed</b>.':
    'फ़ाइल भेजें, फिर <b>जमा की गई के रूप में चिह्नित करें</b> पर टैप करें।',
  'To give the file another theme or language, tap <b>Change</b> before you export.':
    'फ़ाइल की थीम या भाषा बदलने के लिए एक्सपोर्ट करने से पहले <b>बदलें</b> पर टैप करें।',
  'Put your name, project and logo on the PDF': 'PDF पर अपना नाम, प्रोजेक्ट और लोगो डालना',
  'On the home screen, open the menu at the top.': 'होम स्क्रीन पर ऊपर का मेन्यू खोलें।',
  'Under <b>Profile</b>, enter your name, employee ID and cost center.':
    '<b>प्रोफ़ाइल</b> में अपना नाम, कर्मचारी आईडी और कॉस्ट सेंटर डालें।',
  'Under <b>Project numbers</b>, add the projects you charge to. Pick one for each report in its own menu.':
    '<b>प्रोजेक्ट नंबर</b> में वे प्रोजेक्ट जोड़ें जिनके नाम आप खर्च डालते हैं। हर रिपोर्ट के लिए एक उसके अपने मेन्यू में चुनें।',
  'Under <b>PDF theme</b> and <b>PDF logo</b>, choose how it looks.':
    '<b>PDF की थीम</b> और <b>PDF का लोगो</b> में चुनें कि वह कैसा दिखे।',
  'Copy expenses into Oracle or another system': 'खर्च Oracle या किसी दूसरे सिस्टम में कॉपी करना',
  'Tap <b>Copy to expense system</b>.': '<b>खर्च सिस्टम में कॉपी करें</b> पर टैप करें।',
  'Tap <b>Mark entered</b> to go on to the next expense.':
    'अगले खर्च पर जाने के लिए <b>दर्ज किया गया चिह्नित करें</b> पर टैप करें।',
  'Keeping your receipts safe': 'अपनी रसीदें सुरक्षित रखना',
  'Back up your receipts': 'अपनी रसीदों का बैकअप लेना',
  'On the home screen, tap <b>Back up now</b>.': 'होम स्क्रीन पर <b>अभी बैकअप लें</b> पर टैप करें।',
  'Save the file somewhere other than this device, such as iCloud Drive or Google Drive.':
    'फ़ाइल को इस डिवाइस के बाहर सेव करें, जैसे iCloud Drive या Google Drive में।',
  'One file holds every report and every receipt photo. Make a new one after each trip.':
    'एक ही फ़ाइल में सभी रिपोर्ट और रसीदों की सभी फ़ोटो होती हैं। हर यात्रा के बाद नई फ़ाइल बनाएँ।',
  'Move to a new phone or computer': 'नए फ़ोन या कंप्यूटर पर जाना',
  'On the old device, tap <b>Back up now</b> and save the file where both can reach it.':
    'पुराने डिवाइस पर <b>अभी बैकअप लें</b> पर टैप करें और फ़ाइल वहाँ सेव करें जहाँ से दोनों उसे खोल सकें।',
  'On the new one, open Fareleaf and tap <b>Restore</b>.':
    'नए डिवाइस पर Fareleaf खोलें और <b>रिस्टोर करें</b> पर टैप करें।',
  'Choose the file, then check that your reports are there.': 'फ़ाइल चुनें, फिर देख लें कि आपकी रिपोर्ट वहाँ हैं।',
  'Reports already on the new device stay, unless the file has a copy of them.':
    'नए डिवाइस पर पहले से मौजूद रिपोर्ट बनी रहती हैं, जब तक फ़ाइल में उनकी कॉपी न हो।',
  'Where are my receipts kept?': 'मेरी रसीदें कहाँ रहती हैं?',
  'Can I lose my receipts?': 'क्या मेरी रसीदें खो सकती हैं?',
  'Can I use it on both my phone and my computer?': 'क्या इसे फ़ोन और कंप्यूटर दोनों पर इस्तेमाल किया जा सकता है?',
  'Yes, but each keeps its own receipts. To bring them across, back up on one and restore on the other.':
    'हाँ, पर हर डिवाइस अपनी रसीदें अलग रखता है। उन्हें ले जाने के लिए एक पर बैकअप लें और दूसरे पर रिस्टोर करें।',
  'Can my company see my receipts?': 'क्या मेरी कंपनी मेरी रसीदें देख सकती है?',
  'Does it cost anything?': 'क्या इसके पैसे लगते हैं?',
  'Which receipts can it read?': 'यह कौन-सी रसीदें पढ़ सकता है?',
  'It read something wrong. What can I do?': 'इसने कुछ गलत पढ़ा। अब क्या करें?',
  'Type over it, before you save or later. A flat receipt in good light, with the photo in focus, is read best. If the photo is sideways, tap <b>Rotate</b>.':
    'उसे बदल दें, सेव करने से पहले या बाद में। सीधी रखी रसीद, अच्छी रोशनी और साफ़ फ़ोटो सबसे अच्छी पढ़ी जाती है। फ़ोटो आड़ी हो, तो <b>घुमाएँ</b> पर टैप करें।',
  'Why does a total leave some expenses out?': 'कुल में कुछ खर्च क्यों नहीं जुड़े?',
  'I deleted something by mistake. Can I get it back?': 'गलती से कुछ हट गया। क्या वह वापस मिल सकता है?',
  'Tap <b>Undo</b> within 20 seconds. After that, only a backup you made earlier can bring it back.':
    '20 सेकंड के अंदर <b>पहले जैसा करें</b> पर टैप करें। उसके बाद सिर्फ़ पहले लिया गया बैकअप उसे वापस ला सकता है।',
  'Where did my report go?': 'मेरी रिपोर्ट कहाँ गई?',
  'A report marked as filed moves to the bottom of the home screen, under <b>Filed</b>. To move it back, open its menu and change its <b>Status</b>.':
    'जमा की गई के रूप में चिह्नित रिपोर्ट होम स्क्रीन में सबसे नीचे <b>जमा की गईं</b> में चली जाती है। उसे वापस लाने के लिए उसका मेन्यू खोलें और <b>स्थिति</b> बदलें।',
  'How do I get the newest version?': 'सबसे नया वर्शन कैसे मिलेगा?',
  'When the app says that a new version is ready, tap <b>Refresh</b>. Your receipts stay as they are.':
    'जब ऐप बताए कि नया वर्शन तैयार है, तो <b>अपडेट करें</b> पर टैप करें। आपकी रसीदें वैसी ही रहती हैं।',
  'Add one from inside a report, in its settings.': 'रिपोर्ट के अंदर से ही, उसकी सेटिंग में नंबर जोड़ें।',
  'It is now inside each report too, and the receipt goes straight into that one.':
    'यह अब हर रिपोर्ट के अंदर भी है, और रसीद सीधे उसी में जाती है।',
  'Before you export, see what the trip came to and what is still missing.':
    'एक्सपोर्ट करने से पहले देखें कि यात्रा का कुल कितना हुआ और अभी क्या बाकी है।',
  'Receipts are read more accurately': 'रसीदें ज़्यादा सही पढ़ी जाती हैं',
  'A newer text reader gets the amount and the date right far more often. It reads Japanese and Chinese too.':
    'नया टेक्स्ट रीडर रकम और तारीख कहीं ज़्यादा बार सही पढ़ता है। यह जापानी और चीनी भी पढ़ता है।',
  'Totals no longer have to be in US dollars.': 'कुल रकम का अमेरिकी डॉलर में होना अब ज़रूरी नहीं।',
  'Copy the email and paste it in. The merchant, date and total are filled in for you.':
    'ईमेल कॉपी करें और पेस्ट करें। विक्रेता, तारीख और कुल रकम अपने-आप भर जाती हैं।',
  'Dark mode': 'डार्क मोड',
  'It follows your device. To choose light or dark yourself, open <b>Appearance</b> in the menu.':
    'यह आपके डिवाइस के हिसाब से चलता है। लाइट या डार्क खुद चुनने के लिए मेन्यू में <b>दिखावट</b> खोलें।',

  // Exchange rates that are looked up: src/rates.ts
  'Each expense uses the rate for its date from Frankfurter (frankfurter.dev), based on central bank rates. To use one rate for the whole report, enter what 1 unit is in {currency}. An expense with a card charge uses that instead.':
    'हर खर्च में उसकी तारीख की विनिमय दर इस्तेमाल होती है, जो Frankfurter (frankfurter.dev) से आती है और केंद्रीय बैंकों की दरों पर आधारित है। पूरी रिपोर्ट में एक ही दर के लिए डालें कि 1 इकाई {currency} में कितने की है। जिस खर्च में कार्ड से कटी रकम भरी है, उसमें वही इस्तेमाल होती है।',
  'Enter what 1 unit of each currency is in {currency}. An expense with a card charge uses that instead.':
    'डालें कि हर मुद्रा की 1 इकाई {currency} में कितने की है। जिस खर्च में कार्ड से कटी रकम भरी है, उसमें वही इस्तेमाल होती है।',
  'Looking up rates…': 'दरें खोजी जा रही हैं…',
  'Look up rates': 'दरें खोजें',
  "Couldn't get the rates. Check your connection and try again, or enter a rate.":
    'दरें नहीं मिल सकीं। कनेक्शन जाँचें और फिर कोशिश करें, या दर खुद डालें।',
  'No published rate was found for every date. Enter a rate for what is missing.':
    'कुछ तारीखों के लिए प्रकाशित दर नहीं मिली। जो दर नहीं है, उसे डालें।',
  'Entered by you': 'आपकी डाली हुई',
  'Look up exchange rates': 'विनिमय दरें खोजें',
  "Gets the rate for each expense's date from Frankfurter (frankfurter.dev), based on central bank rates. Only the currencies and dates are sent, never a receipt, a merchant or an amount.":
    'हर खर्च की तारीख की दर Frankfurter (frankfurter.dev) से लेता है, जो केंद्रीय बैंकों की दरों पर आधारित है। सिर्फ़ मुद्राएँ और तारीखें भेजी जाती हैं, रसीद, विक्रेता या रकम कभी नहीं।',
  "Exchange rates for each expense's date from Frankfurter (frankfurter.dev), based on central bank rates":
    'हर खर्च की तारीख की विनिमय दरें Frankfurter (frankfurter.dev) से, केंद्रीय बैंकों की दरों पर आधारित',
  '<b>New in the privacy policy:</b> the app now looks up exchange rates at Frankfurter (frankfurter.dev). It sends currencies and dates, never your receipts. You can turn this off in the menu.':
    '<b>निजता नीति में नया:</b> अब ऐप Frankfurter (frankfurter.dev) पर विनिमय दरें खोजता है। यह मुद्राएँ और तारीखें भेजता है, आपकी रसीदें कभी नहीं। आप इसे मेन्यू में बंद कर सकते हैं।',
  'The rate for each date is looked up for you. Or enter exactly what your card was charged.':
    'हर तारीख की दर ऐप खुद खोजता है। या ठीक वही रकम डालें जो आपके कार्ड से कटी।',
  'Under <b>Exchange rates</b>, see the rate found for each date, or enter one of your own.':
    '<b>विनिमय दरें</b> में हर तारीख के लिए मिली दर देखें, या अपनी दर डालें।',
  "Rates come from Frankfurter (frankfurter.dev), based on central bank rates. Your bank's own rate will differ a little.":
    'दरें Frankfurter (frankfurter.dev) से आती हैं और केंद्रीय बैंकों की दरों पर आधारित हैं। आपके बैंक की दर थोड़ी अलग होगी।',
  'Only the ones you send. Receipts and reports stay on this device until you export or share a file yourself.':
    'सिर्फ़ वे जो आप भेजते हैं। जब तक आप खुद फ़ाइल एक्सपोर्ट या शेयर नहीं करते, रसीदें और रिपोर्ट इसी डिवाइस पर रहती हैं।',
  "They have no exchange rate yet. Connect to the internet and open the report, and the app looks it up. Or enter one in the report's menu, under <b>Exchange rates</b>.":
    'उनकी विनिमय दर अभी नहीं है। इंटरनेट से जुड़कर रिपोर्ट खोलें, ऐप दर खोज लेगा। या रिपोर्ट के मेन्यू में <b>विनिमय दरें</b> में दर डालें।',
  'Automatic exchange rates': 'ऑटोमैटिक विनिमय दरें',
  "Each expense in another currency gets the rate for its own date. You can still enter your own, or your card's charge.":
    'दूसरी मुद्रा के हर खर्च में उसकी अपनी तारीख की दर लगती है। आप अब भी अपनी दर या कार्ड से कटी रकम डाल सकते हैं।',
}
