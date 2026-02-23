import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Briefcase, Bookmark } from 'lucide-react'

const Layout = ({ children }) => {
    const location = useLocation()

    const navItems = [
        { name: 'Jobs', path: '/', icon: Briefcase },
        { name: 'Tracker', path: '/tracker', icon: Bookmark },
    ]

    return (
        <div className="min-h-screen flex flex-col">
            <header className="sticky top-0 z-40 w-full border-b bg-white/80 backdrop-blur-md dark:bg-slate-950/80 dark:border-slate-800">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary-500/20 group-hover:scale-105 transition-transform">
                            <Briefcase size={24} />
                        </div>
                        <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-primary-400">
                            JobBoard
                        </span>
                    </Link>

                    <nav className="flex items-center gap-1 md:gap-4">
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${location.pathname === item.path
                                        ? 'bg-primary-50 text-primary-600 dark:bg-primary-950/50 dark:text-primary-400'
                                        : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
                                    }`}
                            >
                                <item.icon size={18} />
                                <span className="hidden sm:inline">{item.name}</span>
                            </Link>
                        ))}
                    </nav>
                </div>
            </header>

            <main className="flex-1 container mx-auto px-4 py-8">
                {children}
            </main>

            <footer className="border-t py-8 bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                <div className="container mx-auto px-4 text-center text-slate-500 text-sm">
                    © 2024 JobBoard. All rights reserved. Built for Excellence.
                </div>
            </footer>
        </div>
    )
}

export default Layout
