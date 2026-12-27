import React, { useState } from 'react';
import { Save, RotateCcw, Settings, Sliders, Zap, Trophy } from 'lucide-react';
import { PageHeader, Tabs } from '../../components/UI';
import { systemConfig } from '../../data/mockData';
import { useToastStore } from '../../store';
import { AppIcon } from '../../components/AppIcon';

export default function AdminConfiguration() {
  const { addToast } = useToastStore();
  const [activeTab, setActiveTab] = useState('Academic Thresholds');
  const [config, setConfig] = useState(systemConfig);
  const [hasChanges, setHasChanges] = useState(false);

  const update = (path: string[], value: number | string) => {
    setConfig(prev => {
      const updated = { ...prev };
      let obj: any = updated;
      for (let i = 0; i < path.length - 1; i++) {
        obj[path[i]] = { ...obj[path[i]] };
        obj = obj[path[i]];
      }
      obj[path[path.length - 1]] = value;
      return updated;
    });
    setHasChanges(true);
  };

  const handleSave = () => {
    setHasChanges(false);
    addToast({ type: 'success', title: 'Configuration saved', message: 'System settings have been updated.' });
  };

  const handleReset = () => {
    setConfig(systemConfig);
    setHasChanges(false);
    addToast({ type: 'info', title: 'Configuration reset', message: 'Settings restored to defaults.' });
  };

  const NumberField = ({ label, description, value, path, min, max, unit }: {
    label: string; description?: string; value: number; path: string[]; min?: number; max?: number; unit?: string;
  }) => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', padding: '16px 0', borderBottom: '1px solid var(--border-subtle)' }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 600 }}>{label}</div>
        {description && <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 3, lineHeight: 1.5 }}>{description}</div>}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
        <input
          type="number"
          className="input"
          style={{ width: 90, textAlign: 'center', padding: '6px 10px' }}
          value={value}
          min={min}
          max={max}
          onChange={e => update(path, +e.target.value)}
        />
        {unit && <span style={{ fontSize: 13, color: 'var(--text-muted)', minWidth: 24 }}>{unit}</span>}
      </div>
    </div>
  );

  return (
    <div className="page-content animate-fade">
      <PageHeader
        title="System Configuration"
        subtitle="Configure thresholds, XP rules, and leaderboard settings"
        actions={
          <div style={{ display: 'flex', gap: 8 }}>
            {hasChanges && (
              <button className="btn btn-secondary btn-sm" onClick={handleReset}>
                <RotateCcw size={13} /> Reset
              </button>
            )}
            <button className="btn btn-primary btn-sm" onClick={handleSave} disabled={!hasChanges}>
              <Save size={13} /> Save Changes
            </button>
          </div>
        }
      />

      {hasChanges && (
        <div style={{ padding: '10px 16px', borderRadius: 8, background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.25)', fontSize: 13, marginBottom: 20 }}>
          <AppIcon name="warning" color="#f59e0b" /> You have unsaved changes. Click <strong>Save Changes</strong> to apply.
        </div>
      )}

      <Tabs
        tabs={['Academic Thresholds', 'Assignment Thresholds', 'XP Rules', 'Leaderboard']}
        active={activeTab}
        onChange={setActiveTab}
      />

      <div className="card" style={{ padding: 24, marginTop: 20 }}>
        {activeTab === 'Academic Thresholds' && (
          <div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 16 }}>
              <Settings size={18} style={{ color: '#818cf8' }} />
              <div>
                <div style={{ fontWeight: 600, fontSize: 15 }}>Academic Score Thresholds</div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                  Determine student support status based on overall academic score.
                </div>
              </div>
            </div>
            <NumberField
              label="Good Status — Score Above"
              description="Students scoring above this threshold are marked as 'Doing Well'"
              value={config.academicThresholds.goodAbove}
              path={['academicThresholds', 'goodAbove']}
              min={0} max={100} unit="%"
            />
            <NumberField
              label="Monitor Status — Score Below"
              description="Students scoring below this threshold are marked as 'Monitor'"
              value={config.academicThresholds.monitorBelow}
              path={['academicThresholds', 'monitorBelow']}
              min={0} max={100} unit="%"
            />
            <NumberField
              label="Critical Status — Score Below"
              description="Students scoring below this threshold are marked as 'Needs Support'"
              value={config.academicThresholds.criticalBelow}
              path={['academicThresholds', 'criticalBelow']}
              min={0} max={100} unit="%"
            />
            <div style={{ marginTop: 16, padding: '12px 14px', borderRadius: 8, background: 'var(--bg-surface-elevated)', fontSize: 13, color: 'var(--text-secondary)' }}>
              <AppIcon name="info" /> Thresholds are applied daily via platform analytics. Changes take effect from the next analysis run.
            </div>
          </div>
        )}

        {activeTab === 'Assignment Thresholds' && (
          <div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 16 }}>
              <Sliders size={18} style={{ color: '#10b981' }} />
              <div>
                <div style={{ fontWeight: 600, fontSize: 15 }}>Assignment Completion Thresholds</div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                  Configure completion rate targets and warning thresholds for assignments.
                </div>
              </div>
            </div>
            <NumberField
              label="Completion Target"
              description="Target assignment completion percentage for all students"
              value={config.assignmentThresholds.completionTarget}
              path={['assignmentThresholds', 'completionTarget']}
              min={0} max={100} unit="%"
            />
            <NumberField
              label="Overdue Warning Threshold"
              description="Students with completion below this rate receive overdue warnings"
              value={config.assignmentThresholds.overdueWarning}
              path={['assignmentThresholds', 'overdueWarning']}
              min={0} max={100} unit="%"
            />
          </div>
        )}

        {activeTab === 'XP Rules' && (
          <div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 16 }}>
              <Zap size={18} style={{ color: '#f59e0b' }} />
              <div>
                <div style={{ fontWeight: 600, fontSize: 15 }}>XP Earning Rules</div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                  Configure how many XP students earn for each activity type.
                </div>
              </div>
            </div>
            <NumberField
              label="Assignment Submission"
              description="XP earned when a student submits an assignment"
              value={config.xpRules.assignmentSubmit}
              path={['xpRules', 'assignmentSubmit']}
              min={0} unit="XP"
            />
            <NumberField
              label="On-Time Submission Bonus"
              description="Additional XP for submitting before the deadline"
              value={config.xpRules.assignmentOnTime}
              path={['xpRules', 'assignmentOnTime']}
              min={0} unit="XP"
            />
            <NumberField
              label="Coding Problem Solved"
              description="XP earned per Codeforces/competitive programming problem"
              value={config.xpRules.codingProblem}
              path={['xpRules', 'codingProblem']}
              min={0} unit="XP"
            />
            <NumberField
              label="Daily Streak Maintained"
              description="XP awarded for each day of active streak"
              value={config.xpRules.streakDay}
              path={['xpRules', 'streakDay']}
              min={0} unit="XP"
            />
            <NumberField
              label="Mentor Session Completed"
              description="XP earned after completing a mentorship session"
              value={config.xpRules.mentorSession}
              path={['xpRules', 'mentorSession']}
              min={0} unit="XP"
            />
          </div>
        )}

        {activeTab === 'Leaderboard' && (
          <div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 16 }}>
              <Trophy size={18} style={{ color: '#f59e0b' }} />
              <div>
                <div style={{ fontWeight: 600, fontSize: 15 }}>Leaderboard Configuration</div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                  Configure leaderboard display, refresh frequency, and filter options.
                </div>
              </div>
            </div>
            <NumberField
              label="Top N Students Shown"
              description="Number of students displayed on the leaderboard"
              value={config.leaderboard.topN}
              path={['leaderboard', 'topN']}
              min={5} max={100}
            />
            <div style={{ padding: '16px 0', borderBottom: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>Update Frequency</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>How often the leaderboard recalculates</div>
              <select className="input" style={{ width: 200 }} value={config.leaderboard.updateFrequency}
                onChange={e => update(['leaderboard', 'updateFrequency'], e.target.value)}>
                <option value="hourly">Hourly</option>
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
              </select>
            </div>
            <div style={{ padding: '16px 0' }}>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>Available Filter Tabs</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>Leaderboard time-period filters shown to students</div>
              <div style={{ display: 'flex', gap: 8 }}>
                {config.leaderboard.filters.map(f => (
                  <span key={f} style={{ padding: '4px 12px', borderRadius: 8, background: 'rgba(79,70,229,0.1)', color: '#818cf8', fontSize: 13 }}>
                    {f.charAt(0).toUpperCase() + f.slice(1)}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
