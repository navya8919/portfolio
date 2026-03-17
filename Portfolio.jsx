import React, { useEffect, useState, useRef } from 'react';
import {
  Mail, Phone, MapPin, Github, Linkedin, ExternalLink,
  Code2, Database, Globe, Award, GraduationCap, Briefcase,
  ChevronDown, Sparkles, Rocket, Terminal, Zap, Star,
  BookOpen, Trophy, ArrowRight, Download, User, Layers
} from 'lucide-react';
import { mockData } from './data/mock';

/* ─── tiny helpers ───────────────────────────────────────────── */
function cn(...c) { return c.filter(Boolean).join(' '); }

/* ─── ui primitives ──────────────────────────────────────────── */
const Badge = ({ children, className }) => (
  <span className={cn('inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold', className)}>
    {children}
  </span>
);

const GlassCard = ({ children, className, hover = true }) => (
  <div className={cn(
    'rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-xl',
    hover && 'transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:border-white/20 hover:bg-white/8',
    className
  )}>
    {children}
  </div>
);

/* ─── animated counter ───────────────────────────────────────── */
const AnimatedBar = ({ level, color = 'from-orange-500 to-amber-400', delay = 0 }) => {
  const [width, setWidth] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setTimeout(() => setWidth(level), delay);
        obs.disconnect();
      }
    }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [level, delay]);
  return (
    <div ref={ref} className="h-2 rounded-full bg-white/10 overflow-hidden">
      <div
        className={cn('h-full rounded-full bg-gradient-to-r transition-all duration-1000 ease-out', color)}
        style={{ width: `${width}%` }}
      />
    </div>
  );
};

/* ─── section wrapper with scroll-in animation ───────────────── */
const Section = ({ id, children, className }) => {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.08 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <section
      id={id}
      ref={ref}
      className={cn(
        'transition-all duration-700',
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10',
        className
      )}
    >
      {children}
    </section>
  );
};

/* ─── section heading ────────────────────────────────────────── */
const Heading = ({ icon: Icon, title, subtitle }) => (
  <div className="text-center mb-14">
    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 mb-5">
      {Icon && <Icon className="w-4 h-4 text-orange-400" />}
      <span className="text-xs font-semibold tracking-widest uppercase text-orange-400">{title}</span>
    </div>
    <h2 className="text-4xl md:text-5xl font-black text-white mb-3">{title}</h2>
    <p className="text-slate-400 text-lg max-w-xl mx-auto">{subtitle}</p>
  </div>
);

/* ════════════════════════════════════════════════════════════════
   MAIN PORTFOLIO COMPONENT
════════════════════════════════════════════════════════════════ */
const Portfolio = () => {
  const [typedText, setTypedText] = useState('');
  const [navScrolled, setNavScrolled] = useState(false);
  const fullText = mockData.personal.tagline;

  /* typing effect */
  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      if (i <= fullText.length) { setTypedText(fullText.slice(0, i)); i++; }
      else clearInterval(t);
    }, 45);
    return () => clearInterval(t);
  }, []);

  /* nav shadow on scroll */
  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  const navLinks = ['about', 'skills', 'projects', 'certifications', 'contact'];

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white font-['Inter',sans-serif] overflow-x-hidden">

      {/* ── aurora background ── */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-orange-600/20 blur-[120px] animate-pulse" />
        <div className="absolute top-1/3 -right-40 w-[500px] h-[500px] rounded-full bg-cyan-600/15 blur-[120px] animate-pulse" style={{ animationDelay: '1.5s' }} />
        <div className="absolute -bottom-40 left-1/3 w-[400px] h-[400px] rounded-full bg-violet-600/15 blur-[100px] animate-pulse" style={{ animationDelay: '3s' }} />
        {/* stars */}
        {[...Array(40)].map((_, i) => (
          <div key={i} className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 2 + 1 + 'px', height: Math.random() * 2 + 1 + 'px',
              top: Math.random() * 100 + '%', left: Math.random() * 100 + '%',
              opacity: Math.random() * 0.6 + 0.1,
              animation: `pulse ${Math.random() * 3 + 2}s ease-in-out infinite`,
              animationDelay: Math.random() * 3 + 's'
            }}
          />
        ))}
      </div>

      {/* ───────────────── NAV ───────────────── */}
      <header className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        navScrolled ? 'bg-[#0a0f1e]/80 backdrop-blur-xl border-b border-white/10 shadow-2xl' : 'bg-transparent'
      )}>
        <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-amber-400 flex items-center justify-center shadow-lg shadow-orange-500/40">
              <Terminal className="w-4 h-4 text-white" />
            </div>
            <span className="font-black text-lg bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">
              Navyasree
            </span>
          </div>
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <button key={link} onClick={() => scrollTo(link)}
                className="px-4 py-2 rounded-lg capitalize text-sm font-medium text-slate-400 hover:text-white hover:bg-white/10 transition-all duration-200">
                {link}
              </button>
            ))}
          </div>
          <a href={`mailto:${mockData.personal.email}`}
            className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-orange-600 to-amber-500 text-white text-sm font-semibold shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 hover:scale-105 transition-all duration-300">
            <Mail className="w-3.5 h-3.5" /> Hire Me
          </a>
        </nav>
      </header>

      {/* ───────────────── HERO ───────────────── */}
      <section className="relative min-h-screen flex items-center pt-20">
        <div className="max-w-6xl mx-auto px-6 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* left */}
            <div className="space-y-7 order-2 lg:order-1">
              {/* pill badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-orange-500/40 bg-orange-500/10 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs font-semibold text-orange-300 tracking-wider">B.Tech CS (AI &amp; ML) Student</span>
              </div>

              {/* name */}
              <div>
                <p className="text-xl text-slate-400 font-light mb-2">Hi, I'm</p>
                <h1 className="text-6xl md:text-7xl xl:text-8xl font-black leading-none tracking-tight">
                  <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-yellow-200 bg-clip-text text-transparent">
                    Navya
                  </span>
                  <span className="bg-gradient-to-r from-cyan-400 to-teal-300 bg-clip-text text-transparent">
                    sree
                  </span>
                </h1>
              </div>

              {/* tagline */}
              <div className="h-14 flex items-center">
                <p className="text-lg md:text-xl text-slate-300 font-light">
                  {typedText}<span className="animate-pulse text-orange-400 font-thin">|</span>
                </p>
              </div>

              {/* stats row */}
              <div className="flex gap-8 py-2">
                {[
                  { n: '3+', label: 'Projects' },
                  { n: '5+', label: 'Certifications' },
                  { n: '7.5', label: 'CGPA' },
                ].map(s => (
                  <div key={s.label}>
                    <div className="text-2xl font-black bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">{s.n}</div>
                    <div className="text-xs text-slate-500 font-medium">{s.label}</div>
                  </div>
                ))}
              </div>

              {/* cta */}
              <div className="flex flex-wrap gap-4">
                <button onClick={() => scrollTo('projects')}
                  className="group flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 text-white font-bold shadow-xl shadow-orange-600/30 hover:shadow-orange-500/50 hover:scale-105 transition-all duration-300">
                  <Rocket className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                  View Projects
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button onClick={() => scrollTo('contact')}
                  className="flex items-center gap-2 px-7 py-3.5 rounded-xl border border-white/20 text-white font-semibold hover:bg-white/10 hover:border-white/40 transition-all duration-300">
                  Get in Touch
                </button>
              </div>

              {/* socials */}
              <div className="flex items-center gap-4">
                {[
                  { icon: Github, href: mockData.personal.github, label: 'GitHub' },
                  { icon: Linkedin, href: mockData.personal.linkedin, label: 'LinkedIn' },
                ].map(({ icon: Icon, href, label }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg border border-white/15 text-slate-400 hover:text-white hover:border-orange-500/50 hover:bg-orange-500/10 transition-all duration-300 text-sm font-medium">
                    <Icon className="w-4 h-4" />{label}
                  </a>
                ))}
              </div>
            </div>

            {/* right – avatar card */}
            <div className="order-1 lg:order-2 flex justify-center">
              <div className="relative">
                {/* rotating ring */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-orange-500 via-amber-400 to-cyan-500 p-[2px] animate-spin" style={{ animationDuration: '8s' }}>
                  <div className="w-full h-full rounded-full bg-[#0a0f1e]" />
                </div>
                {/* glow */}
                <div className="absolute inset-[-20px] rounded-full bg-gradient-to-r from-orange-500/30 to-cyan-500/30 blur-3xl" />
                {/* avatar */}
                <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-full border-2 border-white/10 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center overflow-hidden shadow-2xl">
                  <div className="text-center space-y-3">
                    <div className="w-28 h-28 mx-auto rounded-full bg-gradient-to-br from-orange-500 via-amber-400 to-cyan-500 flex items-center justify-center text-white text-4xl font-black shadow-xl">
                      PN
                    </div>
                    <div>
                      <p className="text-xl font-bold text-white">Navyasree</p>
                      <p className="text-sm text-slate-400 flex items-center justify-center gap-1 mt-1">
                        <Code2 className="w-3.5 h-3.5 text-orange-400" />
                        Software Developer
                      </p>
                    </div>
                    {/* floating chips */}
                    <div className="flex justify-center gap-2 flex-wrap px-4">
                      {['AI & ML', 'Full-Stack'].map(t => (
                        <span key={t} className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-orange-500/20 border border-orange-500/30 text-orange-300">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* floating badges */}
                <div className="absolute -top-4 -right-4 px-3 py-1.5 rounded-xl bg-cyan-500/20 border border-cyan-400/30 backdrop-blur-sm text-cyan-300 text-xs font-bold shadow-lg animate-bounce" style={{ animationDuration: '3s' }}>
                  <Star className="inline w-3 h-3 mr-1" />AI & ML
                </div>
                <div className="absolute -bottom-4 -left-4 px-3 py-1.5 rounded-xl bg-orange-500/20 border border-orange-400/30 backdrop-blur-sm text-orange-300 text-xs font-bold shadow-lg animate-bounce" style={{ animationDuration: '3.5s', animationDelay: '0.5s' }}>
                  <Zap className="inline w-3 h-3 mr-1" />Full-Stack
                </div>
              </div>
            </div>
          </div>

          {/* scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 animate-bounce">
            <span className="text-xs text-slate-500 tracking-widest uppercase">Scroll</span>
            <ChevronDown className="w-5 h-5 text-slate-500" />
          </div>
        </div>
      </section>

      {/* ───────────────── ABOUT ───────────────── */}
      <Section id="about" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <Heading icon={User} title="About Me" subtitle="Get to know my background and journey" />

          <div className="grid md:grid-cols-2 gap-6">
            {/* education card */}
            <GlassCard className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-orange-500 to-amber-400 flex items-center justify-center shadow-lg shadow-orange-500/30">
                  <GraduationCap className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">Education</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-lg font-bold text-white leading-snug">{mockData.education.degree}</p>
                  <p className="text-slate-400 mt-1">{mockData.education.institution}</p>
                </div>
                <div className="flex gap-3 flex-wrap">
                  <Badge className="bg-orange-500/20 border border-orange-500/30 text-orange-300">
                    CGPA: {mockData.education.cgpa}
                  </Badge>
                  <Badge className="bg-white/10 border border-white/20 text-slate-300">
                    {mockData.education.graduation}
                  </Badge>
                </div>
                <div className="pt-3 border-t border-white/10">
                  <p className="text-sm font-semibold text-slate-400 mb-3">Relevant Coursework</p>
                  <div className="flex flex-wrap gap-2">
                    {mockData.education.coursework.map((c, i) => (
                      <Badge key={i} className="bg-white/5 border border-white/10 text-slate-300 hover:bg-orange-500/15 hover:border-orange-500/30 hover:text-orange-300 transition-colors cursor-default">
                        {c}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </GlassCard>

            {/* profile card */}
            <GlassCard className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500 to-teal-400 flex items-center justify-center shadow-lg shadow-cyan-500/30">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">Profile</h3>
              </div>
              <p className="text-slate-300 leading-relaxed text-base">{mockData.personal.bio}</p>
              <div className="mt-6 pt-6 border-t border-white/10 space-y-3">
                {[
                  { icon: MapPin, text: mockData.personal.location },
                  { icon: Briefcase, text: `Seeking: ${mockData.personal.seeking}` },
                  { icon: Mail, text: mockData.personal.email },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-3 text-slate-400 hover:text-orange-300 transition-colors">
                    <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-sm">{text}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </Section>

      {/* ───────────────── SKILLS ───────────────── */}
      <Section id="skills" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <Heading icon={Layers} title="Skills & Technologies" subtitle="Technologies I work with and continuously learning" />

          <div className="grid lg:grid-cols-3 gap-6">

            {/* languages with progress bars */}
            <GlassCard className="p-8 lg:col-span-2">
              <div className="flex items-center gap-3 mb-7">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-400 flex items-center justify-center shadow-lg shadow-orange-500/25">
                  <Code2 className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-bold text-white">Programming Languages</h3>
              </div>
              <div className="space-y-5">
                {mockData.skills.languagesWithLevel.map((s, i) => (
                  <div key={i}>
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold text-slate-200 text-sm">{s.name}</span>
                      <span className="text-orange-400 text-sm font-bold">{s.level}%</span>
                    </div>
                    <AnimatedBar level={s.level} delay={i * 150} />
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* web tech */}
            <div className="space-y-6">
              <GlassCard className="p-6">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-teal-400 flex items-center justify-center shadow-lg shadow-cyan-500/25">
                    <Globe className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="text-base font-bold text-white">Web Technologies</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {mockData.skills.webTech.map((s, i) => (
                    <Badge key={i} className="bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 hover:bg-cyan-500/25 transition-colors cursor-default">
                      {s}
                    </Badge>
                  ))}
                </div>
              </GlassCard>

              <GlassCard className="p-6">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-purple-400 flex items-center justify-center shadow-lg shadow-violet-500/25">
                    <Database className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="text-base font-bold text-white">Tools & Platforms</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {mockData.skills.tools.map((s, i) => (
                    <Badge key={i} className="bg-violet-500/10 border border-violet-500/25 text-violet-300 hover:bg-violet-500/25 transition-colors cursor-default">
                      {s}
                    </Badge>
                  ))}
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </Section>

      {/* ───────────────── PROJECTS ───────────────── */}
      <Section id="projects" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <Heading icon={Rocket} title="Featured Projects" subtitle="Showcasing my work and learning journey" />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockData.projects.map((p, i) => {
              const gradients = [
                'from-orange-600 via-amber-500 to-yellow-400',
                'from-cyan-600 via-teal-500 to-emerald-400',
                'from-violet-600 via-purple-500 to-pink-400',
              ];
              const glowColors = ['shadow-orange-500/30', 'shadow-cyan-500/30', 'shadow-violet-500/30'];
              return (
                <GlassCard key={i} className="overflow-hidden group">
                  {/* top gradient banner */}
                  <div className={cn('h-40 bg-gradient-to-br relative overflow-hidden', gradients[i % 3])}>
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-500" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className={cn('w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-500', glowColors[i % 3])}>
                        <Briefcase className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    <div className="absolute top-3 right-3">
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-black/30 backdrop-blur-sm text-white/90">
                        Project {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <h3 className="text-lg font-bold text-white group-hover:text-orange-300 transition-colors leading-snug">
                      {p.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed line-clamp-2">{p.description}</p>

                    {/* tech badges */}
                    <div className="flex flex-wrap gap-1.5">
                      {p.technologies.slice(0, 4).map((t, j) => (
                        <Badge key={j} className="bg-white/5 border border-white/10 text-slate-400 text-[11px]">{t}</Badge>
                      ))}
                      {p.technologies.length > 4 && (
                        <Badge className="bg-white/5 border border-white/10 text-slate-500 text-[11px]">+{p.technologies.length - 4}</Badge>
                      )}
                    </div>

                    {/* highlights */}
                    <ul className="space-y-1.5">
                      {p.highlights.slice(0, 2).map((h, j) => (
                        <li key={j} className="flex items-start gap-2 text-xs text-slate-400">
                          <Zap className="w-3.5 h-3.5 text-orange-400 flex-shrink-0 mt-0.5" />
                          {h}
                        </li>
                      ))}
                    </ul>

                    <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-white/10 text-slate-400 text-sm font-medium hover:bg-white/5 hover:text-white hover:border-white/20 transition-all duration-300 group/btn">
                      View Details
                      <ExternalLink className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </button>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </Section>

      {/* ───────────────── CERTIFICATIONS ───────────────── */}
      <Section id="certifications" className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <Heading icon={Award} title="Certifications & Achievements" subtitle="Continuous learning and professional growth" />

          {/* cert list – left-bordered style like reference */}
          <div className="space-y-4 mb-10">
            {mockData.certifications.map((c, i) => (
              <div key={i}
                className="group flex items-center justify-between p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl hover:bg-white/8 hover:border-orange-500/40 transition-all duration-300 border-l-4 border-l-orange-500/60 hover:border-l-orange-400">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-400 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-lg shadow-orange-500/20">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-white group-hover:text-orange-300 transition-colors">{c.title}</p>
                    <p className="text-slate-400 text-sm mt-0.5">{c.provider}</p>
                  </div>
                </div>
                <Badge className="bg-orange-500/10 border border-orange-500/30 text-orange-300 flex-shrink-0 ml-4">
                  {c.date}
                </Badge>
              </div>
            ))}
          </div>

          {/* achievements */}
          {mockData.achievements && (
            <GlassCard className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-500 to-orange-400 flex items-center justify-center shadow-lg shadow-amber-500/30">
                  <Trophy className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">Achievements</h3>
              </div>
              <div className="space-y-4">
                {mockData.achievements.map((a, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-amber-500/30 transition-colors">
                    <Star className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-white">{a.title}</p>
                      <p className="text-slate-400 text-sm mt-1">{a.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          )}
        </div>
      </Section>

      {/* ───────────────── CONTACT ───────────────── */}
      <Section id="contact" className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <Heading icon={Mail} title="Let's Connect" subtitle="Open to opportunities and collaborations — feel free to reach out!" />

          <div className="grid md:grid-cols-3 gap-5 mb-10">
            {[
              { icon: Mail, label: 'Email', value: mockData.personal.email, href: `mailto:${mockData.personal.email}`, color: 'from-orange-500 to-amber-400', glow: 'shadow-orange-500/30' },
              { icon: Phone, label: 'Phone', value: mockData.personal.phone, href: `tel:${mockData.personal.phone}`, color: 'from-cyan-500 to-teal-400', glow: 'shadow-cyan-500/30' },
              { icon: MapPin, label: 'Location', value: mockData.personal.location, href: null, color: 'from-violet-500 to-purple-400', glow: 'shadow-violet-500/30' },
            ].map(({ icon: Icon, label, value, href, color, glow }) => (
              <GlassCard key={label} className="p-6 text-center group overflow-hidden">
                <div className={cn('w-14 h-14 rounded-2xl bg-gradient-to-br mx-auto mb-4 flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300', color, glow)}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">{label}</p>
                {href ? (
                  <a href={href} style={{ wordBreak: 'break-all' }} className="text-xs text-slate-300 hover:text-orange-300 transition-colors font-medium leading-relaxed">{value}</a>
                ) : (
                  <p className="text-sm text-slate-300 font-medium">{value}</p>
                )}
              </GlassCard>
            ))}
          </div>

          {/* action buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            <a href={`mailto:${mockData.personal.email}`}
              className="group flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 text-white font-bold shadow-xl shadow-orange-600/30 hover:shadow-orange-500/50 hover:scale-105 transition-all duration-300">
              <Mail className="w-4 h-4" />
              Send Email
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href={mockData.personal.github} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-4 rounded-xl border border-white/20 text-white font-semibold hover:bg-white/10 hover:border-white/40 transition-all duration-300">
              <Github className="w-4 h-4" />
              GitHub Profile
            </a>
            <a href={mockData.personal.linkedin} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-4 rounded-xl border border-white/20 text-white font-semibold hover:bg-white/10 hover:border-white/40 transition-all duration-300">
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>
          </div>
        </div>
      </Section>

      {/* ───────────────── FOOTER ───────────────── */}
      <footer className="border-t border-white/10 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-orange-500 to-amber-400 flex items-center justify-center">
              <Terminal className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold text-sm text-slate-300">{mockData.personal.name}</span>
          </div>
          <p className="text-sm text-slate-600">© 2026 {mockData.personal.name}. All rights reserved.</p>
          <div className="flex items-center gap-3">
            {[
              { icon: Github, href: mockData.personal.github },
              { icon: Linkedin, href: mockData.personal.linkedin },
            ].map(({ icon: Icon, href }) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg border border-white/15 flex items-center justify-center text-slate-500 hover:text-white hover:border-orange-500/50 hover:bg-orange-500/10 transition-all duration-200">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </footer>

    </div>
  );
};

export default Portfolio;