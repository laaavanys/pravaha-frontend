import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, RefreshCw, Copy, ThumbsUp, ThumbsDown, Lightbulb, ChevronRight } from 'lucide-react';
import type { ChatMessage } from '../../types';
import { AppIcon } from '../../components/AppIcon';

const SUGGESTED_PROMPTS = [
  { icon: 'trending' as const, label: 'Academic Help', text: 'How can I improve my GPA this semester?' },
  { icon: 'code' as const, label: 'Coding Practice', text: 'Suggest a study plan for competitive programming' },
  { icon: 'target' as const, label: 'Career Guidance', text: 'What skills should I build for a software engineering internship?' },
  { icon: 'clipboard' as const, label: 'Assignment Tips', text: 'How do I write a good project report?' },
  { icon: 'brain' as const, label: 'Study Strategy', text: 'Best techniques to prepare for exams in 2 weeks?' },
  { icon: 'handshake' as const, label: 'Mentor Advice', text: 'How do I make the most of my mentor sessions?' },
];

// Simulated AI responses based on context
function getAIResponse(query: string): string {
  const q = query.toLowerCase();

  if (q.includes('gpa') || q.includes('grade') || q.includes('academic')) {
    return `Here are strategies to improve your GPA this semester:

**Study Strategies**
• Use active recall instead of passive reading — test yourself regularly
• Spaced repetition for subjects with heavy theory (DBMS, OS)
• Form study groups for subjects you find difficult

**Assignment & Submission**
• Submit assignments on time — you're currently at 90% completion rate
• Participate in class discussions — it improves understanding and professor impression

**Focus Areas Based on Your Profile**
• Your weakest subject this semester appears to be Web Technologies (74%)
• Spending 30–45 min extra per day on this subject could boost your grade significantly

**Disclaimer**
These are AI-generated suggestions based on your platform data. Please discuss specific academic plans with your faculty mentor, Dr. Kavitha Rajan.`;
  }

  if (q.includes('internship') || q.includes('job') || q.includes('career') || q.includes('placement')) {
    return `Here's a roadmap to prepare for software engineering internships:

**Technical Skills**
• **DSA**: Focus on Arrays, Trees, Graphs, Dynamic Programming (LeetCode Medium)
• **System Design**: Learn basics — load balancers, databases, caching
• **CS Fundamentals**: OS, DBMS, Computer Networks

**Based on Your Coding Activity**
• You've solved problems on Codeforces — keep the consistency (current rating: 1247)
• Try moving to LeetCode for interview-specific practice
• Your current WakaTime shows 12.5h/week — target 15–20h for preparation periods

**Interview Timeline Suggestion**
| Phase | Duration | Focus |
|-------|----------|-------|
| Foundation | 2 months | Core DSA |
| Practice | 2 months | LeetCode 150 |
| Mock Interviews | 1 month | Full mock rounds |

**Disclaimer**
These are AI-generated suggestions. Discuss your career path with your mentor for personalized guidance.`;
  }

  if (q.includes('competitive programming') || q.includes('codeforces') || q.includes('study plan')) {
    return `Here's a structured study plan for competitive programming:

**Week 1–2: Foundation**
• Arrays, Strings, Hashing
• Time Complexity analysis
• Practice: 2 problems/day on Codeforces Div 2 A/B

**Week 3–4: Core Data Structures**
• Stacks, Queues, Linked Lists
• Trees (BST, Segment Tree basics)
• Practice: 3 problems/day

**Week 5–8: Algorithms**
• Graph algorithms (BFS, DFS, Dijkstra)
• Dynamic Programming (knapsack, LCS, coin change)
• Practice: Codeforces Div 2 B/C level

**Your Current Status**
• Rating: 1247 (Pupil) — you're close to Specialist
• Keep solving 1300–1500 rated problems
• Participate in weekly Codeforces rounds

**Resources**
• CP-Algorithms.com for theory
• Codeforces Edu section
• CP Sheet by Mustafa Saad`;
  }

  if (q.includes('mentor') || q.includes('mentorship') || q.includes('session')) {
    return `Here's how to maximize your mentorship sessions:

**Before the Session**
• Prepare 3–5 specific questions you want to discuss
• Share your progress update from the previous session
• Identify areas where you're stuck

**During the Session**
• Take notes actively
• Ask for specific, actionable advice rather than general guidance
• Share challenges honestly — mentors can only help with what they know

**After the Session**
• Implement at least one piece of advice before the next session
• Follow up via email if you have doubts
• Track your progress on the goals set

**Your Next Session**
You have a session with Dr. Kavitha Rajan scheduled for Nov 2nd at 2 PM. Based on your profile, consider discussing:
• Your career path (FAANG vs product companies)
• How to improve your ML course score (currently 77%)
• Research project opportunities`;
  }

  // Default response
  return `I'm PRAVAHA's AI assistant, here to support your academic and professional journey.

I can help you with:
• **Academic guidance** — study strategies, subject tips, grade improvement
• **Career planning** — internship prep, skills roadmap, interview guidance  
• **Assignment help** — report writing, project ideas, submission strategies
• **Coding practice** — competitive programming, DSA study plans
• **Mentorship** — how to make the most of mentor sessions

Your current stats show:
- Overall Score: **82%** 
- Streak: **12 days**
- Leaderboard: **#3 in department**

You're doing well! What specific area would you like guidance on?

**Important Disclaimer**: I provide AI-generated suggestions based on your platform data. All academic decisions should be discussed with your faculty or mentor.`;
}

function TypingIndicator() {
  return (
    <div style={{ display: 'flex', gap: 4, padding: '10px 14px', alignItems: 'center' }}>
      {[0, 1, 2].map(i => (
        <div key={i} style={{
          width: 7, height: 7, borderRadius: '50%', background: '#818cf8',
          animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite`,
        }} />
      ))}
      <style>{`
        @keyframes bounce {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-6px); }
        }
      `}</style>
    </div>
  );
}

function MessageBubble({ msg, onCopy }: { msg: ChatMessage; onCopy: (text: string) => void }) {
  const isUser = msg.role === 'user';

  // Simple markdown-like rendering
  const renderContent = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, i) => {
      if (line.startsWith('**') && line.endsWith('**')) {
        const content = line.slice(2, -2);
        return <div key={i} style={{ fontWeight: 700, marginTop: 8, marginBottom: 2 }}>{content}</div>;
      }
      if (line.startsWith('• ')) {
        return <div key={i} style={{ paddingLeft: 14, marginBottom: 2 }}>• {line.slice(2)}</div>;
      }
      if (line.startsWith('#')) {
        return null;
      }
      if (line.startsWith('| ') && line.includes('|')) {
        const cells = line.split('|').filter(c => c.trim());
        return (
          <div key={i} style={{ display: 'flex', gap: 0, marginBottom: 2 }}>
            {cells.map((c, j) => (
              <div key={j} style={{ padding: '2px 8px', borderRight: '1px solid rgba(255,255,255,0.1)', flex: 1, fontSize: 12 }}>
                {c.trim()}
              </div>
            ))}
          </div>
        );
      }
      if (!line.trim()) return <div key={i} style={{ height: 6 }} />;
      // inline bold
      const parts = line.split(/\*\*(.*?)\*\*/g);
      return (
        <div key={i} style={{ marginBottom: 2 }}>
          {parts.map((part, j) => j % 2 === 1 ? <strong key={j}>{part}</strong> : part)}
        </div>
      );
    });
  };

  return (
    <div style={{
      display: 'flex', gap: 10, alignItems: 'flex-start',
      flexDirection: isUser ? 'row-reverse' : 'row',
      marginBottom: 16,
    }}>
      <div style={{
        width: 32, height: 32, borderRadius: 10, flexShrink: 0,
        background: isUser ? 'rgba(79,70,229,0.15)' : 'rgba(6,182,212,0.15)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: isUser ? '#818cf8' : '#06b6d4',
      }}>
        {isUser ? <User size={15} /> : <Bot size={15} />}
      </div>

      <div style={{ maxWidth: '75%', minWidth: 80 }}>
        <div style={{
          padding: '12px 16px',
          borderRadius: isUser ? '16px 4px 16px 16px' : '4px 16px 16px 16px',
          background: isUser ? 'linear-gradient(135deg, rgba(79,70,229,0.15), rgba(79,70,229,0.08))'
            : 'var(--bg-surface-elevated)',
          border: `1px solid ${isUser ? 'rgba(79,70,229,0.25)' : 'var(--border-default)'}`,
          fontSize: 14, lineHeight: 1.6, color: 'var(--text-primary)',
        }}>
          {msg.isLoading ? <TypingIndicator /> : renderContent(msg.content)}
        </div>

        {!msg.isLoading && !isUser && (
          <div style={{ display: 'flex', gap: 4, marginTop: 6 }}>
            <button className="btn btn-ghost btn-sm" onClick={() => onCopy(msg.content)} style={{ padding: '2px 6px', fontSize: 11, gap: 4 }}>
              <Copy size={10} /> Copy
            </button>
            <button className="btn btn-ghost btn-sm" style={{ padding: '2px 6px', fontSize: 11, gap: 4 }}>
              <ThumbsUp size={10} />
            </button>
            <button className="btn btn-ghost btn-sm" style={{ padding: '2px 6px', fontSize: 11, gap: 4 }}>
              <ThumbsDown size={10} />
            </button>
          </div>
        )}

        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4, textAlign: isUser ? 'right' : 'left' }}>
          {new Date(msg.timestamp).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );
}

export default function ChatbotPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '0',
      role: 'assistant',
      content: `Hello Lavanya. I'm PRAVAHA's AI assistant — here to support your academic and professional journey.

I can see you're on a 12-day streak and ranked #3 on the leaderboard.

What would you like help with today? You can ask me about improving grades, coding practice, career advice, or anything academic.

**Note**: I provide AI-generated suggestions based on your platform data. Always verify important decisions with your faculty or mentor.`,
      timestamp: new Date().toISOString(),
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (text?: string) => {
    const content = text || input.trim();
    if (!content || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date().toISOString(),
    };

    const loadingMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: '',
      timestamp: new Date().toISOString(),
      isLoading: true,
    };

    setMessages(prev => [...prev, userMsg, loadingMsg]);
    setInput('');
    setLoading(true);

    // Simulate AI thinking time
    await new Promise(r => setTimeout(r, 1200 + Math.random() * 800));

    const response = getAIResponse(content);
    const aiMsg: ChatMessage = {
      id: (Date.now() + 2).toString(),
      role: 'assistant',
      content: response,
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev.filter(m => !m.isLoading), aiMsg]);
    setLoading(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text).catch(() => {});
  };

  const clearChat = () => {
    setMessages([{
      id: '0',
      role: 'assistant',
      content: `Chat cleared. How can I help you today, Lavanya?`,
      timestamp: new Date().toISOString(),
    }]);
  };

  return (
    <div className="page-content animate-fade" style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 64px - 32px)' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, flexShrink: 0 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ padding: '6px 8px', borderRadius: 10, background: 'linear-gradient(135deg, rgba(79,70,229,0.2), rgba(6,182,212,0.2))', display: 'inline-flex' }}>
              <Sparkles size={18} style={{ color: '#818cf8' }} />
            </div>
            AI Academic Assistant
          </h1>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', margin: '4px 0 0' }}>
            Personalized guidance powered by your PRAVAHA data · Always consult faculty for important decisions
          </p>
        </div>
        <button className="btn btn-secondary btn-sm" onClick={clearChat}>
          <RefreshCw size={13} /> New Chat
        </button>
      </div>

      {/* Suggested prompts — only show when ≤ 1 message */}
      {messages.length <= 1 && (
        <div style={{ marginBottom: 16, flexShrink: 0 }}>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>
            <Lightbulb size={11} style={{ display: 'inline', marginRight: 4 }} /> Suggested Questions
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 8 }}>
            {SUGGESTED_PROMPTS.map(p => (
              <button
                key={p.text}
                className="btn btn-secondary btn-sm"
                style={{ justifyContent: 'flex-start', gap: 8, padding: '8px 12px', textAlign: 'left' }}
                onClick={() => sendMessage(p.text)}
              >
                <AppIcon name={p.icon} size={16} color="#818cf8" />
                <div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>{p.label}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{p.text.slice(0, 36)}...</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Messages */}
      <div style={{
        flex: 1, overflowY: 'auto', padding: '4px 0 16px',
        display: 'flex', flexDirection: 'column',
        scrollbarWidth: 'thin', scrollbarColor: 'var(--border-default) transparent',
      }}>
        {messages.map(msg => (
          <MessageBubble key={msg.id} msg={msg} onCopy={handleCopy} />
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div style={{
        flexShrink: 0, padding: '12px 16px',
        background: 'var(--bg-surface)',
        border: '1px solid var(--border-default)',
        borderRadius: 14,
        display: 'flex', gap: 10, alignItems: 'flex-end',
        boxShadow: '0 -4px 24px rgba(0,0,0,0.08)',
      }}>
        <textarea
          ref={inputRef}
          className="input"
          style={{
            flex: 1, resize: 'none', minHeight: 40, maxHeight: 120,
            border: 'none', outline: 'none', background: 'transparent',
            padding: '8px 0', fontSize: 14, lineHeight: 1.5, boxShadow: 'none',
          }}
          placeholder="Ask anything about your academics, career, or coding..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={1}
        />
        <button
          className="btn btn-primary"
          style={{ padding: '8px 12px', borderRadius: 10, flexShrink: 0 }}
          onClick={() => sendMessage()}
          disabled={!input.trim() || loading}
        >
          <Send size={16} />
        </button>
      </div>
      <div style={{ fontSize: 11, color: 'var(--text-muted)', textAlign: 'center', marginTop: 8 }}>
        <AppIcon name="warning" size={12} /> AI-generated guidance — verify with faculty or mentor before acting on advice
      </div>
    </div>
  );
}
