import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, ArrowRight, BookOpen, Code2, Trophy, Users } from 'lucide-react';
import { useAuthStore, useToastStore } from '../store';

const schema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
  remember: z.boolean().optional(),
});

type FormData = z.infer<typeof schema>;

const demoAccounts = [
  { role: 'Student', email: 'student@pravaha.edu', password: 'student123', color: '#4f46e5' },
  { role: 'Faculty', email: 'faculty@pravaha.edu', password: 'faculty123', color: '#0891b2' },
  { role: 'Admin/HOD', email: 'admin@pravaha.edu', password: 'admin123', color: '#7c3aed' },
];

export default function LoginPage() {
  const { login } = useAuthStore();
  const { addToast } = useToastStore();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    const result = await login({ email: data.email, password: data.password });
    setIsLoading(false);

    if (result.success) {
      const { user } = useAuthStore.getState();
      addToast({ type: 'success', title: `Welcome back, ${user?.name.split(' ')[0]}!` });
      navigate(`/${user?.role}/dashboard`);
    } else {
      addToast({ type: 'error', title: 'Login failed', message: result.error || 'Check credentials' });
    }
  };

  const fillDemo = (account: typeof demoAccounts[0]) => {
    setValue('email', account.email);
    setValue('password', account.password);
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      background: 'var(--bg-base)',
    }}>
      {/* Left panel - Visual */}
      <div style={{
        flex: 1,
        background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0c1445 100%)',
        padding: '60px 48px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
      }}
        className="hide-on-mobile"
      >
        {/* Background decorative elements */}
        <div style={{
          position: 'absolute', top: -80, right: -80, width: 400, height: 400,
          borderRadius: '50%', background: 'radial-gradient(circle, rgba(79,70,229,0.15) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: -60, left: -60, width: 300, height: 300,
          borderRadius: '50%', background: 'radial-gradient(circle, rgba(6,182,212,0.1) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10,
            background: 'linear-gradient(135deg, #4f46e5, #06b6d4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ color: '#fff', fontWeight: 800, fontSize: 18 }}>P</span>
          </div>
          <div>
            <div style={{ color: '#f1f5f9', fontWeight: 800, fontSize: 20, letterSpacing: '-0.5px' }}>PRAVAHA</div>
            <div style={{ color: '#475569', fontSize: 12 }}>Student Development Platform</div>
          </div>
        </div>

        {/* Hero content */}
        <div style={{ maxWidth: 460 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 12px',
            background: 'rgba(79,70,229,0.15)', border: '1px solid rgba(79,70,229,0.3)',
            borderRadius: 20, marginBottom: 24,
          }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#818cf8', animation: 'pulse 2s ease infinite' }} />
            <span style={{ color: '#a5b4fc', fontSize: 12, fontWeight: 500 }}>Final Year Mega Project · PRAVAHA</span>
          </div>

          <h1 style={{ fontSize: 38, fontWeight: 800, color: '#f1f5f9', lineHeight: 1.2, marginBottom: 16, letterSpacing: '-1px' }}>
            One Platform.<br />
            <span style={{ background: 'linear-gradient(135deg, #818cf8, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              One View.
            </span><br />
            Continuous Growth.
          </h1>

          <p style={{ color: '#94a3b8', fontSize: 15, lineHeight: 1.7, marginBottom: 36 }}>
            Connect academic progress, coding activity, mentorship, engagement and intelligent insights in one institutional platform.
          </p>

          {/* Features */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {[
              { icon: BookOpen, label: 'Academic Tracking', color: '#4f46e5' },
              { icon: Code2, label: 'Coding Activity', color: '#0891b2' },
              { icon: Trophy, label: 'Gamification', color: '#f59e0b' },
              { icon: Users, label: 'Mentorship', color: '#10b981' },
            ].map(({ icon: Icon, label, color }) => (
              <div key={label} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '10px 14px', borderRadius: 10,
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
              }}>
                <div style={{ padding: 6, borderRadius: 7, background: color + '22' }}>
                  <Icon size={14} style={{ color }} />
                </div>
                <span style={{ color: '#cbd5e1', fontSize: 13 }}>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div style={{ color: '#334155', fontSize: 12 }}>
          © 2024 PRAVAHA · Built for students, by students
        </div>
      </div>

      {/* Right panel - Form */}
      <div style={{
        width: '100%', maxWidth: 480, padding: '48px 40px',
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
        overflowY: 'auto',
      }}>
        {/* Mobile logo */}
        <div style={{ marginBottom: 32, display: 'flex', alignItems: 'center', gap: 10 }} className="show-on-mobile">
          <div style={{ width: 36, height: 36, borderRadius: 8, background: 'linear-gradient(135deg, #4f46e5, #06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: '#fff', fontWeight: 800, fontSize: 16 }}>P</span>
          </div>
          <span style={{ fontWeight: 700, fontSize: 18 }}>PRAVAHA</span>
        </div>

        <div style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 6 }}>Sign in to PRAVAHA</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Enter your institutional credentials to continue</p>
        </div>

        {/* Demo accounts */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 500, marginBottom: 8 }}>
            Quick access — Demo accounts:
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {demoAccounts.map(acc => (
              <button
                key={acc.role}
                onClick={() => fillDemo(acc)}
                style={{
                  padding: '5px 12px', borderRadius: 20, fontSize: 12, fontWeight: 500,
                  background: acc.color + '15', color: acc.color,
                  border: `1px solid ${acc.color}30`, cursor: 'pointer', transition: 'all 0.15s ease',
                }}
                onMouseEnter={e => (e.currentTarget.style.background = acc.color + '25')}
                onMouseLeave={e => (e.currentTarget.style.background = acc.color + '15')}
              >
                {acc.role}
              </button>
            ))}
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <label className="input-label">Email / College ID</label>
            <input
              {...register('email')}
              className="input"
              placeholder="your.name@college.edu"
              autoComplete="email"
            />
            {errors.email && <div style={{ fontSize: 12, color: '#ef4444', marginTop: 4 }}>{errors.email.message}</div>}
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
              <label className="input-label" style={{ marginBottom: 0 }}>Password</label>
              <a href="#" style={{ fontSize: 12, color: 'var(--brand-primary)', textDecoration: 'none' }}>Forgot password?</a>
            </div>
            <div style={{ position: 'relative' }}>
              <input
                {...register('password')}
                className="input"
                type={showPassword ? 'text' : 'password'}
                placeholder="Your password"
                autoComplete="current-password"
                style={{ paddingRight: 40 }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.password && <div style={{ fontSize: 12, color: '#ef4444', marginTop: 4 }}>{errors.password.message}</div>}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <input {...register('remember')} type="checkbox" id="remember" style={{ width: 16, height: 16, accentColor: 'var(--brand-primary)' }} />
            <label htmlFor="remember" style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Remember me for 30 days</label>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={isLoading}
            style={{ width: '100%', justifyContent: 'center', padding: '11px', fontSize: 15, marginTop: 4 }}
          >
            {isLoading ? (
              <div style={{ width: 18, height: 18, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%' }} className="animate-spin" />
            ) : (
              <>Sign In <ArrowRight size={16} /></>
            )}
          </button>
        </form>

        <div style={{ marginTop: 32, padding: '16px', background: 'var(--bg-surface-elevated)', borderRadius: 10, border: '1px solid var(--border-default)' }}>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 500, marginBottom: 8 }}>Credentials reference:</div>
          {demoAccounts.map(acc => (
            <div key={acc.role} style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 4 }}>
              <span style={{ color: acc.color, fontWeight: 600 }}>{acc.role}:</span> {acc.email} / {acc.password}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hide-on-mobile { display: none !important; }
          .show-on-mobile { display: flex !important; }
        }
        .show-on-mobile { display: none; }
      `}</style>
    </div>
  );
}
