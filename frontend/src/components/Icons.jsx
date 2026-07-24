const base = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};

export function IconLibrary(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4 19.5V4.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v15" />
      <path d="M9 19.5V4.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v15" />
      <path d="M15.2 4.1 18 4.8a1 1 0 0 1 .73 1.22l-3.4 14.2" />
      <path d="M4 19.5h15" />
    </svg>
  );
}

export function IconOverview(props) {
  return (
    <svg {...base} {...props}>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.2" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.2" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.2" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.2" />
    </svg>
  );
}

export function IconBook(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4 5.5c0-.8.7-1.5 1.6-1.4 2 .2 4.8 1 6.4 2.4 1.6-1.4 4.4-2.2 6.4-2.4.9-.1 1.6.6 1.6 1.4v13c0 .8-.7 1.4-1.5 1.3-2-.2-4.7-1-6.5-2.3-1.8 1.3-4.5 2.1-6.5 2.3-.8.1-1.5-.5-1.5-1.3z" />
      <path d="M12 6.5v13" />
    </svg>
  );
}

export function IconUser(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="8" r="3.4" />
      <path d="M5 20c.8-3.6 3.6-5.6 7-5.6s6.2 2 7 5.6" />
    </svg>
  );
}

export function IconExchange(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4 8h13" />
      <path d="M14 4.5 17.5 8 14 11.5" />
      <path d="M20 16H7" />
      <path d="M10 12.5 6.5 16 10 19.5" />
    </svg>
  );
}

export function IconSearch(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-4.3-4.3" />
    </svg>
  );
}

export function IconAlert(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3.5 21 19.5H3z" />
      <path d="M12 10v4" />
      <path d="M12 17h.01" />
    </svg>
  );
}

export function IconInfo(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 11v5.5" />
      <path d="M12 7.5h.01" />
    </svg>
  );
}

export function IconCheck(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M8.5 12.3 10.8 14.6 15.6 9.8" />
    </svg>
  );
}
