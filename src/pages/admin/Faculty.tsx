import React, { useState } from 'react';
import { Plus, Eye, Edit2, Users, BookOpen, Mail } from 'lucide-react';
import { PageHeader, StatCard, Avatar, Modal } from '../../components/UI';
import { faculty, students } from '../../data/mockData';
import { useToastStore } from '../../store';

function FacultyDetailModal({ member, onClose }: { member: typeof faculty[0]; onClose: () => void }) {
  const assignedStudents = students.filter(s => s.mentor === member.id);

  return (
    <Modal open onClose={onClose} title={`${member.name} — Faculty Profile`} size="lg"
      footer={<button className="btn btn-secondary" onClick={onClose}>Close</button>}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', gap: 16, padding: '14px 16px', borderRadius: 10, background: 'var(--bg-surface-elevated)', alignItems: 'center' }}>
          <Avatar initials={member.initials} size="lg" color="#0891b2" />
          <div>
            <div style={{ fontSize: 18, fontWeight: 700 }}>{member.name}</div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{member.designation} · {member.department}</div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{member.email}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 3 }}>{member.experience} years experience</div>
          </div>
        </div>

        <div>
          <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 8 }}>Subjects Taught</div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {member.subjects.map(s => (
              <span key={s} style={{ padding: '4px 12px', borderRadius: 20, fontSize: 12, background: 'rgba(8,145,178,0.1)', color: '#0891b2' }}>
                📚 {s}
              </span>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div style={{ padding: '14px', borderRadius: 10, background: 'var(--bg-surface-elevated)', textAlign: 'center' }}>
            <div style={{ fontSize: 24, fontWeight: 800, color: '#4f46e5' }}>{member.studentsCount}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Total Students</div>
          </div>
          <div style={{ padding: '14px', borderRadius: 10, background: 'var(--bg-surface-elevated)', textAlign: 'center' }}>
            <div style={{ fontSize: 24, fontWeight: 800, color: '#f59e0b' }}>{member.assignmentsPending}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Pending Reviews</div>
          </div>
        </div>

        {assignedStudents.length > 0 && (
          <div>
            <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 8 }}>Assigned Mentees ({assignedStudents.length})</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {assignedStudents.map(s => (
                <div key={s.id} style={{ display: 'flex', gap: 6, alignItems: 'center', padding: '5px 10px', borderRadius: 8, background: 'var(--bg-surface-elevated)', fontSize: 13 }}>
                  <Avatar initials={s.initials} size="sm" color="#4f46e5" />
                  {s.name.split(' ')[0]}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}

export default function AdminFaculty() {
  const { addToast } = useToastStore();
  const [viewing, setViewing] = useState<typeof faculty[0] | null>(null);
  const [search, setSearch] = useState('');

  const filtered = faculty.filter(f =>
    !search || f.name.toLowerCase().includes(search.toLowerCase()) ||
    f.subjects.some(s => s.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="page-content animate-fade">
      <PageHeader
        title="Faculty Management"
        subtitle={`${faculty.length} faculty members · ${new Set(faculty.map(f => f.department)).size} departments`}
        actions={
          <button className="btn btn-primary btn-sm" onClick={() => addToast({ type: 'info', title: 'Coming soon', message: 'Faculty creation via admin panel.' })}>
            <Plus size={14} /> Add Faculty
          </button>
        }
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12, marginBottom: 24 }}>
        <StatCard title="Total Faculty" value={faculty.length} icon={<Users size={16} />} color="primary" />
        <StatCard title="Departments" value={new Set(faculty.map(f => f.department)).size} icon={<BookOpen size={16} />} color="primary" />
        <StatCard title="Pending Reviews" value={faculty.reduce((a, f) => a + f.assignmentsPending, 0)} icon={<Edit2 size={16} />} color="warning" />
        <StatCard title="Total Students" value={faculty.reduce((a, f) => a + f.studentsCount, 0)} icon={<Users size={16} />} color="success" />
      </div>

      <div style={{ marginBottom: 16 }}>
        <input className="input" style={{ maxWidth: 360 }} placeholder="Search by name or subject..."
          value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 16 }}>
        {filtered.map(f => (
          <div key={f.id} className="card" style={{ padding: 22 }}>
            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginBottom: 14 }}>
              <Avatar initials={f.initials} size="md" color="#0891b2" />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{f.name}</div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{f.designation}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{f.department}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 14, fontWeight: 700 }}>{f.experience}y</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>exp.</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
              {f.subjects.map(s => (
                <span key={s} style={{ fontSize: 11, padding: '2px 8px', borderRadius: 10, background: 'rgba(8,145,178,0.1)', color: '#0891b2' }}>
                  {s}
                </span>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 14 }}>
              <div style={{ padding: '8px 10px', borderRadius: 8, background: 'var(--bg-surface-elevated)', textAlign: 'center' }}>
                <div style={{ fontSize: 16, fontWeight: 700, color: '#4f46e5' }}>{f.studentsCount}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Students</div>
              </div>
              <div style={{ padding: '8px 10px', borderRadius: 8, background: 'var(--bg-surface-elevated)', textAlign: 'center' }}>
                <div style={{ fontSize: 16, fontWeight: 700, color: '#f59e0b' }}>{f.assignmentsPending}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Pending</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn btn-secondary btn-sm" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setViewing(f)}>
                <Eye size={12} /> View
              </button>
              <button className="btn btn-ghost btn-sm" style={{ padding: '5px 10px' }}>
                <Mail size={12} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {viewing && <FacultyDetailModal member={viewing} onClose={() => setViewing(null)} />}
    </div>
  );
}
