"use client";

import { motion } from "framer-motion";
import { getIcon } from "./icons";

interface CardProps {
  data: {
    parameter: string;
    uply: { text: string; icon: string };
    freelancer: { text: string; icon: string };
    agency: { text: string; icon: string };
  }[];
}

export default function ComparisonCards({ data }: CardProps) {
  return (
    <motion.div
      className="mt-12 md:hidden space-y-6"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      {data.map((row, index) => (
        <div 
          key={index} 
          className="border border-gray-300 p-6 rounded-xl shadow-sm hover:shadow-md transition-all"
        >
          {/* Заголовок параметра */}
          <h3 className="text-xl font-semibold text-black border-b border-gray-300 pb-3 mb-4">
            {row.parameter}
          </h3>

          {/* Сравнение категорий */}
          <div className="space-y-4">
            {/* UPLY */}
            <div className="flex justify-between items-center border border-black rounded-lg px-4 py-3 shadow-sm">
              <span className="font-medium text-lg">// UPLY</span>
              <div className="flex items-center gap-2 text-black">
                {getIcon(row.uply.icon)}
                <span>{row.uply.text}</span>
              </div>
            </div>

            {/* Фрилансеры */}
            <div className="flex justify-between items-center border border-gray-400 rounded-lg px-4 py-3 shadow-sm">
              <span className="font-medium text-lg">Фрилансеры</span>
              <div className="flex items-center gap-2 text-gray-700">
                {getIcon(row.freelancer.icon)}
                <span>{row.freelancer.text}</span>
              </div>
            </div>

            {/* Агентства */}
            <div className="flex justify-between items-center border border-gray-300 rounded-lg px-4 py-3 shadow-sm">
              <span className="font-medium text-lg">Агентства</span>
              <div className="flex items-center gap-2 text-gray-700">
                {getIcon(row.agency.icon)}
                <span>{row.agency.text}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </motion.div>
  );
}
