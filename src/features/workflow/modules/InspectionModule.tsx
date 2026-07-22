import { motion } from 'framer-motion'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { inspectionSections } from '@/data/mock/modules'
import { getIcon } from '@/lib/icons'

export function InspectionModule() {
  return (
    <div className="space-y-3">
      <h4 className="text-sm font-bold text-text">وحدة الفحص الفني</h4>
      <Accordion type="single" collapsible className="rounded-xl border border-border bg-card-elevated/50 px-3">
        {inspectionSections.map((section) => {
          const Icon = getIcon(section.icon)
          return (
            <AccordionItem key={section.id} value={section.id}>
              <AccordionTrigger>
                <span className="flex items-center gap-2">
                  <Icon className="h-4 w-4 text-primary-glow" />
                  {section.name}
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-3">
                  {section.items.map((item, idx) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="rounded-xl border border-border/80 bg-background/60 p-3"
                    >
                      <p className="mb-2 font-semibold text-text">{item.name}</p>
                      <Field label="طريقة الفحص" value={item.method} />
                      <Field label="النتائج" value={item.result} />
                      <div className="mt-2">
                        <p className="mb-1 text-[11px] text-muted-fg">الأعطال المحتملة</p>
                        <div className="flex flex-wrap gap-1">
                          {item.possibleFaults.map((f) => (
                            <Badge key={f} variant="outline">
                              {f}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="mt-2">
                        <p className="mb-1 text-[11px] text-muted-fg">قطع الغيار المرتبطة</p>
                        <div className="flex flex-wrap gap-1">
                          {item.relatedParts.map((p) => (
                            <Badge key={p} variant="primary">
                              {p}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          )
        })}
      </Accordion>
    </div>
  )
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="mb-1.5">
      <p className="text-[11px] text-muted-fg">{label}</p>
      <p className="text-xs text-text-secondary">{value}</p>
    </div>
  )
}
