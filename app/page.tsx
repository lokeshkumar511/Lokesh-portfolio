'use client'

import { motion } from "framer-motion";


export default function Portfolio() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Tailwind CSS",
    "Python",
    "UI/UX",
    "GitHub",
  ];

  const projects = [
    {
      title: "Personal Portfolio",
      desc: "A modern responsive portfolio website designed with clean UI and smooth user experience.",
    },
    {
      title: "UI Design Concepts",
      desc: "Creative landing page and interface concepts built for learning and improving frontend skills.",
    },
  ];

  const learning = [
    "Frontend Development",
    "React & Modern UI",
    "Creative Web Design",
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans overflow-hidden">
      <div className="fixed inset-0 -z-10 opacity-20">
        <div className="absolute top-0 left-0 w-72 h-72 bg-purple-500 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-500 rounded-full blur-3xl" />
      </div>

      <section className="flex flex-col items-center justify-center text-center h-screen px-6 bg-gradient-to-b from-zinc-900 to-black relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="absolute top-10 right-10 text-purple-400 animate-pulse"
        >
          ✨
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent"
        >
          Lokesh Kumar N
        </motion.h1>

        <p className="text-xl md:text-2xl text-zinc-400 mb-6">
          Web Developer • Creative Designer • Tech Enthusiast
        </p>

        <p className="max-w-2xl text-zinc-500 leading-relaxed">
          Passionate about building modern, responsive, and user-friendly
          websites with smooth UI and clean design.
        </p>

        <div className="flex gap-4 mt-8 flex-wrap justify-center">
          <a
            href="#projects"
            className="px-6 py-3 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition"
          >
            Explore Projects
          </a>

          <a
            href="#contact"
            className="px-6 py-3 rounded-2xl border border-zinc-700 hover:bg-zinc-900 transition"
          >
            Contact Me
          </a>
        </div>
      </section>

      <section className="py-24 px-6 md:px-20">
        <h2 className="text-4xl font-bold mb-8">About Me</h2>

        <div className="bg-zinc-900/80 backdrop-blur-sm rounded-3xl p-8 border border-zinc-800 shadow-2xl">
          <p className="text-zinc-400 leading-8 text-lg">
            I am Lokesh Kumar N, a passionate beginner developer who is patiently learning and improving skills every day while creating modern websites and digital experiences.
          </p>
        </div>
      </section>

      <section className="py-24 px-6 md:px-20 bg-zinc-950">
        <h2 className="text-4xl font-bold mb-10">Skills</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((skill) => (
            <div
              key={skill}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 text-center hover:-translate-y-2 transition duration-300"
            >
              <h3 className="text-lg font-semibold">{skill}</h3>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="py-24 px-6 md:px-20">
        <h2 className="text-4xl font-bold mb-10">Projects</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-zinc-900/80 backdrop-blur-sm border border-zinc-800 rounded-3xl p-8 hover:scale-[1.04] hover:shadow-purple-500/20 hover:shadow-2xl transition duration-300"
            >
              <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
              <p className="text-zinc-400 leading-7">{project.desc}</p>

              <button className="mt-6 px-5 py-2 rounded-xl bg-white text-black font-medium hover:scale-105 transition">
                View Details
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 px-6 md:px-20 bg-zinc-950">
        <h2 className="text-4xl font-bold mb-8">Currently Learning</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {learning.map((item) => (
            <div
              key={item}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 hover:-translate-y-2 transition"
            >
              <h3 className="text-xl font-semibold mb-2">{item}</h3>
              <p className="text-zinc-400">
                Continuously learning and building projects to improve skills.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="py-24 px-6 md:px-20 bg-zinc-950">
        <h2 className="text-4xl font-bold mb-8">Contact</h2>

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 max-w-2xl">
          <p className="text-zinc-400 mb-4">
            Interested in working together or building something amazing?
          </p>

          <div className="space-y-4 text-lg">
            <div className="flex items-center gap-3">
              📧
              <p>devlokesh511@gmail.com</p>
            </div>

            <div className="flex items-center gap-3">
              💻
              <p>github.com/lokeshkumar511</p>
            </div>

            <div className="flex items-center gap-3">
              📸
              <p>@_vinsmoke.___</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-8 text-center border-t border-zinc-800 text-zinc-500">
        Built with passion by Lokesh Kumar N ✨
      </footer>
    </div>
  );
}
