export function CoachIntro({ content }) {
  return (
    <section
      className="flex flex-col items-center text-center"
      aria-labelledby="brand-heading"
    >
      <div className="coach-avatar-ring">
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
        className="visually-hidden outline-none"
      >
        {content.intro.heading}
      </h1>

      <div className="mt-4 flex flex-col items-center gap-1 sm:mt-5">
        <p className="bio-role">{content.intro.bioLine1}</p>
        <p className="bio-specialty" dir="ltr" lang="en">
          {content.intro.bioLine2}
        </p>
      </div>
    </section>
  );
}
