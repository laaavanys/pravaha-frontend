import React, { useState } from 'react';
import { Plus, Eye, Check, X, Clock, Edit2, AlertCircle, CheckCircle, Upload } from 'lucide-react';
import { PageHeader, StatCard, Modal, Tabs, EmptyState } from '../../components/UI';
import { assignments, students } from '../../data/mockData';
import { useToastStore } from '../../store';
import type { Assignment, AssignmentStatus, AssignmentPriority } from '../../types';

const statusConfig: Record<AssignmentStatus, { label: string; color: string; bgColor: string }> = {
  pending: { label: 'Pending', color: '#f59e0b', bgColor: 'rgba(245,158,11,0.1)' },
  submitted: { label: 'Submitted', color: '#4f46e5', bgColor: 'rgba(79,70,229,0.1)' },
  reviewed: { label: 'Reviewed', color: '#10b981', bgColor: 'rgba(16,185,129,0.1)' },
  overdue: { label: 'Overdue', color: '#ef4444', bgColor: 'rgba(239,68,68,0.1)' },
};

function CreateAssignmentModal({ onClose, onSubmit }: { onClose: () => void; onSubmit: (data: Partial<Assignment>) => void }) {
  const [form, setForm] = useState({
    title: '', subject: '', description: '', deadline: '', maxMarks: 100, priority: 'medium' as AssignmentPriority
  });
  const upd = (k: string, v: string | number) => setForm(prev => ({ ...prev, [k]: v }));

  return (
    <Modal open onClose={onClose} title="Create New Assignment" size="md"
      footer={
        <>
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={() => onSubmit(form)} disabled={!form.title || !form.subject || !form.deadline}>
            <Plus size={14} /> Create Assignment
          </button>
        </>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div>
            <label className="input-label">Assignment Title *</label>
            <input className="input" placeholder="e.g. BST Implementation" value={form.title} onChange={e => upd('title', e.target.value)} />
          </div>
          <div>
            <label className="input-label">Subject *</label>
            <input className="input" placeholder="e.g. Algorithms" value={form.subject} onChange={e => upd('subject', e.target.value)} />
          </div>
        </div>
        <div>
          <label className="input-label">Description</label>
          <textarea className="input" style={{ minHeight: 80, resize: 'vertical' }}
            placeholder="Describe what students need to do..."
            value={form.description} onChange={e => upd('description', e.target.value)} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
          <div>
            <label className="input-label">Deadline *</label>
            <input className="input" type="datetime-local" value={form.deadline} onChange={e => upd('deadline', e.target.value)} />
          </div>
          <div>
            <label className="input-label">Max Marks</label>
            <input className="input" type="number" value={form.maxMarks} onChange={e => upd('maxMarks', +e.target.value)} />
          </div>
          <div>
            <label className="input-label">Priority</label>
            <select className="input" value={form.priority} onChange={e => upd('priority', e.target.value)}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>
      </div>
    </Modal>
  );
}

function ReviewModal({ assignment, onClose, onReview }: {
  assignment: Assignment; onClose: () => void;
  onReview: (id: string, marks: number, feedback: string) => void;
}) {
  const [marks, setMarks] = useState(assignment.marks ?? 0);
  const [feedback, setFeedback] = useState(assignment.feedback ?? '');
  const submitters = students.filter(s => s.semester === 6).slice(0, 3);

  return (
    <Modal open onClose={onClose} title={`Review: ${assignment.title}`} size="lg"
      footer={
        <>
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={() => onReview(assignment.id, marks, feedback)}>
            <Check size={14} /> Submit Review
          </button>
        </>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ padding: '12px 14px', borderRadius: 8, background: 'var(--bg-surface-elevated)' }}>
          <div style={{ fontWeight: 600, fontSize: 14 }}>{assignment.subject} · {assignment.faculty}</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Max marks: {assignment.maxMarks} · Due: {new Date(assignment.deadline).toLocaleDateString('en-IN')}</div>
        </div>

        <div>
          <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 10 }}>Submitted Students (sample)</div>
          {submitters.map(s => (
            <div key={s.id} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '8px 12px', borderRadius: 8, background: 'var(--bg-surface-elevated)', marginBottom: 6 }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: 'rgba(79,70,229,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: '#818cf8' }}>
                {s.initials}
              </div>
              <div style={{ flex: 1, fontSize: 13 }}>{s.name} <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>— {s.rollNumber}</span></div>
              <span className="badge badge-info">Submitted</span>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 12 }}>
          <div>
            <label className="input-label">Marks (out of {assignment.maxMarks})</label>
            <input className="input" type="number" min={0} max={assignment.maxMarks}
              value={marks} onChange={e => setMarks(+e.target.value)} />
            <div style={{ marginTop: 6, fontSize: 12, color: marks / assignment.maxMarks >= 0.8 ? '#10b981' : marks / assignment.maxMarks >= 0.5 ? '#f59e0b' : '#ef4444' }}>
              = {Math.round(marks / assignment.maxMarks * 100)}%
            </div>
          </div>
          <div>
            <label className="input-label">Feedback to Students</label>
            <textarea className="input" style={{ minHeight: 80, resize: 'vertical' }}
              placeholder="Provide constructive feedback..."
              value={feedback} onChange={e => setFeedback(e.target.value)} />
          </div>
        </div>
      </div>
    </Modal>
  );
}

export default function FacultyAssignments() {
  const { addToast } = useToastStore();
  const [localAssignments, setLocalAssignments] = useState(assignments);
  const [creating, setCreating] = useState(false);
  const [reviewing, setReviewing] = useState<Assignment | null>(null);
  const [activeTab, setActiveTab] = useState('All');

  const tabs = ['All', 'Pending Review', 'Reviewed', 'Overdue'];
  const toReview = localAssignments.filter(a => a.status === 'submitted').length;

  const filtered = localAssignments.filter(a => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Pending Review') return a.status === 'submitted';
    if (activeTab === 'Reviewed') return a.status === 'reviewed';
    if (activeTab === 'Overdue') return a.status === 'overdue';
    return true;
  });

  const handleCreate = (data: Partial<Assignment>) => {
    const newAssignment: Assignment = {
      id: `a${Date.now()}`,
      title: data.title!,
      subject: data.subject!,
      subjectCode: 'CS',
      faculty: 'Dr. Ramesh Kumar',
      facultyId: 'f1',
      description: data.description || '',
      deadline: data.deadline!,
      createdAt: new Date().toISOString(),
      maxMarks: data.maxMarks || 100,
      priority: (data.priority as any) || 'medium',
      status: 'pending',
    };
    setLocalAssignments(prev => [newAssignment, ...prev]);
    setCreating(false);
    addToast({ type: 'success', title: 'Assignment created!', message: `"${newAssignment.title}" has been posted.` });
  };

  const handleReview = (id: string, marks: number, feedback: string) => {
    setLocalAssignments(prev =>
      prev.map(a => a.id === id ? { ...a, status: 'reviewed' as const, marks, feedback } : a)
    );
    setReviewing(null);
    addToast({ type: 'success', title: 'Assignment reviewed!', message: `Marks and feedback have been submitted.` });
  };

  return (
    <div className="page-content animate-fade">
      <PageHeader
        title="Assignments"
        subtitle="Create and review student assignments"
        actions={
          <button className="btn btn-primary" onClick={() => setCreating(true)}>
            <Plus size={15} /> Create Assignment
          </button>
        }
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 12, marginBottom: 24 }}>
        <StatCard title="Total" value={localAssignments.length} icon={<Edit2 size={16} />} color="primary" />
        <StatCard title="Pending Review" value={toReview} icon={<Clock size={16} />} color="warning" />
        <StatCard title="Reviewed" value={localAssignments.filter(a => a.status === 'reviewed').length} icon={<CheckCircle size={16} />} color="success" />
        <StatCard title="Overdue" value={localAssignments.filter(a => a.status === 'overdue').length} icon={<AlertCircle size={16} />} color="danger" />
      </div>

      {toReview > 0 && (
        <div style={{ padding: '12px 16px', borderRadius: 8, background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.25)', marginBottom: 16, fontSize: 13 }}>
          <AlertCircle size={14} style={{ display: 'inline', color: '#f59e0b', marginRight: 6 }} />
          <strong style={{ color: '#f59e0b' }}>{toReview} submission{toReview !== 1 ? 's' : ''}</strong> waiting for your review.
        </div>
      )}

      <Tabs tabs={tabs} active={activeTab} onChange={setActiveTab} />

      <div style={{ marginTop: 16 }}>
        {filtered.length === 0 ? (
          <EmptyState icon={<Upload size={40} />} title="No assignments" description="Create an assignment to get started." />
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr><th>Title</th><th>Subject</th><th>Deadline</th><th>Max Marks</th><th>Priority</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {filtered.map(a => {
                  const status = statusConfig[a.status];
                  const daysLeft = Math.ceil((new Date(a.deadline).getTime() - Date.now()) / 86400000);
                  return (
                    <tr key={a.id}>
                      <td>
                        <div style={{ fontWeight: 600, fontSize: 13 }}>{a.title}</div>
                        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{a.faculty}</div>
                      </td>
                      <td>{a.subject}</td>
                      <td>
                        <div style={{ fontSize: 13 }}>{new Date(a.deadline).toLocaleDateString('en-IN')}</div>
                        <div style={{ fontSize: 11, color: daysLeft < 0 ? '#ef4444' : daysLeft < 3 ? '#f59e0b' : 'var(--text-muted)' }}>
                          {daysLeft < 0 ? `${Math.abs(daysLeft)}d overdue` : `${daysLeft}d left`}
                        </div>
                      </td>
                      <td>{a.maxMarks}</td>
                      <td>
                        <span style={{ fontSize: 12, padding: '2px 8px', borderRadius: 4, background: a.priority === 'high' ? 'rgba(239,68,68,0.1)' : a.priority === 'medium' ? 'rgba(245,158,11,0.1)' : 'rgba(16,185,129,0.1)', color: a.priority === 'high' ? '#ef4444' : a.priority === 'medium' ? '#f59e0b' : '#10b981' }}>
                          {a.priority.charAt(0).toUpperCase() + a.priority.slice(1)}
                        </span>
                      </td>
                      <td>
                        <span style={{ padding: '2px 8px', borderRadius: 4, fontSize: 12, fontWeight: 600, background: status.bgColor, color: status.color }}>
                          {status.label}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: 6 }}>
                          {a.status === 'submitted' && (
                            <button className="btn btn-primary btn-sm" onClick={() => setReviewing(a)}>
                              <Check size={12} /> Review
                            </button>
                          )}
                          <button className="btn btn-secondary btn-sm">
                            <Eye size={12} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {creating && <CreateAssignmentModal onClose={() => setCreating(false)} onSubmit={handleCreate} />}
      {reviewing && <ReviewModal assignment={reviewing} onClose={() => setReviewing(null)} onReview={handleReview} />}
    </div>
  );
}
