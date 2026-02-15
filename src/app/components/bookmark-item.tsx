'use client'

import { Bookmark } from '@/app/types'
import { createClient } from '@/utils/supabase/client'
import { ExternalLink, Trash2 } from 'lucide-react'
import { useState } from 'react'

export default function BookmarkItem({ bookmark, onDelete }: { bookmark: Bookmark, onDelete: (uuid: string) => void }) {
    const [isDeleting, setIsDeleting] = useState(false)
    const supabase = createClient()

    const handleDelete = async () => {
        if (!confirm('Are you sure you want to delete this bookmark?')) return
        setIsDeleting(true)

        const { error, status, count } = await supabase
            .from('bookmarks')
            .delete()
            .eq('uuid', bookmark.uuid)
            .select()

        console.log('Delete attempt:', { uuid: bookmark.uuid, status, count, error })

        if (error) {
            console.error('Error deleting bookmark:', error)
            alert(`Error deleting bookmark: ${error.message}`)
            setIsDeleting(false)
        } else {
            onDelete(bookmark.uuid)
        }
    }

    return (
        <div className={`group relative flex flex-col justify-between rounded-xl border border-white/5 bg-zinc-900/50 p-5 backdrop-blur-md transition-all hover:-translate-y-1 hover:border-brand-500/30 hover:bg-zinc-900/80 hover:shadow-2xl hover:shadow-brand-900/20 ${isDeleting ? 'opacity-50 pointer-events-none' : ''}`}>
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-500/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100 rounded-xl" />

            <div className="mb-4">
                <h3 className="mb-1 truncate text-lg font-semibold text-zinc-100" title={bookmark.title}>
                    {bookmark.title}
                </h3>
                <a
                    href={bookmark.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 truncate text-sm text-zinc-400 hover:text-brand-400 transition-colors"
                >
                    <ExternalLink className="h-3 w-3" />
                    {new URL(bookmark.url).hostname}
                </a>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <span className="text-xs text-zinc-600">
                    {new Date(bookmark.created_at).toLocaleDateString()}
                </span>
                <button
                    onClick={handleDelete}
                    className="rounded-lg p-2 text-zinc-500 hover:bg-red-500/10 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                    aria-label="Delete bookmark"
                >
                    <Trash2 className="h-4 w-4" />
                </button>
            </div>
        </div>
    )
}
