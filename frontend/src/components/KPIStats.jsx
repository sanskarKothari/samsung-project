import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Brain, Zap, ShieldCheck, Scale } from "lucide-react";

export default function KPIStats({ stats }) {
  const containerRef = useRef();

  useGSAP(
    () => {
      gsap.to(".gsap-reveal", {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
      });

      gsap.utils.toArray(".stat-value").forEach((target) => {
        const targetValue = parseFloat(target.getAttribute("data-value"));
        const val = { value: 0 };

        gsap.to(val, {
          value: targetValue,
          duration: 1.5,
          ease: "expo.out",
          onUpdate: () => (target.innerText = val.value.toFixed(1) + "%"),
        });
      });
    },
    { scope: containerRef, dependencies: [stats] }
  );

  const kpiConfig = [
    {
      label: "Prediction Acc.",
      val: stats.predictionAccuracy,
      icon: <Brain size={22} className="text-primary-gentle" />,
    },
    {
      label: "Cache Hit Rate",
      val: stats.cacheHitRate,
      icon: <Zap size={22} className="text-success-gentle" />,
    },
    {
      label: "Thrashing Red.",
      val: stats.thrashingReduction,
      icon: <ShieldCheck size={22} className="text-danger-gentle" />,
    },
    {
      label: "Efficiency",
      val: stats.utilizationEfficiency,
      icon: <Scale size={22} className="text-soft-text-muted" />,
    },
  ];

  return (
    <div
      ref={containerRef}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
    >
      {kpiConfig.map((kpi, idx) => (
        <div
          key={idx}
          className="gsap-reveal bg-neutral-warm border border-neutral-border p-6 rounded-2xl flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow duration-300"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="p-2.5 bg-neutral-soft rounded-xl border border-neutral-border">
              {kpi.icon}
            </div>
            <p className="text-[10px] font-mono text-soft-text-muted uppercase tracking-[0.1em] font-bold">
              {kpi.label}
            </p>
          </div>
          <div
            className="stat-value text-4xl font-bold text-soft-text-main tracking-tight"
            data-value={kpi.val}
          >
            0%
          </div>
        </div>
      ))}
    </div>
  );
}
