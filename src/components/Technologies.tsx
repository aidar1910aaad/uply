"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const technologies = [
  { name: "React", src: "/images/react.svg" },
  { name: "Next.js", src: "/images/nextjs.svg" },
  { name: "Node.js", src: "/images/nodejs.svg" },
  { name: "JavaScript", src: "/images/javascript.svg" },
  { name: "TypeScript", src: "/images/typescript.svg" },
  { name: "MongoDB", src: "/images/mongodb.svg" },
  { name: "PostgreSQL", src: "/images/postgresql.svg" },
  { name: "Firebase", src: "/images/firebase.svg" },
  { name: "Docker", src: "/images/docker.svg" },
  { name: "Kubernetes", src: "/images/kubernetes.svg" },
  { name: "GraphQL", src: "/images/graphql.svg" },
  { name: "Redis", src: "/images/redis.svg" },
];

export default function Technologies() {
  return (
    <section className="py-20 bg-white text-center">
      <div className="container mx-auto max-w-6xl">
        {/* Заголовок */}
        <motion.h2
          className="text-5xl font-bold text-black"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Технологии, <span className="text-gray-600">с которыми мы работаем</span>
        </motion.h2>
        <p className="mt-4 text-lg text-gray-700 max-w-2xl mx-auto">
          Мы используем передовые технологии для создания мощных и масштабируемых решений.
        </p>

        {/* Грид с технологиями */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              className="bg-gray-100 p-6 rounded-xl shadow-md border border-gray-300 flex flex-col items-center justify-center transition-transform transform hover:scale-105"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Image src={tech.src} alt={tech.name} width={60} height={60} className="mb-4" />
              <h3 className="text-lg font-medium text-black">{tech.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}