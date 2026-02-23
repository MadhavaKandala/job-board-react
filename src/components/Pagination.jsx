import React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import useJobStore from '../store/useJobStore'
import { useJobs } from '../hooks/useJobs'

const Pagination = () => {
    const { currentPage, setPage } = useJobStore()
    const { totalPages } = useJobs()

    if (totalPages <= 1) return null

    return (
        <div
            data-testid="pagination-controls"
            className="flex items-center justify-center gap-2 mt-12 pb-8"
        >
            <button
                disabled={currentPage === 1}
                onClick={() => setPage(currentPage - 1)}
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-900 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
                <ChevronLeft size={20} />
            </button>

            <div className="flex items-center gap-1">
                {[...Array(totalPages)].map((_, i) => {
                    const page = i + 1
                    return (
                        <button
                            key={page}
                            onClick={() => setPage(page)}
                            className={`w-10 h-10 rounded-lg text-sm font-bold transition-all ${currentPage === page
                                    ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30'
                                    : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-900 border border-transparent'
                                }`}
                        >
                            {page}
                        </button>
                    )
                })}
            </div>

            <button
                data-testid="pagination-next"
                disabled={currentPage === totalPages}
                onClick={() => setPage(currentPage + 1)}
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-900 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
                <ChevronRight size={20} />
            </button>
        </div>
    )
}

export default Pagination
