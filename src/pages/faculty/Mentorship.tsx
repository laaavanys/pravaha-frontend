import React, { useState } from 'react';
import { Calendar, Mail, Video, Plus, Check, Clock, Users } from 'lucide-react';
import { PageHeader, StatCard, Tabs, Avatar, Modal, EmptyState } from '../../components/UI';
import { mentors, mentoringSessions, students } from '../../data/mockData';
import { useToastStore } from '../../store';
import { AppIcon } from '../../components/AppIcon';

const myStudents = students;
const me = mentors[0];
const mySessions = mentoringSessions;

function ScheduleSessionModal({ onClose, onSubmit }: { onClose: () => void; onSubmit: () => void }) {
  const [form, setForm] = useState({ studentId: '', scheduledAt: '', duration: 45, platform: 'Google Meet', notes: '' });
  const upd = (k: string, v: string | number) => setForm(prev => ({ ...prev, [k]: v }));

  return (
    <Modal open onClose={onClose} title="Schedule Mentorship Session" size="md"
      footer={
        <>
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={onSubmit} disabled={!form.studentId || !form.scheduledAt}>
            <Calendar size={14} /> Schedule Session
          </button>
        </>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div>
          <label className="input-label">Student *</label>
          <select className="input" value={form.studentId} onChange={e => upd('studentId', e.target.value)}>
            <option value="">Select student...</option>
            {myStudents.map(s => <option key={s.id} value={s.id}>{s.name} ({s.rollNumber})</option>)}
          </select>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div>
            <label className="input-label">Date & Time *</label>
            <input className="input" type="datetime-local" value={form.scheduledAt} onChange={e => upd('scheduledAt', e.target.value)} />
          </div>
          <div>
            <label className="input-label">Duration (min)</label>
            <select className="input" value={form.duration} onChange={e => upd('duration', +e.target.value)}>
              {[30, 45, 60, 90].map(d => <option key={d}>{d}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label className="input-label">Platform</label>
          <select className="input" value={form.platform} onChange={e => upd('platform', e.target.value)}>
            {['Google Meet', 'Microsoft Teams', 'Zoom', 'In-Person'].map(p => <option key={p}>{p}</option>)}
          </select>
        </div>
        <div>
          <label className="input-label">Session Notes / Agenda</label>
          <textarea className="input" style={{ minHeight: 70, resize: 'vertical' }}
            placeholder="What will you discuss in this session?"
            value={form.notes} onChange={e => upd('notes', e.target.value)} />
        </div>
      </div>
    </Modal>
  );
}

export default function FacultyMentorship() {
  const { addToast } = useToastStore();
  const [activeTab, setActiveTab] = useState('Sessions');
  const [scheduling, setScheduling] = useState(false);
  const [localSessions, setLocalSessions] = useState(mySessions);

  const upcoming = localSessions.filter(s => s.status === 'scheduled');
  const completed = localSessions.filter(s => s.status === 'completed');

  const handleSchedule = () => {
    setScheduling(false);
    addToast({ type: 'success', title: 'Session scheduled', message: 'The student has been notified.' });
  };

  return (
    <div className="page-content animate-fade">
      <PageHeader
        title="Mentorship"
        subtitle="Manage student mentorship sessions and your mentor profile"
        actions={
          <button className="btn btn-primary" onClick={() => setScheduling(true)}>
            <Plus size={14} /> Schedule Session
          </button>
        }
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12, marginBottom: 24 }}>
        <StatCard title="My Students" value={me.studentsAssigned} icon={<Users size={16} />} color="primary" />
        <StatCard title="Upcoming" value={upcoming.length} icon={<Calendar size={16} />} color="primary" />
        <StatCard title="Completed" value={completed.length} icon={<Check size={16} />} color="success" />
        <StatCard title="Rating" value={me.rating} subtitle="out of 5" icon={<Users size={16} />} color="warning" />
      </div>

      <Tabs tabs={['Sessions', 'My Mentor Profile']} active={activeTab} onChange={setActiveTab} />
      <div style={{ marginTop: 20 }}>

        {activeTab === 'Sessions' && (
          <div style={{ display: 'grid', gap: 12 }}>
            {upcoming.length > 0 && (
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#818cf8', marginBottom: 10 }}>Upcoming Sessions</div>
                {upcoming.map(session => (
                  <div key={session.id} className="card" style={{ padding: 16, marginBottom: 8, border: '1px solid rgba(79,70,229,0.2)', background: 'rgba(79,70,229,0.04)' }}>
                    <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                      <div style={{ padding: 10, borderRadius: 10, background: 'rgba(79,70,229,0.1)', color: '#818cf8' }}>
                        <Calendar size={18} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 600, fontSize: 14 }}>Session with {session.mentorName}</div>
                        <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                          {new Date(session.scheduledAt).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })} at {new Date(session.scheduledAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{session.duration} min · {session.platform}</div>
                      </div>
                      <button className="btn btn-primary btn-sm">
                        <Video size={13} /> Join
                      </button>
                    </div>
                    {session.notes && <div style={{ marginTop: 10, fontSize: 13, color: 'var(--text-secondary)', padding: '8px 12px', background: 'var(--bg-surface-elevated)', borderRadius: 6 }}>
                      <AppIcon name="message" /> {session.notes}
                    </div>}
                  </div>
                ))}
              </div>
            )}

            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 10 }}>Past Sessions</div>
              {completed.length === 0 ? (
                <EmptyState icon={<Clock size={36} />} title="No completed sessions yet" description="Schedule your first session to get started." />
              ) : (
                <div className="table-container">
                  <table>
                    <thead><tr><th>Student</th><th>Date</th><th>Duration</th><th>Platform</th><th>Notes</th></tr></thead>
                    <tbody>
                      {completed.map(session => (
                        <tr key={session.id}>
                          <td style={{ fontWeight: 500 }}>{session.mentorName}</td>
                          <td>{new Date(session.scheduledAt).toLocaleDateString('en-IN')}</td>
                          <td>{session.duration} min</td>
                          <td>{session.platform}</td>
                          <td style={{ fontSize: 13, color: 'var(--text-secondary)', maxWidth: 200 }}>{session.notes || '—'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'My Mentor Profile' && (
          <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: 20 }}>
            <div className="card" style={{ padding: 24, textAlign: 'center' }}>
              <Avatar initials={me.initials} name={me.name} size="xl" color="#4f46e5" />
              <div style={{ marginTop: 14 }}>
                <div style={{ fontSize: 18, fontWeight: 700 }}>{me.name}</div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 10 }}>{me.designation} · {me.department}</div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{me.bio}</div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 16 }}>
                {[['Experience', `${me.experience}y`], ['Students', me.studentsAssigned], ['Rating', me.rating], ['Availability', me.availability]].map(([k, v]) => (
                  <div key={String(k)} style={{ padding: '10px', borderRadius: 8, background: 'var(--bg-surface-elevated)' }}>
                    <div style={{ fontSize: 15, fontWeight: 700 }}>{v}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{k}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="card" style={{ padding: 20 }}>
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 12 }}>Skills & Expertise</div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {me.skills.map(skill => (
                    <span key={skill} style={{ padding: '4px 12px', borderRadius: 20, fontSize: 13, background: 'rgba(79,70,229,0.1)', color: '#818cf8', border: '1px solid rgba(79,70,229,0.2)' }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="card" style={{ padding: 20 }}>
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 12 }}>Career Paths I Guide</div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {me.careerPaths.map(path => (
                    <span key={path} style={{ padding: '6px 14px', borderRadius: 8, fontSize: 13, background: 'var(--bg-surface-elevated)', border: '1px solid var(--border-default)', fontWeight: 500 }}>
                      {path}
                    </span>
                  ))}
                </div>
              </div>

              <div className="card" style={{ padding: 20 }}>
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 12 }}>My Mentees ({myStudents.length})</div>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {myStudents.slice(0, 4).map(s => (
                    <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', borderRadius: 8, background: 'var(--bg-surface-elevated)' }}>
                      <Avatar initials={s.initials} size="sm" color="#4f46e5" />
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 600 }}>{s.name.split(' ')[0]}</div>
                        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Sem {s.semester}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {scheduling && <ScheduleSessionModal onClose={() => setScheduling(false)} onSubmit={handleSchedule} />}
    </div>
  );
}
