import AuthButton from '@/app/components/auth-button'
import BookmarkForm from '@/app/components/bookmark-form'
import BookmarkList from '@/app/components/bookmark-list'
import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'

export default async function Home() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { data: bookmarks } = user
    ? await supabase
      .from('bookmarks')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
    : { data: [] }

  return (
    <main className="min-h-screen bg-black text-white selection:bg-brand-500/30">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between py-6">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-brand-500 to-brand-600 shadow-lg shadow-brand-500/20">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-6 w-6 text-white"
              >
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
              </svg>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white">
              Smart<span className="text-brand-500">Bookmark</span>
            </h1>
          </div>
          <AuthButton user={user} />
        </header>

        <div className="mt-8 space-y-10">
          {!user ? (
            <div className="flex flex-col items-center justify-center space-y-6 py-20 text-center animate-fade-in">
              <h2 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-500">
                Bookmarks Reimagined.
              </h2>
              <p className="max-w-xl text-lg text-zinc-400">
                A simple, elegant way to save and organize your favorite links.
                Login with Google to sync across devices instantly.
              </p>
              <div className="mt-4">
                <AuthButton user={user} />
              </div>
            </div>
          ) : (
            <div className="animate-slide-up space-y-8">
              <div className="bg-gradient-to-br from-zinc-900/50 to-black rounded-3xl border border-white/5 p-1">
                <BookmarkForm />
              </div>

              <div>
                <h3 className="mb-4 text-lg font-medium text-zinc-400">Your Collection</h3>
                <BookmarkList initialBookmarks={bookmarks || []} userId={user.id} />
              </div>
            </div>
          )}
        </div>
      </div>

      <footer className="mt-20 border-t border-white/5 py-8 text-center text-sm text-zinc-600">
        <p>&copy; {new Date().getFullYear()} Smart Bookmark App. Built with Next.js & Supabase.</p>
      </footer>
    </main>
  )
}

