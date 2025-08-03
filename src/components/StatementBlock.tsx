"use client";

import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";

export default function StatementBlock() {
  const controls = useAnimation();
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.3 });

  useEffect(() => {
    if (inView) {
      controls.start("hovered");
    } else {
      controls.start("initial");
    }
  }, [controls, inView]);

  return (
    <section ref={ref} className="py-16 md:py-32 bg-white text-black text-center">
      <div className="container mx-auto max-w-5xl px-4">
        {/* Основной заголовок с эффектом появления и hover-эффектом при скролле */}
        <motion.h1
          className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight relative inline-block transition-all duration-500 ease-in-out"
          initial="initial"
          animate={controls}
          variants={{
            initial: { opacity: 0.5, y: 50, scale: 0.9, boxShadow: "0px 0px 0px rgba(0,0,0,0)" },
            hovered: { opacity: 1, y: 0, scale: 1, boxShadow: "10px 10px 0px rgba(0,0,0,1)", transition: { duration: 0.8 } },
          }}
        >
          Мы не просто делаем сайты.  
          <br />  
          <motion.span
            className="text-gray-700"
            initial="initial"
            animate={controls}
            variants={{
              initial: { color: "#777" },
              hovered: { color: "#000", transition: { duration: 0.6 } },
            }}
          >
            Мы создаем digital-продукты нового поколения.
          </motion.span>
        </motion.h1>

        {/* Подзаголовок с плавным появлением */}
        <motion.p
          className="mt-6 text-base md:text-lg text-gray-600 max-w-3xl mx-auto font-light"
          initial="initial"
          animate={controls}
          variants={{
            initial: { opacity: 0.5, y: 20 },
            hovered: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.2 } },
          }}
        >
          UPLY – digital-студия полного цикла. Мы разрабатываем <strong>AI-решения, SaaS-продукты</strong>,  
          кастомные веб-приложения и автоматизируем бизнес-процессы.  
          Никаких шаблонов – только технологии, которые двигают ваш бизнес вперед.
        </motion.p>

        {/* Список направлений с эффектом проявления */}
        <motion.div
          className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-gray-700 text-base md:text-lg font-semibold"
          initial="initial"
          animate={controls}
          variants={{
            initial: { opacity: 0.5, y: 20 },
            hovered: { opacity: 1, y: 0, transition: { staggerChildren: 0.1, duration: 0.6 } },
          }}
        >
          {[
            "⚡ AI & автоматизация",
            "💡 SaaS-продукты",
            "📱 Web & Mobile",
            "🚀 Growth-хаки",
            "🎨 UX/UI дизайн",
            "🔍 Data & аналитика",
          ].map((item, index) => (
            <motion.span
              key={index}
              className="block"
              variants={{
                initial: { opacity: 0.3, y: 10 },
                hovered: { opacity: 1, y: 0, transition: { duration: 0.4 } },
              }}
            >
              {item}
            </motion.span>
          ))}
        </motion.div>

        {/* Кнопка CTA с анимацией появления */}
        <motion.a
          href="#"
          className="mt-10 inline-block bg-black text-white px-6 md:px-8 py-3 md:py-4 rounded-lg text-base md:text-lg font-semibold shadow-md border-2 border-black"
          initial="initial"
          animate={controls}
          variants={{
            initial: { scale: 0.9, opacity: 0.5 },
            hovered: { scale: 1, opacity: 1, transition: { duration: 0.6, delay: 0.5 } },
          }}
          whileHover={{ scale: 1.05 }}
        >
          Обсудить проект
        </motion.a>
      </div>
    </section>
  );
}
