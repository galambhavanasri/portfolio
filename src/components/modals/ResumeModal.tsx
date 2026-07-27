"use client";

import { motion, AnimatePresence } from "framer-motion";
import { PROFILE, EDUCATION, SKILLS, PROJECTS, CERTIFICATIONS } from "@/data/profileData";
import { X, Download, FileText, Mail, Phone, MapPin, Github, Linkedin, CheckCircle2 } from "lucide-react";
import confetti from "canvas-confetti";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  if (!isOpen) return null;

  const handleDownload = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });
    // Create a plain text / printable resume file download dynamically
    const resumeText = `
GALAM BHAVANA SRI
Java Full Stack Developer
Mobile: ${PROFILE.phone} | Email: ${PROFILE.email}
LinkedIn: ${PROFILE.linkedin} | GitHub: ${PROFILE.github}

PROFESSIONAL SUMMARY
${PROFILE.aboutDetailed}

EDUCATION
${EDUCATION.map(e => `${e.degree} (${e.field})\n${e.institution} | ${e.duration} | ${e.scoreLabel}: ${e.scoreValue}`).join("\n\n")}

TECHNICAL SKILLS
Languages: Java, Python, JavaScript, SQL, HTML, CSS
Frameworks: Spring Boot, Spring MVC, Hibernate, React.js
Databases: MySQL
Tools & Platforms: Git, GitHub, Maven, VS Code, Eclipse/STS, Postman

PROJECTS
${PROJECTS.map(p => `${p.title}\nTech Stack: ${p.techStack.join(", ")}\n${p.description}`).join("\n\n")}

CERTIFICATIONS
${CERTIFICATIONS.map(c => `- ${c.title} (${c.issuer})`).join("\n")}
    `;

    const blob = new Blob([resumeText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Bhavana_Sri_Galam_Resume.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-10 my-8 shadow-2xl border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 max-h-[90vh] overflow-y-auto"
        >
          {/* Header Action Controls */}
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4 mb-6">
            <div className="flex items-center gap-2">
              <FileText className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Curriculum Vitae Preview
              </h2>
            </div>
            
            <div className="flex items-center gap-3">
              <button
                onClick={handleDownload}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-semibold shadow-md hover:scale-105 transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </button>
              <button
                onClick={onClose}
                className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Printable Resume Body */}
          <div className="space-y-8 text-sm">
            {/* Header / Name */}
            <div className="text-center pb-6 border-b border-slate-200 dark:border-slate-800">
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                GALAM BHAVANA SRI
              </h1>
              <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 mt-1">
                Java Full Stack Developer
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-600 dark:text-slate-400 mt-3">
                <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-blue-500" /> {PROFILE.phone}</span>
                <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-blue-500" /> {PROFILE.email}</span>
                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-blue-500" /> {PROFILE.location}</span>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-blue-500"><Linkedin className="w-3.5 h-3.5 text-blue-500" /> LinkedIn</a>
                <a href={PROFILE.github} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-blue-500"><Github className="w-3.5 h-3.5 text-blue-500" /> GitHub</a>
              </div>
            </div>

            {/* Summary */}
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-blue-600 dark:text-blue-400 border-b border-blue-500/30 pb-1 mb-2">
                Professional Summary
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {PROFILE.aboutDetailed}
              </p>
            </div>

            {/* Education */}
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-blue-600 dark:text-blue-400 border-b border-blue-500/30 pb-1 mb-3">
                Education
              </h3>
              <div className="space-y-3">
                {EDUCATION.map((edu, i) => (
                  <div key={i} className="flex justify-between items-start text-xs">
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white">{edu.degree} ({edu.field})</h4>
                      <p className="text-slate-500 dark:text-slate-400">{edu.institution}</p>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-blue-600 dark:text-blue-400">{edu.scoreLabel}: {edu.scoreValue}</span>
                      <p className="text-slate-400">{edu.duration}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Skills */}
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-blue-600 dark:text-blue-400 border-b border-blue-500/30 pb-1 mb-3">
                Technical Skills
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div><strong>Programming Languages:</strong> Java, Python, JavaScript, SQL, HTML, CSS</div>
                <div><strong>Frameworks:</strong> Spring Boot, Spring MVC, Hibernate, React.js</div>
                <div><strong>Databases:</strong> MySQL</div>
                <div><strong>Tools & Platforms:</strong> Git, GitHub, Maven, Eclipse/STS, VS Code, Postman</div>
              </div>
            </div>

            {/* Projects */}
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-blue-600 dark:text-blue-400 border-b border-blue-500/30 pb-1 mb-3">
                Projects
              </h3>
              <div className="space-y-4 text-xs">
                {PROJECTS.map((p, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex justify-between font-bold text-slate-900 dark:text-white">
                      <span>{p.title}</span>
                      <span className="text-blue-500 font-mono">{p.techStack.join(", ")}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300">{p.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-blue-600 dark:text-blue-400 border-b border-blue-500/30 pb-1 mb-3">
                Certifications & Activities
              </h3>
              <div className="space-y-1.5 text-xs">
                {CERTIFICATIONS.map((c, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    <span>{c.title} ({c.issuer})</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
