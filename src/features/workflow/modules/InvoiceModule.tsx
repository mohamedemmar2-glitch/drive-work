import { Badge } from '@/components/ui/badge'
import { invoiceMock } from '@/data/mock/modules'

export function InvoiceModule() {
  const inv = invoiceMock
  const subtotal = inv.lines.reduce((s, l) => s + l.unitPrice * l.quantity, 0)
  const afterDiscount = subtotal - inv.discount
  const tax = (afterDiscount * inv.tax) / 100
  const total = afterDiscount + tax

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-bold text-text">وحدة الفاتورة</h4>
        <Badge variant="success">طريقة الدفع: {inv.paymentMethod}</Badge>
      </div>

      <div className="overflow-hidden rounded-xl border border-border">
        <table className="w-full text-xs">
          <thead className="bg-card-elevated text-muted-fg">
            <tr>
              <th className="p-2 text-right font-medium">البند</th>
              <th className="p-2 text-right font-medium">السعر</th>
              <th className="p-2 text-right font-medium">الكمية</th>
              <th className="p-2 text-right font-medium">النوع</th>
            </tr>
          </thead>
          <tbody>
            {inv.lines.map((line) => (
              <tr key={line.name} className="border-t border-border/60">
                <td className="p-2 text-text-secondary">{line.name}</td>
                <td className="p-2">{line.unitPrice}</td>
                <td className="p-2">{line.quantity}</td>
                <td className="p-2">
                  <Badge variant={line.type === 'part' ? 'primary' : 'outline'}>
                    {line.type === 'part' ? 'قطعة غيار' : 'عمالة'}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="rounded-xl border border-border bg-background/50 p-3 text-xs space-y-1">
        <Row label="الخصومات" value={`${inv.discount} ر.س`} />
        <Row label="الضرائب" value={`${inv.tax}% (${tax.toFixed(2)} ر.س)`} />
        <Row label="الإجمالي" value={`${total.toFixed(2)} ر.س`} bold />
      </div>
    </div>
  )
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className={`flex justify-between ${bold ? 'font-bold text-text text-sm pt-1' : 'text-text-secondary'}`}>
      <span>{label}</span>
      <span>{value}</span>
    </div>
  )
}
