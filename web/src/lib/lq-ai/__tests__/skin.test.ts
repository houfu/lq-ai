import { describe, expect, it } from 'vitest';
import { LQAI_SKIN_STORAGE_KEY, applyLQAISkin, resolveLQAISkin } from '../skin';

function memoryStorage(initial: Record<string, string> = {}) {
	const data = new Map(Object.entries(initial));
	return {
		getItem: (k: string) => data.get(k) ?? null,
		setItem: (k: string, v: string) => void data.set(k, v),
		removeItem: (k: string) => void data.delete(k)
	};
}

describe('riso skin (experimental, opt-in)', () => {
	it('is off by default', () => {
		expect(resolveLQAISkin('', memoryStorage())).toBeNull();
	});

	it('turns on with ?skin=riso and remembers it', () => {
		const storage = memoryStorage();
		expect(resolveLQAISkin('?skin=riso', storage)).toBe('riso');
		expect(storage.getItem(LQAI_SKIN_STORAGE_KEY)).toBe('riso');
		expect(resolveLQAISkin('', storage)).toBe('riso');
	});

	it('turns off with ?skin=off', () => {
		const storage = memoryStorage({ [LQAI_SKIN_STORAGE_KEY]: 'riso' });
		expect(resolveLQAISkin('?skin=off', storage)).toBeNull();
		expect(storage.getItem(LQAI_SKIN_STORAGE_KEY)).toBeNull();
	});

	it('ignores foreign values', () => {
		expect(
			resolveLQAISkin('?skin=neon', memoryStorage({ [LQAI_SKIN_STORAGE_KEY]: 'x' }))
		).toBeNull();
	});

	it('works without storage', () => {
		expect(resolveLQAISkin('?skin=riso', undefined)).toBe('riso');
		expect(resolveLQAISkin('', undefined)).toBeNull();
	});

	it('sets and clears the document attribute', () => {
		const attrs = new Map<string, string>();
		const root = {
			setAttribute: (k: string, v: string) => void attrs.set(k, v),
			removeAttribute: (k: string) => void attrs.delete(k)
		} as unknown as HTMLElement;
		applyLQAISkin('riso', root);
		expect(attrs.get('data-lq-skin')).toBe('riso');
		applyLQAISkin(null, root);
		expect(attrs.has('data-lq-skin')).toBe(false);
	});
});
