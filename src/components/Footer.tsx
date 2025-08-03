import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-12">
      <div className="container mx-auto px-6 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Лого и контакты */}
          <div>
            <h2 className="text-2xl font-bold">// UPLY</h2>
            <p className="mt-2 text-gray-400">
              Digital-студия полного цикла: AI, разработка, дизайн, маркетинг.
            </p>
            <div className="mt-4 space-y-2">
              <p className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-gray-400" /> +7 (727) 345-67-89
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-gray-400" /> hello@uply.kz
              </p>
            </div>
          </div>

          {/* Разработка */}
          <div>
            <h3 className="text-lg font-semibold text-gray-300">Разработка</h3>
            <ul className="mt-2 space-y-1">
              {["Мобильная разработка", "Веб-разработка", "Приложения для бизнеса", "Разработка MVP", "Техническая поддержка"].map((item) => (
                <li
                  key={item}
                  className="relative text-gray-400 transition-all duration-500 ease-in-out overflow-hidden before:absolute before:top-0 before:left-0 before:w-full before:h-full before:bg-white before:scale-x-0 before:origin-right before:transition-transform before:duration-500 hover:text-black hover:before:scale-x-100 hover:before:origin-left hover:before:opacity-90"
                >
                  <span className="relative z-10 px-3 py-1">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Дизайн */}
          <div>
            <h3 className="text-lg font-semibold text-gray-300">Дизайн</h3>
            <ul className="mt-2 space-y-1">
              {["UI/UX дизайн", "Дизайн приложений", "Редизайн сайтов", "Дизайн аудит", "Веб-дизайн"].map((item) => (
                <li
                  key={item}
                  className="relative text-gray-400 transition-all duration-500 ease-in-out overflow-hidden before:absolute before:top-0 before:left-0 before:w-full before:h-full before:bg-white before:scale-x-0 before:origin-right before:transition-transform before:duration-500 hover:text-black hover:before:scale-x-100 hover:before:origin-left hover:before:opacity-90"
                >
                  <span className="relative z-10 px-3 py-1">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Индустрии */}
          <div>
            <h3 className="text-lg font-semibold text-gray-300">Индустрии</h3>
            <ul className="mt-2 space-y-1">
              {["IOT", "Smart TV", "ERP", "Медицина", "CRM"].map((item) => (
                <li
                  key={item}
                  className="relative text-gray-400 transition-all duration-500 ease-in-out overflow-hidden before:absolute before:top-0 before:left-0 before:w-full before:h-full before:bg-white before:scale-x-0 before:origin-right before:transition-transform before:duration-500 hover:text-black hover:before:scale-x-100 hover:before:origin-left hover:before:opacity-90"
                >
                  <span className="relative z-10 px-3 py-1">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Офис */}
        <div className="mt-12">
          <h3 className="text-lg font-semibold text-gray-300">Офис</h3>
          <ul className="mt-2 space-y-3">
            <li className="flex items-start gap-2">
              <MapPin className="w-5 h-5 text-gray-400" />
              <div>
                <p className="font-semibold">Алматы, Казахстан</p>
                <p className="text-gray-400 text-sm">ул. Толе Би 99, офис 15</p>
              </div>
            </li>
          </ul>
        </div>

        {/* Политика конфиденциальности и копирайт */}
        <div className="mt-12 border-t border-gray-700 pt-6 flex flex-col md:flex-row justify-between text-gray-400 text-sm">
          <p>© 2025 // Uply. Все права защищены.</p>
          <a
            href="#"
            className="relative text-gray-400 transition-all duration-500 ease-in-out overflow-hidden before:absolute before:top-0 before:left-0 before:w-full before:h-full before:bg-white before:scale-x-0 before:origin-right before:transition-transform before:duration-500 hover:text-black hover:before:scale-x-100 hover:before:origin-left hover:before:opacity-90"
          >
            <span className="relative z-10 px-3 py-1">Политика конфиденциальности</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
