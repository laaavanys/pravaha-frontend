import React, { useState } from 'react';
import { Search, Calendar, Mail, Star, Filter, Users } from 'lucide-react';
import { PageHeader, StatCard, Tabs, Avatar, EmptyState } from '../../components/UI';
import { mentors, mentoringSessions } from '../../data/mockData';
import { AppIcon } from '../../components/AppIcon';

export default function MentorshipPage() {
  const [activeTab, setActiveTab] = useState('My Mentor');
  const [search, setSearch] = useState('');
  const [filterDept, setFilterDept] = useState('All');

  const myMentor = mentors[0]; // Dr. Kavitha Rajan
  const upcomingSession = mentoringSessions.find(s => s.status === 'scheduled');
  const pastSessions = mentoringSessions.filter(s => s.status === 'completed');

  const filteredMentors = mentors.filter(m => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.skills.some(s => s.toLowerCase().includes(search.toLowerCase())) ||
      m.careerPaths.some(c => c.toLowerCase().includes(search.toLowerCase()));
    const matchDept = filterDept === 'All' || m.department === filterDept;
    return matchSearch && matchDept;
  });

  const departments = ['All', ...new Set(mentors.map(m => m.department))];

  return (
    <div className="page-content animate-fade">
      <PageHeader title="Mentorship" subtitle="Connect with your mentor and grow professionally" />

      <Tabs tabs={['My Mentor', 'Mentor Directory', 'Sessions']} active={activeTab} onChange={setActiveTab} />
      <div style={{ marginTop: 20 }}>

        {activeTab === 'My Mentor' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 16 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {/* Mentor Profile */}
              <div className="card" style={{ padding: 28 }}>
                <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>
                  <Avatar initials={myMentor.initials} name={myMentor.name} size="xl" color="#4f46e5" />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                      <h2 style={{ fontSize: 20, fontWeight: 700 }}>{myMentor.name}</h2>
                      <div style={{ display: 'flex', gap: 1 }}>
                        {Array.from({ length: 5 }, (_, i) => (
                          <Star key={i} size={13} fill={i < Math.floor(myMentor.rating) ? '#f59e0b' : 'none'} style={{ color: '#f59e0b' }} />
                        ))}
                        <span style={{ fontSize: 12, color: 'var(--text-muted)', marginLeft: 4 }}>{myMentor.rating}</span>
                      </div>
                    </div>
                    <div style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 8 }}>
                      {myMentor.designation} · {myMentor.department}
                    </div>
                    <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6, margin: '0 0 14px' }}>{myMentor.bio}</p>

                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
                      {myMentor.skills.map(skill => (
                        <span key={skill} style={{ padding: '3px 10px', borderRadius: 20, fontSize: 12, background: 'rgba(79,70,229,0.1)', color: '#818cf8', border: '1px solid rgba(79,70,229,0.2)' }}>
                          {skill}
                        </span>
                      ))}
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 10 }}>
                      {[
                        ['Experience', `${myMentor.experience} years`],
                        ['Students', myMentor.studentsAssigned],
                        ['Availability', myMentor.availability],
                      ].map(([label, val]) => (
                        <div key={String(label)} style={{ padding: '10px 14px', borderRadius: 8, background: 'var(--bg-surface-elevated)' }}>
                          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 2 }}>{label}</div>
                          <div style={{ fontSize: 14, fontWeight: 600 }}>{val}</div>
                        </div>
                      ))}
                    </div>

                    <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
                      <button className="btn btn-primary btn-sm"><Calendar size={14} /> Request Session</button>
                      <button className="btn btn-secondary btn-sm"><Mail size={14} /> Send Email</button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Career Paths */}
              <div className="card" style={{ padding: 20 }}>
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 12 }}>Career Paths This Mentor Guides</div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {myMentor.careerPaths.map(path => (
                    <div key={path} style={{ padding: '8px 14px', borderRadius: 8, background: 'var(--bg-surface-elevated)', border: '1px solid var(--border-default)', fontSize: 13, fontWeight: 500 }}>
                      {path}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right column */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {/* Upcoming Session */}
              {upcomingSession && (
                <div style={{ padding: 20, borderRadius: 12, background: 'rgba(79,70,229,0.08)', border: '1px solid rgba(79,70,229,0.2)' }}>
                  <div style={{ fontWeight: 600, fontSize: 14, color: '#818cf8', marginBottom: 12 }}>Upcoming Session</div>
                  <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>
                    {new Date(upcomingSession.scheduledAt).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 8 }}>
                    {new Date(upcomingSession.scheduledAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })} · {upcomingSession.duration} min
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12 }}>
                    <strong>Platform:</strong> {upcomingSession.platform}
                  </div>
                  {upcomingSession.notes && (
                    <div style={{ fontSize: 13, color: 'var(--text-secondary)', padding: '8px 12px', borderRadius: 8, background: 'rgba(0,0,0,0.05)' }}>
                      <AppIcon name="message" /> {upcomingSession.notes}
                    </div>
                  )}
                  <button className="btn btn-primary btn-sm" style={{ marginTop: 12, width: '100%', justifyContent: 'center' }}>
                    Join Session
                  </button>
                </div>
              )}

              {/* Past Sessions */}
              <div className="card" style={{ padding: 20 }}>
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 12 }}>Past Sessions</div>
                {pastSessions.length > 0 ? pastSessions.map(session => (
                  <div key={session.id} style={{ padding: '10px 12px', borderRadius: 8, background: 'var(--bg-surface-elevated)', marginBottom: 8 }}>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>
                      {new Date(session.scheduledAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{session.duration} min · {session.platform}</div>
                    {session.notes && <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>{session.notes}</div>}
                    <span className="badge badge-success" style={{ marginTop: 6 }}>Completed</span>
                  </div>
                )) : (
                  <div style={{ fontSize: 13, color: 'var(--text-muted)', textAlign: 'center', padding: '20px 0' }}>No past sessions yet</div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Mentor Directory' && (
          <div>
            {/* Search and Filters */}
            <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
              <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
                <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  className="input"
                  style={{ paddingLeft: 36 }}
                  placeholder="Search by name, skill, or career path..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>
              <select className="input" style={{ width: 'auto' }} value={filterDept} onChange={e => setFilterDept(e.target.value)}>
                {departments.map(d => <option key={d}>{d}</option>)}
              </select>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 16 }}>
              {filteredMentors.map(mentor => (
                <div key={mentor.id} className="card" style={{ padding: 20 }}>
                  <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginBottom: 12 }}>
                    <Avatar initials={mentor.initials} name={mentor.name} size="md" color="#4f46e5" />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 15 }}>{mentor.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{mentor.designation} · {mentor.department}</div>
                      <div style={{ display: 'flex', gap: 1, marginTop: 3 }}>
                        {Array.from({ length: 5 }, (_, i) => (
                          <Star key={i} size={11} fill={i < Math.floor(mentor.rating) ? '#f59e0b' : 'none'} style={{ color: '#f59e0b' }} />
                        ))}
                        <span style={{ fontSize: 11, color: 'var(--text-muted)', marginLeft: 3 }}>{mentor.rating}</span>
                      </div>
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'right' }}>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{mentor.experience}y</div>
                      <div>exp.</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginBottom: 10 }}>
                    {mentor.skills.slice(0, 3).map(skill => (
                      <span key={skill} style={{ padding: '2px 8px', borderRadius: 12, fontSize: 11, background: 'rgba(79,70,229,0.08)', color: '#818cf8' }}>
                        {skill}
                      </span>
                    ))}
                    {mentor.skills.length > 3 && <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>+{mentor.skills.length - 3}</span>}
                  </div>

                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12 }}>
                    <AppIcon name="calendar" size={12} /> {mentor.availability}
                  </div>

                  <div style={{ display: 'flex', gap: 8 }}>
                    <button className="btn btn-secondary btn-sm" style={{ flex: 1, justifyContent: 'center' }}>View Profile</button>
                    <button className="btn btn-primary btn-sm" style={{ flex: 1, justifyContent: 'center' }}>Request</button>
                  </div>
                </div>
              ))}
            </div>

            {filteredMentors.length === 0 && (
              <EmptyState icon={<Users size={48} />} title="No mentors found" description="Try a different search or filter." />
            )}
          </div>
        )}

        {activeTab === 'Sessions' && (
          <div className="table-container">
            <table>
              <thead>
                <tr><th>Mentor</th><th>Date & Time</th><th>Duration</th><th>Platform</th><th>Status</th><th>Notes</th></tr>
              </thead>
              <tbody>
                {mentoringSessions.map(session => (
                  <tr key={session.id}>
                    <td style={{ fontWeight: 500 }}>{session.mentorName}</td>
                    <td style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                      {new Date(session.scheduledAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' } as any)}
                    </td>
                    <td>{session.duration} min</td>
                    <td>{session.platform}</td>
                    <td>
                      <span className={`badge badge-${session.status === 'completed' ? 'success' : session.status === 'scheduled' ? 'info' : 'neutral'}`}>
                        {session.status.charAt(0).toUpperCase() + session.status.slice(1)}
                      </span>
                    </td>
                    <td style={{ fontSize: 13, color: 'var(--text-secondary)', maxWidth: 200 }}>{session.notes || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
