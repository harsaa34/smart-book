'use client'

import { createClient } from '@/utils/supabase/client'
import { Plus, Loader2 } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useForm } from 'react-hook-form'

type FormData = {
    title: string
    url: string
}

export default function BookmarkForm() {
    const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>()
    const [loading, setLoading] = useState(false)
    const router = useRouter()
    const supabase = createClient()

    const onSubmit = async (data: FormData) => {
        setLoading(true)

        const { data: { user } } = await supabase.auth.getUser()

        if (!user) {
            console.error('BookmarkForm: No user found')
            setLoading(false)
            return
        }

        console.log('BookmarkForm: Inserting bookmark for user', user.id)

        const { error } = await supabase.from('bookmarks').insert({
            title: data.title,
            url: data.url,
            user_id: user.id,
        })

        if (error) {
            console.error('Error adding bookmark:', JSON.stringify(error, null, 2))
            alert(`Error adding bookmark: ${error.message}`)
        } else {
            reset()
            router.refresh()
        }

        setLoading(false)
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="w-full">
            <div className="flex flex-col gap-4 md:flex-row">
                <div className="flex-1 space-y-1">
                    <input
                        {...register('title', { required: true })}
                        placeholder="Bookmark Title"
                        className="w-full rounded-xl border border-white/5 bg-black/40 px-4 py-3 placeholder-zinc-500 text-zinc-100 outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/50 transition-all"
                    />
                    {errors.title && <span className="text-xs text-red-400 pl-1">Title is required</span>}
                </div>

                <div className="flex-[2] space-y-1">
                    <input
                        {...register('url', {
                            required: true,
                            pattern: {
                                value: /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/,
                                message: "Enter a valid URL"
                            }
                        })}
                        placeholder="https://example.com"
                        className="w-full rounded-xl border border-white/5 bg-black/40 px-4 py-3 placeholder-zinc-500 text-zinc-100 outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/50 transition-all font-mono text-sm"
                    />
                    {errors.url && <span className="text-xs text-red-400 pl-1">Valid URL is required</span>}
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="flex h-[46px] items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 font-semibold text-white transition-all hover:bg-brand-500 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:hover:scale-100 md:w-auto"
                >
                    {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Plus className="h-5 w-5" />}
                    <span className="hidden md:inline">{loading ? 'Adding...' : 'Add'}</span>
                </button>
            </div>
        </form>
    )
}
