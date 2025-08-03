"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, X } from "lucide-react";

const faqData = [
  {
    question: "Какие технологии вы используете?",
    answer: "Мы работаем с React, Next.js, Node.js, TypeScript, MongoDB, PostgreSQL, Firebase и другими современными технологиями.",
  },
  {
    question: "Сколько времени занимает разработка проекта?",
    answer: "Средний срок разработки варьируется от 4 до 12 недель, в зависимости от сложности проекта и требований клиента.",
  },
  {
    question: "Как проходит процесс разработки?",
    answer: "Мы работаем по этапам: анализ, дизайн, разработка, тестирование, запуск и поддержка. Каждый этап включает обратную связь с клиентом.",
  },
  {
    question: "Можно ли внести изменения в проект после запуска?",
    answer: "Да, мы предлагаем услуги технической поддержки и развития продукта после его запуска.",
  },
  {
    question: "Какой у вас порядок оплаты?",
    answer: "Мы работаем по предоплате, фиксированному бюджету или почасовой ставке. Возможны индивидуальные условия.",
  },
  {
    question: "Какие гарантии качества вы предоставляете?",
    answer: "Мы предоставляем гарантийный период исправления ошибок, а также проводим тестирование и оптимизацию перед запуском.",
  },
  {
    question: "Какие услуги входят в поддержку проекта?",
    answer: "Мы предоставляем обновления, устранение багов, мониторинг серверов и помощь в масштабировании проекта.",
  },
  {
    question: "Можно ли интегрировать AI в существующий проект?",
    answer: "Да, мы можем интегрировать AI-решения в ваш текущий продукт, включая чат-ботов, анализ данных и автоматизацию процессов.",
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto max-w-5xl">
        {/* Заголовок */}
        <motion.h2
          className="text-5xl font-extrabold text-gray-900 text-center"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Часто задаваемые <span className="text-blue-600">вопросы</span>
        </motion.h2>
        <p className="mt-4 text-lg text-gray-600 text-center max-w-3xl mx-auto">
          Если у вас остались вопросы, свяжитесь с нами.
        </p>

        {/* Блок FAQ */}
        <div className="mt-12 space-y-6">
          {faqData.map((faq, index) => (
            <motion.div
              key={index}
              className="bg-white p-5 rounded-xl shadow-md border border-gray-200 cursor-pointer transition hover:shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              onClick={() => toggleFAQ(index)}
            >
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-900">{faq.question}</h3>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {openIndex === index ? <X className="w-6 h-6 text-gray-500" /> : <Plus className="w-6 h-6 text-gray-500" />}
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={openIndex === index ? { opacity: 1, height: "auto" } : { opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <p className="mt-3 text-gray-700">{faq.answer}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}