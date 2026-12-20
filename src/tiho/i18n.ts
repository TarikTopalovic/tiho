// Help + diary texts in Bosnian, English and Arabic (BiH also hosts Arabic-speaking migrants).
// Contacts were checked on the organisations' own pages on 9 Nov 2026 (sources in SOURCES below).

export type Lang = 'bs' | 'en' | 'ar'
export const LANGS: { id: Lang; label: string }[] = [{ id: 'bs', label: 'BS' }, { id: 'en', label: 'EN' }, { id: 'ar', label: 'ع' }]

type Line = { num: string; name: string; note: string }
type Text = {
  exit: string; exitHint: string; safe: string; tabs: [string, string]
  urgent: string; urgentLines: Line[]
  houses: string; housesNote: string; houseLines: Line[]; housesMore: string
  legal: string; legalLines: Line[]
  plan: string; planItems: string[]; planNote: string
  rights: string; rightsItems: string[]; checked: string
  d: Record<
    'title' | 'create' | 'createHint' | 'pin' | 'pin2' | 'pinShort' | 'pinMismatch' | 'make' | 'unlock' | 'open' | 'wrong' | 'working' |
    'newEntry' | 'when' | 'kind' | 'what' | 'whatHint' | 'photos' | 'addPhotos' | 'save' | 'cancel' | 'empty' | 'del' | 'delAsk' |
    'report' | 'reportTitle' | 'lock' | 'wipe' | 'wipeAsk' | 'count' | 'saving',
    string
  >
  kinds: string[]
}


export const T: Record<Lang, Text> = {
  bs: {
    exit: 'Izlaz', exitHint: 'Izlaz ili tipka Esc odmah vraćaju običnu stranicu. Ova stranica ne ostaje u historiji preglednika.',
    safe: 'Ovdje si na sigurnom. Nisi kriva i nisi sama.', tabs: ['Pomoć', 'Dnevnik'],
    urgent: 'Hitni brojevi',
    urgentLines: [
      { num: '122', name: 'Policija', note: 'Ako si u opasnosti sada.' },
      { num: '124', name: 'Hitna pomoć', note: 'Ako si povrijeđena.' },
      { num: '1265', name: 'SOS linija, Federacija BiH', note: 'Besplatno, 0–24. Savjet i smještaj u sigurnu kuću.' },
      { num: '1264', name: 'SOS linija, Republika Srpska', note: 'Besplatno, 0–24. Spaja te s najbližom sigurnom kućom.' },
      { num: '033 222 000', name: 'SOS Crvena linija, Sarajevo', note: 'Fondacija lokalne demokratije, 0–24.' },
    ],
    houses: 'Sigurne kuće', housesNote: 'Adrese sigurnih kuća su tajne radi tvoje zaštite. Prvo nazovi.',
    houseLines: [
      { num: '033 222 000', name: 'Sarajevo', note: 'Fondacija lokalne demokratije' },
      { num: '051 462 146', name: 'Banja Luka', note: 'Udružene žene' },
      { num: '066 810 800', name: 'Bijeljina', note: 'Fondacija Lara, 0–24' },
      { num: '032 463 920', name: 'Zenica', note: 'Medica Zenica' },
    ],
    housesMore: 'Sigurne kuće postoje i u Bihaću, Mostaru, Modriči i Tuzli. Nazovi 1265 ili 1264 i spojit će te.',
    legal: 'Besplatna pravna pomoć',
    legalLines: [
      { num: '033 789 105', name: 'Vaša prava BiH', note: 'Sarajevo; uredi i u Mostaru, Tuzli, Prijedoru i Bihaću.' },
      { num: '033 570 560', name: 'Centar za žene, FLD Sarajevo', note: 'Pravna i psihološka podrška.' },
      { num: '051 462 146', name: 'Udružene žene Banja Luka', note: 'Pravno savjetovalište.' },
      { num: '032 463 920', name: 'Medica Zenica', note: 'Pravno i psihološko savjetovanje.' },
    ],
    plan: 'Plan sigurnosti',
    planItems: [
      'Dogovori šifru s nekim kome vjeruješ: riječ koja znači „zovi policiju”.',
      'Spremi torbu kod nekog sigurnog: lična karta, pasoš, rodni listovi i zdravstvene knjižice djece, novac, lijekovi, rezervni ključevi, punjač.',
      'Nauči napamet 122 i 1265 (u RS 1264).',
      'Kad počne svađa, kloni se kuhinje i kupatila: tamo su oštri predmeti i nema izlaza.',
      'Bilježi svaki događaj: datum, šta se desilo, povrede, svjedoci. Za to služi dnevnik.',
      'Ako si povrijeđena, idi doktoru i traži da zapiše povrede. To je dokaz na sudu.',
    ],
    planNote: 'Kvačice se ne spremaju nigdje.',
    rights: 'Tvoja prava',
    rightsItems: [
      'Nasilje u porodici je krivično djelo u cijeloj BiH. Policija mora doći i zaštititi te.',
      'Sud može izreći zaštitne mjere: udaljenje nasilnika iz stana, zabranu približavanja i zabranu uznemiravanja.',
      'Pravnici u organizacijama iznad pomažu besplatno, i s prijavom i na sudu.',
    ],
    checked: 'Brojevi provjereni 9. 11. 2026. na stranicama organizacija.',
    d: {
      title: 'Dnevnik', create: 'Napravi svoj dnevnik', createHint: 'Zapisi i slike šifriraju se na ovom uređaju. Bez PIN-a ih niko ne može pročitati, ni mi. Ako zaboraviš PIN, zapisi se ne mogu vratiti.',
      pin: 'PIN (najmanje 6 znakova)', pin2: 'Ponovi PIN', pinShort: 'PIN mora imati najmanje 6 znakova.', pinMismatch: 'PIN-ovi nisu isti.', make: 'Napravi dnevnik',
      unlock: 'Otključaj dnevnik', open: 'Otključaj', wrong: 'Pogrešan PIN.', working: 'Otključavam…',
      newEntry: 'Novi zapis', when: 'Kada', kind: 'Vrsta', what: 'Šta se desilo', whatHint: 'Opiši svojim riječima: šta, gdje, ko je bio prisutan, povrede…',
      photos: 'Slike', addPhotos: 'Dodaj slike', save: 'Spremi', cancel: 'Odustani', empty: 'Još nema zapisa.', del: 'Obriši', delAsk: 'Obrisati ovaj zapis?',
      report: 'Izvještaj (PDF)', reportTitle: 'Izvještaj iz dnevnika', lock: 'Zaključaj', wipe: 'Obriši dnevnik', wipeAsk: 'Trajno obrisati cijeli dnevnik i sve slike?', count: 'zapisa', saving: 'Spremam…',
    },
    kinds: ['Fizičko nasilje', 'Prijetnje i psihičko nasilje', 'Seksualno nasilje', 'Ekonomsko nasilje (novac, posao)', 'Drugo'],
  },
  en: {
    exit: 'Exit', exitHint: 'Exit or the Esc key brings back the normal page at once. This page never stays in the browser history.',
    safe: 'You are safe here. It is not your fault and you are not alone.', tabs: ['Help', 'Diary'],
    urgent: 'Emergency numbers',
    urgentLines: [
      { num: '122', name: 'Police', note: 'If you are in danger right now.' },
      { num: '124', name: 'Ambulance', note: 'If you are hurt.' },
      { num: '1265', name: 'SOS line, Federation of BiH', note: 'Free, 24/7. Advice and a place in a safe house.' },
      { num: '1264', name: 'SOS line, Republika Srpska', note: 'Free, 24/7. Connects you to the nearest safe house.' },
      { num: '033 222 000', name: 'SOS Red Line, Sarajevo', note: 'Foundation of Local Democracy, 24/7.' },
    ],
    houses: 'Safe houses', housesNote: 'Safe-house addresses are kept secret to protect you. Call first.',
    houseLines: [
      { num: '033 222 000', name: 'Sarajevo', note: 'Foundation of Local Democracy' },
      { num: '051 462 146', name: 'Banja Luka', note: 'United Women' },
      { num: '066 810 800', name: 'Bijeljina', note: 'Lara Foundation, 24/7' },
      { num: '032 463 920', name: 'Zenica', note: 'Medica Zenica' },
    ],
    housesMore: 'There are also safe houses in Bihać, Mostar, Modriča and Tuzla. Call 1265 or 1264 and they will connect you.',
    legal: 'Free legal help',
    legalLines: [
      { num: '033 789 105', name: 'Vaša prava BiH', note: 'Sarajevo; offices in Mostar, Tuzla, Prijedor and Bihać too.' },
      { num: '033 570 560', name: 'Women’s Centre, FLD Sarajevo', note: 'Legal and psychological support.' },
      { num: '051 462 146', name: 'United Women Banja Luka', note: 'Legal counselling.' },
      { num: '032 463 920', name: 'Medica Zenica', note: 'Legal and psychological counselling.' },
    ],
    plan: 'Safety plan',
    planItems: [
      'Agree on a code word with someone you trust that means “call the police”.',
      'Leave a bag with someone safe: ID card, passport, children’s birth certificates and health cards, money, medicine, spare keys, a charger.',
      'Learn 122 and 1265 by heart (1264 in RS).',
      'When a fight starts, stay out of the kitchen and bathroom: sharp objects and no way out.',
      'Write down every incident: date, what happened, injuries, witnesses. That is what the diary is for.',
      'If you are hurt, see a doctor and ask them to record the injuries. It is evidence in court.',
    ],
    planNote: 'Ticks are not saved anywhere.',
    rights: 'Your rights',
    rightsItems: [
      'Domestic violence is a crime everywhere in BiH. The police must come and protect you.',
      'A court can order protective measures: removing the abuser from the home, a ban on approaching you and a ban on harassing you.',
      'Lawyers at the organisations above help for free, with the report and in court.',
    ],
    checked: 'Numbers checked on 9 Nov 2026 on the organisations’ own pages.',
    d: {
      title: 'Diary', create: 'Create your diary', createHint: 'Notes and photos are encrypted on this device. Without the PIN nobody can read them, not even us. If you forget the PIN, the notes cannot be recovered.',
      pin: 'PIN (at least 6 characters)', pin2: 'Repeat PIN', pinShort: 'The PIN needs at least 6 characters.', pinMismatch: 'The PINs do not match.', make: 'Create diary',
      unlock: 'Unlock the diary', open: 'Unlock', wrong: 'Wrong PIN.', working: 'Unlocking…',
      newEntry: 'New entry', when: 'When', kind: 'Type', what: 'What happened', whatHint: 'In your own words: what, where, who was there, injuries…',
      photos: 'Photos', addPhotos: 'Add photos', save: 'Save', cancel: 'Cancel', empty: 'No entries yet.', del: 'Delete', delAsk: 'Delete this entry?',
      report: 'Report (PDF)', reportTitle: 'Diary report', lock: 'Lock', wipe: 'Delete diary', wipeAsk: 'Permanently delete the whole diary and all photos?', count: 'entries', saving: 'Saving…',
    },
    kinds: ['Physical violence', 'Threats and psychological abuse', 'Sexual violence', 'Economic abuse (money, work)', 'Other'],
  },
  ar: {
    exit: 'خروج', exitHint: 'زر الخروج أو مفتاح Esc يعيد الصفحة العادية فورًا. هذه الصفحة لا تبقى في سجل المتصفح.',
    safe: 'أنتِ في أمان هنا. ليس الذنب ذنبك ولستِ وحدك.', tabs: ['مساعدة', 'اليوميات'],
    urgent: 'أرقام الطوارئ',
    urgentLines: [
      { num: '122', name: 'الشرطة', note: 'إذا كنتِ في خطر الآن.' },
      { num: '124', name: 'الإسعاف', note: 'إذا كنتِ مصابة.' },
      { num: '1265', name: 'خط SOS، فدرالية البوسنة والهرسك', note: 'مجاني، على مدار الساعة. نصيحة ومكان في بيت آمن.' },
      { num: '1264', name: 'خط SOS، جمهورية صربسكا', note: 'مجاني، على مدار الساعة. يوصلك بأقرب بيت آمن.' },
      { num: '033 222 000', name: 'الخط الأحمر SOS، سراييفو', note: 'مؤسسة الديمقراطية المحلية، على مدار الساعة.' },
    ],
    houses: 'البيوت الآمنة', housesNote: 'عناوين البيوت الآمنة سرية لحمايتك. اتصلي أولًا.',
    houseLines: [
      { num: '033 222 000', name: 'سراييفو', note: 'مؤسسة الديمقراطية المحلية' },
      { num: '051 462 146', name: 'بانيا لوكا', note: 'النساء المتحدات' },
      { num: '066 810 800', name: 'بييليينا', note: 'مؤسسة لارا، على مدار الساعة' },
      { num: '032 463 920', name: 'زينيتسا', note: 'ميديكا زينيتسا' },
    ],
    housesMore: 'توجد بيوت آمنة أيضًا في بيهاتش وموستار ومودريتشا وتوزلا. اتصلي بـ 1265 أو 1264 وسيوصلونك.',
    legal: 'مساعدة قانونية مجانية',
    legalLines: [
      { num: '033 789 105', name: 'Vaša prava BiH', note: 'سراييفو؛ ولها مكاتب في موستار وتوزلا وبريدور وبيهاتش.' },
      { num: '033 570 560', name: 'مركز النساء، FLD سراييفو', note: 'دعم قانوني ونفسي.' },
      { num: '051 462 146', name: 'النساء المتحدات، بانيا لوكا', note: 'استشارات قانونية.' },
      { num: '032 463 920', name: 'ميديكا زينيتسا', note: 'استشارات قانونية ونفسية.' },
    ],
    plan: 'خطة الأمان',
    planItems: [
      'اتفقي مع شخص تثقين به على كلمة سر تعني «اتصل بالشرطة».',
      'اتركي حقيبة عند شخص آمن: بطاقة الهوية، جواز السفر، شهادات ميلاد الأطفال وبطاقاتهم الصحية، مال، أدوية، مفاتيح احتياطية، شاحن.',
      'احفظي الرقمين 122 و1265 (1264 في جمهورية صربسكا).',
      'عند بدء الشجار ابتعدي عن المطبخ والحمّام: فيهما أدوات حادة ولا مخرج.',
      'سجّلي كل حادثة: التاريخ، ما حدث، الإصابات، الشهود. لهذا وُجدت اليوميات.',
      'إذا أُصبتِ، اذهبي إلى الطبيب واطلبي تسجيل الإصابات. هذا دليل أمام المحكمة.',
    ],
    planNote: 'علامات الاختيار لا تُحفظ في أي مكان.',
    rights: 'حقوقك',
    rightsItems: [
      'العنف الأسري جريمة في كل البوسنة والهرسك. على الشرطة أن تأتي وتحميك.',
      'يمكن للمحكمة فرض تدابير حماية: إبعاد المعتدي عن البيت، ومنعه من الاقتراب منك ومن مضايقتك.',
      'يساعد المحامون في المنظمات أعلاه مجانًا، في البلاغ وفي المحكمة.',
    ],
    checked: 'تم التحقق من الأرقام في 9 نوفمبر 2026 على صفحات المنظمات.',
    d: {
      title: 'اليوميات', create: 'أنشئي يومياتك', createHint: 'تُشفَّر الملاحظات والصور على هذا الجهاز. بدون الرمز لا يستطيع أحد قراءتها، ولا نحن. إذا نسيتِ الرمز فلا يمكن استعادتها.',
      pin: 'الرمز (6 أحرف على الأقل)', pin2: 'أعيدي الرمز', pinShort: 'يجب أن يتكون الرمز من 6 أحرف على الأقل.', pinMismatch: 'الرمزان غير متطابقين.', make: 'إنشاء اليوميات',
      unlock: 'افتحي اليوميات', open: 'فتح', wrong: 'رمز خاطئ.', working: 'جارٍ الفتح…',
      newEntry: 'تدوين جديد', when: 'متى', kind: 'النوع', what: 'ماذا حدث', whatHint: 'بكلماتك: ماذا، أين، من كان حاضرًا، الإصابات…',
      photos: 'الصور', addPhotos: 'أضيفي صورًا', save: 'حفظ', cancel: 'إلغاء', empty: 'لا توجد تدوينات بعد.', del: 'حذف', delAsk: 'حذف هذا التدوين؟',
      report: 'تقرير (PDF)', reportTitle: 'تقرير اليوميات', lock: 'قفل', wipe: 'حذف اليوميات', wipeAsk: 'حذف اليوميات كلها وجميع الصور نهائيًا؟', count: 'تدوينات', saving: 'جارٍ الحفظ…',
    },
    kinds: ['عنف جسدي', 'تهديد وعنف نفسي', 'عنف جنسي', 'عنف اقتصادي (المال، العمل)', 'أخرى'],
  },
}

export const SOURCES = [
  'slobodnaevropa.org (1265, 28. 7. 2026)', 'udruzene-zene.org', 'fld.ba', 'fondacijalara.com', 'medicazenica.org', 'vasaprava.org',
]
