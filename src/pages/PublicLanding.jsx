import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
    BookOpen, Brain, Users, Upload, Star, Zap, Shield,
    Check, ArrowRight, Sparkles, ChevronDown, GraduationCap,
    FileText, MessageSquare, Trophy, TrendingUp, Globe,
    Instagram, Linkedin, Github, Crown, Rocket, Coffee, Flame, Lock
} from 'lucide-react';

const floatingStudyEmojis = [
    { emoji: '≡ƒôÜ', top: '8%',  left: '3%',  delay: '0s',   duration: '8s'  },
    { emoji: '≡ƒô¥', top: '14%', left: '88%', delay: '1.5s', duration: '10s' },
    { emoji: '≡ƒºá', top: '22%', left: '55%', delay: '3s',   duration: '7s'  },
    { emoji: 'Γ£Å∩╕Å', top: '35%', left: '8%',  delay: '0.8s', duration: '9s'  },
    { emoji: '≡ƒö¼', top: '42%', left: '92%', delay: '4s',   duration: '11s' },
    { emoji: '≡ƒôÉ', top: '50%', left: '20%', delay: '2s',   duration: '8s'  },
    { emoji: '≡ƒÆí', top: '60%', left: '70%', delay: '5s',   duration: '6s'  },
    { emoji: '≡ƒÄô', top: '68%', left: '40%', delay: '1s',   duration: '12s' },
    { emoji: '≡ƒôè', top: '75%', left: '5%',  delay: '3.5s', duration: '9s'  },
    { emoji: '≡ƒº¬', top: '80%', left: '82%', delay: '0.5s', duration: '7s'  },
    { emoji: '≡ƒôû', top: '88%', left: '50%', delay: '2.5s', duration: '10s' },
    { emoji: '≡ƒûè∩╕Å', top: '5%',  left: '65%', delay: '4.5s', duration: '8s'  },
    { emoji: '≡ƒôÅ', top: '30%', left: '78%', delay: '6s',   duration: '11s' },
    { emoji: '≡ƒö¡', top: '55%', left: '35%', delay: '1.8s', duration: '9s'  },
    { emoji: '≡ƒôî', top: '92%', left: '15%', delay: '3.2s', duration: '7s'  },
];

const floatStyle = `
@keyframes publicFloat {
    0%   { transform: translateY(0px) rotate(0deg);   }
    33%  { transform: translateY(-18px) rotate(6deg); }
    66%  { transform: translateY(-8px) rotate(-4deg); }
    100% { transform: translateY(0px) rotate(0deg);   }
}
.pub-float {
    animation-name: publicFloat;
    animation-timing-function: ease-in-out;
    animation-iteration-count: infinite;
}
`;

const features = [
    {
        icon: Brain,
        title: 'AI Sensei',
        desc: 'Chat with an AI that actually reads your study material. Ask anything, get smart answers instantly.',
        color: 'from-violet-500 to-purple-600',
        glow: 'shadow-violet-500/20',
    },
    {
        icon: Upload,
        title: 'Upload & Earn Clout',
        desc: 'Share your notes, question papers & study materials. Build your academic reputation.',
        color: 'from-blue-500 to-indigo-600',
        glow: 'shadow-blue-500/20',
    },
    {
        icon: Globe,
        title: 'Explore Everything',
        desc: 'Browse thousands of resources across every subject, university and semester.',
        color: 'from-emerald-500 to-teal-600',
        glow: 'shadow-emerald-500/20',
    },
    {
        icon: MessageSquare,
        title: 'Chill Zone',
        desc: 'Connect, discuss and vibe with students from your college and beyond.',
        color: 'from-amber-500 to-orange-600',
        glow: 'shadow-amber-500/20',
    },
];

const testimonials = [
    { name: 'Arjun S.', college: 'NIT Trichy', avatar: 'Arjun', text: '"Got a 9.1 CGPA last sem. StudyShare\'s notes are absolutely elite. Worth every rupee."', stars: 5 },
    { name: 'Priya M.', college: 'VIT Vellore', avatar: 'Priya', text: '"AI Sensei explained thermodynamics better than my prof. No joke, I passed because of this app."', stars: 5 },
    { name: 'Rahul K.', college: 'SRM Chennai', avatar: 'Rahul', text: '"39 rupees is literally less than a chai. And I get unlimited study material + AI? Steal."', stars: 5 },
];

const stats = [
    { value: '10,000+', label: 'Study Materials', icon: FileText },
    { value: '5,000+', label: 'Active Students', icon: Users },
    { value: '98%', label: 'Pass Rate', icon: Trophy },
    { value: '4.9Γÿà', label: 'Avg Rating', icon: Star },
];

const pricingPlans = [
    {
        name: 'Broke Student',
        emoji: '≡ƒÿ«ΓÇì≡ƒÆ¿',
        badge: 'Start Free',
        price: 'Γé╣0',
        period: '15 days',
        tagline: 'NGL this hits different when ur wallet is cryin',
        color: 'from-slate-500 to-slate-600',
        glowColor: 'indigo',
        features: [
            'Access 50 study materials',
            'AI Sensei (10 msgs/day)',
            'Browse Chill Zone',
            'Basic explore mode',
            '15-day full access trial',
        ],
        cta: 'Start Free Trial ≡ƒÜÇ',
        ctaStyle: 'from-slate-600 to-slate-700 hover:from-slate-500 hover:to-slate-600',
        popular: false,
        trialBadge: '15 DAYS FREE',
    },
    {
        name: 'Academic Weapon',
        emoji: '≡ƒºá',
        badge: 'Most Popular',
        price: 'Γé╣39',
        period: 'per month',
        tagline: 'Less than 1 samosa per day. Literally a steal fr fr',
        color: 'from-indigo-500 to-violet-600',
        glowColor: 'indigo',
        features: [
            'Unlimited study materials',
            'AI Sensei ΓÇö unlimited chats',
            'Upload your own content',
            'Full Chill Zone access',
            'New materials daily',
            'Works on any device',
        ],
        cta: 'Go Full Academic Weapon ≡ƒºá',
        ctaStyle: 'from-indigo-500 via-violet-500 to-pink-500 hover:from-indigo-400 hover:via-violet-400 hover:to-pink-400',
        popular: true,
        trialBadge: null,
    },
    {
        name: 'Sigma Grindset',
        emoji: '≡ƒææ',
        badge: 'Best Value',
        price: 'Γé╣299',
        period: 'per year',
        tagline: 'POV: You invested in yourself. Respect. ≡ƒ½í',
        color: 'from-amber-400 to-orange-500',
        glowColor: 'amber',
        features: [
            'Everything in Academic Weapon',
            'Priority AI Sensei access',
            'Exclusive Sigma-only materials',
            'Early access to new features',
            'Verified Academic Weapon badge',
            '2 months FREE vs monthly plan',
            'Direct feedback to dev team',
        ],
        cta: 'Unlock Sigma Mode ≡ƒææ',
        ctaStyle: 'from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400',
        popular: false,
        trialBadge: '2 MONTHS FREE',
    },
];

function AnimatedCounter({ target, suffix = '' }) {
    const [count, setCount] = useState(0);
    useEffect(() => {
        const num = parseInt(target.replace(/[^0-9]/g, ''));
        const duration = 2000;
        const steps = 60;
        const increment = num / steps;
        let current = 0;
        const timer = setInterval(() => {
            current += increment;
            if (current >= num) {
                setCount(num);
                clearInterval(timer);
            } else {
                setCount(Math.floor(current));
            }
        }, duration / steps);
        return () => clearInterval(timer);
    }, [target]);
    return <span>{count.toLocaleString()}{suffix}</span>;
}

export function PublicLanding() {
    const [scrolled, setScrolled] = useState(false);
    const [activeTestimonial, setActiveTestimonial] = useState(0);
    const [selectedPlan, setSelectedPlan] = useState(1);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);

        const testimonialTimer = setInterval(() => {
            setActiveTestimonial(prev => (prev + 1) % testimonials.length);
        }, 4000);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            clearInterval(testimonialTimer);
        };
    }, []);

    return (
        <div className="min-h-screen bg-[#050b18] text-white overflow-x-hidden font-sans" style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
            {/* Injected float keyframe */}
            <style>{floatStyle}</style>

            {/* Floating Study Emojis Background */}
            <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
                {floatingStudyEmojis.map((item, i) => (
                    <div
                        key={i}
                        className="absolute text-3xl pub-float select-none"
                        style={{
                            top: item.top,
                            left: item.left,
                            animationDelay: item.delay,
                            animationDuration: item.duration,
                            opacity: 0.20,
                            filter: 'blur(0.3px)',
                        }}
                    >
                        {item.emoji}
                    </div>
                ))}
            </div>

            {/* Ambient Background Glows */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[120px]" />
                <div className="absolute top-[30%] right-[-10%] w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] left-[30%] w-[400px] h-[400px] bg-blue-600/8 rounded-full blur-[100px]" />
            </div>

            {/* ===== FREE TRIAL BANNER ===== */}
            <div className="relative z-50 bg-gradient-to-r from-indigo-600 via-violet-600 to-pink-600 text-white text-center py-3 px-4">
                <div className="flex items-center justify-center gap-3 flex-wrap">
                    <span className="text-lg">≡ƒÄë</span>
                    <span className="text-sm font-black uppercase tracking-widest">
                        FREE 15-DAY TRIAL ΓÇö No credit card. No catch. Just vibes.
                    </span>
                    <span className="text-lg">Γ£¿</span>
                    <Link
                        to="/auth"
                        state={{ isSignUp: true }}
                        className="ml-2 bg-white text-indigo-700 text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full hover:bg-indigo-50 transition-all hover:scale-105 shadow-lg"
                    >
                        Claim Free Trial ΓåÆ
                    </Link>
                </div>
            </div>

            {/* ===== NAVBAR ===== */}
            <nav className={`sticky top-0 left-0 right-0 z-40 transition-all duration-500 ${scrolled ? 'bg-[#050b18]/90 backdrop-blur-xl border-b border-white/5 shadow-2xl shadow-black/20' : 'bg-transparent'}`}>
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <img src="/src/assets/logo.svg" alt="StudyShare" className="w-9 h-9" />
                        <span className="text-xl font-black tracking-tight bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
                            StudyShare
                        </span>
                    </div>

                    <div className="hidden md:flex items-center gap-8">
                        <a href="#features" className="text-sm font-semibold text-slate-400 hover:text-white transition-colors">Features</a>
                        <a href="#pricing" className="text-sm font-semibold text-slate-400 hover:text-white transition-colors">Pricing</a>
                        <a href="#testimonials" className="text-sm font-semibold text-slate-400 hover:text-white transition-colors">Reviews</a>
                        <a href="#creator" className="text-sm font-semibold text-slate-400 hover:text-white transition-colors">Creator</a>
                    </div>

                    <div className="flex items-center gap-3">
                        <Link
                            to="/auth"
                            className="text-sm font-bold text-slate-300 hover:text-white transition-colors px-4 py-2"
                        >
                            Log in
                        </Link>
                        <Link
                            to="/auth"
                            state={{ isSignUp: true }}
                            className="text-sm font-black bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-400 hover:to-violet-400 text-white px-5 py-2.5 rounded-xl transition-all duration-300 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-105"
                        >
                            Start 15-Day Free Trial
                        </Link>
                    </div>
                </div>
            </nav>

            {/* ===== HERO ===== */}
            <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-16 pb-16">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-2 mb-8 backdrop-blur-sm">
                    <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                    <span className="text-xs font-black uppercase tracking-widest text-indigo-300">India's #1 Student Study Platform</span>
                </div>

                {/* 15-Day Free Trial Highlight */}
                <div className="mb-6 inline-flex items-center gap-3 bg-gradient-to-r from-emerald-500/15 to-teal-500/15 border border-emerald-500/25 rounded-2xl px-6 py-3 backdrop-blur-sm">
                    <span className="text-2xl">≡ƒåô</span>
                    <div className="text-left">
                        <div className="text-emerald-400 font-black text-sm uppercase tracking-widest">15-Day Free Trial</div>
                        <div className="text-slate-400 text-xs font-medium">No credit card required ┬╖ Cancel anytime ┬╖ Full access</div>
                    </div>
                    <span className="text-2xl">≡ƒÄ»</span>
                </div>

                {/* Headline */}
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[1.05] tracking-tight mb-6 max-w-5xl">
                    <span className="text-white">Study Smarter.</span>
                    <br />
                    <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-pink-400 bg-clip-text text-transparent">
                        Score Higher.
                    </span>
                    <br />
                    <span className="text-white/50 text-4xl md:text-5xl">Try FREE for 15 days ≡ƒöÑ</span>
                </h1>

                <p className="text-lg md:text-xl text-slate-400 font-medium mb-10 max-w-2xl leading-relaxed">
                    Access thousands of notes, question papers & AI-powered tutoring ΓÇö all curated by students, for students. Your grades will thank you. <span className="text-emerald-400 font-bold">Start free, no cap.</span>
                </p>

                <div className="flex flex-col sm:flex-row gap-4 items-center mb-16">
                    <Link
                        to="/auth"
                        state={{ isSignUp: true }}
                        id="hero-cta-primary"
                        className="group flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-400 hover:to-violet-500 text-white font-black text-lg px-8 py-4 rounded-2xl transition-all duration-300 shadow-2xl shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-105 hover:-translate-y-0.5"
                    >
                        Start 15-Day Free Trial
                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <a
                        href="#features"
                        className="flex items-center gap-2 text-slate-400 hover:text-white font-bold text-base px-6 py-4 rounded-2xl border border-white/10 hover:border-white/20 hover:bg-white/5 transition-all duration-300"
                    >
                        See How It Works <ChevronDown size={16} />
                    </a>
                </div>

                {/* Hero Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl w-full">
                    {stats.map(({ value, label, icon: Icon }) => (
                        <div key={label} className="bg-white/3 border border-white/8 rounded-2xl p-4 backdrop-blur-sm hover:bg-white/5 transition-all duration-300">
                            <Icon size={20} className="text-indigo-400 mb-2 mx-auto" />
                            <div className="text-2xl font-black text-white">{value}</div>
                            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{label}</div>
                        </div>
                    ))}
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600 animate-bounce">
                    <ChevronDown size={20} />
                </div>
            </section>

            {/* ===== FEATURES ===== */}
            <section id="features" className="py-24 px-6 relative">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 rounded-full px-4 py-2 mb-4">
                            <Sparkles size={14} className="text-violet-400" />
                            <span className="text-xs font-black uppercase tracking-widest text-violet-300">Everything You Need</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black text-white mb-4">Built for the <span className="bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">Modern Student</span></h2>
                        <p className="text-slate-400 text-lg max-w-xl mx-auto font-medium">Stop juggling 10 different apps. Everything your academic life needs, in one place.</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
                        {features.map(({ icon: Icon, title, desc, color, glow }) => (
                            <div
                                key={title}
                                className={`group bg-white/3 border border-white/8 rounded-3xl p-7 hover:bg-white/6 hover:border-white/15 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${glow} cursor-default`}
                            >
                                <div className={`w-14 h-14 bg-gradient-to-br ${color} rounded-2xl flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                    <Icon size={26} className="text-white" />
                                </div>
                                <h3 className="text-lg font-black text-white mb-2">{title}</h3>
                                <p className="text-slate-400 text-sm leading-relaxed font-medium">{desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== HOW IT WORKS ===== */}
            <section className="py-24 px-6">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-black text-white mb-4">How It <span className="bg-gradient-to-r from-indigo-400 to-teal-400 bg-clip-text text-transparent">Works</span></h2>
                        <p className="text-slate-400 text-lg font-medium">Get from zero to study-mode in under 2 minutes</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 relative">
                        {/* Connecting line - desktop only */}
                        <div className="hidden md:block absolute top-10 left-1/4 right-1/4 h-px bg-gradient-to-r from-indigo-500/50 via-violet-500/50 to-teal-500/50" />

                        {[
                            { step: '01', title: 'Create Account', desc: 'Sign up with your college email. Takes 30 seconds, no credit card needed to try.', icon: GraduationCap, color: 'from-indigo-500 to-blue-500' },
                            { step: '02', title: 'Get 15 Days FREE', desc: 'Full unlimited access for 15 days ΓÇö zero cost, zero commitment. Try before you buy, bestie.', icon: Zap, color: 'from-emerald-500 to-teal-500' },
                            { step: '03', title: 'Start Scoring', desc: 'Explore notes, chat with AI Sensei, upload your own. Watch your grades skyrocket fr fr.', icon: TrendingUp, color: 'from-violet-500 to-purple-500' },
                        ].map(({ step, title, desc, icon: Icon, color }) => (
                            <div key={step} className="relative text-center">
                                <div className={`w-20 h-20 bg-gradient-to-br ${color} rounded-3xl flex flex-col items-center justify-center mx-auto mb-5 shadow-2xl`}>
                                    <Icon size={28} className="text-white" />
                                </div>
                                <div className="text-5xl font-black text-white/5 absolute top-0 left-1/2 -translate-x-1/2 -translate-y-3 select-none">{step}</div>
                                <h3 className="text-xl font-black text-white mb-2">{title}</h3>
                                <p className="text-slate-400 text-sm leading-relaxed font-medium">{desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== PRICING ===== */}
            <section id="pricing" className="py-24 px-6">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-4 py-2 mb-6">
                            <span className="text-xs font-black uppercase tracking-widest text-amber-300">≡ƒÆ╕ Ridiculously Affordable</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                            Pick Your <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">Academic Era.</span>
                        </h2>
                        <p className="text-slate-400 text-lg font-medium max-w-xl mx-auto">
                            From broke student to sigma grindset ΓÇö we got a plan for every arc. ≡ƒÿñ
                        </p>
                        {/* Free Trial callout */}
                        <div className="mt-6 inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-5 py-2.5">
                            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                            <span className="text-sm font-black text-emerald-300">All plans include a FREE 15-day trial. No card needed. No cap.</span>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6 items-stretch">
                        {pricingPlans.map((plan, i) => (
                            <div
                                key={plan.name}
                                className={`relative flex flex-col rounded-[2.5rem] overflow-hidden transition-all duration-500 cursor-pointer
                                    ${plan.popular
                                        ? 'bg-gradient-to-br from-[#0f1629] to-[#0a0e1c] border-2 border-indigo-500/50 shadow-2xl shadow-indigo-500/20 scale-105'
                                        : 'bg-white/3 border border-white/10 hover:border-white/20 hover:bg-white/5'
                                    }`}
                                onClick={() => setSelectedPlan(i)}
                            >
                                {/* Glow for popular */}
                                {plan.popular && (
                                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-violet-500/10 rounded-[2.5rem] -z-10" />
                                )}

                                {/* Top badges */}
                                <div className="flex justify-between items-start p-7 pb-0">
                                    {plan.popular ? (
                                        <div className="bg-gradient-to-r from-indigo-500 to-violet-500 text-white text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg">
                                            Γ£¿ {plan.badge}
                                        </div>
                                    ) : (
                                        <div className={`bg-gradient-to-r ${plan.color} text-white text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full`}>
                                            {plan.badge}
                                        </div>
                                    )}
                                    {plan.trialBadge && (
                                        <div className="bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
                                            {plan.trialBadge}
                                        </div>
                                    )}
                                </div>

                                <div className="p-7 flex flex-col flex-1">
                                    {/* Plan header */}
                                    <div className="mb-6">
                                        <div className="text-4xl mb-2">{plan.emoji}</div>
                                        <h3 className="text-2xl font-black text-white mb-1">{plan.name}</h3>
                                        <p className="text-slate-500 text-sm font-medium italic">{plan.tagline}</p>
                                    </div>

                                    {/* Price */}
                                    <div className="flex items-end gap-1 mb-1">
                                        <span className={`text-6xl font-black ${plan.popular
                                            ? 'bg-gradient-to-r from-indigo-300 via-violet-300 to-pink-300 bg-clip-text text-transparent'
                                            : i === 2
                                            ? 'bg-gradient-to-r from-amber-300 to-orange-300 bg-clip-text text-transparent'
                                            : 'text-white'
                                        }`}>{plan.price}</span>
                                    </div>
                                    <p className="text-slate-500 text-sm font-bold mb-6">{plan.period}</p>

                                    {/* Features */}
                                    <ul className="space-y-3 mb-8 flex-1">
                                        {plan.features.map(feature => (
                                            <li key={feature} className="flex items-start gap-3">
                                                <div className={`w-5 h-5 rounded-full bg-gradient-to-br ${plan.popular ? 'from-emerald-400 to-teal-500' : i === 2 ? 'from-amber-400 to-orange-500' : 'from-slate-500 to-slate-600'} flex items-center justify-center shrink-0 mt-0.5 shadow-lg`}>
                                                    <Check size={10} className="text-white" strokeWidth={3} />
                                                </div>
                                                <span className="text-sm font-semibold text-slate-300 leading-tight">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    {/* CTA Button */}
                                    <Link
                                        to="/auth"
                                        state={{ isSignUp: true }}
                                        className={`group w-full flex items-center justify-center gap-2 bg-gradient-to-r ${plan.ctaStyle} text-white font-black text-sm py-4 rounded-2xl transition-all duration-300 hover:scale-[1.02] hover:shadow-lg`}
                                    >
                                        {plan.cta}
                                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Comparison callout */}
                    <div className="mt-10 grid grid-cols-3 gap-4 max-w-xl mx-auto">
                        {[
                            { label: 'Samosa', price: 'Γé╣25', emoji: '≡ƒÑƒ' },
                            { label: 'StudyShare/mo', price: 'Γé╣39', emoji: '≡ƒôÜ', highlight: true },
                            { label: 'One coffee', price: 'Γé╣80', emoji: 'Γÿò' },
                        ].map(({ label, price, emoji, highlight }) => (
                            <div key={label} className={`rounded-2xl p-4 text-center border transition-all ${highlight ? 'bg-indigo-500/15 border-indigo-500/30 shadow-lg shadow-indigo-500/10' : 'bg-white/3 border-white/8'}`}>
                                <div className="text-2xl mb-1">{emoji}</div>
                                <div className={`text-xs font-bold mb-1 ${highlight ? 'text-indigo-300' : 'text-slate-500'}`}>{label}</div>
                                <div className={`text-sm font-black ${highlight ? 'text-white' : 'text-slate-400 line-through opacity-50'}`}>{price}</div>
                            </div>
                        ))}
                    </div>

                    <p className="text-center text-slate-600 text-xs font-medium mt-6">
                        ≡ƒöÆ Secure payment ┬╖ Cancel anytime ┬╖ Instant access ┬╖ 15-day FREE trial on all plans
                    </p>
                </div>
            </section>

            {/* ===== TESTIMONIALS ===== */}
            <section id="testimonials" className="py-24 px-6">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                            Students <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">Love It</span>
                        </h2>
                        <p className="text-slate-400 text-lg font-medium">Don't take our word for it</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-5">
                        {testimonials.map((t, i) => (
                            <div
                                key={t.name}
                                className={`bg-white/3 border rounded-3xl p-7 transition-all duration-500 ${i === activeTestimonial ? 'border-indigo-500/40 bg-indigo-500/5 shadow-xl shadow-indigo-500/10 scale-[1.02]' : 'border-white/8 hover:border-white/15'}`}
                            >
                                <div className="flex gap-0.5 mb-4">
                                    {Array.from({ length: t.stars }).map((_, k) => (
                                        <Star key={k} size={16} className="text-amber-400 fill-amber-400" />
                                    ))}
                                </div>
                                <p className="text-slate-300 font-medium text-sm leading-relaxed mb-6 italic">{t.text}</p>
                                <div className="flex items-center gap-3">
                                    <img
                                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${t.avatar}`}
                                        alt={t.name}
                                        className="w-10 h-10 rounded-full bg-indigo-900"
                                    />
                                    <div>
                                        <p className="text-white font-bold text-sm">{t.name}</p>
                                        <p className="text-slate-500 text-xs font-semibold">{t.college}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== CREATOR SECTION ===== */}
            <section id="creator" className="py-24 px-6">
                <div className="max-w-5xl mx-auto">


                    {/* ===== THE ARCHITECT CARD ===== */}
                    <div className="max-w-2xl mx-auto relative">
                        {/* Subtle glow behind card */}
                        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/15 via-violet-500/10 to-pink-500/15 rounded-[2.5rem] blur-2xl scale-105 -z-10" />

                        <div className="bg-gradient-to-br from-[#0d1426] to-[#0a0e1c] border border-white/10 rounded-[2.5rem] p-10 md:p-12 relative overflow-hidden">
                            {/* Decorative glow blobs */}
                            <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-600/10 rounded-full blur-3xl" />
                            <div className="absolute bottom-0 left-0 w-32 h-32 bg-violet-600/8 rounded-full blur-2xl" />

                            <div className="relative z-10">
                                {/* THE ARCHITECT badge */}
                                <div className="inline-flex items-center bg-indigo-500/10 border border-indigo-400/20 rounded-full px-4 py-1.5 mb-6">
                                    <span className="text-indigo-300 text-xs font-black uppercase tracking-widest">The Architect</span>
                                </div>

                                {/* Heading */}
                                <h3 className="text-3xl md:text-4xl font-black text-slate-100 leading-tight mb-5">
                                    Built for students, by{' '}
                                    <span className="bg-gradient-to-r from-indigo-400 to-amber-400 bg-clip-text text-transparent">
                                        Navaneeth
                                    </span>
                                </h3>

                                {/* Bio */}
                                <p className="text-slate-400 font-medium text-base leading-relaxed max-w-md mb-8">
                                    I built StudyShare to kill gatekeeping in academics. Let's make sure no student ever has to fail because they couldn't find the right notes.
                                </p>

                                {/* Social + Location row */}
                                <div className="flex items-center gap-4 flex-wrap">
                                    {/* Instagram */}
                                    <a
                                        href="https://www.instagram.com/k.navaneeth4/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        id="creator-instagram"
                                        className="w-12 h-12 rounded-2xl bg-white/6 border border-white/10 flex items-center justify-center text-slate-400 hover:bg-pink-500/15 hover:text-pink-400 hover:border-pink-500/30 transition-all duration-300 hover:-translate-y-1 shadow-sm"
                                        title="Instagram"
                                    >
                                        <Instagram size={20} />
                                    </a>

                                    {/* LinkedIn */}
                                    <a
                                        href="https://www.linkedin.com/in/navaneeth4"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        id="creator-linkedin"
                                        className="w-12 h-12 rounded-2xl bg-white/6 border border-white/10 flex items-center justify-center text-slate-400 hover:bg-blue-500/15 hover:text-blue-400 hover:border-blue-500/30 transition-all duration-300 hover:-translate-y-1 shadow-sm"
                                        title="LinkedIn"
                                    >
                                        <Linkedin size={20} />
                                    </a>

                                    {/* GitHub */}
                                    <a
                                        href="https://github.com/Navaneeth2105"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        id="creator-github"
                                        className="w-12 h-12 rounded-2xl bg-white/6 border border-white/10 flex items-center justify-center text-slate-400 hover:bg-white/15 hover:text-white hover:border-white/25 transition-all duration-300 hover:-translate-y-1 shadow-sm"
                                        title="GitHub"
                                    >
                                        <Github size={20} />
                                    </a>

                                    {/* Divider */}
                                    <div className="h-10 w-px bg-white/8 mx-1" />

                                    {/* Location */}
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Location</span>
                                        <span className="text-sm font-bold text-slate-300 flex items-center gap-1">
                                            Digital World <Globe size={14} className="text-indigo-400" />
                                        </span>
                                    </div>
                                </div>

                                {/* Meme tags row */}
                                <div className="flex flex-wrap gap-2 mt-7 pt-7 border-t border-white/5">
                                    {[
                                        '≡ƒÆ╗ Ships at 3 AM',
                                        '≡ƒºá Big brain energy',
                                        '≡ƒôÜ Degreemaxxing IRL',
                                        '≡ƒöÑ Main character arc',
                                        '≡ƒÜÇ All gas. No brake.',
                                    ].map(tag => (
                                        <span
                                            key={tag}
                                            className="bg-white/4 border border-white/8 text-slate-500 text-xs font-black px-3 py-1.5 rounded-full hover:bg-white/8 hover:text-slate-300 transition-all cursor-default"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>


                </div>
            </section>

            {/* ===== FINAL CTA ===== */}
            <section className="py-24 px-6">
                <div className="max-w-3xl mx-auto relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-violet-500/20 rounded-[3rem] blur-3xl -z-10" />
                    <div className="bg-gradient-to-br from-[#0f1629]/80 to-[#0a0e1c]/80 border border-white/10 rounded-[3rem] p-14 text-center backdrop-blur-xl">
                        <div className="text-6xl mb-5">≡ƒÄô</div>
                        <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                            Your Next Grade<br />Starts Here.
                        </h2>
                        <p className="text-slate-400 text-lg font-medium mb-3 max-w-lg mx-auto">
                            Join thousands of students already using StudyShare to ace their exams.
                        </p>
                        <p className="text-emerald-400 font-black text-sm mb-8">
                            ≡ƒåô Start FREE for 15 days ΓÇö No cap, no card, no catch.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                to="/auth"
                                state={{ isSignUp: true }}
                                id="final-cta"
                                className="group inline-flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-400 hover:to-violet-500 text-white font-black text-lg px-10 py-5 rounded-2xl transition-all duration-300 shadow-2xl shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-105 hover:-translate-y-1"
                            >
                                Start 15-Day Free Trial ≡ƒÜÇ
                                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>

                        <div className="flex items-center justify-center gap-6 mt-8">
                            <div className="flex items-center gap-2 text-slate-500 text-xs font-bold">
                                <Shield size={14} className="text-emerald-500" />
                                Secure & Private
                            </div>
                            <div className="w-px h-4 bg-white/10" />
                            <div className="flex items-center gap-2 text-slate-500 text-xs font-bold">
                                <Check size={14} className="text-blue-400" />
                                Cancel Anytime
                            </div>
                            <div className="w-px h-4 bg-white/10" />
                            <div className="flex items-center gap-2 text-slate-500 text-xs font-bold">
                                <Zap size={14} className="text-amber-400" />
                                Instant Access
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== FOOTER ===== */}
            <footer className="border-t border-white/5 py-12 px-6">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <img src="/src/assets/logo.svg" alt="StudyShare" className="w-7 h-7" />
                        <span className="text-sm font-bold text-slate-500">StudyShare ┬⌐ 2025</span>
                    </div>
                    <p className="text-xs text-slate-600 font-medium">
                        Built with Γ¥ñ∩╕Å by <span className="text-indigo-400 font-black">A K. Navaneeth</span> for Indian students. Study hard, score harder. ≡ƒÜÇ
                    </p>
                    <div className="flex items-center gap-6">
                        <Link to="/auth" className="text-xs font-bold text-slate-500 hover:text-white transition-colors">Log In</Link>
                        <Link to="/auth" state={{ isSignUp: true }} className="text-xs font-bold text-indigo-400 hover:text-indigo-300 transition-colors">Sign Up ΓåÆ</Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}
