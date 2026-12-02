type GalaxyPortalProps = {
  scroll: number;
};

export const PORTAL_SCROLL_THRESHOLD = 560;

export function GalaxyPortal({ scroll }: GalaxyPortalProps) {
  const progress = Math.min(scroll / PORTAL_SCROLL_THRESHOLD, 1);
  const scale = 1 + progress * 11;
  const opacity = Math.max(0, 1 - Math.max(0, (progress - 0.22) / 0.78));

  return (
    <div className="galaxy-portal-shell" style={{ opacity }}>
      <div
        aria-hidden="true"
        className="galaxy-portal"
        style={{
          transform: `rotate(${progress * 45}deg) scale(${scale})`,
        }}
      >
        <div className="galaxy-orbit galaxy-orbit-near" />
        <div className="galaxy-orbit galaxy-orbit-far" />
        <div className="galaxy-nebula" />
        <div className="galaxy-core" />
        <span className="galaxy-star" />
        <span className="galaxy-star" />
        <span className="galaxy-star" />
        <span className="galaxy-star" />
      </div>
      <span className="galaxy-portal-label">Scroll to enter About</span>
    </div>
  );
}
