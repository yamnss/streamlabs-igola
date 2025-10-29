function handleEvent(user, type) {
  const container = document.querySelector('.event-list');
  const div = document.createElement('div');
  const icon = getIcon(type);

  div.classList.add('event');
  div.innerHTML = `
    <div class="name"><span class="icon">${icon}</span>${user}</div>
    <div class="type">${type.toUpperCase()}</div>
  `;

  container.prepend(div);

  // fade-out após 15s
  setTimeout(() => {
    div.classList.add('fade-out');
    setTimeout(() => div.remove(), 1500);
  }, 15000);

  if (container.children.length > 5) container.lastElementChild.remove();
}

function getIcon(type) {
  switch (type.toLowerCase()) {
    case 'follow': return '⚔️';
    case 'subscription': return '🛡️';
    case 'donation': return '🪙';
    case 'raid': return '🏰';
    case 'bits': return '💎';
    default: return '✨';
  }
}

// Recebe eventos do Streamlabs via postMessage
window.addEventListener('message', function(event) {
  try {
    const msg = event.data;
    if (!msg) return;

    // Eventos reais do Streamlabs
    if (msg.type === 'alertService') {
      const alert = msg.message?.[0];
      if (!alert) return;
      const type = alert.type || alert.event || 'unknown';
      const user = alert.name || alert.from || alert.username || 'Aventureiro';
      handleEvent(user, type);
    }
  } catch (err) {
    console.error('Erro ao processar evento:', err);
  }
});
