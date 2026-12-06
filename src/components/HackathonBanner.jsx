import hackathonBannerImages from "../data/achievementBanner";

export default function HackathonBanner() {
  const loop = [...hackathonBannerImages, ...hackathonBannerImages];

  return (
    <div className="hack-banner-wrap" aria-label="Hackathon moments gallery">
      <div className="hack-banner-shell">
        <span className="hack-banner-mesh" aria-hidden="true" />
        <span className="hack-banner-glow hack-banner-glow-a" aria-hidden="true" />
        <span className="hack-banner-glow hack-banner-glow-b" aria-hidden="true" />
        <span className="hack-banner-glow hack-banner-glow-c" aria-hidden="true" />
        <div className="hack-banner-viewport">
          <div className="hack-banner-track">
            {loop.map((item, i) => (
              <figure key={`${item.src}-${i}`} className="hack-banner-slide">
                <img src={item.src} alt={item.alt} loading="lazy" draggable={false} />
              </figure>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}