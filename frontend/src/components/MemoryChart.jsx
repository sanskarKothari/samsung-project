import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { motion } from "framer-motion";

const COLORS = ["#e0ac69", "#96af9b", "#6e6b65", "#e6e4de"];

export default function MemoryChart({ data }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="bg-neutral-warm border border-neutral-border p-8 rounded-2xl h-full shadow-sm"
    >
      <h3 className="text-2xl font-bold mb-8 text-soft-text-main tracking-tight">
        Memory Distribution{" "}
        <span className="text-soft-text-muted text-lg font-normal tracking-normal">
          (MB)
        </span>
      </h3>

      <div className="w-full h-[320px]">
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              innerRadius={85}
              outerRadius={125}
              paddingAngle={8}
              dataKey="value"
              stroke="none"
              cornerRadius={6}
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                  className="hover:opacity-80 transition-opacity duration-300 outline-none"
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "#fcfcf9",
                border: "1px solid #e6e4de",
                borderRadius: "16px",
                color: "#33312e",
                boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.05)",
                padding: "12px",
              }}
              itemStyle={{
                color: "#33312e",
                fontWeight: "600",
                fontSize: "13px",
              }}
              cursor={{ fill: "transparent" }}
            />
            <Legend
              wrapperStyle={{
                paddingTop: "35px",
                color: "#6e6b65",
                fontSize: "12px",
                fontWeight: "500",
              }}
              iconType="circle"
              iconSize={8}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
