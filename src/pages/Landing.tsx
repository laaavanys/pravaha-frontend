import React from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen, Code2, Trophy, Users, Lightbulb, BarChart3, ArrowRight,
  Star, CheckCircle, Zap, Target, TrendingUp, ChevronRight
} from 'lucide-react';
import { AppIcon } from '../components/AppIcon';

const features = [
  {
    icon: BookOpen, title: 'Academic Tracking', color: '#4f46e5',
    description: 'Track semester performance, subject-wise marks, attendance, and examination history in one unified view.'
  },
  {
    icon: Code2, title: 'Coding Activity', color: '#0891b2',
    description: 'Connect GitHub, Codeforces, and WakaTime to view coding activity indicators transparently.'
  },
  {
    icon: Users, title: 'Mentorship', color: '#10b981',
    description: 'Find faculty mentors by skills and career path. Schedule sessions and grow professionally.'
  },
  {
    icon: Lightbulb, title: 'AI-Assisted Insights', color: '#f59e0b',
    description: 'Receive supportive AI-generated guidance—not authoritative decisions—to navigate your academic journey.'
  },
  {
    icon: Trophy, title: 'Gamification', color: '#8b5cf6',
    description: 'Earn XP, unlock badges, maintain streaks, and compete on the department leaderboard.'
  },
  {
    icon: BarChart3, title: 'Smart Dashboards', color: '#ec4899',
    description: 'Role-specific dashboards for students, faculty, and admin with real-time progress visualization.'
  },
];

const forRoles = [
  {
    role: 'For Students',
    icon: Star,
    color: '#4f46e5',
    points: [
      'Personal learning dashboard with progress story',
      'Unified academic + coding activity view',
      'Gamification with XP, badges, and streaks',
      'Mentorship ecosystem and session scheduling',
      'Interview experience repository',
      'AI assistant for guidance and queries',
    ]
  },
  {
    role: 'For Faculty',
    icon: Target,
    color: '#0891b2',
    points: [
      'Student monitoring with transparent indicators',
      'Assignment management and submission review',
      'AI-assisted student guidance (not decisions)',
      'Analytics dashboard for class performance',
      'Mentorship management tools',
      'Support flag system with clear explanations',
    ]
  },
  {
    role: 'For Institutions',
    icon: TrendingUp,
    color: '#10b981',
    points: [
      'Department-level analytics and trends',
      'Configurable academic thresholds',
      'Student engagement and activity insights',
      'Role management and user administration',
      'Semester performance comparisons',
      'Institutional health at a glance',
    ]
  },
];

export default function LandingPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', color: 'var(--text-primary)' }}>
      {/* Navigation */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: 'rgba(var(--bg-base-rgb, 255,255,255), 0.9)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border-default)',
        padding: '0 32px', height: 60,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg, #4f46e5, #06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: '#fff', fontWeight: 800, fontSize: 14 }}>P</span>
          </div>
          <span style={{ fontWeight: 800, fontSize: 17, letterSpacing: '-0.3px' }}>PRAVAHA</span>
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <Link to="/login" className="btn btn-ghost btn-sm">Sign In</Link>
          <Link to="/login" className="btn btn-primary btn-sm">Get Started <ArrowRight size={14} /></Link>
        </div>
      </nav>

      {/* Hero */}
      <section style={{
        padding: '100px 32px 80px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }} className="hero-gradient">
        <div style={{
          position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
          width: 600, height: 300,
          background: 'radial-gradient(ellipse, rgba(79,70,229,0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 14px', background: 'var(--info-bg)', border: '1px solid rgba(79,70,229,0.2)', borderRadius: 20, marginBottom: 24 }}>
          <Zap size={12} style={{ color: '#818cf8' }} />
          <span style={{ fontSize: 12, fontWeight: 600, color: '#818cf8' }}>Final Year Mega Project 2024</span>
        </div>

        <h1 style={{ fontSize: 56, fontWeight: 900, lineHeight: 1.1, letterSpacing: '-2px', marginBottom: 20, maxWidth: 720, margin: '0 auto 20px' }}>
          One Platform.{' '}
          <span style={{ background: 'linear-gradient(135deg, #4f46e5, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            One View.
          </span>
          <br />Continuous Growth.
        </h1>

        <p style={{ fontSize: 18, color: 'var(--text-secondary)', maxWidth: 560, margin: '20px auto 40px', lineHeight: 1.7 }}>
          Connect academic progress, coding activity, engagement, mentorship and intelligent insights in one institutional platform built for modern students.
        </p>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/login" className="btn btn-primary btn-lg">
            Get Started <ArrowRight size={18} />
          </Link>
          <Link to="/login" className="btn btn-secondary btn-lg">
            Explore Platform
          </Link>
        </div>

        {/* Stats */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 48, marginTop: 64, flexWrap: 'wrap' }}>
          {[['312+', 'Students'], ['24', 'Faculty'], ['6', 'Modules'], ['AI-powered', 'Insights']].map(([val, label]) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 28, fontWeight: 800, background: 'linear-gradient(135deg, #4f46e5, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{val}</div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Dashboard Preview Mockup */}
      <section style={{ padding: '40px 32px 80px', maxWidth: 1100, margin: '0 auto' }}>
        <div style={{
          borderRadius: 16, border: '1px solid var(--border-default)',
          overflow: 'hidden', boxShadow: '0 40px 80px rgba(0,0,0,0.12)',
          background: 'var(--bg-surface)',
        }}>
          {/* Browser chrome */}
          <div style={{ background: 'var(--bg-surface-elevated)', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 6, borderBottom: '1px solid var(--border-default)' }}>
            {['#ef4444', '#f59e0b', '#10b981'].map(c => (
              <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />
            ))}
            <div style={{ flex: 1, margin: '0 16px', height: 22, background: 'var(--bg-surface)', borderRadius: 4, display: 'flex', alignItems: 'center', paddingLeft: 10 }}>
              <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>pravaha.college.edu/student/dashboard</span>
            </div>
          </div>

          {/* Mock dashboard */}
          <div style={{ display: 'flex', height: 380 }}>
            {/* Sidebar preview */}
            <div style={{ width: 160, background: '#0f172a', padding: 12, flexShrink: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 20, paddingBottom: 12, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ width: 22, height: 22, borderRadius: 5, background: 'linear-gradient(135deg, #4f46e5, #06b6d4)' }} />
                <span style={{ color: '#f1f5f9', fontWeight: 700, fontSize: 12 }}>PRAVAHA</span>
              </div>
              {['Dashboard', 'Academics', 'Assignments', 'Coding', 'Gamification', 'Mentorship'].map((item, i) => (
                <div key={item} style={{
                  padding: '6px 8px', borderRadius: 6, marginBottom: 2,
                  background: i === 0 ? 'rgba(79,70,229,0.2)' : 'transparent',
                  color: i === 0 ? '#a5b4fc' : '#475569', fontSize: 11, fontWeight: 500,
                }}>
                  {item}
                </div>
              ))}
            </div>

            {/* Content preview */}
            <div style={{ flex: 1, padding: 20, overflow: 'hidden' }}>
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontWeight: 700, fontSize: 15 }}>Good morning, Lavanya</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Your progress is moving consistently this week.</div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 16 }}>
                {[['82%', 'Academic Score', '#4f46e5'], ['18/20', 'Assignments', '#10b981'], ['74%', 'Coding Activity', '#0891b2'], ['12', 'Day Streak', '#f59e0b']].map(([val, label, color]) => (
                  <div key={label} style={{ padding: '12px', borderRadius: 8, background: 'var(--bg-surface-elevated)', border: '1px solid var(--border-default)' }}>
                    <div style={{ fontSize: 18, fontWeight: 700, color }}>{val}</div>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>{label}</div>
                  </div>
                ))}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div style={{ padding: 12, borderRadius: 8, background: 'var(--bg-surface-elevated)', border: '1px solid var(--border-default)' }}>
                  <div style={{ fontSize: 11, fontWeight: 600, marginBottom: 8 }}>Semester Performance</div>
                  <div style={{ display: 'flex', gap: 3, alignItems: 'flex-end', height: 50 }}>
                    {[79, 83, 80, 85, 81, 82].map((v, i) => (
                      <div key={i} style={{ flex: 1, background: '#4f46e5', borderRadius: '3px 3px 0 0', height: `${v - 60}%`, opacity: 0.5 + i * 0.1 }} />
                    ))}
                  </div>
                </div>
                <div style={{ padding: 12, borderRadius: 8, background: 'linear-gradient(135deg, rgba(79,70,229,0.08), rgba(6,182,212,0.05))', border: '1px solid rgba(79,70,229,0.2)' }}>
                  <div style={{ fontSize: 11, fontWeight: 600, marginBottom: 6 }}><AppIcon name="sparkles" size={12} color="#818cf8" /> AI Insight</div>
                  <div style={{ fontSize: 11, color: 'var(--text-secondary)', lineHeight: 1.5 }}>Your coding consistency improved 18% this week. 2 assignments are approaching deadlines.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How PRAVAHA Works */}
      <section style={{ padding: '80px 32px', background: 'var(--bg-surface)', borderTop: '1px solid var(--border-default)', borderBottom: '1px solid var(--border-default)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 style={{ fontSize: 36, fontWeight: 800, letterSpacing: '-0.5px', marginBottom: 12 }}>How PRAVAHA Works</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 16 }}>Built for every stakeholder in the academic ecosystem</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
            {forRoles.map(({ role, icon: Icon, color, points }) => (
              <div key={role} style={{
                padding: 28, borderRadius: 16, border: '1px solid var(--border-default)',
                background: 'var(--bg-base)', transition: 'all 0.25s ease',
              }}
                className="feature-card"
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                  <div style={{ padding: 10, borderRadius: 10, background: color + '15' }}>
                    <Icon size={20} style={{ color }} />
                  </div>
                  <h3 style={{ fontSize: 17, fontWeight: 700 }}>{role}</h3>
                </div>
                {points.map(point => (
                  <div key={point} style={{ display: 'flex', gap: 8, marginBottom: 10, alignItems: 'flex-start' }}>
                    <CheckCircle size={14} style={{ color: '#10b981', flexShrink: 0, marginTop: 2 }} />
                    <span style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{point}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section style={{ padding: '80px 32px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 style={{ fontSize: 36, fontWeight: 800, letterSpacing: '-0.5px', marginBottom: 12 }}>Core Features</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 16 }}>Everything you need to track, grow, and succeed</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {features.map(({ icon: Icon, title, color, description }) => (
              <div key={title} className="feature-card">
                <div style={{ padding: 10, borderRadius: 10, background: color + '15', width: 'fit-content', marginBottom: 14 }}>
                  <Icon size={20} style={{ color }} />
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>{title}</h3>
                <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 32px', background: 'linear-gradient(135deg, #1e1b4b, #0c1445)', textAlign: 'center' }}>
        <h2 style={{ fontSize: 36, fontWeight: 800, color: '#f1f5f9', marginBottom: 16, letterSpacing: '-0.5px' }}>
          Ready to experience PRAVAHA?
        </h2>
        <p style={{ color: '#94a3b8', fontSize: 16, marginBottom: 32, maxWidth: 480, margin: '0 auto 32px' }}>
          Sign in with a demo account to explore the full platform experience.
        </p>
        <Link to="/login" className="btn btn-primary btn-lg" style={{ margin: 'auto' }}>
          Explore Platform <ArrowRight size={18} />
        </Link>
      </section>

      {/* Footer */}
      <footer style={{ padding: '24px 32px', borderTop: '1px solid var(--border-default)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 24, height: 24, borderRadius: 6, background: 'linear-gradient(135deg, #4f46e5, #06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: '#fff', fontWeight: 800, fontSize: 11 }}>P</span>
          </div>
          <span style={{ fontWeight: 700 }}>PRAVAHA</span>
          <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>· Final Year Mega Project</span>
        </div>
        <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>
          PRAVAHA — One Platform. One View. Continuous Student Growth.
        </span>
      </footer>
    </div>
  );
}
