export default function Icon({ name = 'leaf', size = 26, className = '' }) {
 const paths = {
  leaf: <><path d="M12 21V10M12 14C4 15 3 8 3 5c6-1 10 2 9 9ZM12 10C12 3 18 2 22 3c0 5-4 9-10 7Z" /></>,
  math: <><path d="M5 6h6M8 3v6M16 5h5M4 16l5 5M9 16l-5 5M16 16h6M16 20h6" /></>,
  robot: <><rect x="4" y="7" width="17" height="14" rx="4"/><path d="M12 3v4M10 17h5M1 12v5M24 12v5"/><circle cx="9" cy="12" r="1"/><circle cx="16" cy="12" r="1"/></>,
  code: <><path d="m8 6-6 6 6 6m10-12 6 6-6 6M15 3 11 22"/></>,
  language: <><path d="M2 5h13M8 2v3M5 5c0 7 4 10 8 12M12 5c0 7-4 10-10 12m14 4 5-13 5 13m-8-4h6"/></>,
  book: <><path d="M12 5C8 2 4 3 2 4v17c3-2 7-2 10 0 3-2 7-2 10 0V4c-3-1-7-2-10 1Zm0 0v16"/></>,
  check: <><path d="m4 12 5 5L21 5"/><path d="M21 13v8H2V2h13"/></>,
  pin: <><path d="M20 10c0 6-8 13-8 13S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></>,
  clock: <><circle cx="12" cy="12" r="10"/><path d="M12 5v7l5 3"/></>,
  phone: <path d="M6 2 2 6c1 9 7 15 16 16l4-4-5-4-3 3-7-7 3-3-4-5Z"/>,
  mail: <><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m2 6 10 7L22 6"/></>,
  spark: <><path d="m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7ZM22 1v5M20 3h5"/></>,
 };
 return <svg className={className} width={size} height={size} viewBox="0 0 27 26" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] || paths.leaf}</svg>;
}
