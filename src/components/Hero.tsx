"use client";

import { motion } from "framer-motion";
import { Menu, X, Sparkles, Rocket, TrendingUp, BrainCircuit, Globe, Server, Search, Smartphone } from "lucide-react";
import { useState, useEffect } from "react";
import { useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

const navItems = [
  { name: "Кейсы", url: "/cases" },
  { name: "AI-решения", url: "/ai-solutions" },
  { name: "Разработка", url: "/development" },
  { name: "Маркетинг", url: "/marketing" },
  { name: "Команда UPLY", url: "/team" },
  { name: "Блог", url: "/blog" },
  { name: "Контакты", url: "/contacts" },
];

const services = [
  "AI-решения",
  "SaaS-продукты",
  "Современная веб-разработка",
  "Разработка мобильных приложений",
  "SEO и цифровой маркетинг",
  "Чат-боты и автоматизация",
  "Аналитика и Big Data",
  "Гарантированный рост бизнеса"
];

export default function Hero() {
  return (
    <section
      className="
        relative 
        bg-white 
        text-center 
        min-h-screen 
        flex 
        flex-col 
        justify-center 
        px-6 
        overflow-hidden 
        pt-24   /* Отступ сверху на мобильных */
        md:pt-32 /* Больше отступ на планшетах и выше */
      "
    >
      <div className="container mx-auto relative z-10">
        {/* Заголовок */}
        <h1 className="text-5xl md:text-7xl font-bold leading-tight text-black tracking-tight">
          Инновации с AI и Digital Growth<br />для лидеров рынка
        </h1>

        <p className="mt-6 text-lg md:text-xl text-gray-700 max-w-3xl mx-auto font-light">
          Превратите ваш бизнес в технологичного лидера с помощью AI, автоматизации
          и передовых цифровых решений.
        </p>

        {/* CTA-Кнопки с эффектами */}
        <div className="mt-8 flex justify-center space-x-4">
          <motion.a
            href="#"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 1 }}
            className="
              relative 
              bg-black 
              text-white 
              px-8 
              py-4 
              rounded-lg 
              shadow-lg 
              text-lg 
              font-medium 
              transition-all 
              overflow-hidden
            "
          >
            <span className="relative z-10">Получить аудит</span>
          </motion.a>
          <motion.a
            href="#"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="
              relative 
              bg-gray-200 
              text-black 
              px-8 
              py-4 
              rounded-lg 
              shadow-lg 
              text-lg 
              font-medium 
              transition-all 
              overflow-hidden
            "
          >
            <span className="relative z-10">Связаться</span>
          </motion.a>
        </div>
      </div>

      {/* Бесконечная прокрутка услуг */}
      <div className="relative mt-16 overflow-hidden w-full">
        <motion.div
          className="flex space-x-10 items-center text-black text-lg font-medium tracking-wide"
          animate={{ x: ["0%", "-100%"] }}
          transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
          style={{ display: "flex", whiteSpace: "nowrap" }}
        >
          {[...services, ...services].map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.1 }}
              className="
                px-6 
                py-3 
                bg-gray-200 
                rounded-lg 
                shadow-lg 
                border 
                border-gray-300 
                text-black 
                hover:bg-gray-300 
                transition-all 
                transform
              "
            >
              {service}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
