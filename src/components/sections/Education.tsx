"use client";

import { motion } from "framer-motion";
import { EDUCATION } from "@/data/profileData";
import { GraduationCap, Award, BookOpen, Calendar, MapPin, CheckCircle2 } from "lucide-react";

export function Education() {
  return (
    <section id="education" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold tracking-widest text-blue-600 dark:text-blue-400 uppercase">
            Academic Background
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Education & <span className="text-gradient">Qualifications</span>
          </h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mx-auto" />
          <p className="text-sm text-slate-600 dark:text-slate-400">
            My academic journey and educational distinctions in Computer Science and Engineering.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Vertical Line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 via-purple-600 to-cyan-500 -translate-x-1/2 hidden sm:block" />

          <div className="space-y-12">
            {EDUCATION.map((edu, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className={`relative flex flex-col sm:flex-row items-center ${
                    isEven ? "sm:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Center Node Icon */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 z-10 hidden sm:flex w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 text-white items-center justify-center shadow-lg shadow-blue-500/30 ring-4 ring-white dark:ring-slate-950">
                    <GraduationCap className="w-5 h-5" />
                  </div>

                  {/* Content Card */}
                  <div className="w-full sm:w-[calc(50%-2.5rem)]">
                    <div className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800/80 relative overflow-hidden group">
                      
                      {/* Top Score Badge */}
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-3 py-1 rounded-full border border-blue-200 dark:border-blue-800">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{edu.duration}</span>
                        </span>

                        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
                          <Award className="w-3.5 h-3.5" />
                          <span>{edu.scoreLabel}: {edu.scoreValue}</span>
                        </span>
                      </div>

                      <h3 className="text-xl font-extrabold text-slate-900 dark:text-white group-hover:text-blue-500 transition-colors">
                        {edu.degree}
                      </h3>
                      <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 mt-0.5">
                        {edu.field}
                      </p>

                      <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mt-2 mb-4">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        <span>{edu.institution} {edu.location ? `• ${edu.location}` : ""}</span>
                      </div>

                      {/* Highlights */}
                      <div className="space-y-2 pt-3 border-t border-slate-200/60 dark:border-slate-800/60">
                        {edu.highlights.map((point, pIdx) => (
                          <div key={pIdx} className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300">
                            <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                            <span className="leading-relaxed">{point}</span>
                          </div>
                        ))}
                      </div>

                    </div>
                  </div>

                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
