function SectionHeading({ eyebrow, title, description, align = 'center', as = 'h2' }) {
  const Tag = as
  const alignment =
    align === 'left' ? 'text-left items-start' : 'text-center items-center mx-auto'

  return (
    <div className={`flex max-w-2xl flex-col ${alignment}`}>
      {eyebrow && (
        <p className="flex items-center gap-3 text-[12px] font-medium tracking-[0.22em] text-muted uppercase">
          {align === 'center' && (
            <span className="hidden h-px w-6 bg-sage sm:inline-block" aria-hidden="true" />
          )}
          <span>{eyebrow}</span>
          <span className="inline-block h-px w-6 bg-sage" aria-hidden="true" />
        </p>
      )}
      <Tag className="mt-4 font-serif text-[1.4rem] leading-[1.2] tracking-[-0.01em] text-ink sm:text-[1.7rem]">
        {title}
      </Tag>
      {description && (
        <p className="mt-5 max-w-xl text-[15px] leading-[1.85] text-muted">
          {description}
        </p>
      )}
    </div>
  )
}

export default SectionHeading
