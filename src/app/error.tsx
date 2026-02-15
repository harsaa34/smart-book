'use client'

import { useEffect } from 'react'

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string }
    reset: () => void
}) {
    useEffect(() => {
        console.error(error)
    }, [error])

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-black px-4 text-center">
            <div className="mb-6 rounded-2xl bg-red-500/10 p-4">
                <svg
                    className="h-10 w-10 text-red-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                    />
                </svg>
            </div>
            <h2 className="mb-2 text-2xl font-bold text-white">Something went wrong!</h2>
            <p className="mb-8 max-w-md text-zinc-400">
                We encountered an error while loading your bookmarks. Please try again.
            </p>
            <button
                onClick={reset}
                className="rounded-xl bg-white px-6 py-2.5 font-semibold text-zinc-950 transition-transform hover:scale-105 active:scale-95"
            >
                Try again
            </button>
        </div>
    )
}
