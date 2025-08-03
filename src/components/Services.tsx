"use client";

import { motion } from "framer-motion";

const services = [
  {
    category: "AI и Автоматизация",
    items: ["AI-аналитика", "Автоматизированные системы", "Чат-боты и AI-помощники", "Рекомендательные алгоритмы", "Персонализированные AI-решения"],
  },
  {
    category: "Разработка SaaS-продуктов",
    items: ["Проектирование SaaS", "Разработка MVP", "Архитектура облачных решений", "Поддержка и масштабирование", "No-Code и Low-Code решения"],
  },
  {
    category: "Web и Mobile Разработка",
    items: [
      "Разработка веб-приложений",
      "Мобильная разработка",
      "E-commerce решения",
      "Дизайн и UX/UI интерфейсы",
      "Разработка корпоративных порталов",
      "Web 3.0 и блокчейн-разработка",
    ],
  },
  {
    category: "Маркетинг и Growth Hacking",
    items: [
      "SEO-продвижение",
      "Performance-маркетинг",
      "Контент-маркетинг и копирайтинг",
      "SMM и таргетированная реклама",
      "Email и мессенджер-маркетинг",
    ],
  },
  {
    category: "Кибербезопасность и Защита Данных",
    items: [
      "Пентесты и аудит безопасности",
      "Защита данных и GDPR-сертификация",
      "Облачная безопасность",
      "Защита от DDoS атак и угроз",
    ],
  },
  {
    category: "VR/AR и 3D Технологии",
    items: [
      "Разработка VR-приложений",
      "Дополненная реальность для бизнеса",
      "3D-визуализация продуктов",
      "Интерактивные веб-опыт AR/VR",
    ],
  },
];

export default function Services() {
  return (
    <section className="relative bg-white text-center min-h-screen flex flex-col justify-center px-6 pb-12 pt-24 md:pt-32 overflow-hidden">
      <div className="container mx-auto max-w-6xl relative z-10 flex flex-col flex-grow">
        {/* Заголовок */}
        <motion.h2
          className="text-4xl md:text-6xl font-bold text-black tracking-tight"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Наши <span className="text-gray-600">услуги</span>
        </motion.h2>
        <p className="mt-4 text-lg md:text-xl text-gray-700 max-w-2xl mx-auto font-light">
          Мы создаем передовые AI-решения и цифровые продукты для бизнеса.
        </p>

        {/* Основной блок с категориями */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((section, index) => (
            <motion.div
              key={index}
              className="relative bg-gray-100 p-6 md:p-8 rounded-xl shadow-md border border-gray-300 transition-all transform hover:scale-105"
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl md:text-3xl font-semibold text-black">{section.category}</h3>
              <div className="mt-4 flex flex-wrap gap-3">
                {section.items.map((item, i) => (
                  <motion.span
                    key={i}
                    className="bg-gray-200 text-black text-sm font-medium px-4 md:px-5 py-2 md:py-3 rounded-full shadow-md hover:bg-gray-300 transition"
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA-кнопка */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <a
            href="#"
            className="bg-black text-white px-8 md:px-10 py-4 md:py-5 rounded-lg text-lg font-semibold shadow-lg hover:bg-gray-800 transition-transform transform hover:scale-105"
          >
            Узнать стоимость разработки
          </a>
        </motion.div>
      </div>
    </section>
  );
}
