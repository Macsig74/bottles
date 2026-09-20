/**
 * Envoie une notification push à tous les abonnés.
 * Volontairement « fire and forget » : un échec ne doit jamais bloquer l'UI.
 */
export function sendPush(payload: { title: string; body: string; url?: string }) {
  return fetch('/api/send-notification', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    keepalive: true,
  }).catch(() => {})
}
