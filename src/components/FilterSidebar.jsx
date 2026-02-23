import React from 'react'
import Select from 'react-select'
import Slider from 'rc-slider'
import 'rc-slider/assets/index.css'
import { Filter, X } from 'lucide-react'
import useJobStore from '../store/useJobStore'
import { useJobs } from '../hooks/useJobs'

const FilterSidebar = () => {
    const { filters, setFilter, clearFilters } = useJobStore()
    const { allSkills, allJobs } = useJobs()

    const jobTypes = ['Remote', 'Hybrid', 'Onsite']
    const experienceLevels = ['Internship', 'Junior', 'Senior']

    const handleJobTypeChange = (type) => {
        const newTypes = filters.jobType.includes(type)
            ? filters.jobType.filter(t => t !== type)
            : [...filters.jobType, type]
        setFilter('jobType', newTypes)
    }

    const handleExperienceChange = (level) => {
        const newLevels = filters.experienceLevel.includes(level)
            ? filters.experienceLevel.filter(l => l !== level)
            : [...filters.experienceLevel, level]
        setFilter('experienceLevel', newLevels)
    }

    // Count active filters
    const activeFilterCount =
        filters.jobType.length +
        filters.experienceLevel.length +
        filters.skills.length +
        (filters.salaryRange[0] > 0 || filters.salaryRange[1] < 200000 ? 1 : 0)

    return (
        <aside className="space-y-8 bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 h-fit sticky top-24">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-bold text-lg">
                    <Filter size={20} className="text-primary-500" />
                    <span>Filters</span>
                    {activeFilterCount > 0 && (
                        <span className="flex items-center justify-center w-5 h-5 rounded-full bg-primary-100 text-primary-600 dark:bg-primary-900/50 dark:text-primary-400 text-xs">
                            {activeFilterCount}
                        </span>
                    )}
                </div>
                <button
                    data-testid="clear-filters-btn"
                    onClick={clearFilters}
                    className="text-xs font-medium text-slate-400 hover:text-primary-600 transition-colors flex items-center gap-1"
                >
                    <X size={14} />
                    Clear All
                </button>
            </div>

            {/* Job Type Filter */}
            <section className="space-y-4">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wider">Job Type</h4>
                <div className="space-y-2">
                    {jobTypes.map(type => (
                        <label key={type} className="flex items-center gap-3 group cursor-pointer">
                            <input
                                type="checkbox"
                                data-testid={`filter-job-type-${type.toLowerCase()}`}
                                checked={filters.jobType.includes(type)}
                                onChange={() => handleJobTypeChange(type)}
                                className="w-4 h-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500 dark:border-slate-700 dark:bg-slate-800"
                            />
                            <span className="text-sm text-slate-600 dark:text-slate-400 group-hover:text-primary-600 transition-colors">
                                {type}
                            </span>
                        </label>
                    ))}
                </div>
            </section>

            {/* Experience Level Filter */}
            <section className="space-y-4">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wider">Experience Level</h4>
                <div className="space-y-2">
                    {experienceLevels.map(level => (
                        <label key={level} className="flex items-center gap-3 group cursor-pointer">
                            <input
                                type="checkbox"
                                checked={filters.experienceLevel.includes(level)}
                                onChange={() => handleExperienceChange(level)}
                                className="w-4 h-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500 dark:border-slate-700 dark:bg-slate-800"
                            />
                            <span className="text-sm text-slate-600 dark:text-slate-400 group-hover:text-primary-600 transition-colors">
                                {level}
                            </span>
                        </label>
                    ))}
                </div>
            </section>

            {/* Skills Filter */}
            <section className="space-y-4">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wider">Skills</h4>
                <div data-testid="filter-skills">
                    <Select
                        isMulti
                        options={allSkills}
                        value={allSkills.filter(s => filters.skills.includes(s.value))}
                        onChange={(selected) => setFilter('skills', selected.map(s => s.value))}
                        placeholder="Select skills..."
                        className="text-sm react-select-container"
                        classNamePrefix="react-select"
                    />
                </div>
            </section>

            {/* Salary Filter */}
            <section className="space-y-6">
                <div className="flex justify-between items-center">
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wider">Salary Range</h4>
                    <span className="text-xs font-bold text-primary-600 dark:text-primary-400">
                        ${filters.salaryRange[0] / 1000}k - ${filters.salaryRange[1] / 1000}k
                    </span>
                </div>
                <div className="px-2" data-testid="filter-salary-slider">
                    <Slider
                        range
                        min={0}
                        max={200000}
                        step={5000}
                        value={filters.salaryRange}
                        onChange={(val) => setFilter('salaryRange', val)}
                    />
                </div>
            </section>
        </aside>
    )
}

export default FilterSidebar
