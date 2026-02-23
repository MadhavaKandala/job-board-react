import React from 'react'
import { MapPin, Briefcase, DollarSign, Calendar, Bookmark, BookmarkCheck } from 'lucide-react'
import useJobStore from '../store/useJobStore'

const JobCard = ({ job, viewMode }) => {
    const { bookmarkedJobs, toggleBookmark } = useJobStore()
    const isBookmarked = bookmarkedJobs.includes(job.id)

    const formattedSalary = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0,
    }).format(job.salary)

    const isGrid = viewMode === 'grid'

    return (
        <div
            data-testid={`job-card-${job.id}`}
            className={`group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-primary-200 dark:hover:border-primary-800 ${isGrid ? 'flex flex-col' : 'flex flex-row items-center p-4'
                }`}
        >
            <div className={`${isGrid ? 'p-6' : 'flex-1 pr-6'}`}>
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <span className="inline-flex px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-primary-100 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300 mb-2">
                            {job.jobType}
                        </span>
                        <h3 className="text-lg font-bold group-hover:text-primary-600 transition-colors line-clamp-1">
                            {job.title}
                        </h3>
                        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                            {job.companyName}
                        </p>
                    </div>
                    <button
                        data-testid={`bookmark-btn-${job.id}`}
                        data-bookmarked={isBookmarked ? "true" : "false"}
                        onClick={(e) => {
                            e.preventDefault()
                            toggleBookmark(job.id)
                        }}
                        className={`p-2 rounded-lg transition-all ${isBookmarked
                                ? 'bg-primary-100 text-primary-600 dark:bg-primary-900/50 dark:text-primary-400'
                                : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                            }`}
                    >
                        {isBookmarked ? <BookmarkCheck size={20} /> : <Bookmark size={20} />}
                    </button>
                </div>

                <div className={`grid gap-3 ${isGrid ? 'grid-cols-2' : 'flex gap-6'}`}>
                    <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 text-sm">
                        <MapPin size={16} className="text-primary-500" />
                        <span>{job.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 text-sm">
                        <DollarSign size={16} className="text-emerald-500" />
                        <span data-testid="job-salary">{formattedSalary}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 text-sm">
                        <Briefcase size={16} className="text-primary-500" />
                        <span>{job.experienceLevel}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 text-sm">
                        <Calendar size={16} className="text-slate-400" />
                        <span>{new Date(job.postedDate).toLocaleDateString()}</span>
                    </div>
                </div>
            </div>

            <div className={`${isGrid ? 'px-6 pb-6' : 'flex-none min-w-[200px] border-l border-slate-100 dark:border-slate-800 pl-6'}`}>
                <div className="flex flex-wrap gap-1.5 mt-auto">
                    {job.skills.map(skill => (
                        <span
                            key={skill}
                            className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[11px] font-medium text-slate-600 dark:text-slate-400"
                        >
                            {skill}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default JobCard
