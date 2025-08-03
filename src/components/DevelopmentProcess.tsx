"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { PencilRuler, Code2, Bug, Rocket, CircuitBoard } from "lucide-react";

const steps = [
  {
    title: "Исследование и Аналитика",
    duration: "3 дня",
    description:
      "Глубокий анализ рынка, пользователей и конкурентов для определения стратегии роста и инноваций.",
    result: "Документированная стратегия и концепция продукта",
    icon: CircuitBoard,
  },
  {
    title: "UI/UX Дизайн",
    duration: "2 недели",
    description:
      "Разработка уникального интерфейса и создание кликабельного прототипа, обеспечивающего превосходный UX.",
    result: "Готовая дизайн-система и UI-кит",
    icon: PencilRuler,
  },
  {
    title: "Разработка и Интеграция AI",
    duration: "12 недель",
    description:
      "Создаем мощные SaaS-продукты и AI-решения на базе современных технологий.",
    result: "Полностью рабочий цифровой продукт",
    icon: Code2,
  },
  {
    title: "Тестирование и Оптимизация",
    duration: "Параллельно с разработкой",
    description:
      "Автоматизированное и ручное тестирование для достижения идеального качества и высокой производительности.",
    result: "Готовый продукт без багов и с высокой скоростью работы",
    icon: Bug,
  },
  {
    title: "Запуск и Масштабирование",
    duration: "Долгосрочно",
    description:
      "Вывод продукта на рынок, внедрение улучшений, поддержка и расширение функционала.",
    result: "Масштабируемый, прибыльный цифровой продукт",
    icon: Rocket,
  },
];

export default function DevelopmentProcess() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section className="relative bg-white text-center min-h-screen flex flex-col justify-center px-6 overflow-hidden">
      <div className="container mx-auto relative z-10">
        {/* Заголовок */}
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold leading-tight text-black tracking-tight"
        >
          Полный цикл AI-разработки<br />для вашего бизнеса
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mt-6 text-lg md:text-xl text-gray-700 max-w-3xl mx-auto font-light"
        >
          От идеи до масштабируемого цифрового продукта с AI и передовыми технологиями.
        </motion.p>

        {/* Таймлайн */}
        <div ref={ref} className="relative mt-16 flex flex-col items-center space-y-12">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="relative flex flex-col md:flex-row items-center md:items-start w-full max-w-3xl"
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              {/* Иконка этапа */}
              <div className="flex-shrink-0 w-16 h-16 flex items-center justify-center bg-black text-white rounded-lg shadow-lg">
                <step.icon className="w-8 h-8" />
              </div>

              {/* Карточка этапа */}
              <div className="ml-6 w-full bg-gray-100 p-6 rounded-xl shadow-md border border-gray-300 transition-transform transform hover:scale-105">
                <h3 className="text-2xl font-semibold text-black">{step.title}</h3>
                <span className="text-gray-500 font-medium">{step.duration}</span>
                <p className="text-gray-600 mt-3">{step.description}</p>
                <div className="mt-4 p-3 bg-gray-200 border-l-4 border-gray-400 text-gray-800 rounded-md">
                  <span className="font-semibold">Результат:</span> {step.result}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}