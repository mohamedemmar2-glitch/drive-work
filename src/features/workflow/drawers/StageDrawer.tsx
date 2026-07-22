import { FileImage, FileText, Film, Shield } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { stagesById } from '@/data/mock/stages'
import { getIcon } from '@/lib/icons'
import { useWorkflowStore } from '@/store/workflowStore'
import { InspectionModule } from '../modules/InspectionModule'
import { InventoryModule } from '../modules/InventoryModule'
import { InvoiceModule } from '../modules/InvoiceModule'
import { WorkOrderModule } from '../modules/WorkOrderModule'

export function StageDrawer() {
  const isOpen = useWorkflowStore((s) => s.isDrawerOpen)
  const closeDrawer = useWorkflowStore((s) => s.closeDrawer)
  const selectedStageId = useWorkflowStore((s) => s.selectedStageId)
  const stages = useWorkflowStore((s) => s.stages)
  const stage = stages.find((s) => s.id === selectedStageId) ?? null

  if (!stage) {
    return (
      <Sheet open={isOpen} onOpenChange={(open) => !open && closeDrawer()}>
        <SheetContent side="right" className="p-0" />
      </Sheet>
    )
  }

  const Icon = getIcon(stage.icon)
  const prev = stage.previousStageId ? stagesById[stage.previousStageId] : null
  const next = stage.nextStageId ? stagesById[stage.nextStageId] : null

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeDrawer()}>
      <SheetContent side="right" className="w-full p-0 sm:max-w-xl">
        <SheetHeader className="border-b border-border bg-gradient-to-l from-primary/15 to-transparent pb-4">
          <div className="mb-2 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20 text-primary-glow">
              <Icon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs text-muted-fg">المرحلة {stage.number}</p>
              <SheetTitle>{stage.name}</SheetTitle>
            </div>
          </div>
          <SheetDescription>{stage.shortDescription}</SheetDescription>
        </SheetHeader>

        <ScrollArea className="h-[calc(100%-110px)]">
          <div className="space-y-5 p-6">
            <Section title="وصف المرحلة">
              <p className="text-sm leading-relaxed text-text-secondary">{stage.description}</p>
            </Section>

            <Section title="الهدف">
              <p className="text-sm text-text-secondary">{stage.goal}</p>
            </Section>

            <Section title="الموظف المسؤول">
              <Badge variant="primary">{stage.responsible}</Badge>
            </Section>

            <Section title="البيانات المستخدمة">
              <ChipList items={stage.dataUsed} />
            </Section>

            <Section title="الجداول المرتبطة">
              <ChipList items={stage.relatedTables} variant="outline" mono />
            </Section>

            <Section title="الوحدات المرتبطة">
              <ChipList items={stage.relatedModules} variant="success" />
            </Section>

            <Section title="العمليات المرتبطة">
              <ChipList items={stage.relatedOperations} />
            </Section>

            <div className="grid grid-cols-2 gap-3">
              <MiniNav title="المرحلة السابقة" value={prev?.name ?? '—'} />
              <MiniNav title="المرحلة التالية" value={next?.name ?? '—'} />
            </div>

            <Section title="الصلاحيات المطلوبة">
              <div className="flex flex-wrap gap-1.5">
                {stage.permissions.map((p) => (
                  <Badge key={p} variant="outline" className="gap-1">
                    <Shield className="h-3 w-3" />
                    {p}
                  </Badge>
                ))}
              </div>
            </Section>

            <Section title="أهم الملاحظات">
              <ul className="space-y-2">
                {stage.notes.map((note) => (
                  <li
                    key={note}
                    className="rounded-lg border border-border/70 bg-background/40 px-3 py-2 text-sm text-text-secondary"
                  >
                    {note}
                  </li>
                ))}
                {stage.notes.length === 0 && (
                  <p className="text-sm text-muted-fg">لا توجد ملاحظات إضافية.</p>
                )}
              </ul>
            </Section>

            <Section title="الملفات المرتبطة">
              <div className="space-y-2">
                {stage.files.length === 0 && (
                  <p className="text-sm text-muted-fg">لا توجد ملفات مرتبطة.</p>
                )}
                {stage.files.map((file) => (
                  <div
                    key={file.id}
                    className="flex items-center gap-3 rounded-xl border border-border bg-background/50 px-3 py-2"
                  >
                    {file.type === 'image' && <FileImage className="h-4 w-4 text-primary-glow" />}
                    {file.type === 'pdf' && <FileText className="h-4 w-4 text-primary-glow" />}
                    {file.type === 'video' && <Film className="h-4 w-4 text-primary-glow" />}
                    <div>
                      <p className="text-sm text-text">{file.name}</p>
                      <p className="text-[11px] text-muted-fg">
                        {file.type === 'image' ? 'صورة' : file.type === 'pdf' ? 'PDF' : 'فيديو'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Section>

            <Separator />

            {stage.moduleType === 'inspection' && <InspectionModule />}
            {stage.moduleType === 'workOrder' && <WorkOrderModule />}
            {stage.moduleType === 'inventory' && <InventoryModule />}
            {stage.moduleType === 'invoice' && <InvoiceModule />}
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h4 className="mb-2 text-sm font-bold text-text">{title}</h4>
      {children}
    </section>
  )
}

function ChipList({
  items,
  variant = 'default',
  mono,
}: {
  items: string[]
  variant?: 'default' | 'outline' | 'success' | 'primary'
  mono?: boolean
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <Badge key={item} variant={variant} className={mono ? 'font-mono text-[10px]' : undefined}>
          {item}
        </Badge>
      ))}
    </div>
  )
}

function MiniNav({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-background/50 p-3">
      <p className="mb-1 text-[11px] text-muted-fg">{title}</p>
      <p className="text-sm font-semibold text-text">{value}</p>
    </div>
  )
}
