import React from 'react'
import { useJobs } from '../hooks/useJobs'
import useJobStore from '../store/useJobStore'
import FilterSidebar from '../components/FilterSidebar'
import SearchBar from '../components/SearchBar'
import JobCard from '../components/JobCard'
import Pagination from '../components/Pagination'
import { Inbox } from 'lucide-react'

const Home = () => {
    const { jobs, totalCount } = useJobs()
    const { viewMode } = useJobStore()

    return (
        <div className="flex flex-col lg:flex-row gap-8">
            <div className="w-full lg:w-80 flex-none">
                <FilterSidebar />
            </div>

            <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                        Available Positions
                    </h1>
                    <span className="text-sm font-medium text-slate-500">
                        Showing <span className="text-slate-900 dark:text-slate-100 font-bold">{totalCount}</span> jobs
                    </span>
                </div>

                <SearchBar />

                <div
                    data-testid="job-list-container"
                    data-view-mode={viewMode}
                    className={
                        viewMode === 'grid'
                            ? "grid grid-cols-1 md:grid-cols-2 gap-6"
                            : "space-y-4"
                    }
                >
                    {jobs.length > 0 ? (
                        jobs.map(job => (
                            <JobCard key={job.id} job={job} viewMode={viewMode} />
                        ))
                    ) : (
                        <div className="col-span-full flex flex-col items-center justify-center py-20 text-slate-400 bg-white dark:bg-slate-900 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800">
                            <Inbox size={48} className="mb-4 opacity-20" />
                            <p className="text-lg font-medium">No jobs found matching your criteria</p>
                            <p className="text-sm">Try adjusting your filters or search query</p>
                        </div>
                    )}
                </div>

                <Pagination />
            </div>
        </div>
    )
}

export default Home
