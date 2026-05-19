export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatDateTime(dateStr) {
  return new Date(dateStr).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function formatRelativeTime(dateStr) {
  const now = new Date();
  const date = new Date(dateStr);

  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;

  return formatDate(dateStr);
}

export function statusLabel(status) {
  const labels = {
    open: 'Open',
    in_progress: 'In Progress',
    closed: 'Closed',
  };

  return labels[status] || status;
}

export function truncate(str, length) {
  if (!str) return '';
  if (str.length <= length) return str;

  return str.slice(0, length) + '...';
}

export function generateTicketId(uuid) {
  if (!uuid || typeof uuid !== 'string') {
    return 'TKT-' + Math.random().toString(36).substring(2, 8).toUpperCase();
  }
  if (uuid.startsWith('TKT-')) {
    return uuid;
  }
  return 'TKT-' + uuid.slice(0, 6).toUpperCase();
}