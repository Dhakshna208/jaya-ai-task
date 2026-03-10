import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Brain, Sparkles, CheckCircle2, Clock, ListTodo, Zap, X, Loader2 } from 'lucide-react';

const API_URL = 'http://localhost:5000/api/tasks';

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [loading, setLoading] = useState(false);
    const [newTask, setNewTask] = useState({ title: '', priority: 'medium' });
    const [aiProcessingId, setAiProcessingId] = useState(null);
    const [aiInsight, setAiInsight] = useState('');
    const [analyzing, setAnalyzing] = useState(false);
    const [quickText, setQuickText] = useState('');
    const [parsing, setParsing] = useState(false);
    const [focusMode, setFocusMode] = useState(false);
    const [timeLeft, setTimeLeft] = useState(25 * 60);

    useEffect(() => {
        fetchTasks();
    }, []);

    useEffect(() => {
        let interval;
        if (focusMode && timeLeft > 0) {
            interval = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
        } else if (timeLeft === 0) {
            setFocusMode(false);
            alert("Focus session complete! Take a break.");
        }
        return () => clearInterval(interval);
    }, [focusMode, timeLeft]);

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    };

    const fetchTasks = async () => {
        try {
            const res = await axios.get(API_URL);
            setTasks(res.data);
        } catch (err) {
            console.error('Error fetching tasks:', err);
        }
    };

    const handleCreateTask = async (e) => {
        e.preventDefault();
        if (!newTask.title) return;
        setLoading(true);
        try {
            const res = await axios.post(API_URL, newTask);
            setTasks([res.data, ...tasks]);
            setNewTask({ title: '', priority: 'medium' });
            setShowModal(false);
        } catch (err) {
            console.error('Error creating task:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleQuickAdd = async (e) => {
        e.preventDefault();
        if (!quickText) return;
        setParsing(true);
        try {
            const parseRes = await axios.post(`${API_URL}/parse`, { text: quickText });
            const { title, priority, tag } = parseRes.data;
            const createRes = await axios.post(API_URL, { title, priority, tags: tag ? [tag] : [] });
            setTasks([createRes.data, ...tasks]);
            setQuickText('');
        } catch (err) {
            console.error('Error parsing/adding task:', err);
            alert('AI failed to parse your task. Try being more specific.');
        } finally {
            setParsing(false);
        }
    };

    const handleDecompose = async (id) => {
        setAiProcessingId(id);
        try {
            const res = await axios.post(`${API_URL}/${id}/decompose`);
            setTasks(tasks.map(t => t._id === id ? res.data : t));
        } catch (err) {
            console.error('Error decomposing task:', err);
            alert('AI Decomposition failed. check server logs.');
        } finally {
            setAiProcessingId(null);
        }
    };

    const handleToggleComplete = async (id, currentStatus) => {
        const newStatus = currentStatus === 'completed' ? 'todo' : 'completed';
        try {
            const res = await axios.put(`${API_URL}/${id}`, { status: newStatus });
            setTasks(tasks.map(t => t._id === id ? res.data : t));
        } catch (err) {
            console.error('Error updating task:', err);
        }
    };

    const handleDeleteTask = async (id) => {
        if (!window.confirm('Are you sure you want to delete this task?')) return;
        try {
            await axios.delete(`${API_URL}/${id}`);
            setTasks(tasks.filter(t => t._id !== id));
        } catch (err) {
            console.error('Error deleting task:', err);
        }
    };

    const handleAnalyzeDay = async () => {
        if (tasks.length === 0) return;
        setAnalyzing(true);
        try {
            const res = await axios.post(`${API_URL}/analyze`, { tasks });
            setAiInsight(res.data.insight);
        } catch (err) {
            console.error('Error analyzing day:', err);
            setAiInsight('Failed to connect to the AI strategist. Check your server connection.');
        } finally {
            setAnalyzing(false);
        }
    };

    return (
        <div className={`dashboard-container animate-fade ${focusMode ? 'focus-active' : ''}`}>
            {/* Focus Overlay */}
            {focusMode && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                    background: 'rgba(2, 6, 23, 0.8)', backdropFilter: 'blur(4px)',
                    zIndex: 90, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
                    pointerEvents: 'none', transition: 'all 0.5s ease'
                }}>
                    <h2 style={{ fontSize: '1.5rem', color: 'var(--accent-neon)', marginBottom: '1rem', opacity: 0.6 }}>Stay Focused...</h2>
                </div>
            )}

            {/* Top Header */}
            <header className="header" style={{ position: 'relative', zIndex: 100 }}>
                <div>
                    <h1 className="title-gradient">NexusTask AI</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Precision productivity powered by Llama 3</p>
                </div>
                <button className="btn-primary" onClick={() => setShowModal(true)}>
                    <Plus size={20} /> New Task
                </button>
            </header>

            {/* Stats Section */}
            <section className="stats-grid">
                <div className="glass-card stat-item">
                    <div className="icon-box" style={{ background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)' }}>
                        <ListTodo size={24} />
                    </div>
                    <div>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Total Tasks</p>
                        <h3 style={{ fontSize: '1.5rem' }}>{tasks.length < 10 ? `0${tasks.length}` : tasks.length}</h3>
                    </div>
                </div>
                <div className="glass-card stat-item">
                    <div className="icon-box" style={{ background: 'rgba(129, 140, 248, 0.1)', color: 'var(--accent-neon)' }}>
                        <Zap size={24} />
                    </div>
                    <div>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Completed</p>
                        <h3 style={{ fontSize: '1.5rem' }}>{tasks.filter(t => t.status === 'completed').length}</h3>
                    </div>
                </div>
                <div className="glass-card stat-item">
                    <div className="icon-box" style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)' }}>
                        <CheckCircle2 size={24} />
                    </div>
                    <div>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Focus Score</p>
                        <h3 style={{ fontSize: '1.5rem' }}>{tasks.length > 0 ? Math.round((tasks.filter(t => t.status === 'completed').length / tasks.length) * 100) : 0}%</h3>
                    </div>
                </div>
            </section>

            {/* AI Quick Add */}
            <form onSubmit={handleQuickAdd} className="glass-card animate-fade" style={{
                marginBottom: '3rem',
                padding: '1rem',
                display: 'flex',
                gap: '1rem',
                alignItems: 'center',
                position: 'relative',
                zIndex: 100,
                border: parsing ? '1px solid var(--accent-neon)' : '1px solid var(--glass-border)',
                boxShadow: parsing ? '0 0 20px rgba(129, 140, 248, 0.2)' : 'none'
            }}>
                <Sparkles className={parsing ? "animate-pulse text-amber-400" : "text-amber-400"} size={24} />
                <input
                    className="input-glass"
                    placeholder="E.g., 'Draft project proposal high priority'..."
                    style={{ flex: 1, border: 'none', background: 'transparent' }}
                    value={quickText}
                    onChange={(e) => setQuickText(e.target.value)}
                    disabled={parsing}
                />
                <button type="submit" className="btn-primary" style={{ padding: '8px 20px', fontSize: '0.9rem' }} disabled={parsing || !quickText}>
                    {parsing ? <Loader2 className="animate-spin" size={18} /> : 'AI Add'}
                </button>
            </form>

            {/* Modal */}
            {showModal && (
                <div className="modal-overlay" style={{
                    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                    background: 'rgba(2, 6, 23, 0.9)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000,
                    backdropFilter: 'blur(10px)'
                }}>
                    <div className="glass-card animate-fade" style={{ width: '400px', padding: '2.5rem', border: '1px solid var(--accent-neon)', boxShadow: '0 0 50px rgba(99, 102, 241, 0.2)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', alignItems: 'center' }}>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'white' }}>Create Task</h2>
                            <X onClick={() => setShowModal(false)} cursor="pointer" style={{ opacity: 0.5 }} />
                        </div>
                        <form onSubmit={handleCreateTask}>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.6rem' }}>TASK TITLE</label>
                                <input
                                    className="input-glass"
                                    style={{ width: '100%' }}
                                    placeholder="What needs to be done?"
                                    value={newTask.title}
                                    onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                                    autoFocus
                                />
                            </div>
                            <div style={{ marginBottom: '2rem' }}>
                                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.6rem' }}>PRIORITY LEVEL</label>
                                <select
                                    className="input-glass"
                                    style={{ width: '100%', background: '#020617' }}
                                    value={newTask.priority}
                                    onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
                                >
                                    <option value="low">Low Priority</option>
                                    <option value="medium">Medium Priority</option>
                                    <option value="high">High Priority</option>
                                    <option value="urgent">Urgent</option>
                                </select>
                            </div>
                            <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '1rem' }} disabled={loading}>
                                {loading ? <Loader2 className="animate-spin" /> : 'Confirm & Add Task'}
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Main Grid */}
            <main className="main-content-grid" style={{ position: 'relative', zIndex: 100 }}>
                {/* Left Column: Tasks */}
                <section>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                            <ListTodo size={22} color="var(--primary)" /> Active Tasks
                        </h2>
                        <span className="badge" style={{ background: 'rgba(255,255,255,0.05)' }}>{tasks.length} total</span>
                    </div>
                    <div className="task-list">
                        {tasks.length === 0 ? (
                            <div className="glass-card" style={{ padding: '4rem', textAlign: 'center', borderStyle: 'dashed' }}>
                                <div style={{ display: 'inline-flex', padding: '1.5rem', background: 'rgba(99, 102, 241, 0.05)', borderRadius: '50%', marginBottom: '1rem' }}>
                                    <Zap size={32} color="var(--primary)" />
                                </div>
                                <h3 style={{ marginBottom: '0.5rem' }}>Your list is empty</h3>
                                <p className="brief-text">Ready to conquer your goals? Use AI Quick Add or the New Task button.</p>
                            </div>
                        ) : tasks.map((task, idx) => (
                            <div key={task._id} className="glass-card task-item animate-fade" style={{
                                animationDelay: `${idx * 0.05}s`,
                                flexDirection: 'column',
                                alignItems: 'flex-start',
                                gap: '1rem',
                                borderLeft: task.status === 'completed' ? '4px solid var(--success)' : (task.priority === 'urgent' ? '4px solid #ef4444' : '1px solid var(--glass-border)')
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                                    <div className="task-info">
                                        <div
                                            onClick={() => handleToggleComplete(task._id, task.status)}
                                            style={{
                                                width: '24px', height: '24px',
                                                borderRadius: '6px', border: '2px solid var(--glass-border)',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                cursor: 'pointer', background: task.status === 'completed' ? 'var(--success)' : 'transparent',
                                                borderColor: task.status === 'completed' ? 'var(--success)' : 'var(--glass-border)',
                                                transition: 'all 0.2s'
                                            }}
                                        >
                                            {task.status === 'completed' && <CheckCircle2 size={16} color="white" />}
                                        </div>
                                        <div>
                                            <p style={{
                                                fontWeight: '600',
                                                fontSize: '1.1rem',
                                                textDecoration: task.status === 'completed' ? 'line-through' : 'none',
                                                color: task.status === 'completed' ? 'var(--text-muted)' : 'var(--text-main)',
                                                transition: 'all 0.3s'
                                            }}>
                                                {task.title}
                                            </p>
                                            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
                                                <span className={`badge priority-${task.priority}`}>{task.priority}</span>
                                                {task.isAiGenerated && (
                                                    <span className="badge badge-ai">
                                                        <Sparkles size={10} style={{ marginRight: '4px' }} /> AI Enhanced
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', gap: '0.8rem' }}>
                                        <button
                                            onClick={() => handleDecompose(task._id)}
                                            style={{
                                                background: 'rgba(99, 102, 241, 0.05)',
                                                border: '1px solid rgba(99, 102, 241, 0.1)',
                                                color: 'var(--accent-neon)',
                                                cursor: 'pointer',
                                                padding: '8px',
                                                borderRadius: '10px'
                                            }}
                                            title="AI Breakdown"
                                            disabled={aiProcessingId === task._id}
                                        >
                                            {aiProcessingId === task._id ? <Loader2 className="animate-spin" size={18} /> : <Brain size={18} />}
                                        </button>
                                        <button
                                            onClick={() => handleDeleteTask(task._id)}
                                            style={{ background: 'none', border: 'none', color: 'rgba(239, 68, 68, 0.5)', cursor: 'pointer', padding: '8px' }}
                                            title="Delete Task"
                                        >
                                            <X size={18} />
                                        </button>
                                    </div>
                                </div>

                                {task.subTasks && task.subTasks.length > 0 && (
                                    <div style={{
                                        marginLeft: '2rem',
                                        width: 'calc(100% - 2rem)',
                                        padding: '0.75rem 1rem',
                                        borderLeft: '2px solid rgba(99, 102, 241, 0.1)',
                                        background: 'rgba(255,255,255,0.01)',
                                        borderRadius: '0 12px 12px 0',
                                        marginTop: '-0.5rem'
                                    }}>
                                        {task.subTasks.map((sub, i) => (
                                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.6rem', fontSize: '0.95rem', color: 'var(--text-muted)' }}>
                                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-neon)', boxShadow: '0 0 8px var(--accent-neon)' }} />
                                                {sub.title}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>

                {/* Right Column: AI Assistant */}
                <aside className="ai-sidebar">
                    {/* Stats Grid in Sidebar */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                        <div className="glass-card" style={{ padding: '1rem', textAlign: 'center' }}>
                            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Tasks</p>
                            <h3 style={{ fontSize: '1.2rem' }}>{tasks.length}</h3>
                        </div>
                        <div className="glass-card" style={{ padding: '1rem', textAlign: 'center' }}>
                            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Score</p>
                            <h3 style={{ fontSize: '1.2rem', color: 'var(--success)' }}>
                                {tasks.length > 0 ? Math.round((tasks.filter(t => t.status === 'completed').length / tasks.length) * 100) : 0}%
                            </h3>
                        </div>
                    </div>

                    <div className="glass-card" style={{
                        background: 'rgba(99, 102, 241, 0.05)',
                        borderColor: 'rgba(99, 102, 241, 0.2)',
                        boxShadow: '0 20px 50px rgba(0,0,0,0.2)'
                    }}>
                        <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-neon)' }}>
                            <Brain size={20} /> AI Strategist
                        </h3>
                        <div className="brief-text" style={{ marginBottom: '1.25rem', minHeight: '60px' }}>
                            {analyzing ? (
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <Loader2 className="animate-spin" size={16} /> Analysis in progress...
                                </div>
                            ) : (
                                aiInsight || (tasks.length > 0
                                    ? "Your agenda is ready. Let's optimize your workflow for maximum efficiency."
                                    : "Add tasks to receive personalized productivity insights.")
                            )}
                        </div>
                        <button
                            className="btn-primary"
                            style={{
                                width: '100%',
                                justifyContent: 'center',
                                background: 'rgba(255,255,255,0.03)',
                                border: '1px solid var(--glass-border)',
                                color: 'var(--accent-neon)',
                                fontSize: '0.9rem'
                            }}
                            onClick={handleAnalyzeDay}
                            disabled={tasks.length === 0 || analyzing}
                        >
                            {analyzing ? 'Processing...' : 'Generate Plan'}
                        </button>
                    </div>

                    <div className="glass-card" style={{ marginTop: '1.5rem', textAlign: 'center', border: focusMode ? '1px solid var(--accent-neon)' : '1px solid var(--glass-border)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                            <h4 style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>FOCUS TIMER</h4>
                            {focusMode && <div className="animate-pulse" style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ef4444' }} />}
                        </div>
                        <div className={focusMode ? "pulse-timer" : ""} style={{ fontSize: '2.5rem', fontWeight: '800', margin: '0.5rem 0', fontFamily: 'monospace', letterSpacing: '2px' }}>
                            {formatTime(timeLeft)}
                        </div>
                        <div style={{ display: 'flex', gap: '8px', marginTop: '1rem' }}>
                            <button
                                className="btn-primary"
                                style={{
                                    flex: 2,
                                    justifyContent: 'center',
                                    background: focusMode ? 'rgba(239, 68, 68, 0.1)' : 'var(--primary)',
                                    border: focusMode ? '1px solid #ef4444' : 'none',
                                    color: focusMode ? '#ef4444' : 'white',
                                    fontSize: '0.85rem',
                                    padding: '10px'
                                }}
                                onClick={() => setFocusMode(!focusMode)}
                            >
                                {focusMode ? 'Stop Session' : 'Start Focus'}
                            </button>
                            <button
                                className="btn-primary"
                                style={{ flex: 1, padding: '10px', justifyContent: 'center', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)' }}
                                onClick={() => { setFocusMode(false); setTimeLeft(25 * 60); }}
                            >
                                <X size={16} />
                            </button>
                        </div>
                    </div>

                    <div className="glass-card" style={{ marginTop: '1.5rem' }}>
                        <h4 style={{ marginBottom: '1rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>PROGRESS TRACKER</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div style={{ height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden', border: '1px solid var(--glass-border)' }}>
                                <div style={{
                                    width: `${tasks.length > 0 ? (tasks.filter(t => t.status === 'completed').length / tasks.length) * 100 : 0}%`,
                                    height: '100%',
                                    background: 'linear-gradient(90deg, var(--primary), var(--success))',
                                    transition: 'width 1s cubic-bezier(0.4, 0, 0.2, 1)'
                                }}></div>
                            </div>
                            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>
                                Efficiency is currently at <strong>{tasks.length > 0 ? Math.round((tasks.filter(t => t.status === 'completed').length / tasks.length) * 100) : 0}%</strong>. Finish 2 more tasks to hit your daily goal.
                            </p>
                        </div>
                    </div>
                </aside>
            </main>
        </div>
    );
};

export default Dashboard;

