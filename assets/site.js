(() => {
  const cfg = window.CAMP_CONFIG || {};
  const notice = document.getElementById('notice');
  function publicUrl(value) {
    try { const u = new URL(value); return u.protocol === 'https:' ? u.href : null; }
    catch { return null; }
  }
  const tickets = publicUrl(cfg.ticketsUrl);
  const application = publicUrl(cfg.applicationUrl);
  document.querySelectorAll('[data-action]').forEach(button => {
    const isTicket = button.dataset.action === 'tickets';
    if (isTicket && !(cfg.ticketsLive && tickets)) button.textContent = 'Tickets available January 1 ↗';
    button.addEventListener('click', () => {
      if (isTicket && cfg.ticketsLive && tickets) return window.location.assign(tickets);
      if (!isTicket && application) return window.location.assign(application);
      notice.textContent = isTicket ? 'Returning Camper tickets launch January 1, 2027.' : 'Applications are not open yet.';
    });
  });
})();
