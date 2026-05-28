import { Card } from '@/components/ui/card';
import { Spotlight } from '@/components/ui/spotlight';
import { SplineScene } from '@/components/ui/splite';
import { ExternalLink, Mail, Trophy, Code2, Cpu, ChevronDown } from 'lucide-react';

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

const skills = {
  Robotics: ['Arduino & Embedded C', 'Combat & Racing Robots', 'FPV Drones & Tuning', 'CAD & 3D Printing', 'Autonomous Navigation', 'Sensors & Electronics'],
  'Web & AI': ['Next.js / React', 'TypeScript', 'Tailwind CSS', 'Supabase / PostgreSQL', 'Claude AI API', 'Python Fundamentals'],
  Tools: ['Git & GitHub', 'Vercel', 'Arduino IDE', 'Supabase', 'Resend'],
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
  },
  {
    name: 'Competitive Robotics Systems',
    tagline: 'National-level hardware — 9 first-place wins',
    description:
      'Built a fleet of competition robots from scratch: a robosoccer bot with precision drivetrain control, 15kg and 8kg combat robots optimised for robowar, a 5-inch FPV racing drone, and an ongoing micromouse with colour-based path detection.',
    tech: ['Arduino', 'C++', 'Embedded Electronics', 'CAD', '3D Printing', 'FPV Drones'],
    live: false,
  },
  {
    name: 'RoboKnights Website',
    tagline: 'School Robotics Club Site',
    description:
      'Official website for RoboKnights, the robotics club at DPS RK Puram. Showcases the team, past competitions, and achievements.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/Ari191210/RoboKnights-Clan.github.io',
    live: false,
  },
];

const achievements = [
  { place: '1st', national: true,  event: 'IIIT-Delhi Robosoccer 2025 — Robosoccer' },
  { place: '1st', national: true,  event: 'Over Torque Sankalan 2025, DTU — Robo Race' },
  { place: '1st', national: true,  event: 'WARTEX 10.0 2024 — Robowar' },
  { place: '1st', national: true,  event: 'Technothon 2024 — Robowar' },
  { place: '1st', national: true,  event: 'Tinkerers 2024 — Robosoccer' },
  { place: '1st', national: true,  event: 'Chromatic Circuits 2024 — Roborace' },
  { place: '1st', national: true,  event: 'Spectrum Melange 2024 — Robosoccer' },
  { place: '1st', national: true,  event: 'Abhivyakti 2024 — Robowar' },
  { place: '1st', national: true,  event: 'ATLENT 4.0 2024 — Robowar' },
  { place: '2nd', national: true,  event: 'Silico Battles 2025 — Robowar' },
  { place: '2nd', national: true,  event: 'Code 2K25 — Robowar' },
  { place: '2nd', national: true,  event: 'Titan Clash ACON 4.0 2025 — Robo-Sumo' },
  { place: '2nd', national: true,  event: 'Robotronics 2025 — Robosoccer' },
  { place: '2nd', national: true,  event: 'Inter-DPS IT Fest Skyline 2025 — Drone Race' },
  { place: '2nd', national: true,  event: 'Tech Spectrum 2024 — Robosoccer' },
  { place: '3rd', national: true,  event: 'IILM Ignite 2025 — Robo Race' },
  { place: '3rd', national: true,  event: 'IILM Ignite 2025 — Drone Race' },
  { place: '3rd', national: true,  event: 'IILM Ignite 2025 — Robowar' },
  { place: '3rd', national: true,  event: 'Over Torque Sankalan 2025, DTU — Robo Race' },
  { place: '3rd', national: true,  event: 'Spectrum Melange 2024 — Roborace' },
  { place: 'Special', national: true, event: 'Best in Obstacle Master — Inter-DPS IT Fest 2024 (Drone)' },
];

export default function Page() {
  return (
    <main className="min-h-screen bg-[var(--bg)]">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 backdrop-blur-md border-b border-[var(--border)] bg-[var(--bg)]/80">
        <span className="font-semibold text-[var(--text)] tracking-tight">AO</span>
        <div className="flex items-center gap-6 text-sm text-[var(--text-2)]">
          {['About', 'Projects', 'Achievements', 'Contact'].map((s) => (
            <a
              key={s}
              href={`#${s.toLowerCase()}`}
              className="hover:text-[var(--text)] transition-colors"
            >
              {s}
            </a>
          ))}
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-20 min-h-screen">
        <Card className="mx-4 md:mx-8 mt-6 min-h-[calc(100vh-6rem)] bg-black/[0.96] relative overflow-hidden border-[var(--border)]">
          <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="white" />

          <div className="flex flex-col md:flex-row h-full min-h-[calc(100vh-8rem)]">
            {/* Left */}
            <div className="flex-1 p-8 md:p-12 relative z-10 flex flex-col justify-center">
              <p className="text-[var(--accent-2)] text-sm font-mono mb-4 tracking-widest uppercase">
                DPS RK Puram · Roboknights
              </p>
              <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 leading-tight mb-4">
                Aryamman
                <br />
                Ojha
              </h1>
              <p className="text-[var(--text-2)] text-lg md:text-xl max-w-md mb-8 leading-relaxed">
                Student developer & robotics competitor. I build AI-powered tools and robots that win competitions.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://studyledger.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 bg-[var(--accent)] text-white rounded-lg text-sm font-medium hover:bg-[var(--accent-2)] transition-colors"
                >
                  studyledger.in <ExternalLink size={14} />
                </a>
                <a
                  href="https://github.com/Ari191210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 border border-[var(--border)] text-[var(--text-2)] rounded-lg text-sm font-medium hover:text-[var(--text)] hover:border-[var(--text-3)] transition-colors"
                >
                  <GithubIcon size={14} /> GitHub
                </a>
              </div>
              <a
                href="#about"
                className="mt-12 flex items-center gap-2 text-[var(--text-3)] text-sm hover:text-[var(--text-2)] transition-colors w-fit"
              >
                Scroll down <ChevronDown size={14} className="animate-bounce" />
              </a>
            </div>

            {/* Right — Spline 3D */}
            <div className="flex-1 relative min-h-[300px] md:min-h-0">
              <SplineScene
                scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                className="w-full h-full"
              />
            </div>
          </div>
        </Card>
      </section>

      {/* About */}
      <section id="about" className="px-4 md:px-8 py-24">
        <div className="max-w-4xl mx-auto">
          <p className="text-[var(--accent)] font-mono text-sm mb-3 tracking-widest uppercase">About</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text)] mb-8">
            Builder by day,
            <br />
            competitor by weekend.
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <p className="text-[var(--text-2)] leading-relaxed text-lg">
              I&apos;m Aryamman Ojha, a Grade 11 student at DPS RK Puram and a core member of{' '}
              <span className="text-[var(--accent-2)]">Roboknights</span> — the school&apos;s
              competitive robotics club. I scored 95.4% in my Grade 10 boards and was awarded the{' '}
              <span className="text-[var(--accent-2)]">Blue Blazer for Academic Excellence</span> four years running.
            </p>
            <p className="text-[var(--text-2)] leading-relaxed text-lg">
              Outside academics I build things — combat robots, racing drones, and robosoccer bots that compete at national level.
              My software project{' '}
              <a href="https://studyledger.in" className="text-[var(--accent-2)] hover:underline">
                studyledger.in
              </a>{' '}
              is a production SaaS app with 41+ AI tools for students, built solo with Next.js, Supabase, and Claude AI.
            </p>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="px-4 md:px-8 py-16 border-t border-[var(--border)]">
        <div className="max-w-4xl mx-auto">
          <p className="text-[var(--accent)] font-mono text-sm mb-3 tracking-widest uppercase">Skills</p>
          <h2 className="text-3xl font-bold text-[var(--text)] mb-10">What I work with</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {Object.entries(skills).map(([category, items]) => (
              <div
                key={category}
                className="p-6 rounded-xl border border-[var(--border)] bg-[var(--bg-2)] hover:border-[var(--accent)] transition-colors"
              >
                <div className="flex items-center gap-2 mb-4">
                  {category === 'Robotics' && <Cpu size={16} className="text-[var(--accent)]" />}
                  {category === 'Web & AI' && <Code2 size={16} className="text-[var(--accent)]" />}
                  {category === 'Tools' && <GithubIcon size={16} />}
                  <h3 className="font-semibold text-[var(--text)]">{category}</h3>
                </div>
                <ul className="space-y-2">
                  {items.map((item) => (
                    <li key={item} className="text-[var(--text-2)] text-sm flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-[var(--accent)] flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="px-4 md:px-8 py-24 border-t border-[var(--border)]">
        <div className="max-w-4xl mx-auto">
          <p className="text-[var(--accent)] font-mono text-sm mb-3 tracking-widest uppercase">Projects</p>
          <h2 className="text-3xl font-bold text-[var(--text)] mb-10">Things I&apos;ve built</h2>
          <div className="grid gap-6">
            {projects.map((p) => (
              <div
                key={p.name}
                className="group p-6 rounded-xl border border-[var(--border)] bg-[var(--bg-2)] hover:border-[var(--accent)]/50 transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-[var(--text)] text-lg">{p.name}</h3>
                      {p.live && (
                        <span className="px-2 py-0.5 text-xs rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
                          Live
                        </span>
                      )}
                    </div>
                    <p className="text-[var(--accent-2)] text-sm">{p.tagline}</p>
                  </div>
                  <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noopener noreferrer">
                        <GithubIcon size={16} />
                      </a>
                    )}
                    {p.link && (
                      <a href={p.link} target="_blank" rel="noopener noreferrer">
                        <ExternalLink size={16} className="text-[var(--text-2)] hover:text-[var(--text)] transition-colors" />
                      </a>
                    )}
                  </div>
                </div>
                <p className="text-[var(--text-2)] text-sm leading-relaxed mb-4">{p.description}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-1 text-xs rounded-md bg-[var(--bg-3)] text-[var(--text-3)] border border-[var(--border)]"
                    >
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
      <section id="achievements" className="px-4 md:px-8 py-24 border-t border-[var(--border)]">
        <div className="max-w-4xl mx-auto">
          <p className="text-[var(--accent)] font-mono text-sm mb-3 tracking-widest uppercase">Achievements</p>
          <h2 className="text-3xl font-bold text-[var(--text)] mb-10">Competition record</h2>
          <div className="grid md:grid-cols-2 gap-3">
            {achievements.map((a, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-4 rounded-lg border border-[var(--border)] bg-[var(--bg-2)] hover:border-[var(--accent)]/40 transition-colors"
              >
                <div
                  className={`flex-shrink-0 w-20 text-center px-2 py-1 rounded-md text-xs font-bold ${
                    a.place === '1st'
                      ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20'
                      : a.place === '2nd'
                      ? 'bg-slate-400/10 text-slate-300 border border-slate-400/20'
                      : a.place === '3rd'
                      ? 'bg-orange-600/10 text-orange-400 border border-orange-600/20'
                      : 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                  }`}
                >
                  {a.place === '1st' ? '🥇 1st'
                    : a.place === '2nd' ? '🥈 2nd'
                    : a.place === '3rd' ? '🥉 3rd'
                    : '⭐ Award'}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[var(--text-2)] text-sm">{a.event}</span>
                    {a.national && (
                      <span className="px-1.5 py-0.5 text-[10px] font-semibold rounded bg-[var(--accent)]/10 text-[var(--accent-2)] border border-[var(--accent)]/20 tracking-wide uppercase">
                        National
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex items-center gap-3 p-4 rounded-lg border border-[var(--accent)]/20 bg-[var(--accent-glow)]">
            <Trophy size={16} className="text-[var(--accent)] flex-shrink-0" />
            <p className="text-[var(--text-2)] text-sm">
              Member of <span className="text-[var(--accent-2)] font-medium">Roboknights</span> — the
              premier robotics club at DPS RK Puram
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-4 md:px-8 py-24 border-t border-[var(--border)]">
        <div className="max-w-4xl mx-auto">
          <p className="text-[var(--accent)] font-mono text-sm mb-3 tracking-widest uppercase">Contact</p>
          <h2 className="text-3xl font-bold text-[var(--text)] mb-4">Get in touch</h2>
          <p className="text-[var(--text-2)] mb-10 max-w-md">
            Want to collaborate on a project, talk robotics, or just say hi? I&apos;m always open to a conversation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="mailto:ojhaaryamman@gmail.com"
              className="flex items-center gap-3 px-6 py-3 bg-[var(--accent)] text-white rounded-lg text-sm font-medium hover:bg-[var(--accent-2)] transition-colors"
            >
              <Mail size={16} /> ojhaaryamman@gmail.com
            </a>
            <a
              href="https://github.com/Ari191210"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-6 py-3 border border-[var(--border)] text-[var(--text-2)] rounded-lg text-sm font-medium hover:text-[var(--text)] hover:border-[var(--text-3)] transition-colors"
            >
              <GithubIcon size={16} /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/aryamman-ojha-4429462a4"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-6 py-3 border border-[var(--border)] text-[var(--text-2)] rounded-lg text-sm font-medium hover:text-[var(--text)] hover:border-[var(--text-3)] transition-colors"
            >
              <LinkedInIcon size={16} /> LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-4 md:px-8 py-8 border-t border-[var(--border)]">
        <div className="max-w-4xl mx-auto flex items-center justify-between text-[var(--text-3)] text-sm">
          <span>Aryamman Ojha</span>
          <span>Built with Next.js · Deployed on Vercel</span>
        </div>
      </footer>
    </main>
  );
}
