import { motion } from 'framer-motion'
import { inventoryActions } from '@/data/mock/modules'
import { getIcon } from '@/lib/icons'

export function InventoryModule() {
  return (
    <div className="space-y-3">
      <h4 className="text-sm font-bold text-text">وحدة المخزون</h4>
      <div className="grid grid-cols-1 gap-2">
        {inventoryActions.map((action, i) => {
          const Icon = getIcon(action.icon)
          return (
            <motion.div
              key={action.id}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
              className="flex items-center gap-3 rounded-xl border border-border bg-background/50 p-3"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15 text-primary-glow">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-text">{action.name}</p>
                <p className="text-xs text-text-secondary">{action.description}</p>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
