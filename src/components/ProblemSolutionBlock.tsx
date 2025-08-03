"use client";

import { motion } from "framer-motion";

const problems = [
  {
    problem: "Клиенты уходят без покупки?",
    solution: "Ваш сайт привлекает трафик, но посетители не совершают заказы? Мы анализируем пользовательское поведение с AI, исправляем слабые точки в воронке продаж и увеличиваем конверсию в x2.",
  },
  {
    problem: "Реклама сливает бюджет?",
    solution: "Если реклама не приносит результат, значит, она настроена неправильно. Мы внедряем AI-оптимизацию кампаний, исключая нерелевантный трафик и привлекая только платежеспособных клиентов.",
  },
  {
    problem: "Сайт грузится 5+ секунд?",
    solution: "Медленная загрузка = потеря клиентов. Мы уменьшаем вес сайта, оптимизируем код и подключаем передовые технологии, ускоряя ваш сайт до 0.8 сек и повышая позиции в поисковиках.",
  },
  {
    problem: "Низкий средний чек?",
    solution: "Ваши клиенты покупают, но на небольшие суммы? Мы внедряем персонализированные рекомендации, AI-апсейлы и стратегии удержания, увеличивая LTV и средний чек на 30-70%.",
  },
];

export default function ProblemSolutionBlock() {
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
          Ваша проблема – <span className="text-gray-600">наше решение</span>
        </motion.h2>
        <p className="mt-4 text-lg md:text-xl text-gray-700 font-light">
          Мы не просто разрабатываем. Мы решаем реальные задачи бизнеса, помогая вам зарабатывать больше.
        </p>

        {/* Карточки "Проблема → Решение" */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {problems.map((item, index) => (
            <motion.div
              key={index}
              className="p-8 border border-gray-300 rounded-lg shadow-md bg-gray-50 hover:bg-gray-100 transition-all"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <h3 className="text-xl font-semibold text-gray-900">{item.problem}</h3>
              <p className="mt-4 text-gray-700">{item.solution}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.a
          href="#"
          className="mt-12 inline-block bg-black text-white px-8 py-4 rounded-md text-lg font-semibold shadow-md hover:bg-gray-800 transition-transform transform hover:scale-105"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
        >
          Решить вашу проблему
        </motion.a>
      </div>
    </section>
  );
}
