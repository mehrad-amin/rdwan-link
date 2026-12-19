export function CoachIntro({ content }) {
  return (
    <section
      className="flex flex-col items-center text-center"
      aria-labelledby="brand-heading"
    >
      <div className="coach-avatar-ring mb-5">
        <div className="coach-avatar-inner">
          <img
            src="/images/rdwan-avatar.webp"
            alt={content.intro.avatarAlt}
            width="512"
            height="512"
            fetchPriority="high"
            className="coach-avatar-img"
          />
        </div>
      </div>

      <h1
        id="brand-heading"
        tabIndex={-1}
        lang="en"
        dir="ltr"
        className="font-brand-latin m-0 text-[clamp(1.625rem,1.25rem+1.8vw,2.125rem)] font-extrabold leading-[1.15] tracking-[0.06em] text-white uppercase outline-none"
      >
        {content.intro.brandName}
      </h1>

      <p className="mt-3 mb-0 max-w-[36ch] text-[clamp(0.9375rem,0.9rem+0.25vw,1.03125rem)] leading-[1.68] text-white/80 text-balance">
        {content.intro.description}
      </p>
    </section>
  );
}
