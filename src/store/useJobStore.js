import { create } from 'zustand'

const useJobStore = create((set) => ({
    // Filtering State
    filters: {
        jobType: [],
        experienceLevel: [],
        skills: [],
        salaryRange: [0, 200000],
        searchQuery: '',
    },

    // Sorting & Pagination State
    sortBy: 'newest',
    currentPage: 1,
    viewMode: 'grid', // 'grid' or 'list'

    // Bookmarking State (Manually synced to localStorage key 'bookmarkedJobs')
    bookmarkedJobs: JSON.parse(localStorage.getItem('bookmarkedJobs') || '[]'),

    // Actions
    setFilter: (key, value) =>
        set((state) => ({
            filters: { ...state.filters, [key]: value },
            currentPage: 1
        })),

    setSort: (sortBy) => set({ sortBy }),
    setPage: (currentPage) => set({ currentPage }),
    setViewMode: (viewMode) => set({ viewMode }),

    toggleBookmark: (jobId) =>
        set((state) => {
            const isBookmarked = state.bookmarkedJobs.includes(jobId)
            const newBookmarks = isBookmarked
                ? state.bookmarkedJobs.filter(id => id !== jobId)
                : [...state.bookmarkedJobs, jobId]

            // Sync to localStorage exactly as required
            localStorage.setItem('bookmarkedJobs', JSON.stringify(newBookmarks))
            return { bookmarkedJobs: newBookmarks }
        }),

    clearFilters: () =>
        set({
            filters: {
                jobType: [],
                experienceLevel: [],
                skills: [],
                salaryRange: [0, 200000],
                searchQuery: '',
            }
        }),
}))

export default useJobStore
