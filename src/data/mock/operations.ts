import type { WorkflowOperation } from '@/types'
import { workflowStages } from './stages'

const operationNames = [
  'حفظ إعدادات المركز',
  'إنشاء المستخدمين والصلاحيات',
  'تسجيل الموردين',
  'تهيئة المخازن',
  'إضافة قطع الغيار',
  'تفعيل إدارة المخزون',
  'تسجيل بيانات العميل',
  'تسجيل بيانات الموتوسيكل',
  'البحث عن ملف الموتوسيكل',
  'إنشاء ملف جديد',
  'تصوير عند الاستلام',
  'تسجيل شكوى العميل',
  'بدء الفحص الفني',
  'اعتماد نتيجة الفحص',
  'إنشاء أمر شغل',
  'إرسال العرض للعميل',
  'بدء الإصلاح',
  'صرف قطع الغيار',
  'تسجيل العمالة',
  'تصوير بعد الصيانة',
  'تنفيذ الاختبار النهائي',
  'اعتماد انتهاء الإصلاح',
  'إصدار الفاتورة',
  'تسجيل عملية الدفع',
  'طباعة الفاتورة',
  'طباعة أمر الشغل',
  'طباعة نتيجة الفحص',
  'تسليم الموتوسيكل',
  'تسجيل تقييم العميل',
  'إنشاء تذكير بالصيانة',
  'عرض التقارير والإحصائيات',
]

const startedByMap = [
  'مدير النظام',
  'مدير النظام',
  'مسؤول المشتريات',
  'أمين المخزن',
  'أمين المخزن',
  'أمين المخزن',
  'موظف الاستقبال',
  'موظف الاستقبال',
  'موظف الاستقبال',
  'موظف الاستقبال',
  'موظف الاستقبال',
  'موظف الاستقبال',
  'الفني',
  'مشرف الورشة',
  'مشرف الورشة',
  'موظف الاستقبال',
  'الفني',
  'أمين المخزن',
  'الفني',
  'الفني',
  'مشرف الورشة',
  'مشرف الورشة',
  'موظف الحسابات',
  'موظف الحسابات',
  'موظف الحسابات',
  'موظف الاستقبال',
  'موظف الاستقبال',
  'موظف الاستقبال',
  'موظف الاستقبال',
  'النظام',
  'المدير',
]

function buildSteps(opName: string, sourceName: string, targetName: string) {
  return [
    { order: 1, title: `فتح مرحلة ${sourceName}`, description: 'الانتقال إلى الشاشة المناسبة في النظام.' },
    { order: 2, title: 'التحقق من البيانات السابقة', description: 'مراجعة المدخلات المطلوبة قبل التنفيذ.' },
    { order: 3, title: `تنفيذ عملية ${opName}`, description: 'إدخال البيانات وحفظ العملية.' },
    { order: 4, title: 'التحقق من النتيجة', description: 'التأكد من نجاح الحفظ وتحديث الحالة.' },
    { order: 5, title: `الانتقال إلى ${targetName}`, description: 'متابعة سير العمل للمرحلة التالية.' },
  ]
}

export const workflowOperations: WorkflowOperation[] = workflowStages.slice(0, -1).map((source, index) => {
  const target = workflowStages[index + 1]!
  const name = operationNames[index] ?? `عملية ${index + 1}`
  return {
    id: `op-${source.id}-${target.id}`,
    name,
    description: `عملية أعمال تربط بين مرحلة «${source.name}» ومرحلة «${target.name}» ضمن دورة تشغيل مركز صيانة الموتوسيكلات، وتشمل التحقق من المدخلات وتنفيذ الإجراء وتحديث السجلات المرتبطة.`,
    startedBy: startedByMap[index] ?? 'موظف',
    goal: `تمكين الانتقال السلس من ${source.name} إلى ${target.name} مع توثيق كامل للعملية.`,
    requiredData: [
      'اسم العميل',
      'رقم الهاتف',
      'رقم الشاسيه (VIN)',
      'رقم الموتور',
      'الماركة',
      'الموديل',
      'اللون',
      'رقم اللوحة',
      'قراءة العداد',
      'شكوى العميل',
      'موعد التسليم المتوقع',
    ].slice(0, 5 + (index % 6)),
    steps: buildSteps(name, source.name, target.name),
    mockTables: [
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
    ],
    beforeExecution: [
      `مرحلة ${source.name} جاهزة`,
      'لا توجد عملية معلقة تمنع المتابعة',
      index < 7 ? 'لا يوجد أمر شغل' : 'البيانات الأساسية مكتملة',
    ],
    afterExecution: [
      `تحديث حالة مرحلة ${source.name}`,
      `تفعيل مرحلة ${target.name}`,
      'تسجيل حركة في سجل العمليات',
      'إرسال إشعار للموظف المسؤول (اختياري)',
    ],
    permissions: source.permissions.concat(target.permissions).slice(0, 4),
    finalResult: `اكتمال عملية «${name}» وجاهزية الانتقال إلى «${target.name}».`,
    nextStageId: target.id,
    sourceStageId: source.id,
    targetStageId: target.id,
  }
})

export const operationsById = Object.fromEntries(
  workflowOperations.map((op) => [op.id, op]),
) as Record<string, WorkflowOperation>

export const operationByEdgeKey = Object.fromEntries(
  workflowOperations.map((op) => [`${op.sourceStageId}->${op.targetStageId}`, op]),
) as Record<string, WorkflowOperation>
