const paths = {
  download: 'M12 4v11m0 0-4-4m4 4 4-4M5 19h14',
  mail: 'M4 6h16v12H4zM4 7l8 6 8-6',
  arrow: 'M5 12h14m0 0-5-5m5 5-5 5',
  down: 'M12 5v14m0 0-5-5m5 5 5-5',
  play: 'M8 5l11 7-11 7z',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6 6 18',
  github: 'M9 19c-4 1.5-4-2-6-2m12 4v-3.5c0-1 .1-1.4-.5-2 2.800-.3 5.500-1.400 5.500-6a4.600 4.600 0 0 0-1.300-3.200 4.200 4.200 0 0 0-.1-3.200s-1.100-.3-3.500 1.300a12 12 0 0 0-6.200 0C6.500 2.800 5.400 3.100 5.400 3.100a4.200 4.200 0 0 0-.1 3.200A4.600 4.600 0 0 0 4 9.500c0 4.600 2.700 5.700 5.500 6-.6.600-.6 1.200-.5 2V21',
  linkedin: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z',
};

export function Icon({ name, size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={paths[name]} />
    </svg>
  );
}

export function Button({ href, onClick, icon, variant = 'solid', children, ...rest }) {
  const cls = `btn btn--${variant}`;
  const content = (
    <>
      <span>{children}</span>
      {icon && <Icon name={icon} />}
    </>
  );
  return href ? (
    <a className={cls} href={href} onClick={onClick} {...rest}>
      {content}
    </a>
  ) : (
    <button className={cls} type="button" onClick={onClick} {...rest}>
      {content}
    </button>
  );
}

export function Tags({ items, mono = true }) {
  if (!items?.length) return null;
  return (
    <ul className={`tags${mono ? ' tags--mono' : ''}`} translate="no">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}
