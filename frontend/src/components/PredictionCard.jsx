import { motion, AnimatePresence } from "framer-motion";
import { Cpu } from "lucide-react";
import AgentCore3D from "./AgentCore3D";

export default function PredictionCard({
  predictedApp,
  accuracy,
  context,
  pressure,
}) {
  return (
    <motion.div
      key={predictedApp}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="bg-neutral-warm border border-neutral-border p-8 rounded-2xl h-full flex flex-col relative overflow-hidden shadow-sm"
    >
      <div
        className={`absolute top-0 right-0 w-48 h-48 rounded-full blur-3xl opacity-10 -mr-16 -mt-16 transition-colors duration-1000 ${
          context === "gaming" ? "bg-primary-gentle" : "bg-success-gentle"
        }`}
      />

      <div className="flex items-center gap-3 mb-6 relative z-10">
        <div className="p-2 bg-neutral-soft rounded-lg border border-neutral-border">
          <Cpu size={22} className="text-soft-text-muted" />
        </div>
        <h3 className="text-xl font-bold text-soft-text-main tracking-tight">
          Intelligence Core
        </h3>
      </div>

      <div className="mb-8 rounded-2xl border border-neutral-border bg-neutral-soft/50 backdrop-blur-sm relative z-10 overflow-hidden shadow-inner">
        <AgentCore3D context={context} pressure={pressure} />
      </div>

      <div className="mt-auto relative z-10">
        <div className="bg-neutral-soft p-6 rounded-2xl border border-neutral-border">
          <h4 className="text-[10px] text-soft-text-muted mb-3 uppercase tracking-[0.15em] font-bold">
            Anticipated Activity
          </h4>

          <AnimatePresence mode="wait">
            <motion.div
              key={predictedApp}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="text-2xl font-bold text-soft-text-main mb-4"
            >
              {predictedApp}
            </motion.div>
          </AnimatePresence>

          <div className="space-y-2">
            <div className="flex justify-between text-[11px] font-mono text-soft-text-muted uppercase tracking-wider">
              <span>Model Confidence</span>
              <span className="text-success-gentle font-bold">{accuracy}%</span>
            </div>
            <div className="h-1.5 w-full bg-neutral-border rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${accuracy}%` }}
                transition={{ duration: 1.2, ease: "circOut" }}
                className="h-full bg-success-gentle"
              />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
