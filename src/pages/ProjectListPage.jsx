// src/pages/ProjectListPage.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard';
import PROJECTS from '../constants/projects';

const STATUS_FILTERS = ['All', 'Active', 'On Hold', 'Completed'];

function SearchIcon() {
    return (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
    );
}

function PlusIcon() {
    return (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
    );
}

export default function ProjectListPage() {
    const navigate = useNavigate();
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');

    // Filter projects based on search and status
    const filtered = PROJECTS.filter((p) => {
        const matchSearch =
            p.name.toLowerCase().includes(search.toLowerCase()) ||
            p.location.toLowerCase().includes(search.toLowerCase());
        const matchStatus = statusFilter === 'All' || p.status === statusFilter;
        return matchSearch && matchStatus;
    });

    return (
        <div className="page-container">
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
                {/* Page header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">Projects</h1>
                        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                            {filtered.length} of {PROJECTS.length} projects shown
                        </p>
                    </div>
                    <button
                        id="new-dpr-btn"
                        onClick={() => navigate('/dpr')}
                        className="btn-primary flex items-center gap-2 self-start sm:self-center"
                    >
                        <PlusIcon />
                        New DPR
                    </button>
                </div>

                {/* Search + Filter Bar */}
                <div className="flex flex-col sm:flex-row gap-3 mb-6">
                    {/* Search */}
                    <div className="relative flex-1">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                            <SearchIcon />
                        </span>
                        <input
                            id="search-input"
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search by project name or location…"
                            className="input-field pl-10"
                        />
                    </div>
                    {/* Status filter */}
                    <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
                        {STATUS_FILTERS.map((status) => (
                            <button
                                key={status}
                                id={`filter-${status.toLowerCase().replace(' ', '-')}`}
                                onClick={() => setStatusFilter(status)}
                                className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 whitespace-nowrap
                  ${statusFilter === status
                                        ? 'bg-primary-600 text-white shadow-md'
                                        : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-primary-300 dark:hover:border-primary-600'
                                    }`}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Project Grid */}
                {filtered.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
                        {filtered.map((project) => (
                            <ProjectCard key={project.id} project={project} />
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
                        <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center mb-4 text-3xl">
                            🔍
                        </div>
                        <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300 mb-1">No projects found</h3>
                        <p className="text-slate-400 dark:text-slate-500 text-sm">
                            Try adjusting your search or filter criteria.
                        </p>
                    </div>
                )}
            </main>
        </div>
    );
}
