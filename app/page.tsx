import { Card } from '@/components/ui/card';
import { Spotlight } from '@/components/ui/spotlight';
import { SplineScene } from '@/components/ui/splite';
import { ExternalLink, Mail, Trophy, Code2, Cpu, ChevronDown, Wrench } from 'lucide-react';

function GithubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const stats = [
  { value: '9×', label: 'First Place' },
  { value: '21', label: 'Total Wins' },
  { value: '95.4%', label: 'Grade 10 Boards' },
  { value: '41+', label: 'AI Tools Built' },
];

const skills = {
  Robotics: {
    icon: <Cpu size={15} />,
    color: 'text-orange-400',
    bg: 'bg-orange-500/8 border-orange-500/15',
    items: ['Arduino & Embedded C', 'Combat Robots', 'FPV Drones', 'CAD & 3D Printing', 'Autonomous Navigation', 'Sensors & Electronics'],
  },
  'Web & AI': {
    icon: <Code2 size={15} />,
    color: 'text-[var(--accent-2)]',
    bg: 'bg-indigo-500/8 border-indigo-500/15',
    items: ['Next.js / React', 'TypeScript', 'Tailwind CSS', 'Supabase / PostgreSQL', 'Claude AI API', 'Python'],
  },
  Tools: {
    icon: <Wrench size={15} />,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/8 border-emerald-500/15',
    items: ['Git & GitHub', 'Vercel', 'Arduino IDE', 'Supabase', 'Resend'],
  },
};

const projects = [
  {
    name: 'studyledger.in',
    tagline: 'AI-Powered Student OS',
    description:
      'A full-stack SaaS productivity platform with 41+ integrated AI tools to help students plan, study, and track progress. Built solo with Next.js, Supabase, and Claude AI. Live in production with real users.',
    tech: ['Next.js', 'TypeScript', 'Supabase', 'Claude AI', 'Tailwind', 'Resend', 'Vercel'],
    link: 'https://studyledger.in',
    github: 'https://github.com/Ari191210/Ledger-Ai',
    live: true,
    featured: true,
  },
  {
    name: 'Competitive Robotics Systems',
    tagline: 'National-level hardware — 9 first-place wins',
    description:
      'Built a fleet of competition robots from scratch: a robosoccer bot, 15kg & 8kg combat robots, a 5-inch FPV racing drone, and an ongoing micromouse with colour-based path detection.',
    tech: ['Arduino', 'C++', 'Embedded Electronics', 'CAD', '3D Printing', 'FPV Drones'],
    live: false,
    featured: false,
  },
  {
    name: 'RoboKnights Website',
    tagline: 'School Robotics Club Site',
    description:
      'Official website for RoboKnights, the robotics club at DPS RK Puram. Showcases the team, past competitions, and achievements.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/Ari191210/RoboKnights-Clan.github.io',
    live: false,
    featured: false,
  },
];

const achievements = [
  { place: '1st', national: true, event: 'IIIT-Delhi Robosoccer 2025', type: 'Robosoccer' },
  { place: '1st', national: true, event: 'Over Torque Sankalan 2025, DTU', type: 'Robo Race' },
  { place: '1st', national: true, event: 'WARTEX 10.0 2024', type: 'Robowar' },
  { place: '1st', national: true, event: 'Technothon 2024', type: 'Robowar' },
  { place: '1st', national: true, event: 'Tinkerers 2024', type: 'Robosoccer' },
  { place: '1st', national: true, event: 'Chromatic Circuits 2024', type: 'Roborace' },
  { place: '1st', national: true, event: 'Spectrum Melange 2024', type: 'Robosoccer' },
  { place: '1st', national: true, event: 'Abhivyakti 2024', type: 'Robowar' },
  { place: '1st', national: true, event: 'ATLENT 4.0 2024', type: 'Robowar' },
  { place: '2nd', national: true, event: 'Silico Battles 2025', type: 'Robowar' },
  { place: '2nd', national: true, event: 'Code 2K25', type: 'Robowar' },
  { place: '2nd', national: true, event: 'Titan Clash ACON 4.0 2025', type: 'Robo-Sumo' },
  { place: '2nd', national: true, event: 'Robotronics 2025', type: 'Robosoccer' },
  { place: '2nd', national: true, event: 'Inter-DPS IT Fest Skyline 2025', type: 'Drone Race' },
  { place: '2nd', national: true, event: 'Tech Spectrum 2024', type: 'Robosoccer' },
  { place: '3rd', national: true, event: 'IILM Ignite 2025', type: 'Robo Race' },
  { place: '3rd', national: true, event: 'IILM Ignite 2025', type: 'Drone Race' },
  { place: '3rd', national: true, event: 'IILM Ignite 2025', type: 'Robowar' },
  { place: '3rd', national: true, event: 'Over Torque Sankalan 2025, DTU', type: 'Robo Race' },
  { place: '3rd', national: true, event: 'Spectrum Melange 2024', type: 'Roborace' },
  { place: 'Award', national: true, event: 'Best Obstacle Master — Inter-DPS IT Fest 2024', type: 'Drone' },
];

const medalCount = {
  '1st': achievements.filter(a => a.place === '1st').length,
  '2nd': achievements.filter(a => a.place === '2nd').length,
  '3rd': achievements.filter(a => a.place === '3rd').length,
  Award: achievements.filter(a => a.place === 'Award').length,
};

export default function Page() {
  return (
    <main className="min-h-screen bg-[var(--bg)]">

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 py-4 backdrop-blur-xl border-b border-[var(--border)] bg-[var(--bg)]/70">
        <span className="font-bold text-[var(--text)] tracking-tight text-lg">
          <span className="text-[var(--accent-2)]">A</span>O
        </span>
        <div className="hidden md:flex items-center gap-8 text-sm text-[var(--text-3)]">
          {['About', 'Projects', 'Achievements', 'Contact'].map((s) => (
            <a key={s} href={`#${s.toLowerCase()}`}
              className="hover:text-[var(--text)] transition-colors duration-200 hover:text-white">
              {s}
            </a>
          ))}
        </div>
        <a href="https://studyledger.in" target="_blank" rel="noopener noreferrer"
          className="hidden md:flex items-center gap-1.5 px-4 py-1.5 text-xs font-medium bg-[var(--accent)] text-white rounded-full hover:bg-[var(--accent-2)] transition-colors">
          studyledger.in <ExternalLink size={11} />
        </a>
      </nav>

      {/* Hero */}
      <section className="relative pt-20 min-h-screen">
        <Card className="mx-3 md:mx-6 mt-4 min-h-[calc(100vh-5rem)] bg-[#050505] relative overflow-hidden rounded-2xl border-[var(--border)]">
          <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="white" />

          {/* subtle grid inside hero */}
          <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" />

          {/* radial glow behind text */}
          <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

          <div className="flex flex-col md:flex-row h-full min-h-[calc(100vh-6rem)]">
            {/* Left */}
            <div className="flex-1 p-8 md:p-14 relative z-10 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-6">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs text-[var(--text-3)] font-mono tracking-widest uppercase">DPS RK Puram · Roboknights · Delhi</span>
              </div>

              <h1 className="text-6xl md:text-8xl font-black leading-none mb-5 tracking-tight">
                <span className="bg-clip-text text-transparent bg-gradient-to-br from-white via-neutral-200 to-neutral-500">
                  Aryamman
                </span>
                <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-br from-[var(--accent-2)] via-indigo-300 to-purple-400">
                  Ojha
                </span>
              </h1>

              <p className="text-[var(--text-2)] text-base md:text-lg max-w-sm mb-8 leading-relaxed">
                Student developer & robotics competitor.
                <br />
                I build AI tools and robots that win.
              </p>

              <div className="flex flex-wrap gap-3 mb-10">
                <a href="https://studyledger.in" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 bg-[var(--accent)] text-white rounded-xl text-sm font-semibold hover:bg-[var(--accent-2)] transition-all hover:shadow-lg hover:shadow-indigo-500/20">
                  studyledger.in <ExternalLink size={13} />
                </a>
                <a href="https://github.com/Ari191210" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 border border-[var(--border-2)] text-[var(--text-2)] rounded-xl text-sm font-medium hover:text-white hover:border-[var(--text-3)] transition-all bg-white/[0.02]">
                  <GithubIcon size={14} /> GitHub
                </a>
              </div>

              {/* mini stats */}
              <div className="flex gap-6 border-t border-[var(--border)] pt-8">
                {stats.map((s) => (
                  <div key={s.label}>
                    <div className="text-2xl font-bold text-white">{s.value}</div>
                    <div className="text-[10px] text-[var(--text-3)] uppercase tracking-wider mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Spline */}
            <div className="flex-1 relative min-h-[320px] md:min-h-0">
              <SplineScene scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode" className="w-full h-full" />
            </div>
          </div>

          <a href="#about"
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-[var(--text-3)] text-xs hover:text-[var(--text-2)] transition-colors z-10">
            <span>scroll</span>
            <ChevronDown size={14} className="animate-bounce" />
          </a>
        </Card>
      </section>

      {/* About */}
      <section id="about" className="px-4 md:px-8 py-24 dot-grid">
        <div className="max-w-4xl mx-auto">
          <p className="text-[var(--accent)] font-mono text-xs mb-3 tracking-[0.2em] uppercase">About</p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-10 leading-tight">
            Builder by day,<br />
            <span className="text-[var(--text-3)]">competitor by weekend.</span>
          </h2>

          {/* highlight chips */}
          <div className="flex flex-wrap gap-2 mb-10">
            {['Grade 11 · DPS RK Puram', '95.4% Grade 10 Boards', 'Blue Blazer ×4', 'Roboknights', 'Delhi, India'].map((chip) => (
              <span key={chip} className="px-3 py-1 text-xs rounded-full border border-[var(--border-2)] text-[var(--text-2)] bg-white/[0.03]">
                {chip}
              </span>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-2)]">
              <p className="text-[var(--text-2)] leading-relaxed">
                I&apos;m a core member of{' '}
                <span className="text-white font-medium">Roboknights</span> — DPS RK Puram&apos;s competitive robotics team.
                I&apos;ve competed at national-level college fests across Delhi NCR, winning 9 first places in
                robowar, robosoccer, roborace, and drone events.
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-2)]">
              <p className="text-[var(--text-2)] leading-relaxed">
                On the software side, I built{' '}
                <a href="https://studyledger.in" className="text-white font-medium hover:text-[var(--accent-2)] transition-colors">
                  studyledger.in
                </a>{' '}
                — a production SaaS with 41+ AI tools for students, built solo using Next.js, Supabase, and Claude AI.
                It&apos;s live with real users.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="px-4 md:px-8 py-20 border-t border-[var(--border)]">
        <div className="max-w-4xl mx-auto">
          <p className="text-[var(--accent)] font-mono text-xs mb-3 tracking-[0.2em] uppercase">Skills</p>
          <h2 className="text-3xl font-black text-white mb-10">What I work with</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {Object.entries(skills).map(([category, { icon, color, bg, items }]) => (
              <div key={category}
                className="glow-border p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-2)] hover:bg-[var(--bg-3)] transition-all duration-300">
                <div className={`flex items-center gap-2 mb-5 ${color}`}>
                  {icon}
                  <h3 className="font-semibold text-white text-sm">{category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span key={item} className={`px-2.5 py-1 text-xs rounded-lg border ${bg} text-[var(--text-2)]`}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="px-4 md:px-8 py-20 border-t border-[var(--border)]">
        <div className="max-w-4xl mx-auto">
          <p className="text-[var(--accent)] font-mono text-xs mb-3 tracking-[0.2em] uppercase">Projects</p>
          <h2 className="text-3xl font-black text-white mb-10">Things I&apos;ve built</h2>
          <div className="grid gap-4">
            {projects.map((p) => (
              <div key={p.name}
                className={`group glow-border relative rounded-2xl border transition-all duration-300 overflow-hidden
                  ${p.featured
                    ? 'border-indigo-500/30 bg-gradient-to-br from-indigo-950/40 via-[var(--bg-2)] to-[var(--bg-2)] p-7'
                    : 'border-[var(--border)] bg-[var(--bg-2)] hover:bg-[var(--bg-3)] p-6'
                  }`}>

                {p.featured && (
                  <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
                )}

                <div className="relative flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2.5 mb-1">
                      <h3 className={`font-bold text-white ${p.featured ? 'text-xl' : 'text-base'}`}>{p.name}</h3>
                      {p.live && (
                        <span className="flex items-center gap-1 px-2 py-0.5 text-[10px] font-semibold rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                          Live
                        </span>
                      )}
                    </div>
                    <p className="text-[var(--accent-2)] text-sm">{p.tagline}</p>
                  </div>
                  <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noopener noreferrer"
                        className="text-[var(--text-3)] hover:text-white transition-colors">
                        <GithubIcon size={16} />
                      </a>
                    )}
                    {p.link && (
                      <a href={p.link} target="_blank" rel="noopener noreferrer"
                        className="text-[var(--text-3)] hover:text-white transition-colors">
                        <ExternalLink size={15} />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-[var(--text-2)] text-sm leading-relaxed mb-4 relative">{p.description}</p>
                <div className="flex flex-wrap gap-1.5 relative">
                  {p.tech.map((t) => (
                    <span key={t}
                      className="px-2.5 py-1 text-xs rounded-lg bg-white/[0.04] text-[var(--text-3)] border border-[var(--border)]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section id="achievements" className="px-4 md:px-8 py-20 border-t border-[var(--border)] dot-grid">
        <div className="max-w-4xl mx-auto">
          <p className="text-[var(--accent)] font-mono text-xs mb-3 tracking-[0.2em] uppercase">Achievements</p>
          <h2 className="text-3xl font-black text-white mb-8">Competition record</h2>

          {/* medal summary */}
          <div className="grid grid-cols-4 gap-3 mb-8">
            {[
              { emoji: '🥇', count: medalCount['1st'], label: 'Gold', color: 'border-yellow-500/20 bg-yellow-500/5' },
              { emoji: '🥈', count: medalCount['2nd'], label: 'Silver', color: 'border-slate-400/20 bg-slate-400/5' },
              { emoji: '🥉', count: medalCount['3rd'], label: 'Bronze', color: 'border-orange-500/20 bg-orange-500/5' },
              { emoji: '⭐', count: medalCount['Award'], label: 'Special', color: 'border-purple-500/20 bg-purple-500/5' },
            ].map((m) => (
              <div key={m.label} className={`flex flex-col items-center justify-center py-4 rounded-2xl border ${m.color}`}>
                <span className="text-2xl mb-1">{m.emoji}</span>
                <span className="text-2xl font-black text-white">{m.count}</span>
                <span className="text-[10px] text-[var(--text-3)] uppercase tracking-wider">{m.label}</span>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-2">
            {achievements.map((a, i) => (
              <div key={i}
                className="flex items-center gap-3 px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--bg-2)] hover:border-[var(--border-2)] hover:bg-[var(--bg-3)] transition-all duration-200">
                <span className={`flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-lg text-sm
                  ${a.place === '1st' ? 'bg-yellow-500/10'
                    : a.place === '2nd' ? 'bg-slate-400/10'
                    : a.place === '3rd' ? 'bg-orange-500/10'
                    : 'bg-purple-500/10'}`}>
                  {a.place === '1st' ? '🥇' : a.place === '2nd' ? '🥈' : a.place === '3rd' ? '🥉' : '⭐'}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="text-[var(--text-2)] text-sm font-medium truncate">{a.event}</div>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="text-[var(--text-3)] text-xs">{a.type}</span>
                    {a.national && (
                      <span className="px-1.5 py-px text-[9px] font-bold rounded bg-[var(--accent)]/10 text-[var(--accent-2)] border border-[var(--accent)]/15 tracking-wider uppercase">
                        National
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-3 p-4 rounded-2xl border border-[var(--accent)]/15 bg-[var(--accent-glow)]">
            <Trophy size={15} className="text-[var(--accent)] flex-shrink-0" />
            <p className="text-[var(--text-2)] text-sm">
              Member of <span className="text-white font-semibold">Roboknights</span> — the premier robotics club at DPS RK Puram
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-4 md:px-8 py-20 border-t border-[var(--border)]">
        <div className="max-w-4xl mx-auto">
          <p className="text-[var(--accent)] font-mono text-xs mb-3 tracking-[0.2em] uppercase">Contact</p>
          <h2 className="text-4xl font-black text-white mb-3">Get in touch</h2>
          <p className="text-[var(--text-2)] mb-10 max-w-sm text-sm leading-relaxed">
            Want to collaborate, talk robotics, or just say hi?
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href="mailto:ojhaaryamman@gmail.com"
              className="flex items-center gap-2.5 px-6 py-3 bg-[var(--accent)] text-white rounded-xl text-sm font-semibold hover:bg-[var(--accent-2)] transition-all hover:shadow-lg hover:shadow-indigo-500/20">
              <Mail size={15} /> ojhaaryamman@gmail.com
            </a>
            <a href="https://github.com/Ari191210" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2.5 px-5 py-3 border border-[var(--border-2)] text-[var(--text-2)] rounded-xl text-sm font-medium hover:text-white hover:border-[var(--text-3)] transition-all bg-white/[0.02]">
              <GithubIcon size={15} /> GitHub
            </a>
            <a href="https://www.linkedin.com/in/aryamman-ojha-4429462a4" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2.5 px-5 py-3 border border-[var(--border-2)] text-[var(--text-2)] rounded-xl text-sm font-medium hover:text-white hover:border-[var(--text-3)] transition-all bg-white/[0.02]">
              <LinkedInIcon size={15} /> LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-4 md:px-8 py-6 border-t border-[var(--border)]">
        <div className="max-w-4xl mx-auto flex items-center justify-between text-[var(--text-3)] text-xs">
          <span className="font-medium">Aryamman Ojha</span>
          <span>Next.js · Vercel · 2026</span>
        </div>
      </footer>

    </main>
  );
}
