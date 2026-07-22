import { motion } from 'framer-motion'
import { ArrowDown, Database, ShieldCheck } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { stagesById } from '@/data/mock/stages'
import { useWorkflowStore } from '@/store/workflowStore'

export function OperationDialog() {
  const isOpen = useWorkflowStore((s) => s.isDialogOpen)
  const closeDialog = useWorkflowStore((s) => s.closeDialog)
  const goToNextStage = useWorkflowStore((s) => s.goToNextStage)
  const selectedOperationId = useWorkflowStore((s) => s.selectedOperationId)
  const operations = useWorkflowStore((s) => s.operations)
  const operation = operations.find((o) => o.id === selectedOperationId) ?? null

  const nextStage = operation ? stagesById[operation.nextStageId] : null

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && closeDialog()}>
      <DialogContent>
        {operation && (
          <>
            <DialogHeader>
              <p className="text-xs font-medium text-primary-glow">اسم العملية</p>
              <DialogTitle>{operation.name}</DialogTitle>
              <DialogDescription>{operation.description}</DialogDescription>
            </DialogHeader>

            <ScrollArea className="max-h-[58vh] px-6">
              <div className="space-y-5 pb-4">
                <Grid2>
                  <InfoBlock title="من يبدأ العملية" value={operation.startedBy} />
                  <InfoBlock title="الهدف" value={operation.goal} />
                </Grid2>

                <Block title="البيانات المطلوبة">
                  <div className="flex flex-wrap gap-1.5">
                    {operation.requiredData.map((d) => (
                      <Badge key={d} variant="outline">
                        {d}
                      </Badge>
                    ))}
                  </div>
                </Block>

                <Block title="خطوات التنفيذ">
                  <div className="relative space-y-0 pr-2">
                    {operation.steps.map((step, idx) => (
                      <motion.div
                        key={step.order}
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.08 }}
                        className="relative"
                      >
                        <div className="flex gap-3">
                          <div className="flex flex-col items-center">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-white shadow-lg shadow-primary/30">
                              {step.order}
                            </div>
                            {idx < operation.steps.length - 1 && (
                              <div className="my-1 flex flex-col items-center text-primary/60">
                                <div className="h-4 w-px bg-primary/40" />
                                <ArrowDown className="h-3.5 w-3.5" />
                              </div>
                            )}
                          </div>
                          <div className="mb-2 flex-1 rounded-xl border border-border bg-background/50 p-3">
                            <p className="text-sm font-semibold text-text">{step.title}</p>
                            <p className="mt-0.5 text-xs text-text-secondary">{step.description}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </Block>

                <Block title="جداول قاعدة البيانات (Mock)">
                  <div className="flex flex-wrap gap-1.5">
                    {operation.mockTables.map((t) => (
                      <Badge key={t} variant="default" className="gap-1 font-mono text-[10px]">
                        <Database className="h-3 w-3" />
                        {t}
                      </Badge>
                    ))}
                  </div>
                </Block>

                <Grid2>
                  <Block title="قبل التنفيذ">
                    <ul className="space-y-1.5 text-xs text-text-secondary">
                      {operation.beforeExecution.map((item) => (
                        <li key={item} className="rounded-lg bg-white/5 px-2.5 py-1.5">
                          • {item}
                        </li>
                      ))}
                    </ul>
                  </Block>
                  <Block title="بعد التنفيذ">
                    <ul className="space-y-1.5 text-xs text-text-secondary">
                      {operation.afterExecution.map((item) => (
                        <li key={item} className="rounded-lg bg-success/10 px-2.5 py-1.5 text-success-glow">
                          • {item}
                        </li>
                      ))}
                    </ul>
                  </Block>
                </Grid2>

                <Block title="الصلاحيات المطلوبة">
                  <div className="flex flex-wrap gap-1.5">
                    {operation.permissions.map((p) => (
                      <Badge key={p} variant="outline" className="gap-1">
                        <ShieldCheck className="h-3 w-3" />
                        {p}
                      </Badge>
                    ))}
                  </div>
                </Block>

                <Block title="النتيجة النهائية">
                  <p className="text-sm leading-relaxed text-text-secondary">{operation.finalResult}</p>
                </Block>

                <Block title="الخطوة التالية">
                  <div className="rounded-xl border border-primary/30 bg-primary/10 px-4 py-3">
                    <p className="text-xs text-muted-fg">المرحلة التالية</p>
                    <p className="text-base font-bold text-text">{nextStage?.name ?? '—'}</p>
                  </div>
                </Block>
              </div>
            </ScrollArea>

            <Separator />
            <DialogFooter>
              <Button onClick={goToNextStage}>الانتقال إلى المرحلة التالية</Button>
              <Button variant="secondary" onClick={closeDialog}>
                إغلاق
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h4 className="mb-2 text-sm font-bold text-text">{title}</h4>
      {children}
    </section>
  )
}

function InfoBlock({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-background/50 p-3">
      <p className="mb-1 text-[11px] text-muted-fg">{title}</p>
      <p className="text-sm font-semibold text-text">{value}</p>
    </div>
  )
}

function Grid2({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-3 sm:grid-cols-2">{children}</div>
}
