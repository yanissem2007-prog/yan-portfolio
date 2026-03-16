function SectionHeading({
  eyebrow,
  title,
  description,
  className = '',
  titleClassName = '',
  align = 'left',
  as = 'h2',
}) {
  const HeadingTag = as;
  const alignment = align === 'center' ? 'mx-auto text-center' : 'text-left';

  return (
    <div className={`max-w-[760px] ${alignment} ${className}`}>
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <HeadingTag
        className={`mt-4 font-display text-[clamp(2.7rem,7vw,5.8rem)] leading-[0.9] tracking-[-0.07em] text-ivory ${titleClassName}`}
      >
        {title}
      </HeadingTag>
      {description ? (
        <p className="mt-5 max-w-[640px] text-sm leading-7 text-white/62 md:text-base">{description}</p>
      ) : null}
    </div>
  );
}

export default SectionHeading;
