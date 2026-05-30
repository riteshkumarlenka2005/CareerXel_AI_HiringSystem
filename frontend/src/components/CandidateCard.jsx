import { Mail, Phone, GraduationCap, Briefcase, Award, Edit2, Trash2, MapPin } from 'lucide-react';
import ScoreBadge from './ScoreBadge';

const CandidateCard = ({ candidate, onEdit, onDelete, matchScore }) => {
    return (
        <div className="relative group animate-fade-in flex flex-col h-full rounded-[1.25rem] transition-all duration-300 hover:shadow-[0_0_20px_rgba(139,92,246,0.15)]">
            {/* ── Edge Lighting Layer ── */}
            <div className="absolute inset-0 rounded-[1.25rem] bg-surface-200 group-hover:bg-gradient-to-r group-hover:from-violet-400 group-hover:via-fuchsia-400 group-hover:to-cyan-400 transition-all duration-500 opacity-60 group-hover:opacity-100" />
            
            {/* ── Solid Inner Background ── */}
            <div className="absolute inset-[1px] bg-white rounded-[1.2rem] transition-colors duration-500" />
            
            {/* ── Card Content ── */}
            <div className="relative p-6 flex flex-col h-full z-10">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-100 to-violet-50 flex items-center justify-center text-violet-700 font-bold text-xl border border-violet-200/50 shadow-sm group-hover:scale-105 transition-transform duration-300">
                            {candidate.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-surface-900 group-hover:text-violet-600 transition-colors">{candidate.name}</h3>
                            <p className="text-surface-500 text-sm font-medium mt-0.5">{candidate.experience} years experience</p>
                        </div>
                    </div>
                    
                    {matchScore !== undefined ? (
                        <ScoreBadge score={matchScore} />
                    ) : (
                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            {onEdit && (
                                <button onClick={() => onEdit(candidate)} className="p-2 text-surface-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors" title="Edit Candidate">
                                    <Edit2 className="w-4 h-4" />
                                </button>
                            )}
                            {onDelete && (
                                <button onClick={() => onDelete(candidate.id)} className="p-2 text-surface-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete Candidate">
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            )}
                        </div>
                    )}
                </div>

                {/* Contact Info */}
                <div className="flex flex-col gap-2 mb-5 pb-5 border-b border-surface-200/60">
                    <div className="flex items-center gap-2 text-sm text-surface-600">
                        <Mail className="w-4 h-4 text-surface-400" />
                        <span className="truncate">{candidate.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-surface-600">
                        <Phone className="w-4 h-4 text-surface-400" />
                        <span>{candidate.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-surface-600">
                        <GraduationCap className="w-4 h-4 text-surface-400" />
                        <span className="truncate">{candidate.education}</span>
                    </div>
                </div>

                {/* Skills */}
                <div className="mb-4 flex-1">
                    <p className="text-[10px] font-bold tracking-wider text-surface-400 uppercase mb-2">Technical Skills</p>
                    <div className="flex flex-wrap gap-1.5">
                        {candidate.skills?.split(',').slice(0, 5).map((skill, index) => (
                            <span key={index} className="px-2.5 py-1 rounded-lg bg-surface-100/50 text-surface-700 text-xs font-medium border border-surface-200">
                                {skill.trim()}
                            </span>
                        ))}
                        {candidate.skills?.split(',').length > 5 && (
                            <span className="px-2.5 py-1 rounded-lg bg-surface-50 text-surface-500 text-xs font-medium border border-surface-100">
                                +{candidate.skills.split(',').length - 5} more
                            </span>
                        )}
                    </div>
                </div>
                
                {/* Badges */}
                <div className="flex flex-wrap gap-2 mt-auto">
                    {candidate.projects && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 text-[10px] font-bold border border-blue-200/50">
                            <Briefcase className="w-3 h-3" /> Has Projects
                        </span>
                    )}
                    {candidate.certifications && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 text-amber-700 text-[10px] font-bold border border-amber-200/50">
                            <Award className="w-3 h-3" /> Certified
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CandidateCard;
