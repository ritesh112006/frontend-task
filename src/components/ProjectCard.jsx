// src/components/ProjectCard.jsx
import { useNavigate } from 'react-router-dom';
import { STATUS_COLORS } from '../constants/weather';

function CalendarIcon() {
    return (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
    );
}

function LocationIcon() {
    return (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
    );
}

function ArrowRightIcon() {
    return (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
    );
}

function UserIcon() {
    return (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
    );
}

function formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function ProjectCard({ project }) {
    const navigate = useNavigate();
    const statusStyle = STATUS_COLORS[project.status] || STATUS_COLORS['Active'];

    function handleClick() {
        navigate(`/dpr/${project.id}`);
    }

    return (
        <article
            className="card hover:shadow-lg hover:-translate-y-1 cursor-pointer group animate-fade-in"
            onClick={handleClick}
            id={`project-card-${project.id}`}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && handleClick()}
            aria-label={`Open DPR for ${project.name}`}
        >
            <div className="p-5 sm:p-6">
                {/* Header */}
                <div className="flex items-start justify-between gap-3 mb-3">
                    <h3 className="font-bold text-slate-900 dark:text-white text-base sm:text-lg leading-snug group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors flex-1">
                        {project.name}
                    </h3>
                    {/* Status Badge */}
                    <span className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${statusStyle.bg} ${statusStyle.text}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${statusStyle.dot}`}></span>
                        {project.status}
                    </span>
                </div>

                {/* Description */}
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 line-clamp-2">
                    {project.description}
                </p>

                {/* Meta info */}
                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                        <span className="text-slate-400 dark:text-slate-500"><CalendarIcon /></span>
                        <span>{formatDate(project.startDate)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                        <span className="text-slate-400 dark:text-slate-500"><LocationIcon /></span>
                        <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                        <span className="text-slate-400 dark:text-slate-500"><UserIcon /></span>
                        <span>{project.manager}</span>
                    </div>
                </div>

                {/* CTA */}
                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between">
                    <span className="text-sm font-medium text-primary-600 dark:text-primary-400">
                        Add Daily Report
                    </span>
                    <span className="text-primary-600 dark:text-primary-400 group-hover:translate-x-1 transition-transform duration-200">
                        <ArrowRightIcon />
                    </span>
                </div>
            </div>
        </article>
    );
}
