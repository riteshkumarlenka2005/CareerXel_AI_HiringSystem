import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import jobService from '../services/jobService';
import JobCard from '../components/JobCard';

import { Briefcase, Search, Plus, Loader2 } from 'lucide-react';

const Jobs = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        company: '',
        location: '',
        required_skills: '',
        experience_required: ''
    });

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            const response = await jobService.getAll();
            setJobs(response.data.data || []);
        } catch (error) {
            console.error('Failed to fetch jobs:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingId) {
                await jobService.update(editingId, formData);
            } else {
                await jobService.create(formData);
            }
            setShowForm(false);
            setEditingId(null);
            setFormData({
                title: '', description: '', company: '',
                location: '', required_skills: '', experience_required: ''
            });
            fetchJobs();
        } catch (error) {
            console.error('Failed to save job:', error);
        }
    };

    const handleEdit = (job) => {
        setFormData({
            title: job.title,
            description: job.description,
            company: job.company,
            location: job.location,
            required_skills: job.required_skills,
            experience_required: job.experience_required
        });
        setEditingId(job.id);
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        try {
            await jobService.delete(id);
            fetchJobs();
        } catch (error) {
            console.error('Failed to delete job:', error);
        }
    };

    const openCreateForm = () => {
        setEditingId(null);
        setFormData({
            title: '', description: '', company: '',
            location: '', required_skills: '', experience_required: ''
        });
        setShowForm(true);
    };

    return (
        <div className="space-y-6 animate-fade-in pb-12">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-surface-900 tracking-tight mb-1">Open Positions</h1>
                    <p className="text-surface-500 font-medium text-sm flex items-center gap-2">
                        <Briefcase className="w-4 h-4 text-brand-500" />
                        {jobs.length} active job{jobs.length !== 1 ? 's' : ''} available
                    </p>
                </div>
                <button onClick={openCreateForm} className="btn-primary flex items-center gap-2">
                    <Plus className="w-4 h-4" /> Post New Job
                </button>
            </div>

            {/* Form Modal */}
            {showForm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-surface-900/40 backdrop-blur-sm animate-fade-in p-4">
                    <div className="glass-card p-8 w-full max-w-lg max-h-[90vh] overflow-y-auto animate-slide-up">
                        <h2 className="text-xl font-bold text-surface-900 mb-6 flex items-center gap-2">
                            {editingId ? <Briefcase className="w-5 h-5 text-brand-500"/> : <Plus className="w-5 h-5 text-brand-500"/>}
                            {editingId ? 'Edit Job Posting' : 'Create New Job'}
                        </h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="text-sm font-semibold text-surface-700 mb-1.5 block">Job Title *</label>
                                <input
                                    type="text"
                                    required
                                    className="input-field"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="text-sm font-semibold text-surface-700 mb-1.5 block">Company Name</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    value={formData.company}
                                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-semibold text-surface-700 mb-1.5 block">Location</label>
                                    <input
                                        type="text"
                                        className="input-field"
                                        value={formData.location}
                                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="text-sm font-semibold text-surface-700 mb-1.5 block">Experience (years)</label>
                                    <input
                                        type="number"
                                        className="input-field"
                                        value={formData.experience_required}
                                        onChange={(e) => setFormData({ ...formData, experience_required: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="text-sm font-semibold text-surface-700 mb-1.5 block">Required Skills * (comma-separated)</label>
                                <input
                                    type="text"
                                    required
                                    className="input-field"
                                    placeholder="e.g. React, Node.js, Python"
                                    value={formData.required_skills}
                                    onChange={(e) => setFormData({ ...formData, required_skills: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="text-sm font-semibold text-surface-700 mb-1.5 block">Job Description</label>
                                <textarea
                                    className="input-field min-h-[100px] resize-y"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                />
                            </div>
                            <div className="flex gap-3 justify-end pt-4 mt-6 border-t border-surface-200">
                                <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">
                                    Cancel
                                </button>
                                <button type="submit" className="btn-primary">
                                    {editingId ? 'Update Job' : 'Publish Job'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Jobs Grid */}
            {loading ? (
                <div className="flex flex-col items-center justify-center py-20 gap-4">
                    <Loader2 className="w-8 h-8 text-brand-500 animate-spin" />
                    <p className="text-surface-500 font-medium">Loading jobs...</p>
                </div>
            ) : jobs.length === 0 ? (
                <div className="glass-card p-16 text-center mt-8">
                    <div className="w-20 h-20 rounded-full bg-surface-100 flex items-center justify-center mx-auto mb-6">
                        <Search className="w-10 h-10 text-surface-400" />
                    </div>
                    <h3 className="text-xl font-bold text-surface-900 mb-2">No Open Positions</h3>
                    <p className="text-surface-500 text-sm mb-6 max-w-sm mx-auto">You haven't posted any jobs yet. Create your first job listing to start matching with candidates.</p>
                    <button onClick={openCreateForm} className="btn-primary inline-flex items-center gap-2">
                        <Plus className="w-4 h-4" /> Post Your First Job
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                    {jobs.map((job, index) => (
                        <JobCard
                            key={job.id}
                            job={job}
                            index={index}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Jobs;
