import { useState, useEffect } from 'react';
import candidateService from '../services/candidateService';
import CandidateCard from '../components/CandidateCard';
import { Users, Plus, Loader2, Search, UserPlus } from 'lucide-react';

const Candidates = () => {
    const [candidates, setCandidates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        name: '', email: '', phone: '', skills: '',
        experience: 0, education: '', projects: '', certifications: ''
    });

    useEffect(() => {
        fetchCandidates();
    }, []);

    const fetchCandidates = async () => {
        try {
            const response = await candidateService.getAll();
            setCandidates(response.data.data || []);
        } catch (error) {
            console.error('Failed to fetch candidates:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingId) {
                await candidateService.update(editingId, formData);
            } else {
                await candidateService.create(formData);
            }
            setShowForm(false);
            setEditingId(null);
            setFormData({
                name: '', email: '', phone: '', skills: '',
                experience: 0, education: '', projects: '', certifications: ''
            });
            fetchCandidates();
        } catch (error) {
            console.error('Failed to save candidate:', error);
        }
    };

    const handleEdit = (candidate) => {
        setFormData({
            name: candidate.name,
            email: candidate.email,
            phone: candidate.phone,
            skills: candidate.skills,
            experience: candidate.experience,
            education: candidate.education,
            projects: candidate.projects,
            certifications: candidate.certifications
        });
        setEditingId(candidate.id);
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        try {
            await candidateService.delete(id);
            fetchCandidates();
        } catch (error) {
            console.error('Failed to delete candidate:', error);
        }
    };

    const openCreateForm = () => {
        setEditingId(null);
        setFormData({
            name: '', email: '', phone: '', skills: '',
            experience: 0, education: '', projects: '', certifications: ''
        });
        setShowForm(true);
    };

    return (
        <div className="space-y-6 animate-fade-in pb-12">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-surface-900 tracking-tight mb-1">Talent Pool</h1>
                    <p className="text-surface-500 font-medium text-sm flex items-center gap-2">
                        <Users className="w-4 h-4 text-violet-500" />
                        {candidates.length} candidate{candidates.length !== 1 ? 's' : ''} registered
                    </p>
                </div>
                <button onClick={openCreateForm} className="btn-primary bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 shadow-violet-500/25 flex items-center gap-2">
                    <UserPlus className="w-4 h-4" /> Add Candidate
                </button>
            </div>

            {/* Form Modal */}
            {showForm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-surface-900/40 backdrop-blur-sm animate-fade-in p-4">
                    <div className="glass-card p-8 w-full max-w-lg max-h-[90vh] overflow-y-auto animate-slide-up">
                        <h2 className="text-xl font-bold text-surface-900 mb-6 flex items-center gap-2">
                            {editingId ? <Users className="w-5 h-5 text-violet-500"/> : <UserPlus className="w-5 h-5 text-violet-500"/>}
                            {editingId ? 'Edit Candidate Profile' : 'Add New Candidate'}
                        </h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="text-sm font-semibold text-surface-700 mb-1.5 block">Full Name *</label>
                                <input
                                    type="text"
                                    required
                                    className="input-field"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-semibold text-surface-700 mb-1.5 block">Email</label>
                                    <input
                                        type="email"
                                        className="input-field"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="text-sm font-semibold text-surface-700 mb-1.5 block">Phone</label>
                                    <input
                                        type="text"
                                        className="input-field"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="text-sm font-semibold text-surface-700 mb-1.5 block">Technical Skills * (comma-separated)</label>
                                <input
                                    type="text"
                                    required
                                    className="input-field"
                                    placeholder="e.g. JavaScript, AWS, Docker"
                                    value={formData.skills}
                                    onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-semibold text-surface-700 mb-1.5 block">Experience (years)</label>
                                    <input
                                        type="number"
                                        className="input-field"
                                        value={formData.experience}
                                        onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="text-sm font-semibold text-surface-700 mb-1.5 block">Education</label>
                                    <input
                                        type="text"
                                        className="input-field"
                                        value={formData.education}
                                        onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="text-sm font-semibold text-surface-700 mb-1.5 block">Projects</label>
                                <textarea
                                    className="input-field min-h-[80px]"
                                    value={formData.projects}
                                    onChange={(e) => setFormData({ ...formData, projects: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="text-sm font-semibold text-surface-700 mb-1.5 block">Certifications</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    value={formData.certifications}
                                    onChange={(e) => setFormData({ ...formData, certifications: e.target.value })}
                                />
                            </div>
                            <div className="flex gap-3 justify-end pt-4 mt-6 border-t border-surface-200">
                                <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">
                                    Cancel
                                </button>
                                <button type="submit" className="btn-primary bg-gradient-to-r from-violet-600 to-indigo-600 shadow-violet-500/25">
                                    {editingId ? 'Update Profile' : 'Save Candidate'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Candidate Cards Grid */}
            {loading ? (
                <div className="flex flex-col items-center justify-center py-20 gap-4">
                    <Loader2 className="w-8 h-8 text-violet-500 animate-spin" />
                    <p className="text-surface-500 font-medium">Loading talent pool...</p>
                </div>
            ) : candidates.length === 0 ? (
                <div className="glass-card p-16 text-center mt-8">
                    <div className="w-20 h-20 rounded-full bg-surface-100 flex items-center justify-center mx-auto mb-6">
                        <Search className="w-10 h-10 text-surface-400" />
                    </div>
                    <h3 className="text-xl font-bold text-surface-900 mb-2">No Candidates Found</h3>
                    <p className="text-surface-500 text-sm mb-6 max-w-sm mx-auto">Your talent pool is currently empty. Start adding candidate profiles to build your database.</p>
                    <button onClick={openCreateForm} className="btn-primary bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 shadow-violet-500/25 inline-flex items-center gap-2">
                        <UserPlus className="w-4 h-4" /> Add First Candidate
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                    {candidates.map((candidate) => (
                        <CandidateCard
                            key={candidate.id}
                            candidate={candidate}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Candidates;
