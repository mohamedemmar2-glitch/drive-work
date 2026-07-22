import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { AlertTriangle, TrendingDown, TrendingUp } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  dashboardKpis,
  monthlyComparison,
  revenueComparison,
  stockAlerts,
  technicianPerformance,
  topFaults,
  topParts,
} from '@/data/mock/modules'
import { getIcon } from '@/lib/icons'
import { useWorkflowStore } from '@/store/workflowStore'

export function DashboardPreview() {
  const setActiveView = useWorkflowStore((s) => s.setActiveView)

  return (
    <div className="absolute inset-0 z-30 bg-background/95 backdrop-blur-md">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 40% at 70% 0%, rgba(211,47,47,0.2), transparent 50%)',
        }}
      />

      <div className="relative flex h-full flex-col">
        <header className="flex items-center justify-between border-b border-border px-6 py-4">
          <div>
            <h2 className="text-xl font-bold">لوحة المؤشرات والإحصائيات</h2>
            <p className="text-sm text-text-secondary">معاينة مباشرة لأداء مركز الصيانة (بيانات تجريبية)</p>
          </div>
          <Button variant="secondary" onClick={() => setActiveView('workflow')}>
            العودة إلى سير العمل
          </Button>
        </header>

        <ScrollArea className="flex-1">
          <div className="space-y-6 p-6">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
              {dashboardKpis.map((kpi, i) => {
                const Icon = getIcon(kpi.icon)
                const up = kpi.change >= 0
                return (
                  <motion.div
                    key={kpi.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="glass rounded-2xl p-4 shadow-lg"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <div
                        className="flex h-9 w-9 items-center justify-center rounded-lg"
                        style={{ background: `${kpi.color}22`, color: kpi.color }}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <span
                        className={`flex items-center gap-0.5 text-[11px] font-semibold ${up ? 'text-success-glow' : 'text-primary-glow'}`}
                      >
                        {up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                        {Math.abs(kpi.change)}%
                      </span>
                    </div>
                    <p className="text-[11px] text-muted-fg">{kpi.label}</p>
                    <p className="mt-1 text-lg font-extrabold text-text">{kpi.value}</p>
                    <p className="mt-1 text-[10px] text-muted-fg">{kpi.changeLabel}</p>
                  </motion.div>
                )
              })}
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <ChartCard title="مقارنة اليوم بالأمس — الإيرادات الأسبوعية">
                <ResponsiveContainer width="100%" height={240}>
                  <AreaChart data={revenueComparison}>
                    <defs>
                      <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#D32F2F" stopOpacity={0.45} />
                        <stop offset="100%" stopColor="#D32F2F" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="#2a2f3a" strokeDasharray="3 3" />
                    <XAxis dataKey="name" stroke="#9ca3af" fontSize={11} />
                    <YAxis stroke="#9ca3af" fontSize={11} />
                    <Tooltip
                      contentStyle={{
                        background: '#1C1F26',
                        border: '1px solid #2a2f3a',
                        borderRadius: 12,
                        direction: 'rtl',
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="previous"
                      name="أمس / سابق"
                      stroke="#6B7280"
                      fill="transparent"
                      strokeDasharray="4 4"
                    />
                    <Area
                      type="monotone"
                      dataKey="value"
                      name="اليوم / الحالي"
                      stroke="#D32F2F"
                      fill="url(#rev)"
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </ChartCard>

              <ChartCard title="مقارنة هذا الشهر بالشهر الماضي">
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={monthlyComparison}>
                    <CartesianGrid stroke="#2a2f3a" strokeDasharray="3 3" />
                    <XAxis dataKey="name" stroke="#9ca3af" fontSize={11} />
                    <YAxis stroke="#9ca3af" fontSize={11} />
                    <Tooltip
                      contentStyle={{
                        background: '#1C1F26',
                        border: '1px solid #2a2f3a',
                        borderRadius: 12,
                        direction: 'rtl',
                      }}
                    />
                    <Bar dataKey="value" name="الإيرادات" fill="#D32F2F" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>

              <ChartCard title="أكثر الأعطال">
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={topFaults} layout="vertical">
                    <CartesianGrid stroke="#2a2f3a" strokeDasharray="3 3" />
                    <XAxis type="number" stroke="#9ca3af" fontSize={11} />
                    <YAxis type="category" dataKey="name" stroke="#9ca3af" fontSize={11} width={70} />
                    <Tooltip
                      contentStyle={{
                        background: '#1C1F26',
                        border: '1px solid #2a2f3a',
                        borderRadius: 12,
                        direction: 'rtl',
                      }}
                    />
                    <Bar dataKey="value" name="العدد" fill="#FF7043" radius={[0, 8, 8, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>

              <ChartCard title="أكثر قطع الغيار مبيعًا">
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={topParts}>
                    <CartesianGrid stroke="#2a2f3a" strokeDasharray="3 3" />
                    <XAxis dataKey="name" stroke="#9ca3af" fontSize={11} />
                    <YAxis stroke="#9ca3af" fontSize={11} />
                    <Tooltip
                      contentStyle={{
                        background: '#1C1F26',
                        border: '1px solid #2a2f3a',
                        borderRadius: 12,
                        direction: 'rtl',
                      }}
                    />
                    <Bar dataKey="value" name="المبيعات" fill="#22C55E" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <ChartCard title="أداء الفنيين">
                <div className="space-y-3">
                  {technicianPerformance.map((tech, i) => (
                    <motion.div
                      key={tech.name}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.05 }}
                      className="flex items-center justify-between rounded-xl border border-border bg-background/40 px-3 py-2.5"
                    >
                      <div>
                        <p className="text-sm font-semibold">{tech.name}</p>
                        <p className="text-xs text-muted-fg">{tech.completed} أمر مكتمل</p>
                      </div>
                      <Badge variant="success">⭐ {tech.rating}</Badge>
                    </motion.div>
                  ))}
                </div>
              </ChartCard>

              <ChartCard title="تنبيهات المخزون">
                <div className="space-y-2">
                  {stockAlerts.map((alert) => (
                    <div
                      key={alert.part}
                      className="flex items-start gap-3 rounded-xl border border-primary/25 bg-primary/10 px-3 py-2.5"
                    >
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-primary-glow" />
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-text">{alert.part}</p>
                        <p className="text-xs text-text-secondary">
                          الرصيد الحالي: {alert.quantity} — الحد الأدنى: {alert.minQuantity}
                        </p>
                      </div>
                      <Badge variant="primary">قرب النفاد</Badge>
                    </div>
                  ))}
                </div>
              </ChartCard>
            </div>
          </div>
        </ScrollArea>
      </div>
    </div>
  )
}

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="glass rounded-2xl p-4 shadow-xl">
      <h3 className="mb-4 text-sm font-bold text-text">{title}</h3>
      {children}
    </div>
  )
}

export const LazyDashboard = lazy(() =>
  Promise.resolve({ default: DashboardPreview }),
)

export function DashboardGate() {
  return (
    <Suspense
      fallback={
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-background/90 text-text-secondary">
          جاري تحميل لوحة المؤشرات...
        </div>
      }
    >
      <LazyDashboard />
    </Suspense>
  )
}
