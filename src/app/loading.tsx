export default function Loading() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-black">
            <div className="flex flex-col items-center gap-4">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-white/10 border-t-brand-500" />
                <p className="animate-pulse text-sm font-medium text-zinc-500">Loading your bookmarks...</p>
            </div>
        </div>
    )
}
