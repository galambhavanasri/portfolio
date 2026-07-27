"use client";

import { motion } from "framer-motion";
import { PROFILE } from "@/data/profileData";
import { GraduationCap, Code, Cpu, Lightbulb, Users, CheckCircle2 } from "lucide-react";

export function About() {
  const highlightPoints = [
    {
      icon: GraduationCap,
      title: "B.Tech Computer Science",
      desc: "Graduated with 7.5 CGPA from Sai Spurthi Institute of Technology.",
    },
    {
      icon: Code,
      title: "Java Full Stack Specialization",
      desc: "Robust experience building end-to-end applications using Spring Boot & React.",
    },
    {
      icon: Cpu,
      title: "Backend & Database Master",
      desc: "Proficient in Spring Data JPA, Hibernate, REST APIs, and MySQL query optimization.",
    },
    {
      icon: Lightbulb,
      title: "Problem Solver & Fast Learner",
      desc: "Passionate about mastering modern web frameworks and technical architectures.",
    },
  ];

  return (
    <section id="about" className="py-24 relative bg-slate-50/50 dark:bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold tracking-widest text-blue-600 dark:text-blue-400 uppercase">
            Get To Know Me
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            About <span className="text-gradient">Bhavana Sri</span>
          </h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mx-auto" />
        </div>

        {/* Top Grid: Bio Details & Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mb-16">
          
          {/* Left Main Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 glass-card rounded-3xl p-8 sm:p-10 flex flex-col justify-between"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    Passionate Java Full Stack Engineer
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Sai Spurthi Institute of Technology (2021 – 2025)
                  </p>
                </div>
              </div>

              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                {PROFILE.aboutDetailed}
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    <strong>Technical Proficiency:</strong> Java, Spring Boot, Spring MVC, Hibernate, React.js, JavaScript, and MySQL.
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    <strong>Core Strengths:</strong> Data Structures, Object-Oriented Programming, RESTful Web Services, and Responsive UI Design.
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    <strong>Soft Skills:</strong> Time Management, Team Collaboration, Effective Communication, and Adaptability.
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Contact Line */}
            <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-4 text-xs">
              <span className="text-slate-500 dark:text-slate-400">Location: <strong className="text-slate-800 dark:text-slate-200">India</strong></span>
              <span className="text-slate-500 dark:text-slate-400">Email: <strong className="text-blue-500">{PROFILE.email}</strong></span>
            </div>
          </motion.div>

          {/* Right Highlights Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4"
          >
            {highlightPoints.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="glass-card glass-card-hover rounded-2xl p-6 flex items-start gap-4 border-l-4 border-l-blue-500"
                >
                  <div className="p-3 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 text-white shrink-0 shadow-md">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </motion.div>

        </div>

        {/* Bottom Statistics Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {PROFILE.stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass-card rounded-2xl p-6 text-center border-t-2 border-t-blue-500/80 hover:border-t-purple-500 transition-colors"
            >
              <div className="text-2xl sm:text-3xl font-extrabold text-gradient mb-1">
                {stat.value}
              </div>
              <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
