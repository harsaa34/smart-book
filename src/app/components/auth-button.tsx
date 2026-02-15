'use client'

import { createClient } from '@/utils/supabase/client'
import { LogIn, LogOut, Loader2 } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function AuthButton({ user }: { user: any }) {
    const [loading, setLoading] = useState(false)
    const router = useRouter()
    const supabase = createClient()

    const handleLogin = async () => {
        setLoading(true)
        await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: `${location.origin}/auth/callback`,
                queryParams: {
                    access_type: 'offline',
                    prompt: 'consent',
                },
            },
        })
    }

    const handleLogout = async () => {
        setLoading(true)
        await supabase.auth.signOut()
        router.refresh()
        setLoading(false)
    }

    if (user) {
        return (
            <div className="flex items-center gap-4">
                <span className="hidden text-sm text-zinc-400 sm:inline-block">
                    {user.email}
                </span>
                <button
                    onClick={handleLogout}
                    disabled={loading}
                    className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-zinc-200 transition-all hover:bg-white/10 hover:text-white disabled:opacity-50"
                >
                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogOut className="h-4 w-4" />}
                    {loading ? 'Signing out...' : 'Sign out'}
                </button>
            </div>
        )
    }

    return (
        <button
            onClick={handleLogin}
            disabled={loading}
            className="group relative flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-zinc-950 shadow-lg shadow-brand-500/10 transition-all hover:scale-105 hover:shadow-brand-500/20 active:scale-95 disabled:opacity-50"
        >
            <div className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-brand-100 to-white opacity-0 transition-opacity group-hover:opacity-100" />
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogIn className="h-4 w-4" />}
            {loading ? 'Connecting...' : 'Sign in with Google'}
        </button>
    )
}
