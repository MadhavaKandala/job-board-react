import { useMemo } from 'react'
import mockData from '../data/mock-data.json'
import useJobStore from '../store/useJobStore'
import _ from 'lodash'

export const useJobs = () => {
    const { filters, sortBy, currentPage } = useJobStore()
    const JOBS_PER_PAGE = 25

    const filteredJobs = useMemo(() => {
        let result = [...mockData.jobs]

        // 1. Search Filter (Title or Company)
        if (filters.searchQuery) {
            const query = filters.searchQuery.toLowerCase()
            result = result.filter(
                job =>
                    job.title.toLowerCase().includes(query) ||
                    job.companyName.toLowerCase().includes(query)
            )
        }

        // 2. Job Type Filter (Multi-select)
        if (filters.jobType.length > 0) {
            result = result.filter(job => filters.jobType.includes(job.jobType))
        }

        // 3. Experience Level Filter
        if (filters.experienceLevel.length > 0) {
            result = result.filter(job => filters.experienceLevel.includes(job.experienceLevel))
        }

        // 4. Skills Filter (Must contain ALL selected skills)
        if (filters.skills.length > 0) {
            result = result.filter(job =>
                filters.skills.every(skill => job.skills.includes(skill))
            )
        }

        // 5. Salary Range Filter
        result = result.filter(
            job => job.salary >= filters.salaryRange[0] && job.salary <= filters.salaryRange[1]
        )

        // 6. Sorting
        if (sortBy === 'salary-desc') {
            result.sort((a, b) => b.salary - a.salary)
        } else if (sortBy === 'salary-asc') {
            result.sort((a, b) => a.salary - b.salary)
        } else if (sortBy === 'newest') {
            result.sort((a, b) => new Date(b.postedDate) - new Date(a.postedDate))
        } else if (sortBy === 'relevance' && filters.searchQuery) {
            // Simple relevance: exact title match > title inclusion > company match
            const query = filters.searchQuery.toLowerCase()
            result.sort((a, b) => {
                const aTitle = a.title.toLowerCase()
                const bTitle = b.title.toLowerCase()
                if (aTitle === query && bTitle !== query) return -1
                if (bTitle === query && aTitle !== query) return 1
                return 0
            })
        }

        return result
    }, [filters, sortBy])

    const totalPages = Math.ceil(filteredJobs.length / JOBS_PER_PAGE)
    const paginatedJobs = filteredJobs.slice(
        (currentPage - 1) * JOBS_PER_PAGE,
        currentPage * JOBS_PER_PAGE
    )

    const allSkills = useMemo(() => {
        const skills = new Set()
        mockData.jobs.forEach(job => job.skills.forEach(skill => skills.add(skill)))
        return Array.from(skills).sort().map(skill => ({ label: skill, value: skill }))
    }, [])

    return {
        jobs: paginatedJobs,
        totalCount: filteredJobs.length,
        totalPages,
        allSkills,
        allJobs: filteredJobs // For counting active filters etc
    }
}
