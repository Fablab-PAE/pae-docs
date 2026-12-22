/** The processed script is shared by all instances, the state by none. */
export function lesson(tag: string, setup: (root: HTMLElement, signal: AbortSignal, en: boolean) => void) {
	if (customElements.get(tag)) return;
	customElements.define(tag, class extends HTMLElement {
		private events?: AbortController;
		connectedCallback() {
			this.events?.abort();
			this.events = new AbortController();
			setup(this, this.events.signal, this.lang === 'en');
			this.toggleAttribute('data-ready', true);
		}
		disconnectedCallback() { this.events?.abort(); }
	});
}

export function pressed(button: Element, on: boolean) {
	button.setAttribute('aria-pressed', String(on));
}

export function show(node: Element, visible: boolean) {
	node.setAttribute('display', visible ? 'inline' : 'none');
}

/** Elapsed seconds only. Resuming never catches up on time outside the viewport.
 * All simulations require an explicit Play, even without reduced motion. */
export function playback(root: HTMLElement, signal: AbortSignal, advance: (dt: number) => boolean) {
	const play = root.querySelector<HTMLButtonElement>('[data-play]')!;
	const label = play.dataset.play!;
	const resume = root.lang === 'en' ? 'Resume' : 'Reprendre';
	let paused = false;
	let playing = false, visible = false, frame = 0, last: number | undefined;
	function tick(now: number) {
		frame = 0;
		const dt = last === undefined ? 0 : (now - last) / 1000;
		last = now;
		if (!advance(dt)) { paused=false; set(false); }
		else sync();
	}
	function sync() {
		if (visible && playing && !document.hidden && !signal.aborted) {
			if (!frame) frame = requestAnimationFrame(tick);
		} else {
			cancelAnimationFrame(frame);
			frame = 0;
			last = undefined;
		}
	}
	function set(on: boolean) {
		playing = on;
		play.textContent = playing ? 'Pause' : paused ? resume : label;
		sync();
	}
	const observer = new IntersectionObserver(entries => {
		visible = entries[entries.length - 1].isIntersecting;
		sync();
	});
	observer.observe(root);
	document.addEventListener('visibilitychange', sync, {signal});
	play.addEventListener('click', () => { paused=playing; set(!playing); }, {signal});
	signal.addEventListener('abort', () => { observer.disconnect(); sync(); });
	set(false);
	return (canResume=false) => { paused=canResume; set(false); };
}
