import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Github, Instagram, Mail, Linkedin } from 'lucide-react';
import SEOHead from '../seo/SEOHead';
import {
  profilePageSchema,
  breadcrumbSchema,
  SITE_URL,
  AUTHOR_EMAIL,
  AUTHOR_INSTAGRAM,
  AUTHOR_LINKEDIN,
  AUTHOR_GITHUB,
  AUTHOR_ABOUTME,
  AUTHOR_PORTFOLIO,
} from '../seo/schemas';

const SKILLS = [
  { icon: '⚛️', label: 'React & TypeScript', desc: 'Production-grade UI engineering' },
  { icon: '🐍', label: 'Python & FastAPI', desc: 'High-throughput async backends' },
  { icon: '🤖', label: 'AI/ML Systems', desc: 'LLMs, RAG, and inference pipelines' },
  { icon: '🗄️', label: 'Databases', desc: 'PostgreSQL, MongoDB, Supabase' },
  { icon: '📱', label: 'PWA Engineering', desc: 'Offline-first, installable web apps' },
  { icon: '🔒', label: 'Security Systems', desc: 'Threat detection and URL analysis' },
];



const About: React.FC = () => (
  <main className="pt-24 pb-20 min-h-screen">
    <SEOHead
      title="Mohamed Mydeen Shahabudeen M – Biography, Education & Software Developer"
      description="Discover Mohamed Mydeen Shahabudeen M (Mohamed Mydeen / Ukasha), a Software Developer, Full Stack Developer, and B.Tech Computer Science and Business Systems student at Francis Xavier Engineering College (expected graduation: 2027)."
      canonical={`${SITE_URL}/about`}
      ogType="profile"
      ogImageAlt="Mohamed Mydeen Shahabudeen M — Software Developer and Full Stack Developer"
      schema={[
        profilePageSchema(
          'about',
          'Mohamed Mydeen Shahabudeen M – Biography, Education & Software Developer',
          'Official biography, academic background, technical skills, projects, and achievements of Mohamed Mydeen Shahabudeen M (Mohamed Mydeen).',
        ),
        breadcrumbSchema([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'About', url: `${SITE_URL}/about` },
        ]),
      ]}
      keywords="Mohamed Mydeen, Mohamed Mydeen Shahabudeen, Mohamed Mydeen Shahabudeen M, Mohamed Ukasha, Software Developer, Full Stack Developer, Aspiring AI Engineer, Computer Science and Business Systems, Francis Xavier Engineering College, FXEC, Tirunelveli, Mydeen AI"
    />
    <div className="max-w-4xl mx-auto px-4 sm:px-6">

      {/* Header */}
      <motion.div
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="mb-16"
      >
        <div className="flex flex-col sm:flex-row gap-8 items-start">
          {/* Avatar */}
          <div className="relative flex-shrink-0">
            <div className="w-24 h-24 rounded-3xl overflow-hidden border border-slate-200/60 dark:border-white/10 shadow-xl shadow-indigo-200/20 dark:shadow-black/40 bg-slate-50 dark:bg-ink-900">
              <img src="/my-photo.png" alt="Mohamed Mydeen Shahabudeen M — Software Developer" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-lg bg-emerald-400 border-2 border-white dark:border-ink-950 shadow-sm flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
            </div>
          </div>

          <div>
            <p className="text-[11px] font-bold text-indigo-500 uppercase tracking-widest mb-2">Official Biography</p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-slate-900 dark:text-white tracking-tight mb-3">
              Mohamed Mydeen<br />Shahabudeen M
            </h1>
            <p className="text-[15px] text-indigo-600 dark:text-indigo-400 font-semibold mb-1.5">
              Software Developer · Full Stack Developer · Aspiring AI Engineer
            </p>
            <p className="text-[13px] text-slate-500 dark:text-slate-400 mb-4">
              Preferred display name: <strong className="text-slate-700 dark:text-slate-300">Mohamed Mydeen (Ukasha)</strong> · B.Tech CSBS Student, Francis Xavier Engineering College (Expected Graduation: 2027)
            </p>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={AUTHOR_PORTFOLIO}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-indigo-600 text-white text-[12px] font-semibold hover:bg-indigo-700 transition-colors"
              >
                Portfolio <ArrowUpRight size={12} />
              </a>
              <a
                href={AUTHOR_GITHUB}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[12px] font-semibold hover:bg-slate-700 dark:hover:bg-slate-100 transition-colors"
              >
                <Github size={13} /> GitHub
              </a>
              <a
                href={AUTHOR_LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-sky-200 dark:border-sky-500/20 text-sky-600 dark:text-sky-400 bg-sky-50/50 dark:bg-sky-950/20 text-[12px] font-semibold hover:bg-sky-100/60 dark:hover:bg-sky-950/40 transition-colors"
              >
                <Linkedin size={13} /> LinkedIn
              </a>
              <a
                href={AUTHOR_INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-pink-200 dark:border-pink-500/20 text-pink-600 dark:text-pink-400 bg-pink-50/50 dark:bg-pink-950/20 text-[12px] font-semibold hover:bg-pink-100/60 dark:hover:bg-pink-950/40 transition-colors"
              >
                <Instagram size={13} /> Instagram
              </a>
              <a
                href={`mailto:${AUTHOR_EMAIL}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-indigo-200 dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-400 bg-indigo-50/50 dark:bg-indigo-950/20 text-[12px] font-semibold hover:bg-indigo-100/60 dark:hover:bg-indigo-950/40 transition-colors"
              >
                <Mail size={13} /> Email
              </a>
              <a
                href="https://mydeenai.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-white/20 text-slate-700 dark:text-slate-300 text-[12px] font-semibold hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
              >
                Mydeen AI <ArrowUpRight size={12} />
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Who is Mohamed Mydeen? */}
      <motion.section
        initial={false}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-14"
      >
        <h2 className="font-display font-bold text-2xl text-slate-900 dark:text-white mb-4 tracking-tight">Who is Mohamed Mydeen?</h2>
        <div className="space-y-4 text-[15px] text-slate-600 dark:text-slate-400 leading-[1.85]">
          <p>
            <strong className="text-slate-900 dark:text-white font-semibold">Mohamed Mydeen Shahabudeen M</strong> (preferred display name: <strong className="text-slate-900 dark:text-white font-semibold">Mohamed Mydeen (Ukasha)</strong>) is a Software Developer, Full Stack Developer, and aspiring AI Engineer. He is a B.Tech Computer Science and Business Systems (CSBS) student at Francis Xavier Engineering College, with expected graduation in 2027.
          </p>
          <p>
            He builds web applications, AI-powered tools, and backend systems, and publishes technical engineering articles on <Link to="/" className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline">Mydeen Dev</Link> alongside his <a href={AUTHOR_PORTFOLIO} target="_blank" rel="noopener noreferrer" className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline">official portfolio</a>.
          </p>
        </div>
      </motion.section>

      {/* Personal Background & Early Life */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-14"
      >
        <h2 className="font-display font-bold text-2xl text-slate-900 dark:text-white mb-6 tracking-tight">Personal Background &amp; Early Life</h2>
        
        <div className="space-y-6 text-[15px] text-slate-600 dark:text-slate-400 leading-[1.85] text-justify">
          <p>
            I am Mohamed Mydeen, born in 2005 in Melapalayam, Tirunelveli, Tamil Nadu, where I was also raised. Melapalayam is more than just my hometown — it is the place where my childhood memories, friendships, and some of the most beautiful moments of my life were created.
          </p>

          <p>
            I began my early education in Melapalayam, completing my LKG and UKG there. Later, I started my 1st standard in Kayalpatnam, but life brought an unexpected turning point due to unforeseen personal circumstances at a very young age. Facing such challenges so early in life, it began teaching me difficult yet valuable lessons of resilience.
          </p>

          <p>
            After that, I continued my education back in Melapalayam. During my early academic years, studies were not my strength. I often struggled, failed in exams, and lacked confidence in myself.
          </p>

          <div className="pt-6 border-t border-slate-100 dark:border-white/5 space-y-4">
            <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">The Turning Point</h3>
            <p>
              But my life changed completely during 7th standard.
            </p>
            <p>
              At that crucial stage, one of my teachers — a person I will always remain deeply grateful to — noticed my situation, understood what I was going through, and spoke to me with genuine care and guidance.
            </p>
            <p className="italic text-slate-700 dark:text-slate-300 font-medium">
              "That conversation became the single most important turning point in my life. Her words awakened something inside me. For the first time, I truly realized that my circumstances did not have to decide my future. I understood that if I believed in myself and worked hard, I could change my path."
            </p>
            <p>
              That moment transformed my mindset. I made a promise to myself that I would study seriously and build a better future. By the very next examination, I went from being a student who struggled and failed to securing 2nd rank in my class.
            </p>
            <p className="text-[13px] text-slate-500 dark:text-slate-500 italic">
              I sincerely pray that God blesses that teacher abundantly, because her guidance changed the direction of my life forever.
            </p>
          </div>

          <p>
            From then onward, confidence replaced fear. Hard work replaced doubt. Success became part of my journey. I gradually became one of the top-performing students in my class.
          </p>

          <p>
            By 9th standard, life became even more meaningful and beautiful, thank God. Despite personal challenges, emotional hurdles, and early hardships, I continued moving forward with patience, faith, and determination.
          </p>

          <p>
            My academic journey reached an important milestone in my 12th standard, proving to myself how far transformation can take a person.
          </p>
        </div>
      </motion.section>

      {/* Philosophy & Travel */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-14"
      >
        <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-3 tracking-tight">Philosophy & Exploration</h2>
        <p className="text-[15px] text-slate-600 dark:text-slate-400 leading-[1.85]">
          Beyond tech, I hold a profound connection to the natural world. I want to explore nature and travel all around the world to gain knowledge, experience, and wisdom. For me, travel is an inner journey as much as an outer one — traveling by heart, exploring nature by soul.
        </p>
      </motion.section>

      {/* Role Models */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-14"
      >
        <h2 className="font-display font-bold text-2xl text-slate-900 dark:text-white mb-5 tracking-tight">Role Models</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div>
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Life Role Model</span>
            <h3 className="font-display font-bold text-slate-900 dark:text-white text-lg mt-1 mb-2">Prophet Muhammad (peace be upon him)</h3>
            <p className="text-[14px] text-slate-600 dark:text-slate-400 leading-relaxed">
              My ultimate guide for character, morality, social justice, and leadership. His teachings inspire me to live with integrity, compassion, and dedication to serving humanity.
            </p>
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Career Role Model</span>
            <h3 className="font-display font-bold text-slate-900 dark:text-white text-lg mt-1 mb-2">Sundar Pichai</h3>
            <p className="text-[14px] text-slate-600 dark:text-slate-400 leading-relaxed">
              As the CEO of Google, his humble origins, product leadership, global vision, and impact on the global technology landscape inspire my engineering ambitions and career path.
            </p>
          </div>
        </div>
      </motion.section>

      {/* Future Visions */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-14"
      >
        <h2 className="font-display font-bold text-2xl text-slate-900 dark:text-white mb-5 tracking-tight">Future Visions</h2>
        <div className="space-y-4 text-[15px] text-slate-600 dark:text-slate-400 leading-[1.85]">
          <p>
            My aspirations extend far beyond engineering. I aim to venture into business, with goals to establish dynamic IT companies and build premium restaurant networks. 
          </p>
          <p>
            Simultaneously, I have a deep call toward public service. I want to be a good, honest politician for the people — working directly on the ground to bring positive social welfare and real progressive changes to our society.
          </p>
          <p className="pt-2 text-slate-900 dark:text-white font-semibold font-display italic text-base">
            "I want to achieve success in this world, and ultimate success in the hereafter."
          </p>
          <p className="text-[13px] text-slate-400 dark:text-slate-500 leading-relaxed">
            My ultimate life equation: to achieve meaningful success in this temporary world, while ensuring true, eternal success in the hereafter.
          </p>
        </div>
      </motion.section>

      {/* Awards and Achievements */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-14"
      >
        <h2 className="font-display font-bold text-2xl text-slate-900 dark:text-white mb-5 tracking-tight">Awards &amp; Achievements — Best Student of the Year (2022–2023)</h2>
        <div className="space-y-4 text-[15px] text-slate-600 dark:text-slate-400 leading-[1.85]">
          <p>
            One of the proudest recognitions in my student life was being awarded Best Student of the Year (2022–2023).
          </p>
          <p>
            This recognition was not given solely for academic performance. It was awarded to students who demonstrated discipline, respectful behavior toward teachers, good character, consistency, responsibility, prayerfulness, and positive conduct in all aspects of student life.
          </p>
          <p>
            Teachers shortlisted a select group of deserving students, and the final decision was made through voting. By the grace of God, I was selected as the winner. This achievement meant far more than an award — it represented the values, character, and discipline I had worked to build.
          </p>
        </div>
      </motion.section>

      {/* Academic Background & Educational Institution */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-14"
      >
        <h2 className="font-display font-bold text-2xl text-slate-900 dark:text-white mb-5 tracking-tight">Academic Background &amp; Educational Institution</h2>
        <div className="space-y-4 text-[15px] text-slate-600 dark:text-slate-400 leading-[1.85]">
          <p>
            Continuing my educational journey, I joined <strong className="text-slate-900 dark:text-white font-semibold">Francis Xavier Engineering College (FXEC)</strong> in Tirunelveli, Tamil Nadu, where I am currently a <strong className="text-slate-900 dark:text-white font-semibold">B.Tech Computer Science and Business Systems (CSBS) student</strong> (expected graduation: <strong className="text-slate-900 dark:text-white font-semibold">2027</strong>).
          </p>
          <p>
            Today, I am deeply passionate about software development, full-stack engineering, artificial intelligence, product building, and creating impactful digital experiences.
          </p>
        </div>
      </motion.section>

      {/* Inspirational Quote */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-14 text-center max-w-xl mx-auto py-6 border-t border-b border-slate-100 dark:border-white/5"
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">A Core Realization</span>
        <p className="text-lg sm:text-xl font-bold font-display text-slate-900 dark:text-white leading-relaxed mt-2 mb-3">
          "Your circumstances do not define your future. Your faith, mindset, discipline, and determination do."
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400 italic">
          From a child who once struggled academically to becoming a class topper, Best Student of the Year, and a builder of digital products, my story is a reminder that transformation is always possible. And this is only the beginning.
        </p>
      </motion.section>

      {/* Faith & Reflection */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-14"
      >
        <h2 className="font-display font-bold text-2xl text-slate-900 dark:text-white mb-5 tracking-tight">Faith & Reflection</h2>
        <div className="space-y-6 text-[15px] text-slate-600 dark:text-slate-400 leading-[1.85]">
          <p>
            My journey has taught me that transformation begins with faith, continues through discipline, and becomes meaningful through sincere effort. I believe that whatever challenges life places before us, we should continue striving, remain patient, and place our trust in Allah.
          </p>
          
          <blockquote className="border-l-4 border-indigo-500/30 pl-4 py-1 italic space-y-1">
            <p className="text-slate-800 dark:text-slate-200 font-medium">“And that there is not for man except that [good] for which he strives.”</p>
            <footer className="text-[13px] text-slate-500">— <cite>Qur'an 53:39</cite></footer>
          </blockquote>

          <blockquote className="border-l-4 border-indigo-500/30 pl-4 py-1 italic space-y-1">
            <p className="text-slate-800 dark:text-slate-200 font-medium">“The strong believer is better and more beloved to Allah than the weak believer, while there is good in both.”</p>
            <footer className="text-[13px] text-slate-500">— <cite>Sahih Muslim</cite></footer>
          </blockquote>

          <p>
            These teachings remind me that success is not only measured by what we achieve, but also by the faith, character, effort, and purpose behind our journey.
          </p>

          <p className="font-medium text-slate-800 dark:text-slate-200">
            May Allah guide my journey, increase me in beneficial knowledge, keep me steadfast, and allow my work to be a source of benefit to others. Ameen.
          </p>
        </div>
      </motion.section>

      {/* Technical Skills */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-14"
      >
        <h2 className="font-display font-bold text-2xl text-slate-900 dark:text-white mb-6 tracking-tight">Technical Skills &amp; Software Development Journey</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {SKILLS.map((skill, i) => (
            <motion.div
              key={skill.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="flex items-start gap-3 p-4 rounded-xl border border-slate-200/60 dark:border-white/10 bg-white dark:bg-ink-900 hover:border-indigo-200 dark:hover:border-indigo-500/30 transition-colors"
            >
              <span className="text-2xl flex-shrink-0">{skill.icon}</span>
              <div>
                <p className="font-semibold text-slate-900 dark:text-white text-[13px]">{skill.label}</p>
                <p className="text-[12px] text-slate-500 dark:text-slate-500 mt-0.5">{skill.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Projects and Product Development */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-14"
      >
        <h2 className="font-display font-bold text-2xl text-slate-900 dark:text-white mb-5 tracking-tight">Projects &amp; Product Development</h2>
        <div className="space-y-4 text-[15px] text-slate-600 dark:text-slate-400 leading-[1.85]">
          <p>
            My software development work focuses on full-stack web engineering, streaming AI backends, and practical developer tools:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong className="text-slate-900 dark:text-white font-semibold">Mydeen AI</strong> — An intelligent conversational assistant built with React, TypeScript, FastAPI, and Groq inference streaming. Read the <Link to="/building-mydeen-ai" className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline">technical story</Link> or visit <a href="https://mydeenai.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline">mydeenai.vercel.app</a>.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-white font-semibold">SafeCheck</strong> — A machine-learning-powered URL security and fraud analysis system.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-white font-semibold">Feast At Night</strong> — A food delivery concept web application.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-white font-semibold">Mydeen Dev</strong> — This personal engineering blog featuring technical articles on React, FastAPI, DevOps, TypeScript, and AI engineering.
            </li>
          </ul>
        </div>
      </motion.section>

      {/* Official Social Profiles & Contact */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-14"
      >
        <h2 className="font-display font-bold text-2xl text-slate-900 dark:text-white mb-6 tracking-tight">Official Social Profiles</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <a
            href={AUTHOR_GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-5 rounded-2xl border border-slate-200/60 dark:border-white/10 bg-white dark:bg-ink-900 hover:border-slate-300 dark:hover:border-white/30 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
          >
            <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-white/10 border border-slate-200 dark:border-white/10 flex items-center justify-center flex-shrink-0">
              <Github size={18} className="text-slate-700 dark:text-slate-200" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">GitHub</p>
              <p className="text-[14px] font-semibold text-slate-900 dark:text-white truncate">github.com/mohamed-mydeen</p>
            </div>
          </a>

          <a
            href={AUTHOR_LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-5 rounded-2xl border border-slate-200/60 dark:border-white/10 bg-white dark:bg-ink-900 hover:border-sky-300 dark:hover:border-sky-500/40 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
          >
            <div className="w-11 h-11 rounded-xl bg-sky-50 dark:bg-sky-950/40 border border-sky-100 dark:border-sky-500/20 flex items-center justify-center flex-shrink-0">
              <Linkedin size={18} className="text-sky-500" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">LinkedIn</p>
              <p className="text-[14px] font-semibold text-slate-900 dark:text-white truncate">mohamed-mydeen4262</p>
            </div>
          </a>

          <a
            href={AUTHOR_INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-5 rounded-2xl border border-slate-200/60 dark:border-white/10 bg-white dark:bg-ink-900 hover:border-pink-300 dark:hover:border-pink-500/40 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
          >
            <div className="w-11 h-11 rounded-xl bg-pink-50 dark:bg-pink-950/40 border border-pink-100 dark:border-pink-500/20 flex items-center justify-center flex-shrink-0">
              <Instagram size={18} className="text-pink-500" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Instagram</p>
              <p className="text-[14px] font-semibold text-slate-900 dark:text-white truncate">@mohamed_ukasha</p>
            </div>
          </a>

          <a
            href={`mailto:${AUTHOR_EMAIL}`}
            className="flex items-center gap-4 p-5 rounded-2xl border border-slate-200/60 dark:border-white/10 bg-white dark:bg-ink-900 hover:border-indigo-300 dark:hover:border-indigo-500/40 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
          >
            <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-500/20 flex items-center justify-center flex-shrink-0">
              <Mail size={18} className="text-indigo-500" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Email</p>
              <p className="text-[14px] font-semibold text-slate-900 dark:text-white truncate">{AUTHOR_EMAIL}</p>
            </div>
          </a>

          <a
            href={AUTHOR_ABOUTME}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-5 rounded-2xl border border-slate-200/60 dark:border-white/10 bg-white dark:bg-ink-900 hover:border-teal-300 dark:hover:border-teal-500/40 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
          >
            <div className="w-11 h-11 rounded-xl bg-teal-50 dark:bg-teal-950/40 border border-teal-100 dark:border-teal-500/20 flex items-center justify-center flex-shrink-0">
              <ArrowUpRight size={18} className="text-teal-500" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">about.me</p>
              <p className="text-[14px] font-semibold text-slate-900 dark:text-white truncate">about.me/mohamedmydeen</p>
            </div>
          </a>
        </div>
      </motion.section>

      {/* Profile Summary & Professional Overview */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-14"
        aria-labelledby="profile-overview-heading"
      >
        <h2 id="profile-overview-heading" className="font-display font-bold text-2xl text-slate-900 dark:text-white mb-6 tracking-tight">
          Professional Profile &amp; Summary
        </h2>
        <div className="p-6 sm:p-8 rounded-2xl border border-slate-200/60 dark:border-white/10 bg-slate-50/50 dark:bg-ink-900/40 space-y-4 text-[15px] text-slate-600 dark:text-slate-400 leading-[1.85]">
          <p>
            <strong className="text-slate-900 dark:text-white font-semibold">Mohamed Mydeen Shahabudeen M</strong> is a Software Developer, Full Stack Developer, and aspiring AI Engineer pursuing a Bachelor of Technology (B.Tech) in Computer Science and Business Systems (CSBS) at Francis Xavier Engineering College.
          </p>
          <p>
            His technical interests include web engineering, backend development, and artificial intelligence. Technologies featured in his work include React, TypeScript, Python, FastAPI, PostgreSQL, and Supabase.
          </p>
          <p>
            Explore more on the <Link to="/" className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline">Homepage</Link>, <Link to="/who-is-mohamed-mydeen" className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline">Who is Mohamed Mydeen?</Link>, <Link to="/my-story" className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline">My Story</Link>, and <Link to="/author/mohamed-mydeen" className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline">Author Archive</Link>.
          </p>
        </div>
      </motion.section>

      {/* Verified FAQ */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-14"
      >
        <h2 className="font-display font-bold text-2xl text-slate-900 dark:text-white mb-6 tracking-tight">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {[
            {
              q: 'Who is Mohamed Mydeen Shahabudeen M?',
              a: 'Mohamed Mydeen Shahabudeen M (preferred display name: Mohamed Mydeen (Ukasha)) is a Software Developer, Full Stack Developer, and aspiring AI Engineer. He is a B.Tech Computer Science and Business Systems student at Francis Xavier Engineering College.',
            },
            {
              q: 'What is Mohamed Mydeen’s academic status and expected graduation?',
              a: 'He is currently pursuing a B.Tech in Computer Science and Business Systems (CSBS) at Francis Xavier Engineering College, Tirunelveli, with an expected graduation year of 2027.',
            },
            {
              q: 'What projects has Mohamed Mydeen built?',
              a: 'His public projects include Mydeen AI (conversational AI assistant built with React, TypeScript, FastAPI, and Groq), SafeCheck (ML-powered URL security analysis), Feast At Night, and the Mydeen Dev technical blog.',
            },
            {
              q: 'Where are Mohamed Mydeen’s official websites and profiles?',
              a: 'His official portfolio is at mydeen.vercel.app, his technical blog and biography are at mydeenblog.vercel.app, and his verified profiles are on GitHub (mohamed-mydeen), LinkedIn (mohamed-mydeen4262), and Instagram (@mohamed_ukasha).',
            },
          ].map(item => (
            <div key={item.q} className="p-5 rounded-2xl border border-slate-200/60 dark:border-white/10 bg-white dark:bg-ink-900">
              <h3 className="font-display font-semibold text-[15px] text-slate-900 dark:text-white mb-1.5">{item.q}</h3>
              <p className="text-[14px] text-slate-600 dark:text-slate-400 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Islamic Learning */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-14"
      >
        <h2 className="font-display font-bold text-2xl text-slate-900 dark:text-white mb-4 tracking-tight">Islamic Learning</h2>
        <p className="text-[15px] text-slate-600 dark:text-slate-400 leading-[1.85]">
          Completed the Muballigh course at{' '}
          <a
            href="https://mosquesmap.com/mosques/masjid-thaqwa-tirunelveli"
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline"
          >
            Masjid Al-Taqwa
          </a>
          , Melapalayam, Tirunelveli.
        </p>
      </motion.section>

      {/* CTA */}
      <div className="flex flex-wrap gap-4 pt-6 border-t border-slate-100 dark:border-white/10">
        <Link to="/blog" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[13px] font-semibold hover:bg-slate-700 dark:hover:bg-slate-100 transition-colors">
          Read my writing <ArrowUpRight size={13} />
        </Link>
        <Link to="/contact" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 dark:border-white/20 text-slate-700 dark:text-slate-300 text-[13px] font-semibold hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
          Get in touch
        </Link>
      </div>
    </div>
  </main>
);

export default About;
