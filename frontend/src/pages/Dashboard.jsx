import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import jobService from '../services/jobService';
import candidateService from '../services/candidateService';
import { Briefcase, Users, Target, ArrowRight, Sparkles, TrendingUp, UserPlus, FileSearch, MapPin } from 'lucide-react';

const gradientBanners = [
    'from-blue-200 via-indigo-200 to-violet-300',
    'from-violet-200 via-purple-200 to-fuchsia-300',
    'from-cyan-200 via-sky-200 to-blue-300',
    'from-emerald-200 via-teal-200 to-cyan-300',
    'from-amber-200 via-orange-200 to-rose-300',
];

const Dashboard = () => {
    const [stats, setStats] = useState({ jobs: 0, candidates: 0, matches: 0 });
    const [recentJobs, setRecentJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const [jobsRes, candidatesRes] = await Promise.all([
                jobService.getAll(),
                candidateService.getAll()
            ]);

            const jobs = jobsRes.data.data || [];
            const candidates = candidatesRes.data.data || [];

            setStats({
                jobs: jobs.length,
                candidates: candidates.length,
                matches: 0
            });
            setRecentJobs(jobs.slice(0, 5));
        } catch (error) {
            console.error('Failed to fetch stats:', error);
        } finally {
            setLoading(false);
        }
    };

    const statCards = [
        {
            label: 'Total Jobs',
            value: stats.jobs,
            icon: Briefcase,
            gradient: 'from-blue-200 via-indigo-200 to-violet-300',
            iconBg: 'bg-blue-500',
        },
        {
            label: 'Total Candidates',
            value: stats.candidates,
            icon: Users,
            gradient: 'from-violet-200 via-purple-200 to-fuchsia-300',
            iconBg: 'bg-violet-500',
        },
        {
            label: 'Total Matches',
            value: stats.matches,
            icon: Target,
            gradient: 'from-emerald-200 via-teal-200 to-cyan-300',
            iconBg: 'bg-emerald-500',
        }
    ];

    if (loading) {
        return (
            <div className="flex items-center justify-center h-96">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 rounded-full border-4 border-surface-100 border-t-brand-500 animate-spin" />
                    <div className="text-surface-500 font-medium">Loading dashboard...</div>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-fade-in pb-12">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-surface-900 tracking-tight mb-2 flex items-center gap-3">
                        Dashboard
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-semibold tracking-wide border border-brand-200/50">
                            <Sparkles className="w-3.5 h-3.5" /> AI Powered
                        </span>
                    </h1>
                    <p className="text-surface-500 text-sm font-medium">Welcome to CareerXel — Your next-gen hiring platform</p>
                </div>
                <div className="flex items-center gap-2 text-sm text-surface-500 bg-white px-4 py-2 rounded-xl shadow-sm border border-surface-200">
                    <TrendingUp className="w-4 h-4 text-emerald-500" />
                    <span>System Online</span>
                </div>
            </div>

            {/* Stats Grid — Gradient Banner Style */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {statCards.map((card, index) => {
                    const Icon = card.icon;
                    return (
                        <div
                            key={index}
                            className="bg-white rounded-3xl shadow-[0_2px_20px_rgba(0,0,0,0.06)] overflow-hidden animate-slide-up group"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className={`relative bg-gradient-to-br ${card.gradient} px-6 py-5 overflow-hidden`}>
                                {/* Decorative shapes */}
                                <div className="absolute -right-4 -top-4 w-20 h-20 rounded-full bg-white/20 blur-sm group-hover:scale-125 transition-transform duration-700" />
                                <div className="absolute right-6 bottom-1 w-10 h-10 rounded-full bg-white/30 group-hover:translate-y-[-3px] transition-transform duration-500" />

                                <div className="relative flex items-center justify-between">
                                    <div className={`p-3 rounded-2xl ${card.iconBg} text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                        <Icon className="w-6 h-6" />
                                    </div>
                                    <span className="text-4xl font-extrabold text-surface-900/80">{card.value}</span>
                                </div>
                            </div>
                            <div className="px-6 py-4">
                                <h3 className="text-surface-600 text-sm font-semibold">{card.label}</h3>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Jobs */}
                <div className="bg-white rounded-3xl shadow-[0_2px_20px_rgba(0,0,0,0.06)] p-6 lg:col-span-2">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-bold text-surface-900 flex items-center gap-2">
                            <Briefcase className="w-5 h-5 text-brand-500" />
                            Recent Jobs
                        </h2>
                        <Link to="/jobs" className="text-sm font-semibold text-brand-600 hover:text-brand-700 flex items-center gap-1 group">
                            View All <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                    
                    {recentJobs.length === 0 ? (
                        <div className="text-center py-8 bg-surface-50 rounded-2xl border border-dashed border-surface-200">
                            <Briefcase className="w-8 h-8 text-surface-300 mx-auto mb-3" />
                            <p className="text-surface-500 text-sm">No jobs posted yet.</p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {recentJobs.map((job, index) => (
                                <div
                                    key={job.id}
                                    className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl hover:bg-surface-50 border border-surface-100 transition-all duration-300 animate-slide-in group"
                                    style={{ animationDelay: `${index * 80}ms` }}
                                >
                                    <div className="flex items-center gap-4 mb-3 sm:mb-0">
                                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradientBanners[index % gradientBanners.length]} flex items-center justify-center text-surface-800 font-bold text-lg group-hover:scale-105 transition-transform relative overflow-hidden`}>
                                            <div className="absolute -right-1 -top-1 w-5 h-5 rounded-full bg-white/30" />
                                            {job.title.charAt(0)}
                                        </div>
                                        <div>
                                            <h4 className="text-surface-900 font-bold text-sm">{job.title}</h4>
                                            <p className="text-surface-500 text-xs font-medium mt-0.5 flex items-center gap-2">
                                                <span className="flex items-center gap-1"><Briefcase className="w-3 h-3" /> {job.company}</span>
                                                <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {job.location}</span>
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 justify-between sm:justify-end">
                                        <div className="flex flex-wrap gap-1.5">
                                            {job.required_skills?.split(',').slice(0, 2).map((skill, i) => (
                                                <span key={i} className="px-2.5 py-1 rounded-lg bg-surface-100 text-surface-700 text-[10px] font-semibold border border-surface-200">
                                                    {skill.trim()}
                                                </span>
                                            ))}
                                            {job.required_skills?.split(',').length > 2 && (
                                                <span className="px-2 py-1 rounded-lg bg-surface-50 text-surface-500 text-[10px] font-semibold">
                                                    +{job.required_skills.split(',').length - 2}
                                                </span>
                                            )}
                                        </div>
                                        <span className="text-xs font-semibold text-brand-600 bg-brand-50 px-2.5 py-1 rounded-lg border border-brand-200/50">
                                            {job.experience_required}+ yrs
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-3xl shadow-[0_2px_20px_rgba(0,0,0,0.06)] p-6 h-fit">
                    <h2 className="text-lg font-bold text-surface-900 mb-6 flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-amber-500" />
                        Quick Actions
                    </h2>
                    <div className="flex flex-col gap-3">
                        <Link to="/jobs" className="flex items-center gap-4 p-4 rounded-2xl hover:bg-blue-50/50 border border-surface-100 hover:border-blue-200 transition-all duration-300 group">
                            <div className="p-3 rounded-xl bg-gradient-to-br from-blue-200 to-indigo-300 text-surface-800 group-hover:scale-110 transition-transform duration-300">
                                <Briefcase className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="text-surface-900 font-bold text-sm group-hover:text-blue-700 transition-colors">Post a Job</h4>
                                <p className="text-surface-500 text-xs font-medium mt-0.5">Create a new job listing</p>
                            </div>
                        </Link>
                        <Link to="/candidates" className="flex items-center gap-4 p-4 rounded-2xl hover:bg-violet-50/50 border border-surface-100 hover:border-violet-200 transition-all duration-300 group">
                            <div className="p-3 rounded-xl bg-gradient-to-br from-violet-200 to-fuchsia-300 text-surface-800 group-hover:scale-110 transition-transform duration-300">
                                <UserPlus className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="text-surface-900 font-bold text-sm group-hover:text-violet-700 transition-colors">Add Candidate</h4>
                                <p className="text-surface-500 text-xs font-medium mt-0.5">Register a new profile</p>
                            </div>
                        </Link>
                        <Link to="/matching" className="flex items-center gap-4 p-4 rounded-2xl hover:bg-emerald-50/50 border border-surface-100 hover:border-emerald-200 transition-all duration-300 group">
                            <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-200 to-teal-300 text-surface-800 group-hover:scale-110 transition-transform duration-300">
                                <FileSearch className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="text-surface-900 font-bold text-sm group-hover:text-emerald-700 transition-colors">Run AI Match</h4>
                                <p className="text-surface-500 text-xs font-medium mt-0.5">Find perfect candidates</p>
                            </div>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
