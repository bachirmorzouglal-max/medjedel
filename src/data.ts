export type DocCategory = 'الحالة المدنية' | 'الهوية والسفر' | 'العدالة' | 'العمران' | 'الإدارة العامة';

export interface AdminDocument {
  id: string;
  title: string;
  category: DocCategory;
  office: string;
  duration: string;
  online?: { label: string; url: string };
  requirements: string[];
  note?: string;
}

export const documents: AdminDocument[] = [
  {
    id: 'birth',
    title: 'شهادة الميلاد (المستخرج الأصلي والنسخة الكاملة)',
    category: 'الحالة المدنية',
    office: 'مصلحة الحالة المدنية - مقر البلدية',
    duration: 'فوري',
    online: { label: 'استخراجها عبر بوابة وزارة الداخلية', url: 'https://www.interieur.gov.dz' },
    requirements: [
      'بطاقة التعريف الوطنية أو الدفتر العائلي',
      'معرفة تاريخ ومكان الميلاد ورقم شهادة الميلاد إن أمكن',
    ],
    note: 'يمكن استخراج شهادة الميلاد من أي بلدية في الوطن بفضل السجل الوطني الآلي للحالة المدنية.',
  },
  {
    id: 'residence',
    title: 'شهادة الإقامة',
    category: 'الحالة المدنية',
    office: 'مصلحة الحالة المدنية - مقر البلدية',
    duration: 'نفس اليوم',
    requirements: [
      'بطاقة التعريف الوطنية',
      'وثيقة تثبت السكن (فاتورة كهرباء أو ماء حديثة، أو عقد إيجار، أو شهادة ملكية)',
      'حضور المعني شخصياً',
    ],
  },
  {
    id: 'family',
    title: 'شهادة عائلية (الحالة العائلية)',
    category: 'الحالة المدنية',
    office: 'مصلحة الحالة المدنية - مقر البلدية',
    duration: 'فوري',
    requirements: ['الدفتر العائلي الأصلي', 'بطاقة التعريف الوطنية لرب الأسرة'],
  },
  {
    id: 'marriage',
    title: 'عقد الزواج وتسجيله',
    category: 'الحالة المدنية',
    office: 'مصلحة الحالة المدنية - مقر البلدية',
    duration: 'حسب الموعد المحدد',
    requirements: [
      'شهادة ميلاد لكل من الزوجين',
      'شهادة طبية لكل من الزوجين (فحص ما قبل الزواج)',
      'بطاقة التعريف الوطنية للزوجين والشاهدين',
      'شهادة إقامة',
    ],
    note: 'يُستلم الدفتر العائلي بعد تسجيل عقد الزواج.',
  },
  {
    id: 'death',
    title: 'تسجيل الوفاة وشهادة الوفاة',
    category: 'الحالة المدنية',
    office: 'مصلحة الحالة المدنية - مقر البلدية',
    duration: 'فوري',
    requirements: [
      'الشهادة الطبية المثبتة للوفاة',
      'الدفتر العائلي للمتوفى أو بطاقة تعريفه',
      'بطاقة التعريف الوطنية للمصرّح',
    ],
  },
  {
    id: 'idcard',
    title: 'بطاقة التعريف الوطنية البيومترية',
    category: 'الهوية والسفر',
    office: 'مصلحة البطاقات - مقر البلدية',
    duration: 'بضعة أسابيع حسب الملف',
    online: { label: 'متابعة الطلب عبر بوابة وزارة الداخلية', url: 'https://www.interieur.gov.dz' },
    requirements: [
      'استمارة الطلب مملوءة وموقعة',
      'صور شمسية حديثة بخلفية بيضاء',
      'شهادة الإقامة',
      'بطاقة فصيلة الدم',
      'البطاقة القديمة أو تصريح بالضياع عند التجديد',
    ],
  },
  {
    id: 'passport',
    title: 'جواز السفر البيومتري',
    category: 'الهوية والسفر',
    office: 'مصلحة جوازات السفر - مقر الدائرة',
    duration: 'بضعة أسابيع حسب الملف',
    online: { label: 'متابعة الطلب عبر بوابة وزارة الداخلية', url: 'https://www.interieur.gov.dz' },
    requirements: [
      'استمارة الطلب مملوءة وموقعة',
      'صور شمسية حديثة بخلفية بيضاء',
      'شهادة الإقامة',
      'طابع جبائي حسب عدد صفحات الجواز',
      'الجواز القديم عند التجديد',
      'ترخيص أبوي للقاصر',
    ],
  },
  {
    id: 'criminal',
    title: 'شهادة السوابق العدلية (صحيفة رقم 3)',
    category: 'العدالة',
    office: 'المحكمة المختصة أو عبر الإنترنت',
    duration: 'فوري عبر الإنترنت',
    online: { label: 'استخراجها عبر موقع وزارة العدل', url: 'https://www.mjustice.dz' },
    requirements: ['رقم التعريف الوطني', 'معلومات شهادة الميلاد'],
  },
  {
    id: 'signature',
    title: 'تصديق الإمضاء',
    category: 'الإدارة العامة',
    office: 'شباك التصديقات - مقر البلدية',
    duration: 'فوري',
    requirements: ['الوثيقة المراد التصديق عليها', 'بطاقة التعريف الوطنية', 'حضور صاحب الإمضاء شخصياً'],
  },
  {
    id: 'building',
    title: 'رخصة البناء',
    category: 'العمران',
    office: 'مصلحة العمران - مقر البلدية',
    duration: 'حسب دراسة الملف',
    requirements: [
      'طلب موقع من المالك',
      'نسخة من عقد الملكية أو الشهادة الحيازية',
      'المخططات المعمارية والتقنية المعدّة من مهندس معتمد',
      'مخطط الموقع والكتلة',
    ],
  },
];

export interface DigitalService {
  title: string;
  description: string;
  url: string;
  icon: string;
}

export const digitalServices: DigitalService[] = [
  {
    title: 'بوابة وزارة الداخلية',
    description: 'استخراج وثائق الحالة المدنية ومتابعة طلبات بطاقة التعريف وجواز السفر.',
    url: 'https://www.interieur.gov.dz',
    icon: '🪪',
  },
  {
    title: 'صحيفة السوابق العدلية',
    description: 'استخراج شهادة السوابق العدلية والجنسية إلكترونياً من موقع وزارة العدل.',
    url: 'https://www.mjustice.dz',
    icon: '⚖️',
  },
  {
    title: 'الضمان الاجتماعي (CNAS)',
    description: 'الاطلاع على الحقوق والتصريحات وخدمات المؤمّنين اجتماعياً.',
    url: 'https://cnas.dz',
    icon: '🏥',
  },
  {
    title: 'منحة البطالة (ANEM)',
    description: 'التسجيل ومتابعة ملف منحة البطالة لدى الوكالة الوطنية للتشغيل.',
    url: 'https://minha.anem.dz',
    icon: '💼',
  },
  {
    title: 'بريد الجزائر (CCP)',
    description: 'الاطلاع على رصيد الحساب البريدي الجاري وكشوف العمليات.',
    url: 'https://eccp.poste.dz',
    icon: '✉️',
  },
  {
    title: 'سونلغاز',
    description: 'الاطلاع على فواتير الكهرباء والغاز والتبليغ عن الأعطال.',
    url: 'https://www.sonelgaz.dz',
    icon: '⚡',
  },
];

export interface EmergencyNumber {
  label: string;
  number: string;
  tone: 'red' | 'blue' | 'green' | 'amber';
}

export const emergencyNumbers: EmergencyNumber[] = [
  { label: 'الحماية المدنية', number: '14', tone: 'red' },
  { label: 'الشرطة', number: '1548', tone: 'blue' },
  { label: 'الدرك الوطني', number: '1055', tone: 'green' },
  { label: 'الإسعاف (SAMU)', number: '115', tone: 'red' },
  { label: 'سونلغاز - الأعطال', number: '3303', tone: 'amber' },
  { label: 'الجزائرية للمياه', number: '1593', tone: 'blue' },
];

export interface Facility {
  name: string;
  description: string;
  icon: string;
  mapQuery: string;
}

export const localFacilities: Facility[] = [
  {
    name: 'العيادة متعددة الخدمات',
    description: 'الفحوصات العامة، الاستعجالات الطبية الأولية، التلقيح ومتابعة الأم والطفل.',
    icon: '🏥',
    mapQuery: 'العيادة متعددة الخدمات امجدل المسيلة',
  },
  {
    name: 'مكتب البريد',
    description: 'سحب الأموال، الحوالات، الحساب البريدي الجاري وإرسال البريد والطرود.',
    icon: '📮',
    mapQuery: 'بريد الجزائر امجدل المسيلة',
  },
  {
    name: 'مقر البلدية',
    description: 'الحالة المدنية، بطاقة التعريف، تصديق الإمضاء، العمران والشؤون الاجتماعية.',
    icon: '🏛️',
    mapQuery: 'بلدية امجدل المسيلة',
  },
  {
    name: 'مقر الدائرة',
    description: 'ملفات جوازات السفر، الشؤون التنظيمية والعامة، والتنسيق بين بلديات الدائرة.',
    icon: '🏢',
    mapQuery: 'دائرة امجدل المسيلة',
  },
];
