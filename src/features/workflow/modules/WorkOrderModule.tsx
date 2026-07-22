import { Badge } from '@/components/ui/badge'
import { workOrderMock } from '@/data/mock/modules'

export function WorkOrderModule() {
  const wo = workOrderMock
  const partsTotal = wo.parts.reduce((sum, p) => sum + p.quantity * p.salePrice, 0)
  const laborTotal = wo.labors.reduce((sum, l) => sum + l.hours * l.rate, 0)
  const subtotal = partsTotal + laborTotal - wo.discount
  const taxAmount = (subtotal * wo.tax) / 100
  const total = subtotal + taxAmount

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-bold text-text">وحدة أمر الشغل</h4>
        <Badge variant="primary">{wo.status}</Badge>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <InfoCard title="بيانات العميل">
          <p>{wo.customer.name}</p>
          <p className="text-muted-fg">{wo.customer.phone}</p>
        </InfoCard>
        <InfoCard title="بيانات الموتوسيكل">
          <p>
            {wo.motorcycle.brand} {wo.motorcycle.model}
          </p>
          <p className="text-muted-fg">{wo.motorcycle.plate}</p>
        </InfoCard>
      </div>

      <InfoCard title="الفني المسؤول">
        <p>{wo.technician}</p>
      </InfoCard>

      <InfoCard title="قطع الغيار">
        <table className="w-full text-xs">
          <thead>
            <tr className="text-muted-fg">
              <th className="pb-1 text-right font-medium">القطعة</th>
              <th className="pb-1 text-right font-medium">الكمية</th>
              <th className="pb-1 text-right font-medium">سعر البيع</th>
            </tr>
          </thead>
          <tbody>
            {wo.parts.map((p) => (
              <tr key={p.name} className="border-t border-border/50">
                <td className="py-1.5">{p.name}</td>
                <td className="py-1.5">{p.quantity}</td>
                <td className="py-1.5">{p.salePrice} ر.س</td>
              </tr>
            ))}
          </tbody>
        </table>
      </InfoCard>

      <InfoCard title="العمالة">
        {wo.labors.map((l) => (
          <div key={l.name} className="flex justify-between border-b border-border/40 py-1 last:border-0">
            <span>{l.name}</span>
            <span className="text-muted-fg">
              {l.hours} س × {l.rate} = {(l.hours * l.rate).toFixed(0)} ر.س
            </span>
          </div>
        ))}
      </InfoCard>

      <div className="rounded-xl border border-primary/30 bg-primary/10 p-3 text-xs">
        <Row label="الخصومات" value={`${wo.discount} ر.س`} />
        <Row label="الضرائب" value={`${wo.tax}%`} />
        <Row label="الإجمالي" value={`${total.toFixed(2)} ر.س`} bold />
      </div>
    </div>
  )
}

function InfoCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-background/50 p-3 text-xs">
      <p className="mb-2 text-[11px] font-semibold text-muted-fg">{title}</p>
      <div className="space-y-0.5 text-text-secondary">{children}</div>
    </div>
  )
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className={`flex justify-between py-0.5 ${bold ? 'font-bold text-text' : 'text-text-secondary'}`}>
      <span>{label}</span>
      <span>{value}</span>
    </div>
  )
}
