import React, { useState } from 'react';
import { Upload, Clock, CheckCircle, AlertTriangle, X, Paperclip, Eye, Star } from 'lucide-react';
import { PageHeader, StatCard, Tabs, Modal, Badge, EmptyState } from '../../components/UI';
import { assignments } from '../../data/mockData';
import { useToastStore } from '../../store';
import type { Assignment, AssignmentStatus } from '../../types';

const statusConfig: Record<AssignmentStatus, { label: string; color: string; bgColor: string }> = {
  pending: { label: 'Pending', color: '#f59e0b', bgColor: 'rgba(245,158,11,0.1)' },
  submitted: { label: 'Submitted', color: '#4f46e5', bgColor: 'rgba(79,70,229,0.1)' },
  reviewed: { label: 'Reviewed', color: '#10b981', bgColor: 'rgba(16,185,129,0.1)' },
  overdue: { label: 'Overdue', color: '#ef4444', bgColor: 'rgba(239,68,68,0.1)' },
};

const priorityConfig = {
  high: { label: 'High', color: '#ef4444' },
  medium: { label: 'Medium', color: '#f59e0b' },
  low: { label: 'Low', color: '#10b981' },
};

function AssignmentCard({ assignment, onView, onSubmit }: {
  assignment: Assignment;
  onView: (a: Assignment) => void;
  onSubmit: (a: Assignment) => void;
}) {
  const status = statusConfig[assignment.status];
  const priority = priorityConfig[assignment.priority];
  const daysLeft = Math.ceil((new Date(assignment.deadline).getTime() - Date.now()) / 86400000);
  const isPast = daysLeft < 0;

  return (
    <div className="card" style={{ padding: 18, transition: 'all 0.2s ease' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
        <div style={{ flex: 1, minWidth: 0, marginRight: 12 }}>
          <div style={{ display: 'flex', gap: 6, marginBottom: 6, flexWrap: 'wrap' }}>
            <span style={{ padding: '2px 8px', borderRadius: 4, fontSize: 12, fontWeight: 600, background: status.bgColor, color: status.color }}>
              {status.label}
            </span>
            <span style={{ padding: '2px 8px', borderRadius: 4, fontSize: 12, background: priority.color + '15', color: priority.color }}>
              {priority.label} Priority
            </span>
          </div>
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 3, color: 'var(--text-primary)' }}>{assignment.title}</h3>
          <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            {assignment.subject} · {assignment.faculty}
          </div>
        </div>
        {assignment.marks !== undefined && (
          <div style={{ textAlign: 'right', flexShrink: 0 }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: assignment.marks >= 80 ? '#10b981' : '#f59e0b' }}>
              {assignment.marks}
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>/ {assignment.maxMarks}</div>
          </div>
        )}
      </div>

      <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: 12, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
        {assignment.description}
      </p>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
        <div style={{ display: 'flex', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: isPast ? '#ef4444' : 'var(--text-muted)' }}>
            <Clock size={12} />
            {isPast ? 'Overdue' : `${daysLeft} day${daysLeft !== 1 ? 's' : ''} left`}
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            Max: {assignment.maxMarks} marks
          </div>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <button className="btn btn-secondary btn-sm" onClick={() => onView(assignment)}>
            <Eye size={13} /> Details
          </button>
          {(assignment.status === 'pending' || assignment.status === 'overdue') && (
            <button className="btn btn-primary btn-sm" onClick={() => onSubmit(assignment)}>
              <Upload size={13} /> Submit
            </button>
          )}
        </div>
      </div>

      {assignment.feedback && (
        <div style={{ marginTop: 10, padding: '8px 12px', borderRadius: 6, background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)' }}>
          <div style={{ fontSize: 12, color: '#10b981', fontWeight: 600, marginBottom: 2 }}>Faculty Feedback</div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{assignment.feedback}</div>
        </div>
      )}
    </div>
  );
}

function SubmissionModal({ assignment, onClose, onSubmit }: {
  assignment: Assignment; onClose: () => void; onSubmit: (note: string) => void;
}) {
  const [note, setNote] = useState('');
  const [fileName, setFileName] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setFileName(file.name);
  };

  const handleSubmit = async () => {
    if (!fileName) { alert('Please attach a file'); return; }
    setIsSubmitting(true);
    await new Promise(r => setTimeout(r, 1000));
    setIsSubmitting(false);
    onSubmit(note);
  };

  return (
    <Modal
      open={true}
      onClose={onClose}
      title={`Submit: ${assignment.title}`}
      footer={
        <>
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit} disabled={isSubmitting || !fileName}>
            {isSubmitting ? 'Submitting...' : 'Submit Assignment'}
          </button>
        </>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ padding: '12px 14px', borderRadius: 8, background: 'var(--bg-surface-elevated)', border: '1px solid var(--border-default)' }}>
          <div style={{ fontSize: 13, fontWeight: 600 }}>{assignment.subject}</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Faculty: {assignment.faculty} · Max marks: {assignment.maxMarks}</div>
        </div>

        <div>
          <label className="input-label">Attach File *</label>
          <label style={{
            display: 'flex', alignItems: 'center', gap: 10, padding: '20px', border: '2px dashed var(--border-default)',
            borderRadius: 8, cursor: 'pointer', transition: 'all 0.15s ease', textAlign: 'center', justifyContent: 'center',
            background: fileName ? 'rgba(79,70,229,0.05)' : 'transparent',
          }}>
            <input type="file" style={{ display: 'none' }} onChange={handleFileChange} />
            <Paperclip size={16} style={{ color: fileName ? '#4f46e5' : 'var(--text-muted)' }} />
            <span style={{ fontSize: 13, color: fileName ? '#4f46e5' : 'var(--text-muted)' }}>
              {fileName || 'Click to upload your submission'}
            </span>
          </label>
          {fileName && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 6, fontSize: 12, color: '#10b981' }}>
              <CheckCircle size={12} /> {fileName} ready to submit
            </div>
          )}
        </div>

        <div>
          <label className="input-label">Submission Notes (Optional)</label>
          <textarea
            className="input"
            style={{ minHeight: 80, resize: 'vertical' }}
            placeholder="Add any notes about your submission..."
            value={note}
            onChange={e => setNote(e.target.value)}
          />
        </div>
      </div>
    </Modal>
  );
}

function AssignmentDetailModal({ assignment, onClose }: { assignment: Assignment; onClose: () => void }) {
  const status = statusConfig[assignment.status];
  return (
    <Modal open={true} onClose={onClose} title="Assignment Details" size="lg"
      footer={<button className="btn btn-secondary" onClick={onClose}>Close</button>}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div>
          <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
            <span style={{ padding: '3px 10px', borderRadius: 6, fontSize: 12, fontWeight: 600, background: status.bgColor, color: status.color }}>
              {status.label}
            </span>
          </div>
          <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>{assignment.title}</h3>
          <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{assignment.subject} ({assignment.subjectCode}) · {assignment.faculty}</div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {[
            ['Deadline', new Date(assignment.deadline).toLocaleString('en-IN')],
            ['Max Marks', String(assignment.maxMarks)],
            ['Priority', assignment.priority.charAt(0).toUpperCase() + assignment.priority.slice(1)],
            ['Created', new Date(assignment.createdAt).toLocaleDateString('en-IN')],
          ].map(([k, v]) => (
            <div key={k} style={{ padding: '10px 14px', borderRadius: 8, background: 'var(--bg-surface-elevated)' }}>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 500 }}>{k}</div>
              <div style={{ fontSize: 14, fontWeight: 600, marginTop: 2 }}>{v}</div>
            </div>
          ))}
        </div>

        <div>
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Description</div>
          <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{assignment.description}</p>
        </div>

        {assignment.marks !== undefined && (
          <div style={{ padding: '14px 16px', borderRadius: 10, background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)' }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#10b981', marginBottom: 4 }}>
              Score: {assignment.marks} / {assignment.maxMarks}
            </div>
            {assignment.feedback && <p style={{ fontSize: 13, color: 'var(--text-secondary)', margin: 0 }}>{assignment.feedback}</p>}
          </div>
        )}
      </div>
    </Modal>
  );
}

export default function AssignmentsPage() {
  const { addToast } = useToastStore();
  const [activeTab, setActiveTab] = useState('All');
  const [submitting, setSubmitting] = useState<Assignment | null>(null);
  const [viewing, setViewing] = useState<Assignment | null>(null);
  const [localAssignments, setLocalAssignments] = useState(assignments);

  const tabs = ['All', 'Pending', 'Submitted', 'Reviewed', 'Overdue'];

  const filtered = localAssignments.filter(a => {
    if (activeTab === 'All') return true;
    return a.status === activeTab.toLowerCase();
  });

  const stats = {
    total: localAssignments.length,
    pending: localAssignments.filter(a => a.status === 'pending').length,
    submitted: localAssignments.filter(a => a.status === 'submitted').length,
    reviewed: localAssignments.filter(a => a.status === 'reviewed').length,
    overdue: localAssignments.filter(a => a.status === 'overdue').length,
  };

  const handleSubmit = (note: string) => {
    if (submitting) {
      setLocalAssignments(prev =>
        prev.map(a => a.id === submitting.id
          ? { ...a, status: 'submitted' as const, submittedAt: new Date().toISOString(), submissionNote: note }
          : a
        )
      );
      addToast({ type: 'success', title: 'Assignment submitted!', message: `${submitting.title} submitted successfully.` });
      setSubmitting(null);
    }
  };

  return (
    <div className="page-content animate-fade">
      <PageHeader title="Assignments" subtitle="Manage and submit your assignments" />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 12, marginBottom: 24 }}>
        <StatCard title="Total" value={stats.total} icon={<CheckCircle size={16} />} color="primary" />
        <StatCard title="Pending" value={stats.pending} icon={<Clock size={16} />} color="warning" />
        <StatCard title="Submitted" value={stats.submitted} icon={<Upload size={16} />} color="primary" />
        <StatCard title="Reviewed" value={stats.reviewed} icon={<Star size={16} />} color="success" />
        <StatCard title="Overdue" value={stats.overdue} icon={<AlertTriangle size={16} />} color="danger" />
      </div>

      <div style={{ marginBottom: 16 }}>
        <Tabs tabs={tabs} active={activeTab} onChange={setActiveTab} />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<CheckCircle size={48} />}
          title={`No ${activeTab.toLowerCase()} assignments`}
          description={`You have no ${activeTab.toLowerCase()} assignments right now.`}
        />
      ) : (
        <div style={{ display: 'grid', gap: 12 }}>
          {filtered.map(a => (
            <AssignmentCard key={a.id} assignment={a} onView={setViewing} onSubmit={setSubmitting} />
          ))}
        </div>
      )}

      {submitting && <SubmissionModal assignment={submitting} onClose={() => setSubmitting(null)} onSubmit={handleSubmit} />}
      {viewing && <AssignmentDetailModal assignment={viewing} onClose={() => setViewing(null)} />}
    </div>
  );
}
