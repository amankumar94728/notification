// Parse "dd-mm-yyyy" and "HH:mm" as IST and return a UTC Date
export function toUtcFromIST(dateStr, timeStr) {
  if (!dateStr) return null;
  const [dd, mm, yyyy] = dateStr.split('-').map(Number);
  const [HH = 0, MM = 0] = (timeStr || '00:00').split(':').map(Number);

  // IST is UTC+5:30 → subtract 5.5 hours to get UTC time
  const utcMs = Date.UTC(yyyy, (mm || 1) - 1, dd || 1, HH || 0, MM || 0) - (5.5 * 60 * 60 * 1000);
  return new Date(utcMs);
}

// Format any Date as "dd-mm-yyyy HH:mm" in IST
export function formatIST(date) {
  if (!date) return '—';
  const d = new Date(date);
  // Get parts in IST
  const f = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).formatToParts(d);

  const get = (type) => f.find((p) => p.type === type)?.value || '';
  const dd = get('day');
  const mm = get('month');
  const yyyy = get('year');
  const HH = get('hour').padStart(2, '0');
  const MM = get('minute').padStart(2, '0');

  return `${dd}-${mm}-${yyyy} ${HH}:${MM}`;
}
