import { Briefcase, MapPin, Edit2, Trash2, Sparkles } from 'lucide-react';

// Soft gradient palettes for card banners — cycles per card
const gradients = [
    'from-blue-200 via-indigo-200 to-violet-300',
    'from-violet-200 via-purple-200 to-fuchsia-300',
    'from-cyan-200 via-sky-200 to-blue-300',
    'from-emerald-200 via-teal-200 to-cyan-300',
    'from-amber-200 via-orange-200 to-rose-300',
];

const JobCard = ({ job, onEdit, onDelete, index = 0 }) => {
    const handleEdit = () => onEdit(job);
    const handleDelete = () => {
        if (window.confirm('Are you sure you want to delete this job?')) {
            onDelete(job.id);
        }
    };

    const skills = job.required_skills
        ? job.required_skills.split(',').map(s => s.trim()).filter(Boolean)
        : [];

    const gradient = gradients[index % gradients.length];

    return (
        <div className="bg-white rounded-[1.25rem] shadow-[0_2px_15px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-all duration-500 overflow-hidden group animate-fade-in flex flex-col">

            {/* ── Gradient Banner ── */}
            <div className={`relative bg-gradient-to-br ${gradient} px-5 pt-4 pb-5 overflow-hidden`}>
                {/* Decorative floating shapes */}
                <div className="absolute -right-4 -top-4 w-20 h-20 rounded-full bg-white/20 blur-sm group-hover:scale-125 transition-transform duration-700" />
                <div className="absolute right-6 bottom-2 w-12 h-12 rounded-full bg-white/30 group-hover:translate-y-[-4px] transition-transform duration-500" />
                <div className="absolute right-10 bottom-4 w-6 h-6 rounded-full bg-white/20" />

                {/* Badge */}
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/40 backdrop-blur-md text-[10px] font-semibold text-surface-800 mb-2 border border-white/50">
                    <Sparkles className="w-2.5 h-2.5" />
                    {job.experience_required}+ yrs exp
                </span>

                {/* Title & Meta */}
                <h3 className="text-lg font-extrabold text-surface-900 leading-tight mb-1 pr-12">
                    {job.title}
                </h3>
                <p className="text-surface-700/80 text-xs font-medium leading-relaxed pr-12">
                    {job.company} · {job.location}
                </p>
            </div>

            {/* ── Content Area ── */}
            <div className="px-5 pt-3 pb-3 flex-1 flex flex-col">
                {/* Description */}
                {job.description && (
                    <p className="text-surface-500 text-[11px] leading-relaxed mb-3 line-clamp-2">
                        {job.description}
                    </p>
                )}

                {/* Skills Section */}
                <div className="mb-1">
                    <p className="text-[9px] font-bold tracking-[0.12em] text-surface-400 uppercase mb-2">Required Skills</p>
                    <div className="flex flex-wrap gap-x-3 gap-y-1.5">
                        {skills.slice(0, 5).map((skill, i) => (
                            <div key={i} className="flex items-center gap-1.5">
                                <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                    i % 4 === 0 ? 'bg-blue-500' :
                                    i % 4 === 1 ? 'bg-violet-500' :
                                    i % 4 === 2 ? 'bg-emerald-500' :
                                    'bg-amber-500'
                                }`} />
                                <span className="text-[11px] font-semibold text-surface-800">{skill}</span>
                            </div>
                        ))}
                        {skills.length > 5 && (
                            <span className="text-[10px] text-surface-400 font-medium self-center pl-1">+{skills.length - 5} more</span>
                        )}
                    </div>
                </div>
            </div>

            {/* ── Bottom Action Bar ── */}
            <div className="px-5 py-2.5 border-t border-surface-100 flex items-center justify-between mt-auto bg-surface-50/50">
                <div className="flex items-center gap-3 text-surface-400 text-[10px] font-medium">
                    <span className="flex items-center gap-1">
                        <Briefcase className="w-3 h-3" /> {job.company}
                    </span>
                    <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {job.location}
                    </span>
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                        onClick={handleEdit}
                        className="p-1.5 text-surface-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors"
                        title="Edit Job"
                    >
                        <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                        onClick={handleDelete}
                        className="p-1.5 text-surface-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete Job"
                    >
                        <Trash2 className="w-3.5 h-3.5" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default JobCard;
