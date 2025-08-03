"use client";

import { motion } from "framer-motion";
import CountUp from "react-countup";
import { useEffect, useState, useRef } from "react";

export default function StatisticsBlock() {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.75 && rect.bottom > 0) {
          setInView(true);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section ref={sectionRef} className="py-32 bg-white text-black text-center">
      <div className="container mx-auto max-w-6xl px-6">
        {/* Заголовок */}
        <motion.h2
          className="text-4xl md:text-5xl font-bold tracking-tight"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          UPLY <span className="text-gray-600">в цифрах</span>
        </motion.h2>
        <p className="mt-4 text-lg md:text-xl text-gray-700 font-light">
          Мы измеряем успех только результатами.
        </p>

        {/* Блок с цифрами */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {[
            { label: "Проектов запущено", value: 217, suffix: "+" },
            { label: "Средний ROI клиентов", value: 312.5, suffix: "%" },
            { label: "Прибыль клиентов", value: 8.76, suffix: "M$" },
            { label: "Ускорение разработки", value: 1.9, suffix: "x" },
            { label: "Команда экспертов", value: 36, suffix: "+" },
            { label: "Стран в работе", value: 9, suffix: "" },
            { label: "Подключенных AI-решений", value: 54, suffix: "+" },
            { label: "Довольных клиентов", value: 94.3, suffix: "%" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="p-6 bg-gray-100 border border-gray-300 rounded-md shadow-md hover:shadow-lg transition-all"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <h3 className="text-5xl md:text-6xl font-bold">
                {inView ? <CountUp start={0} end={stat.value} duration={2} decimals={stat.value % 1 !== 0 ? 1 : 0} delay={0.5} /> : "0"}{stat.suffix}
              </h3>
              <p className="mt-2 text-lg text-gray-700">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.a
          href="#"
          className="mt-12 inline-block bg-black text-white px-8 py-4 rounded-md text-lg font-semibold shadow-md hover:bg-gray-800 transition-transform transform hover:scale-110"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
        >
          Узнать, как это работает
        </motion.a>
      </div>
    </section>
  );
}
