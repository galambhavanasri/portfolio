"use client";

import { motion } from "framer-motion";
import { CERTIFICATIONS } from "@/data/profileData";
import { Award, ShieldCheck, Code, CheckCircle, ExternalLink } from "lucide-react";

const ICON_MAP: Record<string, any> = {
  Award,
  ShieldCheck,
  Code,
};

export function Certifications() {
  return (
    <section id="certifications" className="py-24 relative bg-slate-50/50 dark:bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold tracking-widest text-blue-600 dark:text-blue-400 uppercase">
            Professional Credentials
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Certifications & <span className="text-gradient">Badges</span>
          </h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mx-auto" />
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Verified certifications demonstrating expertise in Java, Python, and Cybersecurity concepts.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CERTIFICATIONS.map((cert, index) => {
            const IconComponent = ICON_MAP[cert.icon] || Award;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.15 }}
                className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8 flex flex-col justify-between border border-slate-200/80 dark:border-slate-800/80 relative overflow-hidden group"
              >
                {/* Glow Overlay */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-purple-500/20 transition-all" />

                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="p-4 rounded-2xl bg-gradient-to-tr from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/25 group-hover:scale-110 transition-transform">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>Verified</span>
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug group-hover:text-blue-500 transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 mt-2">
                    Issued by {cert.issuer}
                  </p>

                  {/* Skills Covered */}
                  <div className="mt-6 pt-4 border-t border-slate-200/60 dark:border-slate-800/60">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                      Key Competencies
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {cert.skills.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/50 dark:border-slate-700/50"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer badge note */}
                <div className="mt-6 pt-4 text-xs font-mono text-slate-400 dark:text-slate-500 flex items-center justify-between">
                  <span>Official Certificate</span>
                  <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
