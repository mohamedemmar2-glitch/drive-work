import type {
  ChartPoint,
  DashboardKpi,
  InspectionSection,
  InventoryAction,
  InvoiceData,
  StockAlert,
  TechnicianPerformance,
  WorkOrderData,
} from '@/types'

export const inspectionSections: InspectionSection[] = [
  {
    id: 'general',
    name: 'الفحص العام',
    icon: 'ScanSearch',
    items: [
      {
        id: 'g1',
        name: 'حالة الهيكل الخارجية',
        method: 'معاينة بصرية من جميع الزوايا',
        result: 'خدوش بسيطة على الجانب الأيمن',
        possibleFaults: ['ضرر ظاهري', 'صدأ سطحي'],
        relatedParts: ['غطاء جانبي'],
      },
      {
        id: 'g2',
        name: 'مستوى الزيوت والسوائل',
        method: 'فحص المستويات والمؤشرات',
        result: 'زيت المحرك منخفض',
        possibleFaults: ['تسرب زيت', 'استهلاك مرتفع'],
        relatedParts: ['زيت محرك', 'فلتر زيت'],
      },
    ],
  },
  {
    id: 'engine',
    name: 'المحرك',
    icon: 'Cog',
    items: [
      {
        id: 'e1',
        name: 'صوت المحرك',
        method: 'تشغيل المحرك والاستماع للأصوات غير الطبيعية',
        result: 'طرق خفيف عند التسارع',
        possibleFaults: ['تلف سلسلة توقيت', 'مشكلة محامل'],
        relatedParts: ['سلسلة توقيت', 'شداد سلسلة'],
      },
      {
        id: 'e2',
        name: 'ضغط المحرك',
        method: 'قياس الضغط بجهاز الضغط',
        result: 'ضمن المعدل الطبيعي',
        possibleFaults: ['حلقات مكبس تالفة', 'صمامات'],
        relatedParts: ['طقم حلقات'],
      },
    ],
  },
  {
    id: 'suspension',
    name: 'العفشة',
    icon: 'Activity',
    items: [
      {
        id: 's1',
        name: 'المساعدات الأمامية',
        method: 'ضغط وتعليق وفحص التسريب',
        result: 'تسريب بسيط في المساعد الأيمن',
        possibleFaults: ['مانع تسرب تالف', 'نقص زيت مساعد'],
        relatedParts: ['مانع تسرب مساعد', 'زيت مساعدات'],
      },
    ],
  },
  {
    id: 'brakes',
    name: 'الفرامل',
    icon: 'OctagonX',
    items: [
      {
        id: 'b1',
        name: 'سماكة تيل الفرامل',
        method: 'قياس السماكة ومعاينة التآكل',
        result: 'تيل أمامي متآكل بنسبة 80%',
        possibleFaults: ['ضعف فرملة', 'صوت صرير'],
        relatedParts: ['تيل فرامل أمامي'],
      },
      {
        id: 'b2',
        name: 'سائل الفرامل',
        method: 'فحص المستوى ونقطة الغليان',
        result: 'مستوى منخفض',
        possibleFaults: ['تسريب', 'هواء في الدائرة'],
        relatedParts: ['سائل فرامل DOT4'],
      },
    ],
  },
  {
    id: 'transmission',
    name: 'نقل الحركة',
    icon: 'Settings2',
    items: [
      {
        id: 't1',
        name: 'سلسلة الحركة',
        method: 'فحص الارتخاء والتزييت والتآكل',
        result: 'سلسلة مرتخية وتحتاج تزييت',
        possibleFaults: ['ارتخاء', 'تآكل أسنان'],
        relatedParts: ['سلسلة', 'طقم تروس', 'زيت سلسلة'],
      },
    ],
  },
  {
    id: 'electrical',
    name: 'الكهرباء',
    icon: 'Zap',
    items: [
      {
        id: 'el1',
        name: 'البطارية',
        method: 'قياس الجهد تحت الحمل',
        result: 'جهد ضعيف 11.8V',
        possibleFaults: ['بطارية تالفة', 'منظم شحن'],
        relatedParts: ['بطارية 12V'],
      },
      {
        id: 'el2',
        name: 'نظام الإضاءة',
        method: 'تشغيل جميع الإضاءات والإشارات',
        result: 'لمبة خلفية محترقة',
        possibleFaults: ['لمبة تالفة', 'فيوز'],
        relatedParts: ['لمبة خلفية', 'فيوز'],
      },
    ],
  },
  {
    id: 'tires',
    name: 'الإطارات',
    icon: 'CircleDot',
    items: [
      {
        id: 'ty1',
        name: 'عمق المداس والضغط',
        method: 'قياس العمق والضغط',
        result: 'الإطار الخلفي قرب حد التآكل',
        possibleFaults: ['انفجار محتمل', 'ضعف تماسك'],
        relatedParts: ['إطار خلفي'],
      },
    ],
  },
  {
    id: 'quick-services',
    name: 'الخدمات السريعة',
    icon: 'Wrench',
    items: [
      {
        id: 'q1',
        name: 'تغيير زيت',
        method: 'خدمة دورية قياسية',
        result: 'موصى به فورًا',
        possibleFaults: ['تآكل محرك مبكر'],
        relatedParts: ['زيت محرك', 'فلتر زيت'],
      },
      {
        id: 'q2',
        name: 'تنظيف فلتر الهواء',
        method: 'فحص وتنظيف أو استبدال',
        result: 'فلتر متسخ',
        possibleFaults: ['ضعف أداء', 'استهلاك وقود'],
        relatedParts: ['فلتر هواء'],
      },
    ],
  },
]

export const workOrderMock: WorkOrderData = {
  customer: {
    name: 'أحمد محمد العتيبي',
    phone: '0551234567',
  },
  motorcycle: {
    brand: 'Honda',
    model: 'CBR 600RR',
    plate: 'أ ب ج 1234',
    vin: 'JH2PC3500MK000123',
  },
  technician: 'خالد السعدي',
  parts: [
    { name: 'تيل فرامل أمامي', quantity: 1, salePrice: 180 },
    { name: 'زيت محرك 10W40', quantity: 3, salePrice: 45 },
    { name: 'فلتر زيت', quantity: 1, salePrice: 35 },
    { name: 'سلسلة حركة', quantity: 1, salePrice: 220 },
  ],
  labors: [
    { name: 'استبدال تيل الفرامل', hours: 1, rate: 80 },
    { name: 'تغيير زيت وفلتر', hours: 0.5, rate: 60 },
    { name: 'ضبط السلسلة', hours: 0.75, rate: 70 },
  ],
  discount: 50,
  tax: 15,
  status: 'بانتظار موافقة العميل',
}

export const inventoryActions: InventoryAction[] = [
  { id: 'add', name: 'إضافة قطعة', description: 'تسجيل قطعة جديدة في المخزن', icon: 'PackagePlus' },
  { id: 'edit', name: 'تعديل قطعة', description: 'تحديث بيانات وأسعار القطعة', icon: 'Pencil' },
  { id: 'issue', name: 'صرف قطعة', description: 'صرف قطعة لأمر شغل', icon: 'PackageMinus' },
  { id: 'receive', name: 'استلام قطعة', description: 'استلام توريد من المورد', icon: 'PackageCheck' },
  { id: 'count', name: 'جرد', description: 'مطابقة الرصيد الفعلي بالنظام', icon: 'ClipboardCheck' },
  { id: 'alert', name: 'تنبيه قرب النفاد', description: 'مراقبة الحد الأدنى للمخزون', icon: 'Bell' },
  { id: 'movement', name: 'حركة المخزون', description: 'سجل كامل لحركات الإدخال والإخراج', icon: 'ArrowLeftRight' },
]

export const invoiceMock: InvoiceData = {
  lines: [
    { name: 'تيل فرامل أمامي', unitPrice: 180, quantity: 1, type: 'part' },
    { name: 'زيت محرك 10W40', unitPrice: 45, quantity: 3, type: 'part' },
    { name: 'فلتر زيت', unitPrice: 35, quantity: 1, type: 'part' },
    { name: 'سلسلة حركة', unitPrice: 220, quantity: 1, type: 'part' },
    { name: 'استبدال تيل الفرامل', unitPrice: 80, quantity: 1, type: 'labor' },
    { name: 'تغيير زيت وفلتر', unitPrice: 30, quantity: 1, type: 'labor' },
    { name: 'ضبط السلسلة', unitPrice: 52.5, quantity: 1, type: 'labor' },
  ],
  discount: 50,
  tax: 15,
  paymentMethod: 'بطاقة مدى',
}

export const dashboardKpis: DashboardKpi[] = [
  { id: 'customers', label: 'عدد العملاء اليوم', value: 28, change: 12, changeLabel: 'مقارنة بالأمس', icon: 'Users', color: '#D32F2F' },
  { id: 'bikes', label: 'الموتوسيكلات داخل المركز', value: 17, change: -5, changeLabel: 'مقارنة بالأمس', icon: 'Bike', color: '#FF7043' },
  { id: 'open-wo', label: 'أوامر الشغل المفتوحة', value: 14, change: 3, changeLabel: 'مقارنة بالأمس', icon: 'FileClock', color: '#F59E0B' },
  { id: 'done-wo', label: 'أوامر الشغل المكتملة', value: 11, change: 8, changeLabel: 'مقارنة بالأمس', icon: 'FileCheck2', color: '#22C55E' },
  { id: 'revenue', label: 'الإيرادات اليومية', value: '١٨٬٤٥٠ ر.س', change: 15, changeLabel: 'مقارنة بالأمس', icon: 'Banknote', color: '#22C55E' },
  { id: 'profit', label: 'الأرباح', value: '٦٬٢١٠ ر.س', change: 9, changeLabel: 'مقارنة بالأمس', icon: 'TrendingUp', color: '#4ADE80' },
  { id: 'expenses', label: 'المصروفات', value: '٣٬٨٠٠ ر.س', change: -4, changeLabel: 'مقارنة بالأمس', icon: 'Wallet', color: '#EF5350' },
]

export const revenueComparison: ChartPoint[] = [
  { name: 'السبت', value: 12400, previous: 11000 },
  { name: 'الأحد', value: 15200, previous: 14100 },
  { name: 'الاثنين', value: 13800, previous: 15000 },
  { name: 'الثلاثاء', value: 16700, previous: 14500 },
  { name: 'الأربعاء', value: 14900, previous: 13200 },
  { name: 'الخميس', value: 18450, previous: 16000 },
  { name: 'الجمعة', value: 9800, previous: 9200 },
]

export const monthlyComparison: ChartPoint[] = [
  { name: 'هذا الشهر', value: 286000 },
  { name: 'الشهر الماضي', value: 251000 },
]

export const topFaults: ChartPoint[] = [
  { name: 'فرامل', value: 42 },
  { name: 'سلسلة', value: 35 },
  { name: 'بطارية', value: 28 },
  { name: 'زيوت', value: 51 },
  { name: 'إطارات', value: 22 },
]

export const topParts: ChartPoint[] = [
  { name: 'زيت محرك', value: 120 },
  { name: 'تيل فرامل', value: 78 },
  { name: 'فلتر زيت', value: 95 },
  { name: 'سلسلة', value: 40 },
  { name: 'شمعات', value: 66 },
]

export const technicianPerformance: TechnicianPerformance[] = [
  { name: 'خالد السعدي', completed: 34, rating: 4.8 },
  { name: 'فهد العتيبي', completed: 29, rating: 4.6 },
  { name: 'سامي الدوسري', completed: 25, rating: 4.5 },
  { name: 'ناصر الحربي', completed: 22, rating: 4.3 },
]

export const stockAlerts: StockAlert[] = [
  { part: 'تيل فرامل أمامي Honda', quantity: 3, minQuantity: 10 },
  { part: 'بطارية 12V', quantity: 2, minQuantity: 8 },
  { part: 'سلسلة حركة 520', quantity: 4, minQuantity: 12 },
  { part: 'فلتر هواء CBR', quantity: 5, minQuantity: 15 },
]

export const dbTables = [
  'customers',
  'motorcycles',
  'inspections',
  'inspection_items',
  'work_orders',
  'work_order_parts',
  'work_order_labors',
  'inventory',
  'inventory_movements',
  'suppliers',
  'invoices',
  'payments',
  'notifications',
  'users',
  'roles',
  'permissions',
] as const
