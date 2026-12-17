export const rupee = (n) => '₹' + n.toLocaleString('en-IN');
export const when = (t) =>
  new Date(t.date + 'T00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) +
  ' · ' + new Date('2000-01-01T' + t.time).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) + ' IST';
export const dest = (t) => (t.type === 'Hourly' ? `${t.hours} hours at your disposal` : t.to);
