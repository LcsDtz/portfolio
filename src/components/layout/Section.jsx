export default function Section({ id, title, note, children, className = '' }) {
  return (
    <section id={id} className={`section ${className}`} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <header className="sec-head">
          <h2 id={`${id}-title`}>{title}</h2>
          {note && <p className="hand sec-head__note">{note}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
