"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const cases = [
  {
    title: "Рост продаж x3 в E-commerce",
    problem: "Магазин тратил бюджет на рекламу, но продажи не росли.",
    solution: "Мы внедрили AI-аналитику, переработали воронку и подключили персонализированные рекомендации.",
    result: "Средний чек вырос на 45%, а продажи увеличились в 3 раза за 6 месяцев.",
    image: "/images/case-ecommerce.jpg",
  },
  {
    title: "B2B SaaS: увеличение конверсии в 2,4 раза",
    problem: "Низкий поток регистраций в сервисе, слабая ретенция клиентов.",
    solution: "Оптимизировали onboarding, добавили AI-настройку продукта под пользователя, внедрили email-автоматизацию.",
    result: "Конверсия регистрации выросла с 12% до 29%, средний LTV увеличился на 65%.",
    image: "/images/case-saas.jpg",
  },
  {
    title: "Маркетплейс: +210% к выручке через AI-рекомендации",
    problem: "Пользователи заходили на сайт, но не покупали. Проблема с релевантностью товаров.",
    solution: "Внедрили AI-рекомендации и динамическое ценообразование на основе поведения пользователей.",
    result: "Конверсия выросла на 37%, а выручка увеличилась на 210% за 4 месяца.",
    image: "/images/case-marketplace.jpg",
  },
];

export default function CasesBlock() {
  return (
    <section className="py-32 bg-white text-black text-center">
      <div className="container mx-auto max-w-6xl px-6">
        {/* Заголовок */}
        <motion.h2
          className="text-4xl md:text-5xl font-bold tracking-tight"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Реальные <span className="text-gray-600">истории успеха</span>
        </motion.h2>
        <p className="mt-4 text-lg md:text-xl text-gray-700 font-light">
          Как наши решения помогли бизнесу расти.
        </p>

        {/* Карточки кейсов */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-12">
          {cases.map((item, index) => (
            <motion.div
              key={index}
              className="flex flex-col md:flex-row items-center bg-gray-100 border border-gray-300 rounded-lg overflow-hidden shadow-md transition-all hover:shadow-lg"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <Image
                src={item.image}
                alt={item.title}
                width={400}
                height={300}
                className="w-full md:w-1/3 object-cover"
              />
              <div className="p-6 text-left flex flex-col">
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-gray-700"><strong>🚨 Проблема:</strong> {item.problem}</p>
                <p className="mt-2 text-gray-700"><strong>✅ Решение:</strong> {item.solution}</p>
                <p className="mt-2 text-gray-900 font-semibold"><strong>📈 Результат:</strong> {item.result}</p>
              </div>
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
          Посмотреть все кейсы
        </motion.a>
      </div>
    </section>
  );
}
