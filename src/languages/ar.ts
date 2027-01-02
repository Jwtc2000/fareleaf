import type { Key } from './es'

/**
 * Arabic. Where the word changes with the number, the forms for 2, 3 to 10, 11 to 99 and 100
 * are split by " | " (see tn in i18n.ts), and 1 and 2 are written as words, without {n}. {names} and <marks> stay as they are in the key. */
export const ar: Record<Key, string> = {
  'Paste an email': 'لصق رسالة بريد',
  'Add a receipt from an email': 'إضافة إيصال من رسالة بريد',
  'Open the email, select all of its text and copy it.': 'افتح الرسالة، وحدّد نصها كله وانسخه.',
  'Come back here and paste it into the box.': 'عُد إلى هنا والصقه في المربع.',
  'Paste the email here': 'الصق الرسالة هنا',
  'Touch and hold here, then tap Paste': 'اضغط مطوّلًا هنا، ثم اضغط على «لصق»',
  'Click here and paste': 'انقر هنا ثم الصق',
  'Read on this device. Pictures in the email are left out.':
    'تُقرأ على هذا الجهاز. لا تُضاف الصور الموجودة في الرسالة.',
  'Is the receipt attached to the email as a PDF or a photo? Save it to this device, then choose it.':
    'هل الإيصال مرفق بالرسالة كملف PDF أو صورة؟ احفظه على هذا الجهاز ثم اختره.',
  'Choose a file': 'اختيار ملف',
  "There's no amount in what you pasted. Copy the whole email and paste it again. If the receipt is attached to it, save the attachment and add that.":
    'لا يوجد مبلغ فيما لصقته. انسخ الرسالة كاملة والصقها مرة أخرى. إذا كان الإيصال مرفقًا بها، فاحفظ المرفق وأضفه.',
  "Your mail app didn't hand over the email. Copy its text and paste it here, or save the email first and add the file.":
    'لم يسلّم تطبيق البريد الرسالة. انسخ نصها والصقه هنا، أو احفظ الرسالة أولًا ثم أضف الملف.',
  'Wait until these receipts are read, then add more.': 'انتظر حتى تُقرأ هذه الإيصالات، ثم أضف المزيد.',
  'One receipt at a time here. To add several, go back and use Add many.':
    'يمكن إضافة إيصال واحد فقط في كل مرة هنا. لإضافة عدة إيصالات، ارجع واستخدم «إضافة عدة».',
  'Drop to add': 'أفلت للإضافة',
  'Details read from the email. Check them below.': 'قُرئت البيانات من الرسالة. راجعها أدناه.',
  'No amount found in the email. Enter it below.': 'لم يُعثر على مبلغ في الرسالة. أدخله أدناه.',
  "Fareleaf can't open this kind of Outlook file. Open the email, copy all of its text, and paste it instead.":
    'لا يستطيع Fareleaf فتح هذا النوع من ملفات Outlook. افتح الرسالة، وانسخ نصها كله، ثم الصقه.',
  "Couldn't read that email. Copy its text and paste it instead.": 'تعذّرت قراءة هذه الرسالة. انسخ نصها والصقه.',
  'This email has {n} receipts in it. Go back and use Add many to add them all.':
    'عدد الإيصالات في هذه الرسالة: {n}. ارجع واستخدم «إضافة عدة» لإضافتها كلها.',
  "There's no text in that email. If the receipt is attached to it, save the attachment and add that.":
    'لا يوجد نص في هذه الرسالة. إذا كان الإيصال مرفقًا بها، فاحفظ المرفق وأضفه.',
  'Pasted email': 'رسالة بريد ملصوقة',
  'Language': 'اللغة',
  'Same as this device': 'مثل لغة الجهاز',
  "Couldn't load that language. Connect to the internet and try again.":
    'تعذّر تحميل هذه اللغة. اتصل بالإنترنت وحاول مرة أخرى.',
  'Stop adding receipts? The ones already read stay in the app.':
    'هل تريد إيقاف إضافة الإيصالات؟ ما قُرئ منها سيبقى في التطبيق.',
  'Discard this expense? Your typed details and photo will be lost.':
    'هل تريد تجاهل هذا المصروف؟ ستفقد البيانات التي أدخلتها والصورة.',
  'Undo': 'تراجع',
  'Saved to {report}. Ready for the next receipt.': 'تم الحفظ في {report}. جاهز للإيصال التالي.',
  'Removed {n} receipt': 'تمت إزالة إيصال واحد',
  'Removed {n} receipts': 'تمت إزالة إيصالين | تمت إزالة {n} إيصالات | تمت إزالة {n} إيصالًا | تمت إزالة {n} إيصال',
  'Added to {report}': 'تمت الإضافة إلى {report}',
  'Open': 'فتح',
  'Your receipts add up to about {n} MB, which is more than one backup file can hold. Export the reports you no longer need as PDFs, delete them here, and back up again.':
    'يبلغ حجم إيصالاتك نحو {n} ميغابايت، وهو أكبر مما يتسع له ملف نسخة احتياطية واحد. صدّر التقارير التي لم تعد تحتاج إليها بصيغة PDF، ثم احذفها هنا وأنشئ النسخة الاحتياطية من جديد.',
  'Backup has two {records} with the same id': 'في النسخة الاحتياطية عنصران لهما المعرّف نفسه في قائمة {records}',
  'Backup image #{n} is missing an id': 'الصورة رقم {n} في النسخة الاحتياطية بلا معرّف',
  'Backup image "{id}" is missing its image data': 'الصورة "{id}" في النسخة الاحتياطية بلا بيانات',
  'Backup image "{id}" is not an embedded image data URL': 'الصورة "{id}" في النسخة الاحتياطية ليست صورة مضمّنة',
  'Backup image "{id}" exceeds the per-image size limit':
    'الصورة "{id}" في النسخة الاحتياطية تتجاوز الحجم المسموح به للصورة الواحدة',
  'That file is larger than any Fareleaf backup can be': 'هذا الملف أكبر من أي نسخة احتياطية من Fareleaf',
  'That file is too large for this browser to read, or could not be opened':
    'هذا الملف أكبر من أن يقرأه هذا المتصفح، أو تعذّر فتحه',
  "That file isn't valid JSON, so it isn't a Fareleaf backup":
    'هذا الملف ليس بصيغة JSON صالحة، فهو ليس نسخة احتياطية من Fareleaf',
  'Not a Fareleaf backup file': 'هذا ليس ملف نسخة احتياطية من Fareleaf',
  'This backup was made by a newer version of Fareleaf — update the app, then restore it':
    'أُنشئت هذه النسخة الاحتياطية بإصدار أحدث من Fareleaf. حدّث التطبيق ثم استعدها',
  'Backup file is missing its reports list': 'ملف النسخة الاحتياطية لا يحتوي على قائمة التقارير',
  'Backup file has a malformed expenses list': 'قائمة المصروفات في ملف النسخة الاحتياطية تالفة',
  'Backup file has a malformed images list': 'قائمة الصور في ملف النسخة الاحتياطية تالفة',
  'Backup file has more than {most} reports': 'عدد التقارير في ملف النسخة الاحتياطية يتجاوز {most}',
  'Backup file has more than {most} expenses': 'عدد المصروفات في ملف النسخة الاحتياطية يتجاوز {most}',
  'Backup file has too many images': 'ملف النسخة الاحتياطية يحتوي على صور أكثر من اللازم',
  'Backup report #{n} is malformed': 'التقرير رقم {n} في النسخة الاحتياطية تالف',
  'Backup expense #{n} is malformed': 'المصروف رقم {n} في النسخة الاحتياطية تالف',
  'Backup expense #{n} lists more than {most} receipt pages':
    'عدد صفحات الإيصال في المصروف رقم {n} من النسخة الاحتياطية يتجاوز {most}',
  'Backup images exceed the total size limit': 'صور النسخة الاحتياطية تتجاوز الحجم الإجمالي المسموح به',
  'Backup profile is malformed': 'الملف الشخصي في النسخة الاحتياطية تالف',
  'Backup profile has more than {most} project numbers':
    'عدد أرقام المشاريع في الملف الشخصي بالنسخة الاحتياطية يتجاوز {most}',
  'Untitled expense': 'مصروف بلا عنوان',
  'Backup file created — check it saved': 'تم إنشاء ملف النسخة الاحتياطية. تأكد من أنه حُفظ',
  'The backup file is in the downloads on this device. Save a copy somewhere else too, such as iCloud Drive or Google Drive.':
    'ملف النسخة الاحتياطية موجود في تنزيلات هذا الجهاز. احفظ نسخة في مكان آخر أيضًا، مثل iCloud Drive أو Google Drive.',
  '{list} and {n} more': '{list} و{n} غيرها',
  "Backup file created, but this browser couldn't read the receipt photo for {titles}, so it isn't in the file. Everything else is. Add the photo again, then back up once more.":
    'تم إنشاء ملف النسخة الاحتياطية، لكن هذا المتصفح لم يتمكن من قراءة صورة الإيصال الخاصة بـ {titles}، لذلك فهي ليست في الملف. كل ما عداها موجود. أضف الصورة من جديد ثم أنشئ نسخة احتياطية مرة أخرى.',
  "This device's storage is full, so the rest weren't added. Free up space, then add the rest.":
    'مساحة التخزين على هذا الجهاز ممتلئة، لذلك لم تُضَف بقية الإيصالات. وفّر مساحة ثم أضف البقية.',
  "Couldn't load the part of the app that reads receipts. If you're offline, connect once so it can load, then try again.":
    'تعذّر تحميل الجزء الذي يقرأ الإيصالات من التطبيق. إذا لم تكن متصلًا بالإنترنت فاتصل مرة واحدة ليتم تحميله، ثم حاول من جديد.',
  'Receipt': 'إيصال',
  "Couldn't save this one. Try adding it again.": 'تعذّر حفظ هذا الإيصال. حاول إضافته مرة أخرى.',
  'Something went wrong, so the rest were not added.': 'حدث خطأ ما، لذلك لم تُضَف بقية الإيصالات.',
  'Day and month may be swapped': 'ربما تبدّل اليوم والشهر',
  'Outside the trip dates': 'خارج تواريخ الرحلة',
  'Date is in the future': 'التاريخ في المستقبل',
  'Date is far from the others': 'التاريخ بعيد عن بقية التواريخ',
  'No date': 'بلا تاريخ',
  'No amount': 'بلا مبلغ',
  'No merchant': 'بلا تاجر',
  'Check the amount': 'تحقق من المبلغ',
  'Check the currency': 'تحقق من العملة',
  'Or {date}?': 'أم {date}؟',
  'Possible duplicate': 'ربما مكرر',
  "Couldn't process that photo — try again, or pick a different image.":
    'تعذّرت معالجة هذه الصورة. حاول مرة أخرى أو اختر صورة غيرها.',
  "Couldn't read that PDF — it may be password-protected or corrupted. Try a different file.":
    'تعذّرت قراءة ملف PDF هذا. قد يكون محميًا بكلمة مرور أو تالفًا. جرّب ملفًا آخر.',
  "Couldn't open the PDF reader. If you're offline, connect once so it can load, then try again. Photos still work.":
    'تعذّر فتح قارئ PDF. إذا لم تكن متصلًا بالإنترنت فاتصل مرة واحدة ليتم تحميله، ثم حاول من جديد. ما زالت الصور تعمل.',
  'Working…': 'جارٍ العمل…',
  'Backup cancelled': 'أُلغيت النسخة الاحتياطية',
  'Backup failed': 'تعذّر إنشاء النسخة الاحتياطية',
  'Something went wrong': 'حدث خطأ ما',
  'This screen hit an error and could not be shown. Your reports and receipts are still stored on this device. Reloading usually fixes it. If it keeps happening, back up your data first.':
    'حدث خطأ ولم يمكن عرض هذه الشاشة. ما زالت تقاريرك وإيصالاتك محفوظة على هذا الجهاز. إعادة التحميل تحل المشكلة عادةً. إذا تكررت، فأنشئ نسخة احتياطية من بياناتك أولًا.',
  'Reload': 'إعادة التحميل',
  'Back up now': 'إنشاء نسخة الآن',
  '<mail>Tell us what happened</mail> by email, so it can be fixed.':
    '<mail>أخبرنا بما حدث</mail> عبر البريد الإلكتروني حتى نتمكن من إصلاحه.',
  "Couldn't turn that photo. Try again.": 'تعذّر تدوير الصورة. حاول مرة أخرى.',
  'Enter the amount on the receipt before saving.': 'أدخل المبلغ المكتوب على الإيصال قبل الحفظ.',
  "The amount can't be negative — enter the total on the receipt.":
    'لا يمكن أن يكون المبلغ سالبًا. أدخل إجمالي الإيصال.',
  'Enter a title or a merchant before saving.': 'أدخل عنوانًا أو اسم التاجر قبل الحفظ.',
  'Check the amount: {currency} has {n} decimal places at most.':
    'تحقق من المبلغ: أقصى عدد للخانات العشرية في {currency} هو {n}.',
  'Finish the date, or clear all of it.': 'أكمل التاريخ، أو اتركه فارغًا.',
  'Finish the time, or clear all of it.': 'أكمل الوقت، أو اتركه فارغًا.',
  'Enter the time as hours and minutes, such as 19:05, or leave it blank.':
    'أدخل الوقت بالساعات والدقائق، مثل 19:05، أو اتركه فارغًا.',
  'Enter the personal amount as a plain number, such as 1234.56.': 'أدخل المبلغ الشخصي رقمًا بسيطًا، مثل 1234.56.',
  'For this refund, the personal amount has to be between {amount} and 0.00.':
    'في هذا المبلغ المسترد، يجب أن يكون المبلغ الشخصي بين {amount} و 0.00.',
  'The personal amount has to be a number, and not less than zero.': 'يجب أن يكون المبلغ الشخصي رقمًا لا يقل عن صفر.',
  "The personal amount can't be more than the expense total of {amount}.":
    'لا يمكن أن يتجاوز المبلغ الشخصي إجمالي المصروف، وهو {amount}.',
  'Check the personal amount: {currency} has {n} decimal places at most.':
    'تحقق من المبلغ الشخصي: أقصى عدد للخانات العشرية في {currency} هو {n}.',
  'Enter what your card was charged as a plain number, such as 1234.56.':
    'أدخل المبلغ المخصوم من بطاقتك رقمًا بسيطًا، مثل 1234.56.',
  'Enter the amount on the receipt as well as what your card was charged.':
    'أدخل المبلغ المكتوب على الإيصال إضافةً إلى المبلغ المخصوم من بطاقتك.',
  'What your card was charged has to be a number less than zero. Leave it blank to use the exchange rate.':
    'يجب أن يكون المبلغ المخصوم من بطاقتك رقمًا أقل من صفر. اتركه فارغًا لاستخدام سعر الصرف.',
  'What your card was charged has to be a number more than zero. Leave it blank to use the exchange rate.':
    'يجب أن يكون المبلغ المخصوم من بطاقتك رقمًا أكبر من صفر. اتركه فارغًا لاستخدام سعر الصرف.',
  'Check what your card was charged: {currency} has {n} decimal places at most.':
    'تحقق من المبلغ المخصوم من بطاقتك: أقصى عدد للخانات العشرية في {currency} هو {n}.',
  "Couldn't save — this device's storage is full. Free up space, or remove the photo and try again.":
    'تعذّر الحفظ: مساحة التخزين على هذا الجهاز ممتلئة. وفّر مساحة، أو أزل الصورة وحاول مرة أخرى.',
  "Couldn't save — something went wrong. Your details are still here; please try again.":
    'تعذّر الحفظ: حدث خطأ ما. ما زالت بياناتك هنا، فحاول مرة أخرى.',
  'Deleted "{name}"': 'تم حذف "{name}"',
  'expense': 'مصروف',
  'Back': 'رجوع',
  'Edit expense': 'تعديل المصروف',
  'New expense': 'مصروف جديد',
  'Saving…': 'جارٍ الحفظ…',
  'Save': 'حفظ',
  "Here's the receipt you hadn't saved yet": 'هذا هو الإيصال الذي لم تكن قد حفظته بعد',
  'Receipt, page {n}': 'الإيصال، الصفحة {n}',
  'Show the receipt full size': 'عرض الإيصال بالحجم الكامل',
  '{n} pages': 'عدد الصفحات: {n}',
  'Split this bill': 'تقسيم هذه الفاتورة',
  'Is there food or anything else on this bill? Split it, and each item becomes its own expense with the same receipt.': 'هل تتضمن هذه الفاتورة طعامًا أو أي شيء آخر؟ قسّمها ليصبح كل بند مصروفًا مستقلًا بالإيصال نفسه.',
  'Add another item': 'إضافة بند آخر',
  'Item {n}': 'البند {n}',
  '{amount} stays on this expense.': 'يبقى {amount} في هذا المصروف.',
  '{amount} of this bill is already split into other expenses.': 'سبق تقسيم {amount} من هذه الفاتورة إلى مصروفات أخرى.',
  'This was split off "{name}". If you change or delete it, check the amount there too.': 'فُصل هذا المصروف عن "{name}". إذا غيّرته أو حذفته، فتحقق من المبلغ هناك أيضًا.',
  'Enter an amount for each item, more than zero.': 'أدخل لكل بند مبلغًا أكبر من صفر.',
  'Enter a date for each item.': 'أدخل تاريخًا لكل بند.',
  'The items come to {items}. That has to be less than the whole bill, {amount}.': 'مجموع البنود {items}. يجب أن يكون أقل من الفاتورة كاملة، وهي {amount}.',
  'Itemize this expense into the lines below. They add up to its amount.': 'أدخل هذا المصروف مفصّلًا في البنود أدناه. مجموعها يساوي مبلغه.',
  'Rotate': 'تدوير',
  'Retake': 'إعادة التصوير',
  'Replace': 'استبدال',
  'Remove': 'إزالة',
  'Scan with camera': 'التصوير بالكاميرا',
  'Choose photo or PDF': 'اختيار صورة أو PDF',
  'Processing file…': 'جارٍ معالجة الملف…',
  'Getting ready to read receipts. The first time can take a minute…':
    'جارٍ الاستعداد لقراءة الإيصالات. قد تستغرق المرة الأولى دقيقة…',
  'Reading receipt… {percent}%': 'جارٍ قراءة الإيصال… {percent}%',
  'Details read from the PDF. Check them below.': 'قُرئت البيانات من ملف PDF. راجعها وعدّلها أدناه',
  'Receipt read. Check the details below.': 'تم التعرف على البيانات. راجعها وعدّلها أدناه',
  'No amount found. If the photo is sideways, tap Rotate. Otherwise enter the amount below.':
    'لم يُعثر على مبلغ. إذا كانت الصورة مائلة على جانبها فاضغط على "تدوير". وإلا فأدخل المبلغ أدناه.',
  'No amount found. Check that the photo is upright and in focus, or enter the amount below.':
    'لم يُعثر على مبلغ. تأكد من أن الصورة معتدلة وواضحة، أو أدخل المبلغ أدناه.',
  "Couldn't read the receipt. If the photo is sideways, tap Rotate. Otherwise enter the details below.":
    'تعذّرت قراءة الإيصال. إذا كانت الصورة مائلة على جانبها فاضغط على "تدوير". وإلا فأدخل البيانات أدناه.',
  "Couldn't read the receipt. Enter the details below.": 'تعذّرت قراءة الإيصال. أدخل البيانات يدويًا',
  "The part of the app that reads receipts hasn't downloaded yet. Connect to the internet and try again, or enter the details below.":
    'لم يُنزَّل بعد الجزء الذي يقرأ الإيصالات من التطبيق. اتصل بالإنترنت وحاول مرة أخرى، أو أدخل البيانات أدناه.',
  'Try again': 'حاول مرة أخرى',
  'Report': 'التقرير',
  'New report': 'تقرير جديد',
  'Amount': 'المبلغ',
  'Mileage': 'التنقل بالسيارة الخاصة',
  'Add a receipt instead': 'إضافة إيصال بدلًا من ذلك',
  'Distance': 'المسافة',
  'Measured in': 'وحدة القياس',
  'Miles': 'أميال',
  'Kilometers': 'كيلومترات',
  'Rate per mile': 'السعر لكل ميل',
  'Rate per kilometer': 'السعر لكل كيلومتر',
  'The rate your company pays.': 'السعر الذي تدفعه شركتك.',
  'Enter the distance as a number more than zero, with {n} decimal places at most.':
    'أدخل المسافة رقمًا أكبر من الصفر، بعدد منازل عشرية لا يزيد على {n}.',
  'Enter the rate as a number more than zero, with {n} decimal places at most.':
    'أدخل السعر رقمًا أكبر من الصفر، بعدد منازل عشرية لا يزيد على {n}.',
  'Enter a title before saving, such as where you drove.':
    'أدخل عنوانًا قبل الحفظ، مثل المكان الذي قدت إليه.',
  'e.g. Home to the airport': 'مثال: من المنزل إلى المطار',
  'Currency': 'العملة',
  'Recent currencies': 'العملات الأخيرة',
  "Couldn't tell the currency from this receipt. Check that it's right.":
    'تعذّرت معرفة العملة من هذا الإيصال. تأكد من أنها صحيحة.',
  'Card charge in {currency} (optional)': 'المبلغ المخصوم من البطاقة بعملة {currency} (اختياري)',
  'From your card statement': 'من كشف حساب بطاقتك',
  "Used for this expense instead of the report's exchange rate.": 'يُستخدم لهذا المصروف بدلًا من سعر الصرف في التقرير.',
  'Date': 'التاريخ',
  'Time (optional)': 'الوقت (اختياري)',
  'The day and month could be either way round. Which is it?':
    'قد يكون ترتيب اليوم والشهر بأي من الشكلين. أيهما الصحيح؟',
  'Merchant': 'التاجر',
  "e.g. Joe's Diner": 'مثال: مطعم الواحة',
  'Category': 'الفئة',
  'Title': 'العنوان',
  'e.g. Team lunch': 'مثال: غداء الفريق',
  'More details': 'تفاصيل إضافية',
  'Personal amount (you repay)': 'مبلغ شخصي (تعيده أنت)',
  'Notes': 'ملاحظات',
  'Optional details for the report': 'تفاصيل اختيارية للتقرير',
  'Save expense': 'حفظ المصروف',
  'Save and scan next': 'حفظ وتصوير التالي',
  'Delete expense': 'حذف المصروف',
  'Receipt, full size': 'الإيصال بالحجم الكامل',
  'Close': 'إغلاق',
  'Receipts Express is now Fareleaf': 'أصبح اسم Receipts Express الآن Fareleaf',
  'The terms have changed': 'تغيّرت الشروط',
  'The privacy policy has changed': 'تغيّرت سياسة الخصوصية',
  'Before you start': 'قبل أن تبدأ',
  'Your reports and receipts are all still here. An old icon on your Home Screen still works, so there is no need to replace it. If you do, back up first: deleting the icon can delete its receipts.':
    'ما زالت كل تقاريرك وإيصالاتك هنا. الأيقونة القديمة على الشاشة الرئيسية ما زالت تعمل، فلا حاجة إلى استبدالها. إذا استبدلتها فأنشئ نسخة احتياطية أولًا، لأن حذف الأيقونة قد يحذف إيصالاتها.',
  '<b>New in the terms:</b> nobody may sell this app or a paid copy of it. Using it stays free, at work too.':
    '<b>الجديد في الشروط:</b> لا يحق لأحد بيع هذا التطبيق أو نسخة مدفوعة منه. ويبقى استخدامه مجانيًا، في العمل أيضًا.',
  "<b>New in the privacy policy:</b> it now says that the app's web host shows the author figures about visits, including IP addresses. They never include your receipts.":
    '<b>الجديد في سياسة الخصوصية:</b> أصبحت توضّح أن الجهة المستضيفة للتطبيق تعرض لمن أنشأه بيانات عن الزيارات، منها عناوين IP. ولا تتضمن هذه البيانات إيصالاتك أبدًا.',
  'Fareleaf keeps every receipt and report on your own device. There are no accounts, and nothing you scan is sent to anyone.':
    'يحتفظ Fareleaf بكل إيصال وتقرير على جهازك أنت. لا توجد حسابات، ولا يُرسَل أي شيء تمسحه ضوئيًا إلى أي أحد.',
  'It is a free, independent personal project, provided as is — not a system of record. A browser can clear saved data, so export reports and save backups as you go.':
    'هذا مشروع شخصي مجاني ومستقل، يُقدَّم كما هو، وليس سجلًا رسميًا. قد يحذف المتصفح البيانات المحفوظة، لذلك صدّر تقاريرك واحفظ نسخًا احتياطية أولًا بأول.',
  'By tapping <b>I Agree</b>, you agree to the <terms>Terms of Use</terms> and the <privacy>Privacy Policy</privacy>. If you scan a receipt from a pharmacy or a medical provider, the <health>Consumer Health Data Privacy Policy</health> covers it.':
    'بالضغط على <b>أوافق</b>، فإنك توافق على <terms>شروط الاستخدام</terms> و<privacy>سياسة الخصوصية</privacy> (بالإنجليزية). وإذا مسحت ضوئيًا إيصالًا من صيدلية أو جهة طبية، فإن <health>سياسة خصوصية البيانات الصحية</health> تشمله.',
  'I Agree': 'أوافق',
  'Save a backup without agreeing': 'إنشاء نسخة احتياطية دون الموافقة',
  'Something went wrong saving your data — your last change may not have been saved. The usual cause is this browser running out of storage room. Back up your receipts now, free up space on your device, then reopen the expense and check the change is there.':
    'حدث خطأ أثناء حفظ بياناتك، وربما لم يُحفظ آخر تغيير. السبب المعتاد هو نفاد مساحة المتصفح. أنشئ نسخة احتياطية من إيصالاتك الآن، ووفّر مساحة على جهازك، ثم افتح المصروف من جديد وتأكد من وجود التغيير.',
  'Something went wrong — your last action may not have finished. Reopen what you were working on and check it, and reload the app if this keeps happening.':
    'حدث خطأ ما، وربما لم يكتمل آخر إجراء. افتح ما كنت تعمل عليه من جديد وتحقق منه، وأعد تحميل التطبيق إذا تكرر ذلك.',
  'Dismiss': 'إغلاق',
  'Add receipts': 'إضافة إيصالات',
  'Reading receipt {at} of {total}…': 'جارٍ قراءة الإيصال {at} من {total}…',
  'Receipts read': 'الإيصالات المقروءة',
  "Keep the app open. Receipts are read on this device, and each one is saved as soon as it's read.":
    'أبقِ التطبيق مفتوحًا. تُقرأ الإيصالات على هذا الجهاز، ويُحفظ كل إيصال فور قراءته.',
  'Stop': 'إيقاف',
  '{n} receipt added': 'تمت إضافة إيصال واحد',
  '{n} receipts added': 'تمت إضافة إيصالين | تمت إضافة {n} إيصالات | تمت إضافة {n} إيصالًا | تمت إضافة {n} إيصال',
  'No receipts added': 'لم يُضَف أي إيصال',
  'Filed by the date on each receipt. Amounts are in {currencies}. Check them against the receipts before you export.':
    'رُتّبت حسب تاريخ كل إيصال. المبالغ بعملة {currencies}. قارنها بالإيصالات قبل التصدير.',
  '{a} and {b}': '{a} و{b}',
  'Open {report}': 'فتح {report}',
  'Add the other {n}': 'إضافة البقية ({n})',
  'Try again ({n} receipt)': 'حاول مرة أخرى (إيصال واحد)',
  'Try again ({n} receipts)':
    'حاول مرة أخرى (إيصالان) | حاول مرة أخرى ({n} إيصالات) | حاول مرة أخرى ({n} إيصالًا) | حاول مرة أخرى ({n} إيصال)',
  'To check': 'للمراجعة',
  'Tap one to compare it with its photo.': 'اضغط على أحدها لمقارنته بصورته.',
  'Not added': 'لم تُضَف',
  'File {n}': 'الملف {n}',
  'Skipped, already in the app': 'تم تخطيها، موجودة في التطبيق',
  'These are the same pictures as receipts you already have.': 'هذه الصور مطابقة لإيصالات لديك بالفعل.',
  'Everything else': 'كل ما عدا ذلك',
  'Added': 'تمت إضافتها',
  'Remove it again': 'إزالة هذا الإيصال',
  'Remove all {n} again': 'إزالة الكل ({n})',
  'Project number': 'رقم المشروع',
  'Default — {project}': 'الافتراضي: {project}',
  'No project number': 'بلا رقم مشروع',
  'Filed {date}': 'قُدّم في {date}',
  'Changed since export': 'تغيّر بعد التصدير',
  'Exported {date}': 'صُدّر في {date}',
  'Not exported · ended yesterday': 'لم يُصدَّر · انتهى أمس',
  'Not exported · ended {n} days ago': 'لم يُصدَّر · أيام منذ الانتهاء: {n}',
  'Brought back {n} expense, in a new report called "{report}".':
    'تمت استعادة مصروف واحد في تقرير جديد باسم "{report}".',
  'Brought back {n} expenses, in a new report called "{report}".':
    'تمت استعادة مصروفين في تقرير جديد باسم "{report}". | تمت استعادة {n} مصروفات في تقرير جديد باسم "{report}". | تمت استعادة {n} مصروفًا في تقرير جديد باسم "{report}". | تمت استعادة {n} مصروف في تقرير جديد باسم "{report}".',
  'It has lost a receipt photo that is no longer on this device: {titles}. Photograph that receipt again if you can.':
    'فُقدت منه صورة إيصال لم تعد على هذا الجهاز: {titles}. صوّر ذلك الإيصال من جديد إن أمكن.',
  '{n} of them has lost a receipt photo that is no longer on this device: {titles}. Photograph that receipt again if you can.':
    'في {n} منها فُقدت صورة إيصال لم تعد على هذا الجهاز: {titles}. صوّر ذلك الإيصال من جديد إن أمكن.',
  '{n} of them have lost a receipt photo that is no longer on this device: {titles}. Photograph those receipts again if you can.':
    'في {n} منها فُقدت صورة إيصال لم تعد على هذا الجهاز: {titles}. صوّر تلك الإيصالات من جديد إن أمكن.',
  'Discard this receipt? Its details and photo will be lost.': 'هل تريد تجاهل هذا الإيصال؟ ستفقد بياناته وصورته.',
  'Backup failed — try again': 'تعذّر إنشاء النسخة الاحتياطية. حاول مرة أخرى',
  "Couldn't bring them back. Nothing was changed. Try again.": 'تعذّرت استعادتها. لم يتغير شيء. حاول مرة أخرى.',
  "Couldn't restore: {reason}": 'تعذّرت الاستعادة: {reason}',
  "Couldn't read that file — is it a Fareleaf backup?": 'تعذّرت قراءة هذا الملف. هل هو نسخة احتياطية من Fareleaf؟',
  'Restore cancelled — nothing was changed': 'أُلغيت الاستعادة. لم يتغير شيء',
  'Restored {reports}, {expenses}': 'تمت الاستعادة: {reports}، {expenses}',
  '{n} report': 'تقرير واحد',
  '{n} reports': 'تقريران | {n} تقارير | {n} تقريرًا | {n} تقرير',
  '{n} expense': 'مصروف واحد',
  '{n} expenses': 'مصروفان | {n} مصروفات | {n} مصروفًا | {n} مصروف',
  '{restored} from a damaged file.': '{restored} من ملف تالف.',
  "The profile in the backup couldn't be saved either, so this device's own is unchanged.":
    'تعذّر أيضًا حفظ الملف الشخصي من النسخة الاحتياطية، لذلك لم يتغير الملف الشخصي على هذا الجهاز.',
  "{restored} — but the profile in the backup couldn't be saved, so this device's own is unchanged":
    '{restored}. لكن تعذّر حفظ الملف الشخصي من النسخة الاحتياطية، لذلك لم يتغير الملف الشخصي على هذا الجهاز',
  "Couldn't restore: this device's storage is full. Nothing was changed. Free up space, then restore again.":
    'تعذّرت الاستعادة: مساحة التخزين على هذا الجهاز ممتلئة. لم يتغير شيء. وفّر مساحة ثم استعد من جديد.',
  "Couldn't restore: this looks like a private window, and Safari doesn't keep photos in one. Nothing was changed. Open Fareleaf in a normal window and restore there.":
    'تعذّرت الاستعادة: تبدو هذه نافذة خاصة، وSafari لا يحتفظ بالصور فيها. لم يتغير شيء. افتح Fareleaf في نافذة عادية واستعد هناك.',
  "Couldn't restore — try again": 'تعذّرت الاستعادة. حاول مرة أخرى',
  'Time for a weekly backup?': 'هل حان وقت النسخة الاحتياطية الأسبوعية؟',
  'Backup': 'النسخة الاحتياطية',
  '{n} expense added since your last backup on {date}.': 'أُضيف مصروف واحد منذ آخر نسخة احتياطية في {date}.',
  '{n} expenses added since your last backup on {date}.':
    'أُضيف مصروفان منذ آخر نسخة احتياطية في {date}. | أُضيفت {n} مصروفات منذ آخر نسخة احتياطية في {date}. | أُضيف {n} مصروفًا منذ آخر نسخة احتياطية في {date}. | أُضيف {n} مصروف منذ آخر نسخة احتياطية في {date}.',
  'No backup yet.': 'لا توجد نسخة احتياطية بعد.',
  'Save the backup file to iCloud Drive or Google Drive, and you still have your receipts if you lose or change this device.':
    'احفظ ملف النسخة الاحتياطية في iCloud Drive أو Google Drive، وستبقى إيصالاتك لديك إذا فقدت هذا الجهاز أو غيّرته.',
  'Last backup {date}': 'آخر نسخة احتياطية: {date}',
  'Backs up all reports and receipt photos to a file. New device? Tap Restore and choose that file.':
    'يحفظ كل التقارير وصور الإيصالات في ملف. جهاز جديد؟ اضغط على «استعادة» واختر ذلك الملف.',
  'Save a copy elsewhere': 'حفظ نسخة في مكان آخر',
  'Not now': 'ليس الآن',
  'Restore': 'استعادة',
  'Close search': 'إغلاق البحث',
  'Search expenses': 'البحث في المصروفات',
  'Menu': 'القائمة',
  'Search all expenses': 'البحث في كل المصروفات',
  'Search all expenses by title, merchant, or amount…': 'ابحث في كل المصروفات بالعنوان أو التاجر أو المبلغ…',
  'Clear search': 'محو نص البحث',
  'Close menu': 'إغلاق القائمة',
  'Profile': 'الملف الشخصي',
  "Optional — fill in what applies and it'll appear on the summary page of your PDF exports.":
    'اختياري. ما تملؤه يظهر في صفحة الملخص من ملفات PDF التي تصدّرها.',
  'Name': 'الاسم',
  'Employee ID': 'رقم الموظف',
  'Cost Center': 'مركز التكلفة',
  'Cost center': 'مركز التكلفة',
  'Project numbers': 'أرقام المشاريع',
  "Save the projects you charge to, then pick one per report — each report's PDF prints its own project number.":
    'احفظ المشاريع التي تحمّل عليها مصروفاتك، ثم اختر واحدًا لكل تقرير. يطبع ملف PDF لكل تقرير رقم مشروعه.',
  'Default': 'افتراضي',
  'Make default': 'جعله افتراضيًا',
  'Remove project {project}': 'إزالة المشروع {project}',
  'Project number to add': 'رقم المشروع المراد إضافته',
  'Add': 'إضافة',
  "New reports start on the default and can be switched from the report's own menu.":
    'تبدأ التقارير الجديدة بالرقم الافتراضي، ويمكن تغييره من قائمة كل تقرير.',
  "Changes the app's screens. Exported PDFs and CSVs have their own language, picked when you export a report. Receipts are read as before.":
    'يغيّر لغة شاشات التطبيق. لملفات PDF و CSV المصدَّرة لغة خاصة بها تختارها عند تصدير التقرير. وتُقرأ الإيصالات كما كانت.',
  'Appearance': 'المظهر',
  'Light or dark': 'فاتح أو داكن',
  'Automatic': 'تلقائي',
  'Light': 'فاتح',
  'Dark': 'داكن',
  'Automatic goes by your device\'s own setting. Exported PDFs always have white pages.': 'يتبع «تلقائي» إعداد جهازك. صفحات ملفات PDF المصدَّرة بيضاء دائمًا.',
  'PDF logo': 'شعار PDF',
  'Your logo': 'شعارك',
  'None': 'بلا شعار',
  'Add your logo': 'إضافة شعارك',
  'Choose another': 'اختيار شعار آخر',
  "This picture couldn't be used. Try a PNG or JPEG.": 'تعذّر استخدام هذه الصورة. جرّب صورة PNG أو JPEG.',
  'Printed in place of the Fareleaf logo, in every theme. It stays on this device and goes into your backups.': 'يُطبع بدل شعار Fareleaf في كل السمات. يبقى على هذا الجهاز ويدخل في نسخك الاحتياطية.',
  'PDF theme': 'سمة PDF',
  'Sets the look of the PDFs you export. Plain has no Fareleaf logo.': 'تحدد مظهر ملفات PDF التي تصدّرها. السمة «بسيطة» بلا شعار Fareleaf.',
  'Forest': 'الغابة',
  'Ocean': 'المحيط',
  'Autumn': 'الخريف',
  'Blossom': 'زهر الكرز',
  'Lavender': 'الخزامى',
  'Plain': 'بسيطة',
  'Holiday decorations': 'زينة الأعياد',
  "Lights, snow and a greeting on the app's screens from November 15 to January 6. Exported PDFs never show them.":
    'أضواء وثلج وتحية على شاشات التطبيق من 15 نوفمبر إلى 6 يناير. ولا تظهر أبدًا في ملفات PDF المصدَّرة.',
  'Feedback': 'ملاحظاتك',
  'Something not working, or missing?': 'هل هناك ما لا يعمل أو ما ينقص؟',
  'Send feedback': 'إرسال ملاحظة',
  "Opens an email in your mail app, with the app's version in the subject. Leave out receipts you don't want to share.":
    'يفتح رسالة في تطبيق البريد لديك، وفي موضوعها إصدار التطبيق. لا ترفق إيصالات لا تريد مشاركتها.',
  'About': 'حول التطبيق',
  'Fareleaf scans your receipts with on-device OCR, organizes them into expense reports, and exports polished PDFs.':
    'يمسح Fareleaf إيصالاتك ضوئيًا بالتعرف على النص داخل الجهاز، وينظمها في تقارير مصروفات، ويصدّر ملفات PDF أنيقة.',
  'Everything stays on your device — receipts and reports are stored locally and are never uploaded anywhere. Use the Backup card on the home screen to keep an off-device copy.':
    'كل شيء يبقى على جهازك: تُحفظ الإيصالات والتقارير محليًا ولا تُرفع إلى أي مكان. استخدم بطاقة النسخة الاحتياطية في الشاشة الرئيسية للاحتفاظ بنسخة خارج الجهاز.',
  "There is no copy on a server, so back up now and then. Clearing this site's data, deleting the app or changing devices can leave you without your receipts. A browser can also clear saved data to free up space or, in a Safari tab, after about a week without a visit.":
    'لا توجد نسخة على أي خادم، لذلك أنشئ نسخة احتياطية من حين لآخر. قد يؤدي حذف بيانات هذا الموقع أو إزالة التطبيق أو تغيير الجهاز إلى فقدان إيصالاتك. وقد يحذف المتصفح أيضًا البيانات المحفوظة لتوفير مساحة، أو بعد نحو أسبوع بلا زيارة في علامة تبويب Safari.',
  'Privacy Policy': 'سياسة الخصوصية (بالإنجليزية)',
  'Terms of Use': 'شروط الاستخدام (بالإنجليزية)',
  'Consumer Health Data Privacy Policy': 'سياسة خصوصية البيانات الصحية (بالإنجليزية)',
  'Free, with no ads. The code is public, so anyone can check what the app does.':
    'مجاني وبلا إعلانات. الشفرة متاحة للجميع، فيمكن لأي شخص التحقق مما يفعله التطبيق.',
  'View the source code': 'عرض الشفرة المصدرية',
  'Fareleaf was called Receipts Express before version 1.27.0.':
    'كان اسم Fareleaf قبل الإصدار 1.27.0 هو Receipts Express.',
  'Version {version}': 'الإصدار {version}',
  'Exported PDFs are your responsibility once saved or shared outside this app.':
    'ملفات PDF المصدَّرة مسؤوليتك بعد حفظها أو مشاركتها خارج هذا التطبيق.',
  'Unsaved receipt': 'إيصال غير محفوظ',
  '{receipt} was still open when the app closed.': 'كان {receipt} لا يزال مفتوحًا عند إغلاق التطبيق.',
  'A receipt': 'إيصال',
  'Continue': 'متابعة',
  'Discard': 'تجاهل',
  'No matches': 'لا توجد نتائج',
  'Try a different title, merchant, or amount.': 'جرّب عنوانًا أو تاجرًا أو مبلغًا آخر.',
  'Unknown report': 'تقرير غير معروف',
  'Loading…': 'جارٍ التحميل…',
  'No reports yet': 'لا توجد تقارير بعد',
  'Scan a receipt and it starts a report for you. Already have photos of them? Tap Add many and choose them all at once.':
    'صوّر إيصالًا وسيبدأ التطبيق تقريرًا لك. هل لديك صور بالفعل؟ اضغط على "إضافة عدة" واخترها كلها دفعة واحدة.',
  'Install Fareleaf first': 'ثبّت Fareleaf أولًا',
  "Add Fareleaf to your Home Screen before your first receipt. Receipts you scan in Safari don't move over by themselves.":
    'أضف Fareleaf إلى الشاشة الرئيسية قبل أول إيصال. الإيصالات التي تصوّرها في Safari لا تنتقل من تلقاء نفسها.',
  "Open Safari's menu beside the address, then tap Share.": 'افتح قائمة Safari بجوار العنوان، ثم اضغط على "مشاركة".',
  'Tap Add to Home Screen. It may be under View More.':
    'اضغط على "إضافة إلى الشاشة الرئيسية". قد تجده أسفل القائمة الكاملة.',
  'Open Fareleaf from its new icon.': 'افتح Fareleaf من أيقونته الجديدة.',
  'Reports': 'التقارير',
  'Filed': 'المقدَّمة',
  '{n} hidden expense found': 'عُثر على مصروف مخفي واحد',
  '{n} hidden expenses found':
    'عُثر على مصروفين مخفيين | عُثر على {n} مصروفات مخفية | عُثر على {n} مصروفًا مخفيًا | عُثر على {n} مصروف مخفي',
  'Hidden expenses': 'مصروفات مخفية',
  "It was saved into a report that had been deleted in another tab, so the app couldn't show it. Bring it back in a new report, then keep or delete it there.":
    'حُفظ في تقرير كان قد حُذف في علامة تبويب أخرى، فلم يتمكن التطبيق من عرضه. استعده في تقرير جديد، ثم احتفظ به أو احذفه هناك.',
  "They were saved into a report that had been deleted in another tab, so the app couldn't show them. Bring them back in a new report, then keep or delete them there.":
    'حُفظت في تقرير كان قد حُذف في علامة تبويب أخرى، فلم يتمكن التطبيق من عرضها. استعدها في تقرير جديد، ثم احتفظ بها أو احذفها هناك.',
  'Bring it back': 'استعادته',
  'Bring them back': 'استعادتها',
  'OK': 'حسنًا',
  'Report name': 'اسم التقرير',
  'Report name — e.g. NYC Trip July': 'اسم التقرير، مثال: رحلة دبي في يوليو',
  'Trip dates and meal allowance are optional. With no dates, the report uses the dates on its receipts.':
    'تواريخ الرحلة وبدل الوجبات اختيارية. من دون تواريخ، يستخدم التقرير تواريخ إيصالاته.',
  'Trip start': 'بداية الرحلة',
  'Trip end': 'نهاية الرحلة',
  'Daily meal allowance': 'بدل الوجبات اليومي',
  'Allowance currency': 'عملة البدل',
  'First day meals': 'وجبات اليوم الأول',
  'Last day meals': 'وجبات اليوم الأخير',
  'Breakfast amount': 'مبلغ الفطور',
  'Lunch amount': 'مبلغ الغداء',
  'Dinner amount': 'مبلغ العشاء',
  "Uncheck a meal your company doesn't pay for on that day of the trip. A third of the daily allowance comes off, or the amount you enter for that meal. This goes by the trip dates you enter.":
    'ألغِ تحديد الوجبة التي لا تدفعها شركتك في ذلك اليوم من الرحلة. يُخصم ثلث البدل اليومي، أو المبلغ الذي تدخله لتلك الوجبة. يعتمد هذا على تواريخ الرحلة التي تدخلها.',
  'Cancel': 'إلغاء',
  'Create': 'إنشاء',
  'Scan receipt': 'مسح إيصال ضوئيًا',
  'Add many': 'إضافة عدة',
  'Finish the trip date, or clear all of it.': 'أكمل تاريخ الرحلة، أو اتركه فارغًا.',
  'Close the menu and keep the trip dates already saved?': 'هل تريد إغلاق القائمة والاحتفاظ بتواريخ الرحلة المحفوظة؟',
  "One of the fields has something in it that can't be read.": 'في أحد الحقول ما لا يمكن قراءته.',
  'Close the menu and keep what was already saved?': 'هل تريد إغلاق القائمة والاحتفاظ بما كان محفوظًا؟',
  "Couldn't create the {file} — please try again.": 'تعذّر إنشاء ملف {file}. حاول مرة أخرى.',
  'Meals {amount}/day': 'الوجبات {amount}/يوم',
  'Back to reports': 'العودة إلى التقارير',
  'Exporting PDF…': 'جارٍ تصدير PDF…',
  'Exporting CSV…': 'جارٍ تصدير CSV…',
  'Export': 'تصدير',
  'Before you export': 'قبل التصدير',
  'Every expense has a date and an amount, and every one but mileage has a receipt.':
    'لكل مصروف تاريخ ومبلغ، ولكل مصروف إيصال ما عدا التنقل بالسيارة الخاصة.',
  'Every expense has a date, an amount and a receipt.': 'لكل مصروف تاريخ ومبلغ وإيصال.',
  'Export as PDF': 'تصدير بصيغة PDF',
  'Export as CSV': 'تصدير بصيغة CSV',
  'PDF and CSV language': 'لغة ملفات PDF و CSV',
  'Personal Amount': 'المبلغ الشخصي',
  'Personal Amount in {currency}': 'المبلغ الشخصي بعملة {currency}',
  'Expense Report': 'تقرير المصروفات',
  '{start} to {end}': 'من {start} إلى {end}',
  'Expenses': 'المصروفات',
  'Prepared': 'تاريخ الإعداد',
  'Business total': 'الإجمالي على الشركة',
  'Expense': 'المصروف',
  'Personal': 'شخصي',
  'In {currency}': 'بعملة {currency}',
  'No rate': 'بلا سعر',
  'Total spent': 'إجمالي الإنفاق',
  'Total spent in US dollars': 'إجمالي الإنفاق بالدولار الأمريكي',
  'Less personal charges, paid by the employee': 'ناقص المبالغ الشخصية التي يدفعها الموظف',
  'In US dollars without {currencies}: {amount}': 'بالدولار الأمريكي دون {currencies}: {amount}',
  'No exchange rate set for {currencies}, so the total is given in each currency.':
    'لم يُحدَّد سعر صرف لعملة {currencies}، لذلك يُذكر الإجمالي بكل عملة على حدة.',
  'Exchange rates entered by the employee: {rates}': 'أسعار الصرف التي أدخلها الموظف: {rates}',
  'US dollar amount charged to the card, entered by the employee: expense {numbers}':
    'المبلغ المخصوم من البطاقة بالدولار الأمريكي كما أدخله الموظف: المصروف {numbers}',
  'US dollar amount charged to the card, entered by the employee: expenses {numbers}':
    'المبلغ المخصوم من البطاقة بالدولار الأمريكي كما أدخله الموظف: المصروفات {numbers}',
  'page {page} of {total}': 'الصفحة {page} من {total}',
  'Page {page} of {total}': 'الصفحة {page} من {total}',
  "This receipt's photo could not be read": 'تعذّرت قراءة صورة هذا الإيصال',
  'No receipt image': 'لا توجد صورة للإيصال',
  '{amount} charged to card': 'خُصم {amount} من البطاقة',
  '{amount} personal': '{amount} شخصي',
  'Receipt with expense {n}': 'الإيصال مع المصروف {n}',
  'The receipt is with expense {n}': 'الإيصال مرفق مع المصروف {n}',
  'This receipt also covers expense {expenses}': 'يشمل هذا الإيصال أيضًا المصروف {expenses}',
  'This receipt also covers expenses {expenses}': 'يشمل هذا الإيصال أيضًا المصروفات {expenses}',
  'Report Name': 'اسم التقرير',
  'Exchange Rate to {currency}': 'سعر الصرف إلى {currency}',
  'Distance Unit': 'وحدة المسافة',
  'Rate per Unit': 'السعر لكل وحدة',
  'Total spent in {currency}': 'إجمالي الإنفاق بعملة {currency}',
  'In {currency} without {currencies}: {amount}': 'بعملة {currency} دون {currencies}: {amount}',
  '{currency} amount charged to the card, entered by the employee: expense {numbers}':
    'المبلغ المخصوم من البطاقة بعملة {currency} كما أدخله الموظف: المصروف {numbers}',
  '{currency} amount charged to the card, entered by the employee: expenses {numbers}':
    'المبلغ المخصوم من البطاقة بعملة {currency} كما أدخله الموظف: المصروفات {numbers}',
  'Copy to expense system': 'النسخ إلى نظام المصروفات',
  'Tap a line to copy it, then paste it into Oracle or whichever system you use.':
    'اضغط على سطر لنسخه، ثم الصقه في Oracle أو في النظام الذي تستخدمه.',
  'There are no expenses to copy in this report.': 'لا توجد مصروفات لنسخها في هذا التقرير.',
  'Every expense is entered. Attach the PDF, then mark the report filed in its menu.':
    'أُدخلت كل المصروفات. أرفق ملف PDF، ثم ضع علامة "مقدَّم" على التقرير من قائمته.',
  'Expense {at} of {total}': 'المصروف {at} من {total}',
  'Entered': 'تم الإدخال',
  'Changed since you entered it': 'تغيّر بعد إدخاله',
  '{n} expense left to enter': 'بقي مصروف واحد لإدخاله',
  '{n} expenses left to enter':
    'بقي مصروفان لإدخالهما | بقيت {n} مصروفات لإدخالها | بقي {n} مصروفًا لإدخالها | بقي {n} مصروف لإدخالها',
  'Expense type': 'نوع المصروف',
  'Amount in {currency}': 'المبلغ بعملة {currency}',
  'Description': 'الوصف',
  'Copied': 'تم النسخ',
  "Couldn't copy. Type it in instead.": 'تعذّر النسخ. اكتب القيمة يدويًا.',
  "Couldn't save that. Please try again.": 'تعذّر الحفظ. حاول مرة أخرى.',
  'Your personal part, {amount}, is left out.': 'لا يشمل المبلغ حصتك الشخصية، وهي {amount}.',
  'Previous': 'السابق',
  'Next': 'التالي',
  'Mark entered': 'وضع علامة "تم الإدخال"',
  'Not entered yet': 'لم يُدخَل بعد',
  'Typing on another computer? Send yourself the list and copy from there.':
    'هل تكتب على كمبيوتر آخر؟ أرسل القائمة إلى نفسك وانسخ منها هناك.',
  'Send the list': 'إرسال القائمة',
  'List copied. Paste it into an email or a note.': 'نُسخت القائمة. الصقها في رسالة بريد إلكتروني أو ملاحظة.',
  "Couldn't copy the list. Export the report as a PDF instead.":
    'تعذّر نسخ القائمة. صدّر التقرير بصيغة PDF بدلًا من ذلك.',
  'Match your expense system': 'المطابقة مع نظام المصروفات لديك',
  'Type each name as its list of expense types has it. They are kept for every report.':
    'اكتب كل اسم كما يظهر في قائمة أنواع المصروفات في ذلك النظام. تُحفظ الأسماء لكل التقارير.',
  'How it writes dates': 'طريقة كتابته للتواريخ',
  '{n} expense is all personal, so it is not listed here.': 'مصروف واحد شخصي بالكامل، لذلك لا يظهر هنا.',
  '{n} expenses are all personal, so they are not listed here.':
    'مصروفان شخصيان بالكامل، لذلك لا يظهران هنا | {n} مصروفات شخصية بالكامل، لذلك لا تظهر هنا | {n} مصروفًا شخصيًا بالكامل، لذلك لا تظهر هنا | {n} مصروف شخصي بالكامل، لذلك لا تظهر هنا',
  'Report settings': 'إعدادات التقرير',
  'Printed on reports': 'يُطبع على التقارير',
  'App': 'التطبيق',
  'Help': 'المساعدة',
  'On': 'مفعّل',
  'Off': 'متوقف',
  'Trip': 'الرحلة',
  'Money': 'المال',
  'Missing: {currencies}': 'ناقص: {currencies}',
  'Not filed': 'لم يُقدَّم',
  'First and last day': 'اليوم الأول والأخير',
  'Add trip dates and meal allowance': 'أضف تواريخ الرحلة وبدل الوجبات',
  'Exchange rates': 'أسعار الصرف',
  'Home currency': 'العملة الأساسية',
  "The currency of this report's totals, here and in the PDF and CSV. Each home currency has its own exchange rates and card charges, which are kept if you change it.":
    'عملة إجماليات هذا التقرير، هنا وفي ملفي PDF و CSV. لكل عملة أساسية أسعار صرف ومبالغ مخصومة من البطاقة خاصة بها، وتبقى محفوظة إذا غيّرتها.',
  'New reports give their totals in this currency. To change a report you already have, use its own menu.':
    'تُحسب إجماليات التقارير الجديدة بهذه العملة. لتغيير تقرير موجود، استخدم قائمته.',
  'Excludes {currencies}: no rate set': 'لا يشمل {currencies}: لم يُحدد السعر',
  'e.g. 1.08': 'مثال: 1.08',
  'Trip dates': 'تواريخ الرحلة',
  "Sets Day 1 for this report's timeline and PDF. Left blank, the report uses the dates on its receipts.":
    'يحدد اليوم 1 في الجدول الزمني لهذا التقرير وفي ملف PDF. إذا تُرك فارغًا، يستخدم التقرير تواريخ إيصالاته.',
  'Not set': 'غير محدد',
  'Project Number': 'رقم المشروع',
  "Which project this report is charged to — it's printed on the PDF summary page.":
    'المشروع الذي يُحمَّل عليه هذا التقرير. يُطبع في صفحة الملخص من ملف PDF.',
  'A number you add here is saved for your other reports too.': 'يُحفظ الرقم الذي تضيفه هنا لتقاريرك الأخرى أيضًا.',
  'Charge to': 'يُحمَّل على',
  'Status': 'الحالة',
  'Last exported {when}.': 'آخر تصدير: {when}.',
  'The report has changed since, so export it again to include that.':
    'تغيّر التقرير منذ ذلك الحين، فصدّره من جديد ليشمل التغييرات.',
  'Not exported yet.': 'لم يُصدَّر بعد.',
  "Mark the report filed once it's in your expense system. Filed reports move to the bottom of the home screen.":
    'ضع علامة "مقدَّم" على التقرير بعد إدخاله في نظام المصروفات لديك. تنتقل التقارير المقدَّمة إلى أسفل الشاشة الرئيسية.',
  'Delete': 'حذف',
  "Removes this report with all its expenses and receipts. You can undo it for a few seconds afterwards; after that it's gone unless you have a backup.":
    'يزيل هذا التقرير بكل مصروفاته وإيصالاته. يمكنك التراجع لبضع ثوانٍ بعد ذلك، ثم لا يمكن استعادته إلا من نسخة احتياطية.',
  'Delete report': 'حذف التقرير',
  'Search expenses in this report': 'البحث في مصروفات هذا التقرير',
  'Search title, merchant, or amount…': 'ابحث بالعنوان أو التاجر أو المبلغ…',
  '(rename)': '(إعادة التسمية)',
  '{shown} of {n} match': 'النتائج: {shown} من {n}',
  '{shown} of {n} matches': 'النتائج: {shown} من {n}',
  '{home} total needs a rate for {currencies}': 'يحتاج الإجمالي بعملة {home} إلى سعر {currencies}',
  '{amount} in {currency}': '{amount} بعملة {currency}',
  'Personal charges to repay: <b>{amount}</b>': 'مبالغ شخصية يجب إعادتها: <b>{amount}</b>',
  'No expenses yet': 'لا توجد مصروفات بعد',
  'Scan your first receipt, or tap Add many to choose photos you already have.':
    'صوّر أول إيصال، أو اضغط على "إضافة عدة" لاختيار صور لديك بالفعل.',
  'Add a date so it lands on the right day': 'أضف تاريخًا ليظهر في اليوم الصحيح',
  '{amount} charged': 'خُصم {amount}',
  'Add expense': 'إضافة مصروف',
  'Taken {when}': 'أُنشئت في {when}',
  'No export date recorded': 'لا يوجد تاريخ تصدير مسجل',
  'This file is damaged. {records} can be brought back from it.': 'هذا الملف تالف. ما يمكن استعادته منه: {records}.',
  'It holds {records}.': 'المحتويات: {records}.',
  "{n} record already on this device will be replaced by the copy in the backup, even where this device's copy is newer. That can't be undone.":
    'سيُستبدل عنصر واحد موجود على هذا الجهاز بنسخته في النسخة الاحتياطية، حتى لو كان ما على الجهاز أحدث. لا يمكن التراجع عن ذلك.',
  "{n} records already on this device will be replaced by the copy in the backup, even where this device's copy is newer. That can't be undone.":
    'ستُستبدل عناصر موجودة على هذا الجهاز، وعددها {n}، بنسخها في النسخة الاحتياطية، حتى لو كان ما على الجهاز أحدث. لا يمكن التراجع عن ذلك.',
  'No report or expense already on this device will be replaced.': 'لن يُستبدل أي تقرير أو مصروف موجود على هذا الجهاز.',
  "{n} receipt page the expenses refer to is not in this file, or can't be read, so it will be missing after the restore.":
    'صفحة إيصال واحدة تشير إليها المصروفات ليست في هذا الملف أو لا يمكن قراءتها، لذلك ستكون مفقودة بعد الاستعادة.',
  "{n} receipt pages the expenses refer to are not in this file, or can't be read, so they will be missing after the restore.":
    'صفحات إيصالات تشير إليها المصروفات، وعددها {n}، ليست في هذا الملف أو لا يمكن قراءتها، لذلك ستكون مفقودة بعد الاستعادة.',
  '{n} receipt page the expenses refer to is not in this file, so it will be missing after the restore.':
    'صفحة إيصال واحدة تشير إليها المصروفات ليست في هذا الملف، لذلك ستكون مفقودة بعد الاستعادة.',
  '{n} receipt pages the expenses refer to are not in this file, so they will be missing after the restore.':
    'صفحات إيصالات تشير إليها المصروفات، وعددها {n}، ليست في هذا الملف، لذلك ستكون مفقودة بعد الاستعادة.',
  "{n} expense in this file belongs to a report the file doesn't have, so it will be left out. The app had no way to show it.":
    'مصروف واحد في هذا الملف ينتمي إلى تقرير غير موجود فيه، لذلك سيُستثنى. لم يكن بإمكان التطبيق عرضه.',
  "{n} expenses in this file belong to a report the file doesn't have, so they will be left out. The app had no way to show them.":
    'مصروفات في هذا الملف، وعددها {n}، تنتمي إلى تقارير غير موجودة فيه، لذلك ستُستثنى. لم يكن بإمكان التطبيق عرضها.',
  "{n} expense has an amount this file couldn't hold, so it will be restored as 0. Check it after the restore.":
    'مصروف واحد لم يتسع هذا الملف لمبلغه، لذلك سيُستعاد بمبلغ 0. تحقق منه بعد الاستعادة.',
  "{n} expenses have amounts this file couldn't hold, so they will be restored as 0. Check them after the restore.":
    'مصروفات عددها {n} لم يتسع هذا الملف لمبالغها، لذلك ستُستعاد بمبلغ 0. تحقق منها بعد الاستعادة.',
  "{n} report has a daily meal allowance this file couldn't hold, so it will be restored with none. Set it again in the report menu.":
    'تقرير واحد لم يتسع هذا الملف لبدل وجباته اليومي، لذلك سيُستعاد بلا بدل. حدده من جديد في قائمة التقرير.',
  "{n} reports have daily meal allowances this file couldn't hold, so they will be restored with none. Set them again in the report menu.":
    'تقارير عددها {n} لم يتسع هذا الملف لبدل وجباتها اليومي، لذلك ستُستعاد بلا بدل. حدده من جديد في قائمة كل تقرير.',
  'The name, employee ID, cost center and project numbers saved on this device will be replaced by the ones in the backup.':
    'سيُستبدل الاسم ورقم الموظف ومركز التكلفة وأرقام المشاريع المحفوظة على هذا الجهاز بما في النسخة الاحتياطية.',
  'The file stops partway through its reports, so any other reports, and expenses and photos, are lost.':
    'يتوقف الملف في وسط التقارير، لذلك فُقدت أي تقارير أخرى مع المصروفات والصور.',
  'The file stops partway through its expenses. Any after that point are lost, and there is no way to tell how many. So are the photos, which come after them.':
    'يتوقف الملف في وسط المصروفات. فُقد كل ما بعد تلك النقطة، ولا يمكن معرفة عدده. وفُقدت أيضًا الصور التي تأتي بعدها.',
  'The file stops partway through its photos. The reports and expenses come before the photos, so the cut lost none of those.':
    'يتوقف الملف في وسط الصور. تأتي التقارير والمصروفات قبل الصور، لذلك لم يُفقد منها شيء.',
  "At least {records} in the file can't be read and will be left out.":
    'عناصر في الملف لا يمكن قراءتها وستُستثنى، وهي على الأقل: {records}.',
  '{n} record has the same id as an earlier one in the file. Only the first of each is used.':
    'عنصر واحد له معرّف عنصر سابق نفسه في الملف. يُستخدم الأول فقط من كل منها.',
  '{n} records have the same id as an earlier one in the file. Only the first of each is used.':
    'عناصر عددها {n} لها معرّفات عناصر سابقة في الملف. يُستخدم الأول فقط من كل منها.',
  '{n} photo in the file belongs to no expense that can be read, so it will be left out.':
    'صورة واحدة في الملف لا تنتمي إلى أي مصروف يمكن قراءته، لذلك ستُستثنى.',
  '{n} photos in the file belong to no expense that can be read, so they will be left out.':
    'صور في الملف، وعددها {n}، لا تنتمي إلى أي مصروف يمكن قراءته، لذلك ستُستثنى.',
  "If the file held your name, employee ID, cost center and project numbers, they can't be read. The ones on this device stay as they are.":
    'إذا كان الملف يحتوي على اسمك ورقم الموظف ومركز التكلفة وأرقام المشاريع، فلا يمكن قراءتها. ويبقى ما على هذا الجهاز كما هو.',
  '{n} expense whose report can\'t be read will go into a new report called "Recovered expenses".':
    'مصروف واحد لا يمكن قراءة تقريره سيوضع في تقرير جديد باسم "مصروفات مستعادة".',
  '{n} expenses whose report can\'t be read will go into a new report called "Recovered expenses".':
    'مصروفات عددها {n} لا يمكن قراءة تقاريرها ستوضع في تقرير جديد باسم "مصروفات مستعادة".',
  '{n} expense already on this device will stay as it is, because the file has lost its photo.':
    'مصروف واحد موجود على هذا الجهاز سيبقى كما هو، لأن الملف فقد صورته.',
  '{n} expenses already on this device will stay as they are, because the file has lost their photos.':
    'مصروفات موجودة على هذا الجهاز، وعددها {n}، ستبقى كما هي، لأن الملف فقد صورها.',
  'anything after the point where the file stops': 'كل ما بعد النقطة التي يتوقف عندها الملف',
  'at least {records}': '{records} على الأقل',
  '{n} receipt photo': 'صورة إيصال واحدة',
  '{n} receipt photos': 'صورتا إيصال | {n} صور إيصالات | {n} صورة إيصال | {n} صورة إيصال',
  '{n} photo with no readable expense': 'صورة واحدة بلا مصروف يمكن قراءته',
  '{n} photos with no readable expense':
    'صورتان بلا مصروف يمكن قراءته | {n} صور بلا مصروف يمكن قراءته | {n} صورة بلا مصروف يمكن قراءته | {n} صورة بلا مصروف يمكن قراءته',
  'any profile it held': 'أي ملف شخصي كان فيه',
  'Not recovered: {list}.': 'ما لم تتم استعادته: {list}.',
  'Check the amounts against your receipts, and keep the file.': 'قارن المبالغ بإيصالاتك، واحتفظ بالملف.',
  'Restore what can be read?': 'هل تريد استعادة ما يمكن قراءته؟',
  'Restore this backup?': 'هل تريد استعادة هذه النسخة الاحتياطية؟',
  'Replace and restore': 'استبدال واستعادة',
  'Done': 'تم',
  'Backup failed. Try again.': 'تعذّر إنشاء النسخة الاحتياطية. حاول مرة أخرى.',
  'Save a copy of your receipts': 'احفظ نسخة من إيصالاتك',
  "This browser can clear Fareleaf's saved data if you don't open it for about a week. A backup file keeps a copy. The Home Screen app isn't cleared that way, but it starts empty, so restore your backup there.":
    'قد يحذف هذا المتصفح بيانات Fareleaf المحفوظة إذا لم تفتحه لنحو أسبوع. يحتفظ ملف النسخة الاحتياطية بنسخة. التطبيق على الشاشة الرئيسية لا يُحذف بهذه الطريقة، لكنه يبدأ فارغًا، فاستعد نسختك الاحتياطية هناك.',
  "Couldn't open — try again.": 'تعذّر الفتح. حاول مرة أخرى.',
  "Couldn't undo — try again.": 'تعذّر التراجع. حاول مرة أخرى.',
  'You have an unsaved expense in progress. Reloading now will discard it. Reload anyway?':
    'لديك مصروف لم يُحفظ. ستفقده إذا أعدت التحميل الآن. هل تريد إعادة التحميل على أي حال؟',
  'A new version is running. Reload when you have saved.': 'يعمل الآن إصدار جديد. أعد التحميل بعد أن تحفظ.',
  'A new version is ready.': 'يتوفر إصدار جديد.',
  'Updating…': 'جارٍ التحديث…',
  'Refresh': 'تحديث',
  'Later': 'لاحقًا',
  'Flight to Denver': 'رحلة جوية إلى دنفر',
  'Lunch': 'غداء',
  'Dinner': 'عشاء',
  'Hotel': 'فندق',
  'Breakfast': 'فطور',
  'Taxi to the airport': 'سيارة أجرة إلى المطار',
  'Sample report': 'تقرير نموذجي',
  'Denver site visit': 'زيارة موقع دنفر',
  'Trip receipts in.': 'أدخل إيصالات الرحلة.',
  'A finished expense report out.': 'واحصل على تقرير مصروفات جاهز.',
  'Free, no ads, and the code is public. Your receipts stay on your device.':
    'مجاني وبلا إعلانات، وشفرته متاحة للجميع. تبقى إيصالاتك على جهازك.',
  'Try it': 'جرّبه',
  'No account and nothing to install.': 'بلا حساب وبلا تثبيت.',
  'Scan each receipt': 'صوّر كل إيصال',
  'Take a photo. Fareleaf reads the merchant, date and amount for you to check.':
    'التقط صورة. يقرأ Fareleaf التاجر والتاريخ والمبلغ لتراجعها.',
  'See the trip day by day': 'شاهد الرحلة يومًا بيوم',
  'Each receipt goes under its date, with your daily meal allowance worked out.':
    'يوضع كل إيصال تحت تاريخه، مع حساب بدل وجباتك اليومي.',
  'Send one PDF': 'أرسل ملف PDF واحدًا',
  'Export a report with every receipt attached, or a CSV for a spreadsheet.':
    'صدّر تقريرًا مرفقًا به كل إيصال، أو ملف CSV لجدول البيانات.',
  'Source code': 'الشفرة المصدرية',
  'It reads receipts in English, French, Spanish, German, Italian, Portuguese, Dutch, Japanese and Chinese. With other languages, expect to type most of it in yourself.':
    'يقرأ الإيصالات بالإنجليزية والفرنسية والإسبانية والألمانية والإيطالية والبرتغالية والهولندية واليابانية والصينية. أما الإيصالات بلغات أخرى، ومنها العربية، فستُدخل معظم بياناتها بنفسك.',
  'Happy Thanksgiving, and safe travels this holiday.': 'عيد شكر سعيد، ورحلة آمنة.',
  'Happy holidays, and safe travels into the new year.': 'أعياد سعيدة، ورحلات آمنة في العام الجديد.',
  "Couldn't save: this looks like a private window, and Safari doesn't keep photos in one. Open Fareleaf in a normal window and add the receipt there. Anything saved in a private window is erased when it closes.":
    'تعذّر الحفظ: تبدو هذه نافذة خاصة، وSafari لا يحتفظ بالصور فيها. افتح Fareleaf في نافذة عادية وأضف الإيصال هناك. كل ما يُحفظ في نافذة خاصة يُمحى عند إغلاقها.',
  'Expenses, {month}': 'مصروفات {month}',
  'Recovered expenses': 'مصروفات مستعادة',
  'Fareleaf was updated in another tab. Reload this tab to keep using it?':
    'تم تحديث Fareleaf في علامة تبويب أخرى. هل تريد إعادة تحميل هذه العلامة لمتابعة استخدامه؟',
  'Food not totalled · meals in more than one currency': 'لم تُجمع الوجبات · بأكثر من عملة',
  'Food not totalled · no exchange rate for {currencies}': 'لم تُجمع الوجبات · لا يوجد سعر صرف لعملة {currencies}',
  'Food {used} used · {rest} over': 'الوجبات: استُخدم {used} · زيادة {rest}',
  'Food {used} used · {rest} left': 'الوجبات: استُخدم {used} · بقي {rest}',
  'Food {used} used of {allowance} · {rest} over': 'الوجبات: استُخدم {used} من {allowance} · زيادة {rest}',
  'Food {used} used of {allowance} · {rest} left': 'الوجبات: استُخدم {used} من {allowance} · بقي {rest}',
  'Mixed currencies': 'عملات مختلفة',
  'No {currencies} rate': 'لا يوجد سعر {currencies}',
  'Meals today': 'وجبات اليوم',
  "Set the allowance's currency in the report's menu": 'حدّد عملة البدل من قائمة التقرير',
  "Add the exchange rate in the report's menu": 'أضف سعر الصرف من قائمة التقرير',
  '{used} of {allowance} used': 'استُخدم {used} من {allowance}',
  '{amount} over': 'زيادة {amount}',
  '{amount} left': 'بقي {amount}',
  'This PDF has {n} pages — receipts are limited to {most} pages per file. Try a shorter document.':
    'عدد صفحات ملف PDF هذا {n}، والحد الأقصى لصفحات ملف الإيصال هو {most}. جرّب مستندًا أقصر.',
  'No receipt': 'بلا إيصال',
  'No exchange rate': 'بلا سعر صرف',
  '{currencies} has no exchange rate, so the {home} total leaves out {expenses}':
    'لا يوجد سعر صرف لعملة {currencies}، لذلك لا يشمل الإجمالي بعملة {home} ما يلي: {expenses}',
  '{currencies} have no exchange rate, so the {home} total leaves out {expenses}':
    'لا توجد أسعار صرف لعملات {currencies}، لذلك لا يشمل الإجمالي بعملة {home} ما يلي: {expenses}',
  '{currencies} has no exchange rate, so the {home} total leaves it out':
    'لا يوجد سعر صرف لعملة {currencies}، لذلك لا يشملها الإجمالي بعملة {home}',
  '{currencies} have no exchange rate, so the {home} total leaves them out':
    'لا توجد أسعار صرف لعملات {currencies}، لذلك لا يشملها الإجمالي بعملة {home}',
  'The meal allowance has no currency set. Add one in the report menu':
    'لم تُحدد عملة لبدل الوجبات. أضفها في قائمة التقرير',
  'Meals': 'وجبات',
  'Travel': 'سفر',
  'Lodging': 'إقامة',
  'Transport': 'مواصلات',
  'Supplies': 'مستلزمات',
  'Entertainment': 'ضيافة',
  'Other': 'أخرى',
  'Enter the three-letter currency code, such as USD, EUR or GBP.':
    'أدخل رمز العملة المكوّن من ثلاثة أحرف، مثل USD أو EUR أو GBP.',
  '{n} {currency} expense': 'مصروف واحد بعملة {currency}',
  '{n} {currency} expenses':
    'مصروفان بعملة {currency} | {n} مصروفات بعملة {currency} | {n} مصروفًا بعملة {currency} | {n} مصروف بعملة {currency}',
  'Check the year in the date: it has to be between 1900 and 2099.':
    'تحقق من السنة في التاريخ: يجب أن تكون بين 1900 و 2099.',
  'Day {n}': 'اليوم {n}',
  'Pre-trip': 'قبل الرحلة',
  'reports': 'التقارير',
  'expenses': 'المصروفات',
  'images': 'الصور',

  // The trip summary, its finish, and Everything is included
  'Trip summary': 'ملخص الرحلة',
  '{n} day': 'يوم واحد',
  '{n} days': 'يومان | {n} أيام | {n} يومًا | {n} يوم',
  '{n} more expense to check': 'مصروف آخر يحتاج إلى مراجعة',
  '{n} more expenses to check':
    'مصروفان آخران يحتاجان إلى مراجعة | {n} مصروفات أخرى تحتاج إلى مراجعة | {n} مصروفًا آخر يحتاج إلى مراجعة | {n} مصروف آخر يحتاج إلى مراجعة',
  'By day': 'حسب اليوم',
  'By category': 'حسب الفئة',
  'Meal allowance': 'بدل الوجبات',
  'The look of your PDF': 'شكل ملف PDF',
  '{theme} theme, in {language}': 'السمة: {theme}، اللغة: {language}',
  'Change': 'تغيير',
  'Your report is ready': 'تقريرك جاهز',
  '{n} expense in one PDF. The total is {total}.': 'مصروف واحد في ملف PDF واحد. الإجمالي هو {total}.',
  '{n} expenses in one PDF. The total is {total}.':
    'مصروفان في ملف PDF واحد. الإجمالي هو {total}. | {n} مصروفات في ملف PDF واحد. الإجمالي هو {total}. | {n} مصروفًا في ملف PDF واحد. الإجمالي هو {total}. | {n} مصروف في ملف PDF واحد. الإجمالي هو {total}.',
  '{n} expense in one CSV. The total is {total}.': 'مصروف واحد في ملف CSV واحد. الإجمالي هو {total}.',
  '{n} expenses in one CSV. The total is {total}.':
    'مصروفان في ملف CSV واحد. الإجمالي هو {total}. | {n} مصروفات في ملف CSV واحد. الإجمالي هو {total}. | {n} مصروفًا في ملف CSV واحد. الإجمالي هو {total}. | {n} مصروف في ملف CSV واحد. الإجمالي هو {total}.',
  'Mark as filed': 'وضع علامة "مقدَّم"',
  'Filed. The report is now at the bottom of the home screen.':
    'تم التقديم. أصبح التقرير في أسفل الشاشة الرئيسية.',
  'Export again': 'التصدير مرة أخرى',
  'Everything is included': 'كل شيء متاح لك',
  'Every feature is free, with no account and no ads.': 'كل الميزات مجانية، من دون حساب ومن دون إعلانات.',
  'Getting receipts in': 'إضافة الإيصالات',
  'Reads the receipt for you': 'يقرأ الإيصال نيابةً عنك',
  'Take a photo, or add a PDF or an email. Check what it filled in, and save.':
    'التقط صورة، أو أضف ملف PDF أو رسالة بريد إلكتروني. راجع ما مُلئ، ثم احفظ.',
  'Adds a whole week at once': 'يضيف أسبوعًا كاملًا دفعة واحدة',
  'Choose all your photos together. They are sorted by date, and you see which ones need a look.':
    'اختر كل صورك معًا. تُرتَّب حسب التاريخ، وترى ما يحتاج منها إلى مراجعة.',
  '{n} receipt': 'إيصال واحد',
  '{n} receipts': 'إيصالان | {n} إيصالات | {n} إيصالًا | {n} إيصال',
  'Handles other currencies': 'يتعامل مع العملات الأخرى',
  'During the trip': 'أثناء الرحلة',
  'Meal allowance, day by day': 'بدل الوجبات يومًا بيوم',
  'See what is left each day, without the meals your company skips.':
    'اعرف ما تبقّى لك كل يوم، من دون الوجبات التي لا تغطيها شركتك.',
  'Hotel bill splitting': 'تقسيم فاتورة الفندق',
  'Move breakfast or the minibar to its own category. Both keep the receipt.':
    'انقل الإفطار أو الميني بار إلى فئة خاصة به. يبقى الإيصال مع كليهما.',
  'Hotel bill': 'فاتورة الفندق',
  "Enter the distance and your company's rate. The app never tracks where you are.":
    'أدخل المسافة والسعر الذي تعتمده شركتك. لا يتتبّع التطبيق مكانك أبدًا.',
  'The finished report': 'التقرير النهائي',
  'PDF themes': 'سمات PDF',
  'A summary with the total, then a page for every receipt, in the look you choose.':
    'ملخص بالإجمالي، ثم صفحة لكل إيصال، بالشكل الذي تختاره.',
  'Your own logo': 'شعارك الخاص',
  "Print your company's logo on the PDF in place of Fareleaf's.": 'اطبع شعار شركتك على ملف PDF بدلًا من شعار Fareleaf.',
  'Reports in other languages': 'تقارير بلغات أخرى',
  'Use the app in one language and send the report in another.':
    'استخدم التطبيق بلغة وأرسل التقرير بلغة أخرى.',
  'CSV, or copy it across': 'ملف CSV، أو النسخ مباشرةً',
  "Open it in a spreadsheet, or copy each expense into your company's system.":
    'افتحه في جدول بيانات، أو انسخ كل مصروف إلى نظام شركتك.',
  'Your receipts stay with you': 'إيصالاتك تبقى معك',
  'They are read and kept on this device, and never uploaded. The app works with no signal, too.':
    'تُقرأ وتُحفظ على هذا الجهاز، ولا تُرفع إلى أي مكان. ويعمل التطبيق أيضًا من دون اتصال.',
  "Keep a backup file, so that losing the phone doesn't lose the trip.":
    'احتفظ بملف نسخة احتياطية، حتى لا تضيع الرحلة إذا ضاع الهاتف.',

  // Help: src/help.ts and its screens
  "What's new": 'الجديد',
  'Help and FAQ': 'المساعدة والأسئلة الشائعة',
  'How to do each thing, step by step, and answers to common questions.':
    'كيفية القيام بكل شيء خطوة بخطوة، وإجابات عن الأسئلة الشائعة.',
  'Common questions': 'الأسئلة الشائعة',
  "Didn't find your answer?": 'ألم تجد الإجابة؟',
  'Show me how': 'عرض الطريقة',
  'Scan a receipt': 'مسح إيصال واحد ضوئيًا',
  'Tap <b>Scan receipt</b> and take a photo with the whole receipt in it.':
    'اضغط على <b>مسح إيصال ضوئيًا</b> والتقط صورة يظهر فيها الإيصال كاملًا.',
  'Check what it filled in. The amount and the date matter most.': 'راجع ما تم ملؤه. المبلغ والتاريخ هما الأهم.',
  'Tap <b>Save expense</b>. From the home screen, it goes into the report its date belongs to, or starts a new one.':
    'اضغط على <b>حفظ المصروف</b>. من الشاشة الرئيسية، يذهب المصروف إلى التقرير الذي يناسب تاريخه، أو يبدأ تقريرًا جديدًا.',
  'For a stack of paper receipts, tap <b>Save and scan next</b> instead.':
    'إذا كان لديك عدد من الإيصالات الورقية، فاضغط على <b>حفظ وتصوير التالي</b> بدلًا من ذلك.',
  'Add many receipts at once': 'إضافة إيصالات كثيرة دفعة واحدة',
  'Tap <b>Add many</b> and choose all the photos and PDFs together.':
    'اضغط على <b>إضافة عدة</b> واختر كل الصور وملفات PDF معًا.',
  'Open each one listed under <b>To check</b>, and compare it with its photo.':
    'افتح كل إيصال مدرج تحت <b>للمراجعة</b> وقارنه بصورته.',
  'From the home screen, they are sorted into reports by date. Inside a report, they all go into that one.':
    'من الشاشة الرئيسية، تُوزَّع الإيصالات على التقارير حسب التاريخ. ومن داخل تقرير، تذهب كلها إليه.',
  'In Fareleaf, tap <b>Paste an email</b> and paste it into the box.':
    'في Fareleaf، اضغط على <b>لصق رسالة بريد</b> والصقه في المربع.',
  'Put Fareleaf on your phone': 'وضع Fareleaf على هاتفك',
  "On Android, use the install option in Chrome's menu instead.":
    'على Android، استخدم خيار التثبيت في قائمة Chrome بدلًا من ذلك.',
  'Already have receipts in Safari? Tap <b>Back up now</b> there, then <b>Restore</b> that file in the new app.':
    'هل لديك إيصالات في Safari؟ اضغط هناك على <b>إنشاء نسخة الآن</b>، ثم على <b>استعادة</b> في التطبيق الجديد واختر ذلك الملف.',
  'Set the trip dates and meal allowance': 'تحديد تواريخ الرحلة وبدل الوجبات',
  'Open the report, then the menu at the top of it.': 'افتح التقرير، ثم القائمة في أعلاه.',
  'Under <b>Trip dates</b>, enter the first and last day.': 'تحت <b>تواريخ الرحلة</b>، أدخل اليوم الأول واليوم الأخير.',
  'Under <b>Daily meal allowance</b>, enter what your company pays for a day.':
    'تحت <b>بدل الوجبات اليومي</b>، أدخل ما تدفعه شركتك عن اليوم.',
  'Enter receipts in another currency': 'إدخال إيصالات بعملة أخرى',
  'Enter the amount as it is on the receipt, and check the currency beside it.':
    'أدخل المبلغ كما هو في الإيصال، وراجع العملة التي بجانبه.',
  'If you know what your card was charged, enter that on the expense. It is used instead of the rate.':
    'إذا كنت تعرف المبلغ الذي خُصم من بطاقتك، فأدخله في المصروف. يُستخدم بدلًا من سعر الصرف.',
  'Totals are in US dollars until you choose another <b>Home currency</b> in the menu.':
    'تظهر المجاميع بالدولار الأمريكي إلى أن تغيّر <b>العملة الأساسية</b> في القائمة.',
  'Split a hotel bill': 'تقسيم فاتورة فندق',
  'Open the hotel expense and check that its category is <b>Lodging</b>.':
    'افتح مصروف الفندق وتأكد من أن فئته <b>إقامة</b>.',
  'Tap <b>Split this bill</b>, and enter the amount, date and category of the first item, such as breakfast.':
    'اضغط على <b>تقسيم هذه الفاتورة</b>، وأدخل مبلغ البند الأول وتاريخه وفئته، مثل الإفطار.',
  'Add any other items, then tap <b>Save expense</b>.': 'أضف البنود الأخرى، ثم اضغط على <b>حفظ المصروف</b>.',
  "The items come off the hotel's amount, so the report's total stays the same. Each one keeps the receipt.":
    'تُخصم البنود من مبلغ الفندق، لذلك يبقى مجموع التقرير كما هو. ويبقى الإيصال مع كل بند.',
  'Add mileage': 'إضافة تنقل بالسيارة الخاصة',
  'In a report, tap <b>Add expense</b>, then <b>Mileage</b>.':
    'في أحد التقارير، اضغط على <b>إضافة مصروف</b>، ثم على <b>التنقل بالسيارة الخاصة</b>.',
  'Enter the distance and the rate your company pays.': 'أدخل المسافة والسعر الذي تدفعه شركتك.',
  'Enter a title, such as where you drove, then tap <b>Save expense</b>.':
    'أدخل عنوانًا، مثل المكان الذي قدت إليه، ثم اضغط على <b>حفظ المصروف</b>.',
  'Leave out what you pay yourself': 'استبعاد ما تدفعه بنفسك',
  'Open the expense, then <b>More details</b>.': 'افتح المصروف، ثم <b>تفاصيل إضافية</b>.',
  'Under <b>Personal amount (you repay)</b>, enter your part of it.':
    'تحت <b>مبلغ شخصي (تعيده أنت)</b>، أدخل الجزء الذي يخصك.',
  'Tap <b>Save expense</b>. The PDF takes your part off the total your company pays.':
    'اضغط على <b>حفظ المصروف</b>. يخصم ملف PDF الجزء الذي يخصك من المجموع الذي تدفعه شركتك.',
  'Export a finished report': 'تصدير تقرير مكتمل',
  'Open the report and tap <b>Export</b>.': 'افتح التقرير واضغط على <b>تصدير</b>.',
  'Fix anything listed under <b>Before you export</b>.': 'أصلح ما يظهر تحت <b>قبل التصدير</b>.',
  'Tap <b>Export as PDF</b> for a report with every receipt in it, or <b>Export as CSV</b> for a spreadsheet.':
    'اضغط على <b>تصدير بصيغة PDF</b> للحصول على تقرير فيه كل الإيصالات، أو على <b>تصدير بصيغة CSV</b> لجدول بيانات.',
  'Send the file, then tap <b>Mark as filed</b>.': 'أرسل الملف، ثم اضغط على <b>وضع علامة "مقدَّم"</b>.',
  'To give the file another theme or language, tap <b>Change</b> before you export.':
    'لاختيار مظهر آخر أو لغة أخرى للملف، اضغط على <b>تغيير</b> قبل التصدير.',
  'Put your name, project and logo on the PDF': 'وضع اسمك ومشروعك وشعارك على ملف PDF',
  'On the home screen, open the menu at the top.': 'في الشاشة الرئيسية، افتح القائمة في الأعلى.',
  'Under <b>Profile</b>, enter your name, employee ID and cost center.':
    'تحت <b>الملف الشخصي</b>، أدخل اسمك ورقمك الوظيفي ومركز التكلفة.',
  'Under <b>Project numbers</b>, add the projects you charge to. Pick one for each report in its own menu.':
    'تحت <b>أرقام المشاريع</b>، أضف المشاريع التي تحمّل عليها المصروفات. واختر مشروعًا لكل تقرير من قائمته.',
  'Under <b>PDF theme</b> and <b>PDF logo</b>, choose how it looks.':
    'تحت <b>سمة PDF</b> و<b>شعار PDF</b>، اختر شكل الملف.',
  'Copy expenses into Oracle or another system': 'نسخ المصروفات إلى Oracle أو نظام آخر',
  'Tap <b>Copy to expense system</b>.': 'اضغط على <b>النسخ إلى نظام المصروفات</b>.',
  'Tap <b>Mark entered</b> to go on to the next expense.':
    'اضغط على <b>وضع علامة "تم الإدخال"</b> للانتقال إلى المصروف التالي.',
  'Keeping your receipts safe': 'الحفاظ على إيصالاتك',
  'Back up your receipts': 'إنشاء نسخة احتياطية من إيصالاتك',
  'On the home screen, tap <b>Back up now</b>.': 'في الشاشة الرئيسية، اضغط على <b>إنشاء نسخة الآن</b>.',
  'Save the file somewhere other than this device, such as iCloud Drive or Google Drive.':
    'احفظ الملف في مكان غير هذا الجهاز، مثل iCloud Drive أو Google Drive.',
  'One file holds every report and every receipt photo. Make a new one after each trip.':
    'ملف واحد يضم كل التقارير وكل صور الإيصالات. أنشئ ملفًا جديدًا بعد كل رحلة.',
  'Move to a new phone or computer': 'الانتقال إلى هاتف أو كمبيوتر جديد',
  'On the old device, tap <b>Back up now</b> and save the file where both can reach it.':
    'على الجهاز القديم، اضغط على <b>إنشاء نسخة الآن</b> واحفظ الملف في مكان يصل إليه الجهازان.',
  'On the new one, open Fareleaf and tap <b>Restore</b>.': 'على الجهاز الجديد، افتح Fareleaf واضغط على <b>استعادة</b>.',
  'Choose the file, then check that your reports are there.': 'اختر الملف، ثم تأكد من وجود تقاريرك.',
  'Reports already on the new device stay, unless the file has a copy of them.':
    'تبقى التقارير الموجودة على الجهاز الجديد، إلا إذا كان الملف يحتوي على نسخة منها.',
  'Where are my receipts kept?': 'أين تُحفظ إيصالاتي؟',
  'Can I lose my receipts?': 'هل يمكن أن أفقد إيصالاتي؟',
  'Can I use it on both my phone and my computer?': 'هل يمكنني استخدامه على هاتفي والكمبيوتر معًا؟',
  'Yes, but each keeps its own receipts. To bring them across, back up on one and restore on the other.':
    'نعم، لكن كل جهاز يحتفظ بإيصالاته. لنقلها، أنشئ نسخة احتياطية على أحدهما واستعدها على الآخر.',
  'Can my company see my receipts?': 'هل تستطيع شركتي رؤية إيصالاتي؟',
  'Does it cost anything?': 'هل له أي تكلفة؟',
  'Which receipts can it read?': 'ما الإيصالات التي يمكنه قراءتها؟',
  'It read something wrong. What can I do?': 'قرأ شيئًا بشكل خاطئ. ماذا أفعل؟',
  'Type over it, before you save or later. A flat receipt in good light, with the photo in focus, is read best. If the photo is sideways, tap <b>Rotate</b>.':
    'صحّحه قبل الحفظ أو بعده. أفضل ما يُقرأ إيصال مستوٍ في إضاءة جيدة وصورة واضحة. إذا كانت الصورة مائلة على جانبها، فاضغط على <b>تدوير</b>.',
  'Why does a total leave some expenses out?': 'لماذا لا يشمل المجموع بعض المصروفات؟',
  'I deleted something by mistake. Can I get it back?': 'حذفت شيئًا بالخطأ. هل يمكنني استعادته؟',
  'Tap <b>Undo</b> within 20 seconds. After that, only a backup you made earlier can bring it back.':
    'اضغط على <b>تراجع</b> خلال 20 ثانية. بعد ذلك، لا تعيده إلا نسخة احتياطية أنشأتها من قبل.',
  'Where did my report go?': 'أين ذهب تقريري؟',
  'A report marked as filed moves to the bottom of the home screen, under <b>Filed</b>. To move it back, open its menu and change its <b>Status</b>.':
    'ينتقل التقرير المقدَّم إلى أسفل الشاشة الرئيسية، تحت <b>المقدَّمة</b>. لإعادته، افتح قائمته وغيّر <b>الحالة</b>.',
  'How do I get the newest version?': 'كيف أحصل على أحدث إصدار؟',
  'When the app says that a new version is ready, tap <b>Refresh</b>. Your receipts stay as they are.':
    'عندما يخبرك التطبيق بأن إصدارًا جديدًا جاهز، اضغط على <b>تحديث</b>. تبقى إيصالاتك كما هي.',
  'Add one from inside a report, in its settings.': 'أضف رقمًا من داخل التقرير، في إعداداته.',
  'It is now inside each report too, and the receipt goes straight into that one.':
    'أصبح الآن داخل كل تقرير أيضًا، ويذهب الإيصال إليه مباشرة.',
  'Before you export, see what the trip came to and what is still missing.':
    'قبل التصدير، اطّلع على مجموع الرحلة وما لا يزال ناقصًا.',
  'Receipts are read more accurately': 'قراءة أدق للإيصالات',
  'A newer text reader gets the amount and the date right far more often. It reads Japanese and Chinese too.':
    'قارئ نصوص أحدث يصيب المبلغ والتاريخ أكثر بكثير من قبل. ويقرأ اليابانية والصينية أيضًا.',
  'Totals no longer have to be in US dollars.': 'لم يعد من الضروري أن تكون المجاميع بالدولار الأمريكي.',
  'Copy the email and paste it in. The merchant, date and total are filled in for you.':
    'انسخ البريد الإلكتروني والصقه. يُملأ التاجر والتاريخ والمجموع تلقائيًا.',
  'Dark mode': 'الوضع الداكن',
  'It follows your device. To choose light or dark yourself, open <b>Appearance</b> in the menu.':
    'يتبع إعداد جهازك. لاختيار الفاتح أو الداكن بنفسك، افتح <b>المظهر</b> في القائمة.',

  // Exchange rates that are looked up: src/rates.ts
  'Each expense uses the rate for its date from Frankfurter (frankfurter.dev), based on central bank rates. To use one rate for the whole report, enter what 1 unit is in {currency}. An expense with a card charge uses that instead.':
    'يُستخدم لكل مصروف سعر الصرف في تاريخه من Frankfurter (frankfurter.dev)، استنادًا إلى أسعار البنوك المركزية. لاستخدام سعر واحد للتقرير كله، أدخل قيمة الوحدة الواحدة بعملة {currency}. وإذا أدخلت للمصروف المبلغ المخصوم من البطاقة، فهو الذي يُستخدم.',
  'Enter what 1 unit of each currency is in {currency}. An expense with a card charge uses that instead.':
    'أدخل قيمة الوحدة الواحدة من كل عملة بعملة {currency}. وإذا أدخلت للمصروف المبلغ المخصوم من البطاقة، فهو الذي يُستخدم.',
  'Looking up rates…': 'جارٍ البحث عن الأسعار…',
  'Look up rates': 'البحث عن الأسعار',
  "Couldn't get the rates. Check your connection and try again, or enter a rate.":
    'تعذّر الحصول على الأسعار. تحقق من الاتصال وحاول مرة أخرى، أو أدخل سعرًا.',
  'No published rate was found for every date. Enter a rate for what is missing.':
    'لم يُعثر على سعر منشور لبعض التواريخ. أدخل السعر الناقص.',
  'Entered by you': 'أدخلتها بنفسك',
  'Look up exchange rates': 'البحث عن أسعار الصرف',
  "Gets the rate for each expense's date from Frankfurter (frankfurter.dev), based on central bank rates. Only the currencies and dates are sent, never a receipt, a merchant or an amount.":
    'يحصل على سعر الصرف في تاريخ كل مصروف من Frankfurter (frankfurter.dev)، استنادًا إلى أسعار البنوك المركزية. لا تُرسل إلا العملات والتواريخ، ولا يُرسل أبدًا إيصال أو تاجر أو مبلغ.',
  "Exchange rates for each expense's date from Frankfurter (frankfurter.dev), based on central bank rates":
    'أسعار الصرف في تاريخ كل مصروف من Frankfurter (frankfurter.dev)، استنادًا إلى أسعار البنوك المركزية',
  '<b>New in the privacy policy:</b> the app now looks up exchange rates at Frankfurter (frankfurter.dev). It sends currencies and dates, never your receipts. You can turn this off in the menu.':
    '<b>الجديد في سياسة الخصوصية:</b> يبحث التطبيق الآن عن أسعار الصرف في Frankfurter (frankfurter.dev). يرسل العملات والتواريخ، ولا يرسل إيصالاتك أبدًا. يمكنك إيقاف ذلك من القائمة.',
  'The rate for each date is looked up for you. Or enter exactly what your card was charged.':
    'يبحث التطبيق لك عن سعر كل تاريخ. أو أدخل المبلغ الذي خُصم من بطاقتك بالضبط.',
  'Under <b>Exchange rates</b>, see the rate found for each date, or enter one of your own.':
    'تحت <b>أسعار الصرف</b>، اطّلع على السعر الذي عُثر عليه لكل تاريخ، أو أدخل سعرًا من عندك.',
  "Rates come from Frankfurter (frankfurter.dev), based on central bank rates. Your bank's own rate will differ a little.":
    'تأتي الأسعار من Frankfurter (frankfurter.dev)، استنادًا إلى أسعار البنوك المركزية. وسيختلف سعر مصرفك قليلًا.',
  'Only the ones you send. Receipts and reports stay on this device until you export or share a file yourself.':
    'فقط ما ترسله. تبقى الإيصالات والتقارير على هذا الجهاز حتى تصدّر ملفًا أو تشاركه بنفسك.',
  "They have no exchange rate yet. Connect to the internet and open the report, and the app looks it up. Or enter one in the report's menu, under <b>Exchange rates</b>.":
    'ليس لها سعر صرف بعد. اتصل بالإنترنت وافتح التقرير، وسيبحث التطبيق عنه. أو أدخله في قائمة التقرير، تحت <b>أسعار الصرف</b>.',
  'Automatic exchange rates': 'أسعار صرف تلقائية',
  "Each expense in another currency gets the rate for its own date. You can still enter your own, or your card's charge.":
    'يُستخدم لكل مصروف بعملة أخرى سعر الصرف في تاريخه. ولا يزال بإمكانك إدخال سعر من عندك أو المبلغ المخصوم من بطاقتك.',
}
