// src/pages/DPRFormPage.jsx
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import PhotoUpload from '../components/PhotoUpload';
import Toast from '../components/Toast';
import PROJECTS from '../constants/projects';
import { WEATHER_OPTIONS } from '../constants/weather';
import { validateDPR } from '../utils/validation';

function BackIcon() {
    return (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
    );
}

function AlertIcon() {
    return (
        <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
    );
}

const today = new Date().toISOString().split('T')[0];

export default function DPRFormPage() {
    const { projectId } = useParams();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        projectId: projectId || '',
        date: today,
        weather: '',
        description: '',
        workerCount: '',
    });
    const [photos, setPhotos] = useState([]);
    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const [toast, setToast] = useState(null); // { message, type }

    function handleChange(e) {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    }

    function handlePhotosChange(newPhotos) {
        setPhotos(newPhotos);
        if (errors.photos) setErrors((prev) => ({ ...prev, photos: '' }));
    }

    async function handleSubmit(e) {
        e.preventDefault();
        const validationErrors = validateDPR({ ...form, photos });
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            // Scroll to first error
            const firstError = document.querySelector('.input-error, [data-error]');
            firstError?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            return;
        }

        setSubmitting(true);
        // Simulate API submission delay
        await new Promise((res) => setTimeout(res, 1000));

        // Reset form on success
        setForm({ projectId: projectId || '', date: today, weather: '', description: '', workerCount: '' });
        setPhotos([]);
        setErrors({});
        setSubmitting(false);
        setToast({ message: 'Daily Progress Report submitted successfully! 🎉', type: 'success' });
    }

    const selectedProject = PROJECTS.find((p) => String(p.id) === String(form.projectId));

    return (
        <div className="page-container">
            <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
                {/* Back + Title */}
                <div className="mb-6">
                    <button
                        id="back-btn"
                        onClick={() => navigate('/projects')}
                        className="flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors mb-4 group"
                    >
                        <span className="group-hover:-translate-x-0.5 transition-transform duration-200"><BackIcon /></span>
                        Back to Projects
                    </button>
                    <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">Daily Progress Report</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                        {selectedProject ? `for ${selectedProject.name}` : 'Fill in the progress details for today'}
                    </p>
                </div>

                {/* Form Card */}
                <div className="card p-6 sm:p-8 shadow-lg">
                    <form onSubmit={handleSubmit} noValidate className="space-y-6">

                        {/* Project Selection */}
                        <div>
                            <label className="label" htmlFor="projectId">Project <span className="text-red-500">*</span></label>
                            <select
                                id="projectId"
                                name="projectId"
                                value={form.projectId}
                                onChange={handleChange}
                                className={`input-field ${errors.projectId ? 'input-error' : ''}`}
                            >
                                <option value="">— Select a project —</option>
                                {PROJECTS.map((p) => (
                                    <option key={p.id} value={p.id}>{p.name}</option>
                                ))}
                            </select>
                            {errors.projectId && (
                                <p className="error-text"><AlertIcon /> {errors.projectId}</p>
                            )}
                        </div>

                        {/* Two-column: Date + Weather */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            {/* Date */}
                            <div>
                                <label className="label" htmlFor="date">Date <span className="text-red-500">*</span></label>
                                <input
                                    id="date"
                                    name="date"
                                    type="date"
                                    value={form.date}
                                    onChange={handleChange}
                                    max={today}
                                    className={`input-field ${errors.date ? 'input-error' : ''}`}
                                />
                                {errors.date && (
                                    <p className="error-text"><AlertIcon /> {errors.date}</p>
                                )}
                            </div>

                            {/* Weather */}
                            <div>
                                <label className="label" htmlFor="weather">Weather <span className="text-red-500">*</span></label>
                                <select
                                    id="weather"
                                    name="weather"
                                    value={form.weather}
                                    onChange={handleChange}
                                    className={`input-field ${errors.weather ? 'input-error' : ''}`}
                                >
                                    {WEATHER_OPTIONS.map((opt) => (
                                        <option key={opt.value} value={opt.value} disabled={opt.value === ''}>
                                            {opt.label}
                                        </option>
                                    ))}
                                </select>
                                {errors.weather && (
                                    <p className="error-text"><AlertIcon /> {errors.weather}</p>
                                )}
                            </div>
                        </div>

                        {/* Work Description */}
                        <div>
                            <label className="label" htmlFor="description">Work Description <span className="text-red-500">*</span></label>
                            <textarea
                                id="description"
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                                rows={5}
                                placeholder="Describe the work completed today in detail (min. 20 characters)…"
                                className={`input-field resize-y min-h-[120px] ${errors.description ? 'input-error' : ''}`}
                            />
                            <div className="flex items-center justify-between mt-1">
                                {errors.description
                                    ? <p className="error-text"><AlertIcon /> {errors.description}</p>
                                    : <span />}
                                <span className={`text-xs ml-auto ${form.description.length < 20 ? 'text-slate-400' : 'text-emerald-500'}`}>
                                    {form.description.length} chars
                                </span>
                            </div>
                        </div>

                        {/* Worker Count */}
                        <div>
                            <label className="label" htmlFor="workerCount">Worker Count <span className="text-red-500">*</span></label>
                            <input
                                id="workerCount"
                                name="workerCount"
                                type="number"
                                min="1"
                                max="1000"
                                value={form.workerCount}
                                onChange={handleChange}
                                placeholder="e.g. 25"
                                className={`input-field ${errors.workerCount ? 'input-error' : ''}`}
                            />
                            {errors.workerCount && (
                                <p className="error-text"><AlertIcon /> {errors.workerCount}</p>
                            )}
                        </div>

                        {/* Photo Upload */}
                        <div>
                            <label className="label">
                                Site Photos <span className="text-red-500">*</span>
                                <span className="font-normal text-slate-400 dark:text-slate-500 ml-1">(1–3 images)</span>
                            </label>
                            <PhotoUpload
                                photos={photos}
                                onChange={handlePhotosChange}
                                error={errors.photos}
                            />
                            {errors.photos && (
                                <p className="error-text mt-2" data-error="photos"><AlertIcon /> {errors.photos}</p>
                            )}
                        </div>

                        {/* Divider */}
                        <hr className="border-slate-100 dark:border-slate-700" />

                        {/* Actions */}
                        <div className="flex flex-col-reverse sm:flex-row items-center gap-3">
                            <button
                                type="button"
                                id="cancel-btn"
                                onClick={() => navigate('/projects')}
                                className="btn-secondary w-full sm:w-auto"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                id="submit-dpr-btn"
                                disabled={submitting}
                                className="btn-primary w-full sm:w-auto sm:ml-auto"
                            >
                                {submitting ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                        </svg>
                                        Submitting…
                                    </span>
                                ) : 'Submit Report'}
                            </button>
                        </div>
                    </form>
                </div>
            </main>

            {/* Toast */}
            {toast && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={() => setToast(null)}
                />
            )}
        </div>
    );
}
