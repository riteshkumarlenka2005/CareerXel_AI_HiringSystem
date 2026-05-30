import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import jobService from '../services/jobService';
import matchingService from '../services/matchingService';
import ScoreBadge from '../components/ScoreBadge';
import { Target, Search, FileSearch, CheckCircle2, ChevronDown, ChevronRight, XCircle, Award, Briefcase, Zap } from 'lucide-react';

const MatchingResults = () => {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const initialJobId = queryParams.get('jobId');

    const [jobs, setJobs] = useState([]);
    const [selectedJobId, setSelectedJobId] = useState(initialJobId || '');
    const [selectedJob, setSelectedJob] = useState(null);
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [hasResults, setHasResults] = useState(false);
    
    // Custom dropdown state
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        fetchJobs();
    }, []);

    // Handle clicking outside custom dropdown
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        if (selectedJobId && jobs.length > 0) {
            const job = jobs.find(j => j.id === parseInt(selectedJobId));
            setSelectedJob(job);
            
            // If we came from the JobCard match button, auto-run the match
            if (initialJobId === selectedJobId && !hasResults) {
                handleRunMatching(selectedJobId);
            }
        } else {
            setSelectedJob(null);
        }
    }, [selectedJobId, jobs]);

    const fetchJobs = async () => {
        try {
            const response = await jobService.getAll();
            setJobs(response.data.data || []);
        } catch (error) {
            console.error('Failed to fetch jobs:', error);
        }
    };

    const handleJobSelect = async (jobId) => {
        setSelectedJobId(jobId);
        setHasResults(false);
        setResults([]);

        if (jobId) {
            const job = jobs.find(j => j.id === parseInt(jobId));
            setSelectedJob(job);

            // Try to load existing results
            try {
                setLoading(true);
                const res = await matchingService.getResults(jobId);
                if (res.data.data && res.data.data.length > 0) {
                    let matches = res.data.data;
                    matches.sort((a, b) => b.matchScore - a.matchScore);
                    setResults(matches);
                    setHasResults(true);
                }
            } catch (error) {
                console.error('Failed to fetch results:', error);
            } finally {
                setLoading(false);
            }
        } else {
            setSelectedJob(null);
        }
    };

    const handleRunMatching = async (jobId = selectedJobId) => {
        if (!jobId) return;
        setLoading(true);
        try {
            const response = await matchingService.runMatching(jobId);
            let matches = response.data.data || [];
            
            // Sort by score descending
            matches.sort((a, b) => b.matchScore - a.matchScore);
            
            setResults(matches);
            setHasResults(true);
        } catch (error) {
            console.error('Failed to run matching:', error);
        } finally {
            setLoading(false);
        }
    };

    const getSelectedJobDisplay = () => {
        if (!selectedJobId || jobs.length === 0) return "-- Choose a Target Job --";
        const job = jobs.find(j => j.id === parseInt(selectedJobId));
        return job ? `${job.title} (${job.company})` : "-- Choose a Target Job --";
    };

    return (
        <div className="space-y-6 animate-fade-in pb-12">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-surface-900 tracking-tight mb-1">AI Matching & Ranking</h1>
                    <p className="text-surface-500 font-medium text-sm flex items-center gap-2">
                        <Target className="w-4 h-4 text-brand-500" />
                        Find the perfect candidates for your open positions
                    </p>
                </div>
            </div>

            {/* Job Selector + Run Button */}
            <div className="glass-card p-6 animate-slide-up shadow-sm relative z-20">
                <div className="flex flex-col md:flex-row items-start md:items-end gap-4">
                    <div className="flex-1 w-full relative">
                        <label className="text-sm font-semibold text-surface-700 mb-2 block">Select a Target Job</label>
                        
                        {/* Custom Dropdown */}
                        <div className="relative group" ref={dropdownRef}>
                            <button
                                type="button"
                                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                className={`w-full text-left px-4 py-3.5 rounded-xl bg-white border ${isDropdownOpen ? 'border-brand-500 ring-2 ring-brand-500/20' : 'border-surface-200'} text-surface-800 font-medium transition-all shadow-sm hover:border-brand-300 flex justify-between items-center`}
                            >
                                <span className={!selectedJobId ? 'text-surface-500' : 'text-surface-900'}>
                                    {getSelectedJobDisplay()}
                                </span>
                                <ChevronDown className={`w-5 h-5 text-surface-400 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180 text-brand-500' : 'group-hover:text-brand-500'}`} />
                            </button>

                            {isDropdownOpen && (
                                <div className="absolute z-50 w-full mt-2 bg-white/95 backdrop-blur-xl border border-surface-200/80 rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] overflow-hidden animate-in fade-in slide-in-from-top-2 origin-top">
                                    <div className="max-h-64 overflow-y-auto p-2">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                handleJobSelect('');
                                                setIsDropdownOpen(false);
                                            }}
                                            className={`w-full text-left px-4 py-3 rounded-lg text-sm transition-colors ${!selectedJobId ? 'bg-brand-50 text-brand-700 font-semibold' : 'text-surface-600 hover:bg-surface-50'}`}
                                        >
                                            -- Clear Selection --
                                        </button>
                                        
                                        {jobs.map(job => (
                                            <button
                                                key={job.id}
                                                type="button"
                                                onClick={() => {
                                                    handleJobSelect(String(job.id));
                                                    setIsDropdownOpen(false);
                                                }}
                                                className={`w-full text-left px-4 py-3 rounded-lg text-sm transition-all mt-1 flex flex-col ${selectedJobId === String(job.id) ? 'bg-brand-50 text-brand-700 border border-brand-100/50 shadow-sm' : 'text-surface-700 hover:bg-surface-50 border border-transparent'}`}
                                            >
                                                <span className={`font-semibold ${selectedJobId === String(job.id) ? 'text-brand-700' : 'text-surface-900'}`}>{job.title}</span>
                                                <span className={`text-xs mt-0.5 ${selectedJobId === String(job.id) ? 'text-brand-600/80' : 'text-surface-500'}`}>{job.company}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    <button
                        onClick={() => handleRunMatching()}
                        disabled={!selectedJobId || loading}
                        className={`btn-primary shadow-violet-500/25 flex items-center gap-2 ${(!selectedJobId || loading) ? 'opacity-75 cursor-not-allowed' : ''}`}
                    >
                        {loading ? <Search className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4 fill-white" />}
                        {loading ? 'Analyzing...' : 'Run AI Match'}
                    </button>
                </div>

                {/* Selected Job Details */}
                {selectedJob && (
                    <div className="mt-6 p-5 rounded-2xl bg-brand-50/50 border border-brand-100/50 animate-slide-in relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 bg-gradient-to-bl from-brand-100 to-transparent opacity-50 w-32 h-32 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform duration-500"></div>
                        <div className="relative">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="p-2 bg-white rounded-xl shadow-sm text-brand-600 border border-brand-100">
                                    <Briefcase className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-surface-900">{selectedJob.title}</h3>
                                    <p className="text-xs font-medium text-surface-500">{selectedJob.company} · {selectedJob.location} · {selectedJob.experience_required}+ yrs exp</p>
                                </div>
                            </div>
                            <div className="flex flex-wrap gap-1.5 mt-2">
                                {selectedJob.required_skills?.split(',').map((skill, i) => (
                                    <span key={i} className="px-2.5 py-1 bg-white text-surface-700 text-[10px] font-semibold border border-surface-200 rounded-lg shadow-sm">
                                        {skill.trim()}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Loading State */}
            {loading && (
                <div className="flex flex-col items-center justify-center py-20 gap-4">
                    <div className="relative">
                        <div className="w-16 h-16 rounded-full border-4 border-surface-100 border-t-brand-500 animate-spin"></div>
                        <Target className="w-6 h-6 text-brand-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                    </div>
                    <p className="text-surface-600 font-medium">AI is analyzing data points...</p>
                </div>
            )}

            {/* Results Table */}
            {hasResults && results.length > 0 && !loading && (
                <div className="glass-card overflow-hidden animate-slide-up shadow-lg border-surface-200/60">
                    {/* Results Header */}
                    <div className="px-6 py-5 border-b border-surface-200/80 bg-white/50">
                        <div className="flex items-center justify-between">
                            <h2 className="text-lg font-bold text-surface-900 flex items-center gap-2">
                                <Award className="w-5 h-5 text-brand-500" />
                                Ranked Candidates
                            </h2>
                            <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-100 text-surface-700 text-xs font-bold border border-surface-200">
                                {results.length} matches found
                            </span>
                        </div>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-surface-200 bg-surface-50/50">
                                    <th className="text-left py-4 px-6 text-[11px] font-bold text-surface-500 uppercase tracking-wider">Rank</th>
                                    <th className="text-left py-4 px-6 text-[11px] font-bold text-surface-500 uppercase tracking-wider">Candidate</th>
                                    <th className="text-left py-4 px-6 text-[11px] font-bold text-surface-500 uppercase tracking-wider">Match Score</th>
                                    <th className="text-left py-4 px-6 text-[11px] font-bold text-surface-500 uppercase tracking-wider">Matched Skills</th>
                                    <th className="text-left py-4 px-6 text-[11px] font-bold text-surface-500 uppercase tracking-wider">Missing Skills</th>
                                </tr>
                            </thead>
                            <tbody>
                                {results.map((result, index) => (
                                    <tr
                                        key={index}
                                        className="border-b border-surface-100 hover:bg-white/80 transition-colors duration-200 animate-slide-in group"
                                        style={{ animationDelay: `${index * 50}ms` }}
                                    >
                                        {/* Rank */}
                                        <td className="py-4 px-6">
                                            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-surface-100 text-surface-700 font-bold text-sm border border-surface-200 shadow-sm group-hover:bg-white group-hover:text-brand-600 group-hover:border-brand-200 transition-all">
                                                #{index + 1}
                                            </div>
                                        </td>
                                        {/* Candidate Info */}
                                        <td className="py-4 px-6">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-100 to-violet-50 flex items-center justify-center text-sm font-bold text-violet-700 border border-violet-200/50 shadow-sm">
                                                    {result.candidateName?.charAt(0).toUpperCase()}
                                                </div>
                                                <div>
                                                    <p className="text-surface-900 font-bold text-sm">{result.candidateName}</p>
                                                    <p className="text-surface-500 text-xs font-medium">{result.candidateEmail}</p>
                                                </div>
                                            </div>
                                        </td>
                                        {/* Score */}
                                        <td className="py-4 px-6">
                                            <ScoreBadge score={result.matchScore} />
                                        </td>
                                        {/* Matched Skills */}
                                        <td className="py-4 px-6">
                                            <div className="flex flex-wrap gap-1.5 max-w-[200px]">
                                                {result.matchedSkills.slice(0, 3).map((skill, i) => (
                                                    <span key={i} className="skill-tag-matched !text-[10px] !px-2 !py-0.5">
                                                        {skill}
                                                    </span>
                                                ))}
                                                {result.matchedSkills.length > 3 && (
                                                    <span className="skill-tag-matched !text-[10px] !px-2 !py-0.5 !bg-emerald-50 !text-emerald-600 !border-emerald-100">
                                                        +{result.matchedSkills.length - 3}
                                                    </span>
                                                )}
                                                {result.matchedSkills.length === 0 && (
                                                    <span className="text-xs text-surface-400 font-medium flex items-center gap-1">
                                                        <XCircle className="w-3.5 h-3.5" /> None
                                                    </span>
                                                )}
                                            </div>
                                        </td>
                                        {/* Missing Skills */}
                                        <td className="py-4 px-6">
                                            <div className="flex flex-wrap gap-1.5 max-w-[200px]">
                                                {result.missingSkills.slice(0, 3).map((skill, i) => (
                                                    <span key={i} className="skill-tag-missing !text-[10px] !px-2 !py-0.5">
                                                        {skill}
                                                    </span>
                                                ))}
                                                {result.missingSkills.length > 3 && (
                                                    <span className="skill-tag-missing !text-[10px] !px-2 !py-0.5 !bg-red-50 !text-red-600 !border-red-100">
                                                        +{result.missingSkills.length - 3}
                                                    </span>
                                                )}
                                                {result.missingSkills.length === 0 && (
                                                    <span className="text-xs text-emerald-600 font-medium flex items-center gap-1">
                                                        <CheckCircle2 className="w-3.5 h-3.5" /> All matched!
                                                    </span>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Summary Footer */}
                    <div className="p-6 border-t border-surface-200/80 bg-surface-50/80">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-x divide-surface-200/60">
                            <div>
                                <p className="text-3xl font-extrabold text-emerald-600 mb-1 drop-shadow-sm">
                                    {results.filter(r => r.matchScore >= 80).length}
                                </p>
                                <p className="text-xs font-semibold text-surface-500 uppercase tracking-wide">Strong Match (≥80%)</p>
                            </div>
                            <div>
                                <p className="text-3xl font-extrabold text-amber-600 mb-1 drop-shadow-sm">
                                    {results.filter(r => r.matchScore >= 50 && r.matchScore < 80).length}
                                </p>
                                <p className="text-xs font-semibold text-surface-500 uppercase tracking-wide">Moderate (50-79%)</p>
                            </div>
                            <div>
                                <p className="text-3xl font-extrabold text-red-500 mb-1 drop-shadow-sm">
                                    {results.filter(r => r.matchScore < 50).length}
                                </p>
                                <p className="text-xs font-semibold text-surface-500 uppercase tracking-wide">Weak (&lt;50%)</p>
                            </div>
                            <div>
                                <p className="text-3xl font-extrabold text-brand-600 mb-1 drop-shadow-sm">
                                    {results.length > 0 ? Math.round(results.reduce((a, b) => a + b.matchScore, 0) / results.length) : 0}%
                                </p>
                                <p className="text-xs font-semibold text-surface-500 uppercase tracking-wide">Avg Score</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Empty States */}
            {hasResults && results.length === 0 && !loading && (
                <div className="glass-card p-16 text-center mt-8">
                    <div className="w-20 h-20 rounded-full bg-surface-100 flex items-center justify-center mx-auto mb-6">
                        <FileSearch className="w-10 h-10 text-surface-400" />
                    </div>
                    <h3 className="text-xl font-bold text-surface-900 mb-2">No Candidates Found</h3>
                    <p className="text-surface-500 text-sm mb-6 max-w-sm mx-auto">There are no candidates in the system to match against this job.</p>
                </div>
            )}

            {!hasResults && !loading && (
                <div className="glass-card p-16 text-center mt-8 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-16 bg-gradient-to-bl from-brand-100/50 to-transparent opacity-50 w-64 h-64 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform duration-700"></div>
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-surface-100 to-white flex items-center justify-center mx-auto mb-6 shadow-sm border border-surface-200 group-hover:-translate-y-2 transition-transform duration-500">
                        <Target className="w-10 h-10 text-brand-500" />
                    </div>
                    <h3 className="text-xl font-bold text-surface-900 mb-2">Select a Job to Start</h3>
                    <p className="text-surface-500 text-sm max-w-md mx-auto">Choose a job from the dropdown above and click "Run AI Match" to let our algorithm find the best candidates for you.</p>
                </div>
            )}
        </div>
    );
};

// Small helper component
const SparklesIcon = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
        <path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>
    </svg>
)

export default MatchingResults;
