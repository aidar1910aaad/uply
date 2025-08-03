"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";

export default function ContactUs() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Сообщение отправлено! Мы свяжемся с вами.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="py-20 bg-white text-black">
      <div className="container mx-auto max-w-6xl">
        {/* Заголовок */}
        <motion.h2
          className="text-5xl font-bold text-center"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Свяжитесь с <span className="text-gray-600">нами</span>
        </motion.h2>
        <p className="mt-4 text-lg text-gray-600 text-center max-w-2xl mx-auto">
          Заполните форму, и мы ответим вам в ближайшее время.
        </p>

        {/* Контейнер */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Левая часть - Форма */}
          <motion.form
            className="bg-white p-8 rounded-xl shadow-lg border border-gray-300 flex flex-col space-y-4 hover:shadow-xl transition-all"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
          >
            <input
              type="text"
              name="name"
              placeholder="Ваше имя"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-white border border-gray-400 rounded-lg text-black focus:ring-2 focus:ring-gray-500 transition-all"
            />
            <input
              type="email"
              name="email"
              placeholder="Ваш email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-white border border-gray-400 rounded-lg text-black focus:ring-2 focus:ring-gray-500 transition-all"
            />
            <textarea
              name="message"
              rows={4}
              placeholder="Ваше сообщение"
              value={formData.message}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-white border border-gray-400 rounded-lg text-black focus:ring-2 focus:ring-gray-500 transition-all"
            ></textarea>
            <button
              type="submit"
              className="relative bg-black text-white px-6 py-3 rounded-lg text-lg font-semibold shadow-md transition-all overflow-hidden group border border-black"
            >
              <span className="absolute inset-0 bg-white scale-x-0 origin-left transition-transform duration-500 ease-in-out group-hover:scale-x-100"></span>
              <span className="relative z-10 flex items-center gap-2 group-hover:text-black">
                <Send className="w-5 h-5" /> Отправить
              </span>
            </button>
          </motion.form>

          {/* Правая часть - Карта и контакты */}
          <motion.div
            className="flex flex-col space-y-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {/* Карта (Google Maps Light Mode) */}
            <div className="relative w-full overflow-hidden rounded-xl shadow-lg border border-gray-300">
  {/* Задаем пропорции (16:9 = 56.25%) */}
  <div className="pb-[56.25%]" />

  <iframe
          title="Google Map"
          width="100%"
          height="100%"
          frameBorder="0"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          src={`https://www.google.com/maps/embed/v1/place?key=YOUR_GOOGLE_MAPS_API_KEY&q=Almaty,Kazakhstan`}
        ></iframe>
</div>



            {/* Контактная информация */}
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-300 hover:shadow-xl transition-all">
              <div className="flex items-center gap-3">
                <MapPin className="w-6 h-6 text-black hover:text-gray-500 transition" />
                <p className="text-lg text-black">Алматы, Казахстан</p>
              </div>
              <div className="flex items-center gap-3 mt-4">
                <Phone className="w-6 h-6 text-black hover:text-gray-500 transition" />
                <p className="text-lg text-black">+7 (777) 123-45-67</p>
              </div>
              <div className="flex items-center gap-3 mt-4">
                <Mail className="w-6 h-6 text-black hover:text-gray-500 transition" />
                <p className="text-lg text-black">hello@uply.kz</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
