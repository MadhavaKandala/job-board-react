# Job Board with Advanced Filtering and Bookmarking

A modern, high-performance job board application built with React, Vite, and Tailwind CSS. Featuring complex client-side filtering, searching, and sorting.

## Features

- **Advanced Search**: Real-time debounced search by job title or company name.
- **Complex Filtering**: 
  - Multi-select skills filtering (Match all).
  - Component-based Job Type and Experience Level filters.
  - Interactive salary range slider.
- **Smart Sorting**: Sort by salary (High-Low/Low-High), Latest Posted, or Relevance.
- **Dynamic Views**: Toggle between Grid and List views with persistent state.
- **Bookmarking**: Save jobs for later with local storage persistence.
- **Responsive Design**: Premium UI optimized for all devices.
- **Dockerized**: Easy setup with a single command.

## Tech Stack

- **Framework**: React 18 (Vite)
- **Styling**: Tailwind CSS
- **State Management**: Zustand (with Persist middleware)
- **Icons**: Lucide React
- **Components**: react-select, rc-slider
- **Utilities**: lodash, clsx, tailwind-merge
- **Containerization**: Docker & Docker Compose

## Quick Start (Docker)

To run the application using Docker, ensure you have Docker and Docker Compose installed:

```bash
docker-compose up --build
```

The application will be accessible at `http://localhost:3000`.

## Local Development Setup

1. **Clone the repository**:
   ```bash
   git clone <repo-url>
   cd job-board-react
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

## Requirements Fulfilled

- [x] Multi-page routing (Home & Tracker)
- [x] Grid/List view toggle with `data-testid` support
- [x] Advanced filtering (Job Type, Skills, Salary Slider)
- [x] Client-side pagination
- [x] LocalStorage persistence for bookmarks
- [x] Dockerization with health check
- [x] Accessible and premium UI design
