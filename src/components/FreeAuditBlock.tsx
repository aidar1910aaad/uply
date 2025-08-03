"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function FreeAuditBlock() {
  const [selectedType, setSelectedType] = useState("");

  return (
    <section className="py-24 bg-gray-50 text-black text-center">
      <div className="container mx-auto max-w-4xl px-6">
        <motion.h2
          className="text-5xl font-bold"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Бесплатный <span className="text-gray-600">мини-аудит</span>
        </motion.h2>
        <p className="mt-4 text-lg text-gray-700">
          Выберите аудит, и мы бесплатно разберем ваш проект.
        </p>

        {/* Выбор типа аудита */}
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          {["Сайт", "Реклама", "SEO", "Автоматизация"].map((type) => (
            <motion.button
              key={type}
              className={`px-6 py-3 rounded-md text-lg font-semibold border-2 transition ${
                selectedType === type ? "bg-black text-white" : "border-black text-black hover:bg-black hover:text-white"
              }`}
              onClick={() => setSelectedType(type)}
              whileTap={{ scale: 0.95 }}
            >
              {type}
            </motion.button>
          ))}
        </div>

        {/* CTA */}
        {selectedType && (
          <motion.div
            className="mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.a
              href="#"
              className="mt-4 inline-block bg-black text-white px-8 py-4 rounded-md text-lg font-semibold shadow-md hover:bg-gray-800 transition-transform transform hover:scale-110"
            >
              Получить аудит ({selectedType})
            </motion.a>
          </motion.div>
        )}
      </div>
    </section>
  );
}
