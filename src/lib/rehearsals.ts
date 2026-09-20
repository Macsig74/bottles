import { REJECTION_VISIBLE_MS } from '@/lib/types'

/**
 * Une date refusée reste visible (barrée) 2 jours, puis disparaît.
 *
 * Le filtre est fait ici et non en SQL : tant que la migration n'est pas
 * appliquée, la colonne `rejected_at` n'existe pas et un filtre PostgREST
 * dessus renverrait une erreur — donc une liste vide au lieu des répétitions.
 */
export function isSessionVisible(session: {
  status?: string | null
  rejected_at?: string | null
}) {
  if (session.status !== 'rejected') return true
  if (!session.rejected_at) return false
  return Date.now() - new Date(session.rejected_at).getTime() < REJECTION_VISIBLE_MS
}
