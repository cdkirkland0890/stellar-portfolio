type GalaxyPortalProps = {
  scroll: number;
};

export function GalaxyPortal({ scroll }: GalaxyPortalProps) {
  const progress = Math.min(scroll / 560, 1);
  const scale = 1 + progress * 11;
  const opacity = Math.max(0, 1 - Math.max(0, (progress - 0.22) / 0.78));

  return (
    <div
      aria-hidden="true"
      className="galaxy-portal"
      style={{
        transform: `translateY(-50%) rotate(${progress * 45}deg) scale(${scale})`,
        opacity,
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
  );
}
