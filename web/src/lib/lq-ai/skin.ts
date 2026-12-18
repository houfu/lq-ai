/**
 * Experimental "riso" skin for the LQ.AI shell — a design exploration, not a
 * shipped theme (ADR 0045 still defines Light, Dark and Match system only).
 *
 * The skin is opt-in and browser-local: visit any /lq-ai page with
 * `?skin=riso` to turn it on (the choice is kept in `localStorage`), and
 * `?skin=off` to turn it off. When on, `data-lq-skin="riso"` is set on `<html>`
 * and `styles/riso.css` restates the `--lq-*` tokens. It is layered on top of
 * the theme, so nothing in theme.ts, the account preference or app.html changes.
 */
export const LQAI_SKIN_STORAGE_KEY = 'lq-ai.skin';
export const LQAI_SKIN_ATTRIBUTE = 'data-lq-skin';

export type LQAISkin = 'riso';

/** Reads `?skin=` (persisting it) and then the stored choice. Storage is optional. */
export function resolveLQAISkin(
	search: string,
	storage: Pick<Storage, 'getItem' | 'setItem' | 'removeItem'> | undefined
): LQAISkin | null {
	const requested = new URLSearchParams(search).get('skin');
	if (!storage) return requested === 'riso' ? 'riso' : null;
	try {
		if (requested === 'riso') storage.setItem(LQAI_SKIN_STORAGE_KEY, 'riso');
		else if (requested === 'off') storage.removeItem(LQAI_SKIN_STORAGE_KEY);
		return storage.getItem(LQAI_SKIN_STORAGE_KEY) === 'riso' ? 'riso' : null;
	} catch {
		return requested === 'riso' ? 'riso' : null;
	}
}

/** Applies the skin to the document, or removes it. */
export function applyLQAISkin(skin: LQAISkin | null, root: HTMLElement): void {
	if (skin) root.setAttribute(LQAI_SKIN_ATTRIBUTE, skin);
	else root.removeAttribute(LQAI_SKIN_ATTRIBUTE);
}
