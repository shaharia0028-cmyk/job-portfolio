export default function Cover({ slug, name }) {
  return (
    <div className="cover" style={{ "--img": `url(/projects/${slug}.png)` }}>
      <span>{name}</span>
    </div>
  );
}