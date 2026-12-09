import React from 'react'

// one titled block of the result view (education, projects, ...), shows a count and an empty state
const ResultSectionCard = ({
  title,
  count,
  children
} : {
  title : string,
  count ?: number,
  children : React.ReactNode
}) => {

  const isEmpty = count === 0

  return (
    <section className='rounded-xl border-[1px] border-zinc-700/70 bg-zinc-800/40 p-4'>
        <div className='flex items-center gap-2 mb-3'>
            <h3 className='text-[12px] font-semibold uppercase tracking-wider text-zinc-400'>{title}</h3>
            {
              count !== undefined && (
                <span className='text-[11px] rounded-full bg-zinc-700/70 text-zinc-300 px-2 py-[1px]'>{count}</span>
              )
            }
        </div>

        {
          isEmpty ? (
            <p className='text-[13px] text-zinc-500'>Nothing was found in the CV for this section.</p>
          ) : (
            children
          )
        }
    </section>
  )
}

export default ResultSectionCard
