export function BrandBackdrop({ watermark }) {
  return (
    <div className="brand-backdrop" aria-hidden="true">
      <img
        src="/images/gym-background.webp"
        alt=""
        className="brand-backdrop__photo"
        width="1280"
        height="854"
        decoding="async"
      />
      <div className="brand-backdrop__stripes">
        <span className="brand-stripe brand-stripe--white" />
        <span className="brand-stripe brand-stripe--red" />
      </div>
      <div className="brand-backdrop__vignette" />
      <span className="brand-watermark">{watermark}</span>
    </div>
  );
}
