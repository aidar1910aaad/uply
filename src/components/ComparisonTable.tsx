"use client";

import { motion } from "framer-motion";
import { getIcon } from "./icons";

interface TableProps {
  data: {
    parameter: string;
    uply: { text: string; icon: string };
    freelancer: { text: string; icon: string };
    agency: { text: string; icon: string };
  }[];
}

export default function ComparisonTable({ data }: TableProps) {
  return (
    <motion.div
      className="mt-12 hidden md:block overflow-hidden border border-black shadow-lg"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.3 }}
    >
      <table className="w-full text-lg border-collapse">
        {/* Заголовок таблицы */}
        <thead className="bg-black text-white">
          <tr>
            <th className="p-4 text-xl border border-white w-1/4">Параметры</th>
            <th className="p-4 text-xl border border-white w-1/4">// UPLY</th>
            <th className="p-4 text-xl border border-white w-1/4">Фрилансеры</th>
            <th className="p-4 text-xl border border-white w-1/4">Агентства</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={index} className="hover:bg-black hover:text-white transition">
              {/* Колонка параметров */}
              <td className="p-4 border border-black font-semibold">{row.parameter}</td>

              {/* Колонка UPLY */}
              <td className="p-4 border border-black font-bold text-center">
                <span className="inline-flex items-center gap-2">
                  {getIcon(row.uply.icon)} {row.uply.text}
                </span>
              </td>

              {/* Колонка Фрилансеры */}
              <td className="p-4 border border-black text-center">
                <span className="inline-flex items-center gap-2">
                  {getIcon(row.freelancer.icon)} {row.freelancer.text}
                </span>
              </td>

              {/* Колонка Агентства */}
              <td className="p-4 border border-black text-center">
                <span className="inline-flex items-center gap-2">
                  {getIcon(row.agency.icon)} {row.agency.text}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  );
}
