import React from 'react'

export function MainContainer({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex-1">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <article className="entry-content post-content min-w-0">
          {children}
        </article>
      </div>
    </main>
  )
}
