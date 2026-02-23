import React from 'react'
import useJobStore from '../store/useJobStore'
import mockData from '../data/mock-data.json'
import JobCard from '../components/JobCard'
import { Bookmark, Inbox } from 'lucide-react'

const Tracker = () => {
    const { bookmarkedJobs, viewMode } = useJobStore()

    const bookmarkedJobDetails = mockData.jobs.filter(job =>
        bookmarkedJobs.includes(job.id)
    )

    return (
        <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-2xl flex items-center justify-center dark:bg-primary-900/40 dark:text-primary-400">
                    <Bookmark size={28} />
                </div>
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
                        Application Tracker
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400">
                        Your saved positions and bookmark tracker
                    </p>
                </div>
            </div>

            <div
                data-testid="job-list-container"
                data-view-mode={viewMode}
                className={
                    viewMode === 'grid'
                        ? "grid grid-cols-1 md:grid-cols-2 gap-6"
                        : "space-y-4"
                }
            >
                {bookmarkedJobDetails.length > 0 ? (
                    bookmarkedJobDetails.map(job => (
                        <JobCard key={job.id} job={job} viewMode={viewMode} />
                    ))
                ) : (
                    <div className="col-span-full flex flex-col items-center justify-center py-20 text-slate-400 bg-white dark:bg-slate-900 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800">
                        <Inbox size={48} className="mb-4 opacity-20" />
                        <p className="text-lg font-medium">No bookmarked jobs yet</p>
                        <p className="text-sm">Save interesting roles to see them here</p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Tracker
