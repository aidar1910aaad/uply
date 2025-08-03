"use client";

import { useState, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { Menu, X } from "lucide-react";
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

export default function Hero() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const controls = useAnimation();
  const { ref, inView } = useInView({ threshold: 0.2 });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  return (
    <div className="relative bg-white flex flex-col">
      {/* 🛠 Header */}
      <header className="bg-white shadow-md fixed top-0 left-0 w-full z-50 h-20 flex items-center">
        <div className="container mx-auto flex items-center justify-between px-6">
          {/* Логотип */}
          <div className="text-3xl font-bold text-black flex items-center">// UPLY</div>

          {/* Десктоп Меню */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map(({ name, url }) => (
              <a
                key={name}
                href={url}
                className="relative text-gray-700 transition-all duration-500 ease-in-out overflow-hidden before:absolute before:top-0 before:left-0 before:w-full before:h-full before:bg-black before:scale-x-0 before:origin-right before:transition-transform before:duration-500 hover:text-white hover:before:scale-x-100 hover:before:origin-left hover:before:opacity-90"
              >
                <span className="relative z-10 px-3 py-4 text-lg font-thin">{name}</span>
              </a>
            ))}
            <a
              href="/audit"
              className="relative bg-[#6155a9] text-white px-6 py-3 shadow-md text-lg font-normal overflow-hidden transition-all duration-500 ease-in-out before:absolute before:top-0 before:left-0 before:w-full before:h-full before:bg-black before:scale-y-0 before:origin-bottom before:transition-transform before:duration-500 hover:before:scale-y-100 hover:before:origin-top hover:shadow-2xl hover:scale-110 hover:before:opacity-90"
            >
              <span className="relative z-10">Получить аудит</span>
            </a>
          </nav>

          {/* Кнопка гамбургер-меню для мобилки */}
          <button
            className="md:hidden text-gray-700 flex items-center"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={30} /> : <Menu size={30} />}
          </button>
        </div>
      </header>

      {/* Мобильное меню */}
      <motion.div
        className={`fixed top-0 left-0 w-full h-screen bg-black text-white flex flex-col items-center justify-center space-y-8 z-40 ${
          isOpen ? "block" : "hidden"
        }`}
        initial={{ opacity: 0 }}
        animate={isOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
        transition={{ duration: 0.4 }}
      >
        <button
          className="absolute top-6 right-6 text-white"
          onClick={() => setIsOpen(false)}
        >
          <X size={40} />
        </button>

        {navItems.map(({ name, url }) => (
          <motion.a
            key={name}
            href={url}
            className="text-2xl relative group"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.3 }}
          >
            <span className="relative z-10">{name}</span>
            <span className="absolute left-0 bottom-0 w-full h-0.5 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
          </motion.a>
        ))}

        <a
          href="/audit"
          className="bg-white text-black px-8 py-4 text-lg font-semibold shadow-lg transition-transform transform hover:scale-110"
        >
          Получить аудит
        </a>
      </motion.div>
    </div>
  );
}
