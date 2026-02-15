'use client'

import { Bookmark } from '@/app/types'
import { createClient } from '@/utils/supabase/client'
import { useEffect, useState } from 'react'
import BookmarkItem from './bookmark-item'

export default function BookmarkList({ initialBookmarks, userId }: { initialBookmarks: Bookmark[], userId: string }) {
    const [bookmarks, setBookmarks] = useState<Bookmark[]>(initialBookmarks)
    const [supabase] = useState(() => createClient())

    useEffect(() => {
        setBookmarks(initialBookmarks)
    }, [initialBookmarks])

    useEffect(() => {
        if (!userId) {
            console.error('BookmarkList: userId is undefined, skipping subscription')
            return
        }

        console.log('BookmarkList: subscribing for user', userId)

        const channel = supabase
            .channel('realtime-bookmarks')
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: 'bookmarks',
                    filter: `user_id=eq.${userId}`,
                },
                (payload) => {
                    console.log('Realtime payload:', payload)
                    if (payload.eventType === 'INSERT') {
                        setBookmarks((prev) => {
                            const newBookmark = payload.new as Bookmark
                            // Prevent duplicate: check if UUID exists
                            if (prev.some(b => b.uuid === newBookmark.uuid)) {
                                console.log('Duplicate bookmark ignored:', newBookmark.uuid)
                                return prev
                            }
                            return [newBookmark, ...prev]
                        })
                    } else if (payload.eventType === 'DELETE') {
                        setBookmarks((prev) => prev.filter((b) => b.uuid !== payload.old.uuid))
                    } else if (payload.eventType === 'UPDATE') {
                        setBookmarks((prev) =>
                            prev.map((b) => (b.uuid === payload.new.uuid ? payload.new as Bookmark : b))
                        )
                    }
                }
            )
            .subscribe((status) => {
                console.log('Subscription status:', status)
            })

        return () => {
            supabase.removeChannel(channel)
        }
    }, [supabase, userId])

    if (bookmarks.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-center opacity-60 animate-fade-in">
                <div className="mb-4 h-24 w-24 rounded-full bg-gradient-to-tr from-brand-500/20 to-transparent p-6 flex items-center justify-center">
                    <svg className="h-12 w-12 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                    </svg>
                </div>
                <h3 className="text-xl font-medium text-white">No bookmarks yet</h3>
                <p className="max-w-xs text-sm text-zinc-400 mt-2">
                    Add your first bookmark above to get started. It will sync across all your devices instantly.
                </p>
            </div>
        )
    }

    // Deduplicate bookmarks just in case state has duplicates
    const uniqueBookmarks = bookmarks.filter((b, i, self) =>
        i === self.findIndex((t) => t.uuid === b.uuid)
    )

    console.log('BookmarkList: rendering', uniqueBookmarks.length, 'bookmarks')
    if (uniqueBookmarks.length > 0) {
        console.log('First bookmark structure:', JSON.stringify(uniqueBookmarks[0], null, 2))
    }
    uniqueBookmarks.forEach((b, i) => {
        if (!b.uuid) console.error(`Bookmark at index ${i} is missing UUID!`, b)
    })

    const handleDelete = (uuid: string) => {
        setBookmarks((prev) => prev.filter((b) => b.uuid !== uuid))
    }

    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 animate-fade-in">
            {uniqueBookmarks.map((bookmark) => (
                <BookmarkItem key={bookmark.uuid} bookmark={bookmark} onDelete={handleDelete} />
            ))}
        </div>
    )
}
