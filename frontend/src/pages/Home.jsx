import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    Brain,
    BarChart3,
    Flame,
    Trophy,
    ArrowRight,
    Sparkles,
    Target,
    ShieldCheck,
    MessageSquareCode,
    TrendingUp,
    CheckCircle2,
    Layers,
    Code2,
    ChevronRight
} from 'lucide-react';

const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: (delay = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }
    })
};

const FEATURES = [
    {
        icon: TrendingUp,
        title: 'Rating Progression',
        description: 'Visualize your Codeforces rating trajectory, peak milestones, and contest rank swings over time.',
        accent: 'from-primary to-indigo-600'
    },
    {
        icon: Target,
        title: 'Topic Mastery Radar',
        description: 'Aggregate thousands of submissions across DP, Graphs, Greedy, and Math to pinpoint blind spots.',
        accent: 'from-secondary to-emerald-500'
    },
    {
        icon: BarChart3,
        title: 'Difficulty & Verdicts',
        description: 'Inspect solved problem rating tiers alongside WA, TLE, and MLE error distributions.',
        accent: 'from-violet-500 to-purple-600'
    },
    {
        icon: Flame,
        title: 'Activity Heatmaps',
        description: 'Track daily coding consistency with a GitHub-style submission heatmap across the entire year.',
        accent: 'from-amber-500 to-orange-500'
    },
    {
        icon: Brain,
        title: 'AI Practice Roadmaps',
        description: 'Generate personalized training plans powered by Groq Llama 3 tailored to your weakest tags.',
        accent: 'from-primary to-secondary'
    },
    {
        icon: MessageSquareCode,
        title: 'Context-Aware Mentor',
        description: 'Chat with an AI coach that already knows your live Codeforces stats, verdicts, and skill level.',
        accent: 'from-sky-500 to-indigo-500'
    }
];

const STEPS = [
    {
        step: '01',
        title: 'Create Your Account',
        description: 'Sign up with a username and link your Codeforces handle in seconds.'
    },
    {
        step: '02',
        title: 'Sync Live Analytics',
        description: 'We fetch your Codeforces rating history, submissions, and problem tags in real time.'
    },
    {
        step: '03',
        title: 'Train With AI Insights',
        description: 'Follow your custom AI roadmap and ask your mentor how to break through your next rating tier.'
    }
];

const SAMPLE_TOPICS = [
    { name: 'Dynamic Programming', pct: 68, color: 'bg-primary' },
    { name: 'Graphs & Trees', pct: 54, color: 'bg-secondary' },
    { name: 'Greedy & Math', pct: 82, color: 'bg-indigo-500' },
    { name: 'Data Structures', pct: 61, color: 'bg-teal-500' }
];

const Home = () => {
    const navigate = useNavigate();
    const [handle, setHandle] = useState('');
    const isAuthenticated = !!localStorage.getItem('accessToken');

    const handleAnalyze = (e) => {
        e.preventDefault();
        const trimmed = handle.trim();
        if (isAuthenticated) {
            navigate(trimmed ? `/dashboard/${trimmed}` : '/dashboard');
        } else {
            navigate('/login', { state: trimmed ? { handle: trimmed } : undefined });
        }
    };

    return (
        <div className="min-h-screen text-slate-800 relative overflow-x-hidden">
            {/* ================= NAVBAR ================= */}
            <header className="sticky top-0 z-30 bg-white/75 backdrop-blur-md border-b border-slate-200/70">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2.5 group">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                            <Code2 size={20} />
                        </div>
                        <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                            AIAlgoCoach
                        </span>
                    </Link>

                    <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
                        <a href="#features" className="hover:text-primary transition-colors">Features</a>
                        <a href="#how-it-works" className="hover:text-primary transition-colors">How It Works</a>
                        <a href="#ai-mentor" className="hover:text-primary transition-colors">AI Mentor</a>
                    </nav>

                    <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                        {isAuthenticated ? (
                            <Link
                                to="/dashboard"
                                className="btn-primary py-2 px-4 sm:px-5 text-sm inline-flex items-center gap-2 whitespace-nowrap"
                            >
                                Dashboard
                                <ArrowRight size={16} />
                            </Link>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="px-3 sm:px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100/80 transition-colors whitespace-nowrap"
                                >
                                    Sign In
                                </Link>
                                <Link
                                    to="/register"
                                    className="btn-primary py-2 px-3.5 sm:px-5 text-sm inline-flex items-center gap-1.5 whitespace-nowrap"
                                >
                                    Get Started
                                    <ChevronRight size={16} />
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </header>

            {/* ================= HERO SECTION ================= */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-20 lg:pt-20 lg:pb-28">
                <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
                    {/* Left Copy */}
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={fadeUp}
                        className="lg:col-span-6 space-y-7"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold">
                            <Sparkles size={15} />
                            <span>Codeforces Analytics + Groq Llama 3 Mentor</span>
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
                            Level Up Your{' '}
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-indigo-600 to-secondary">
                                Competitive Programming
                            </span>{' '}
                            with AI
                        </h1>

                        <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-xl">
                            Turn raw Codeforces submissions into clear visual analytics, uncover weak algorithmic topics, and get personalized practice roadmaps from an AI coach that knows your profile.
                        </p>

                        {/* Quick Handle Form */}
                        <form
                            onSubmit={handleAnalyze}
                            className="flex flex-col sm:flex-row gap-3 max-w-xl bg-white/80 backdrop-blur-md p-2 rounded-2xl border border-white shadow-glass"
                        >
                            <input
                                type="text"
                                placeholder="Enter Codeforces handle (e.g. tourist)"
                                value={handle}
                                onChange={(e) => setHandle(e.target.value)}
                                className="flex-1 px-4 py-3 bg-transparent text-slate-800 placeholder-slate-400 outline-none text-base"
                            />
                            <button
                                type="submit"
                                className="btn-primary flex items-center justify-center gap-2 whitespace-nowrap"
                            >
                                {isAuthenticated ? 'Analyze Profile' : 'Sign In & Analyze'}
                                <ArrowRight size={18} />
                            </button>
                        </form>

                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500 pt-1">
                            <span className="inline-flex items-center gap-1.5">
                                <CheckCircle2 size={16} className="text-secondary" />
                                Real-time Codeforces sync
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <CheckCircle2 size={16} className="text-secondary" />
                                Personalized AI roadmaps
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <CheckCircle2 size={16} className="text-secondary" />
                                Free to get started
                            </span>
                        </div>
                    </motion.div>

                    {/* Right Visual: Dashboard Preview Card */}
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        custom={0.15}
                        variants={fadeUp}
                        className="lg:col-span-6"
                    >
                        <div className="glass-card p-6 sm:p-7 border border-white/80 relative">
                            {/* Top Mock Window Bar */}
                            <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-200/70">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-bold shadow-sm">
                                        CF
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-800 leading-tight">Analytics Snapshot</p>
                                        <p className="text-xs text-slate-500">Live Rating &amp; Topic Breakdown</p>
                                    </div>
                                </div>
                                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                                    +142 Rating Trend
                                </span>
                            </div>

                            {/* Mini Metric Row */}
                            <div className="grid grid-cols-3 gap-3 mb-5">
                                <div className="bg-white/80 rounded-xl p-3 border border-slate-100">
                                    <p className="text-xs text-slate-500 font-medium">Current Rating</p>
                                    <p className="text-xl font-bold text-primary mt-0.5">1,648</p>
                                </div>
                                <div className="bg-white/80 rounded-xl p-3 border border-slate-100">
                                    <p className="text-xs text-slate-500 font-medium">Problems Solved</p>
                                    <p className="text-xl font-bold text-slate-800 mt-0.5">486</p>
                                </div>
                                <div className="bg-white/80 rounded-xl p-3 border border-slate-100">
                                    <p className="text-xs text-slate-500 font-medium">Strongest Tag</p>
                                    <p className="text-base font-bold text-secondary mt-1 truncate">Greedy</p>
                                </div>
                            </div>

                            {/* Topic Progress Bars */}
                            <div className="bg-white/75 rounded-xl p-4 border border-slate-100 space-y-3 mb-5">
                                <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                    <span>Topic Mastery</span>
                                    <span>Accuracy</span>
                                </div>
                                {SAMPLE_TOPICS.map((topic) => (
                                    <div key={topic.name} className="space-y-1">
                                        <div className="flex justify-between text-xs font-medium text-slate-700">
                                            <span>{topic.name}</span>
                                            <span>{topic.pct}%</span>
                                        </div>
                                        <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                                            <div
                                                className={`h-full rounded-full ${topic.color}`}
                                                style={{ width: `${topic.pct}%` }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* AI Mentor Preview Pill */}
                            <div className="rounded-xl bg-gradient-to-r from-primary/10 via-indigo-50 to-secondary/10 border border-primary/15 p-4 flex items-start gap-3">
                                <div className="p-2 rounded-lg bg-primary text-white shrink-0 mt-0.5">
                                    <Brain size={16} />
                                </div>
                                <div className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                                    <span className="font-semibold text-slate-900">AI Mentor Insight: </span>
                                    Your Greedy accuracy is strong (82%), but 1600+ Graph &amp; DP problems show higher TLE rates. Focus on shortest-path and state compression drills next.
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ================= FEATURES SECTION ================= */}
            <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="text-center max-w-2xl mx-auto mb-14">
                    <span className="text-sm font-semibold uppercase tracking-wider text-primary">
                        Platform Capabilities
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-2 tracking-tight">
                        Everything You Need to Climb the Ranks
                    </h2>
                    <p className="text-slate-600 mt-3 text-lg">
                        Deep submission analytics paired with an intelligent mentor built specifically for competitive programmers.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {FEATURES.map((feature, idx) => {
                        const Icon = feature.icon;
                        return (
                            <motion.div
                                key={feature.title}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.2 }}
                                custom={idx * 0.06}
                                variants={fadeUp}
                                className="glass-card flex flex-col"
                            >
                                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.accent} text-white flex items-center justify-center shadow-md mb-5`}>
                                    <Icon size={22} />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-2">
                                    {feature.title}
                                </h3>
                                <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                                    {feature.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </section>

            {/* ================= HOW IT WORKS ================= */}
            <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="glass-card p-8 sm:p-12 border border-white/70">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <span className="text-sm font-semibold uppercase tracking-wider text-secondary">
                            Workflow
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-2 tracking-tight">
                            From Raw Submissions to Strategy in 3 Steps
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {STEPS.map((item) => (
                            <div key={item.step} className="relative bg-white/70 rounded-2xl p-6 border border-slate-100 shadow-sm">
                                <span className="text-4xl font-black text-primary/20 tracking-tighter">
                                    {item.step}
                                </span>
                                <h3 className="text-xl font-bold text-slate-900 mt-2 mb-2">
                                    {item.title}
                                </h3>
                                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= AI MENTOR & SECURITY HIGHLIGHT ================= */}
            <section id="ai-mentor" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid lg:grid-cols-2 gap-8 items-stretch">
                    <div className="glass-card p-8 flex flex-col justify-between bg-gradient-to-br from-white/80 to-primary/5">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4">
                                <Trophy size={14} />
                                <span>Built for Focused Improvement</span>
                            </div>
                            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
                                Stop Guessing What to Practice Next
                            </h3>
                            <p className="text-slate-600 leading-relaxed mb-6">
                                Instead of solving random problems, AIAlgoCoach injects your real Codeforces tag performance, verdict patterns, and rating history directly into the AI mentor so every recommendation fits your exact skill profile.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <Link
                                to={isAuthenticated ? '/ai-insights' : '/register'}
                                className="btn-primary inline-flex items-center gap-2 text-sm"
                            >
                                {isAuthenticated ? 'Open AI Insights' : 'Create Free Account'}
                                <ArrowRight size={16} />
                            </Link>
                            {!isAuthenticated && (
                                <Link
                                    to="/login"
                                    className="px-5 py-3 rounded-xl border border-slate-200 bg-white/80 text-slate-700 font-medium text-sm hover:bg-white transition-colors"
                                >
                                    Sign In
                                </Link>
                            )}
                        </div>
                    </div>

                    <div className="glass-card p-8 flex flex-col justify-center space-y-5">
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-xl bg-secondary/10 text-secondary shrink-0">
                                <ShieldCheck size={22} />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 text-lg">Secure JWT Authentication</h4>
                                <p className="text-slate-600 text-sm mt-1">
                                    Stateless JWT access &amp; refresh tokens with rate-limited auth endpoints and strict input validation.
                                </p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-xl bg-primary/10 text-primary shrink-0">
                                <Layers size={22} />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 text-lg">Full-Stack Modern Architecture</h4>
                                <p className="text-slate-600 text-sm mt-1">
                                    React, Tailwind CSS, and Recharts on the frontend backed by Spring Boot, PostgreSQL, and Groq AI.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= FOOTER ================= */}
            <footer className="border-t border-slate-200/80 bg-white/60 backdrop-blur-sm mt-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
                    <div className="flex items-center gap-2 font-semibold text-slate-700">
                        <Code2 size={18} className="text-primary" />
                        <span>AIAlgoCoach</span>
                        <span className="text-slate-400 font-normal">• Built by Vajjha Sai Krishna</span>
                    </div>
                    <div className="flex items-center gap-6">
                        <Link to="/login" className="hover:text-primary transition-colors">Sign In</Link>
                        <Link to="/register" className="hover:text-primary transition-colors">Register</Link>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Home;
