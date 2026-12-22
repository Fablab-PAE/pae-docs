import { bits, drawing, length, stops, type Unit } from './bit-cut';

class BitCut extends HTMLElement {
	private dispose?: () => void;

	connectedCallback() {
		const en = this.lang === 'en';
		const listeners = new AbortController();
		const { signal } = listeners;
		const find = (name: string) => this.querySelector(`[data-${name}]`)!;
		const choices = [...this.querySelectorAll<HTMLButtonElement>('[data-bit]')];
		const shapes = [...this.querySelectorAll('[data-shape]')];
		const paths = [...this.querySelectorAll<SVGPathElement>('[data-path]')];
		const depth = this.querySelector('input')!;
		const units = [...this.querySelectorAll<HTMLButtonElement>('[data-unit]')];
		const start = Number(this.dataset.start);
		let unit: Unit = 'in';
		let range = stops(unit, start);
		const value = () => range[depth.valueAsNumber];
		const play = this.querySelector<HTMLButtonElement>('[data-play]')!;
		const loop = this.querySelector<HTMLButtonElement>('[data-loop]')!;
		const section = this.querySelector<HTMLButtonElement>('[data-section]')!;
		const cutter = find('cutter'), axis = find('axis');
		const warning = this.querySelector<HTMLElement>('[data-warning]')!;
		const initial = Number(this.dataset.initial);
		let selected = initial, slice = false;
		const travel = 2600, lift = 500;
		const end = travel + lift, cycle = end + 650;
		let elapsed = end, visible = false, running = false, looping = false;
		loop.setAttribute('aria-pressed', String(looping));
		let frame: number | undefined, last: number | undefined;

		function paint() {
			const t = Math.min(1, elapsed / travel);
			const geometry = drawing(bits[selected], value(), slice, t);
			for (const path of paths) {
				const key = path.dataset.path as 'top' | 'face' | 'inside' | 'edge' | 'wall' | 'cap' | 'opening';
				path.setAttribute('d', geometry[key]);
			}
			const raised = Math.min(1, Math.max(0, (elapsed - travel) / lift));
			const y = geometry.d - (geometry.d + 26) * raised;
			cutter.setAttribute('transform', `translate(${geometry.endX} ${geometry.endY + y})`);
			axis.setAttribute('opacity', y < 0 ? '1' : '0');
			axis.setAttribute('d', `M0 0V${-y}`);
			return geometry;
		}

		function tick(now: number) {
			frame = undefined;
			const previous = elapsed;
			if (last !== undefined) elapsed += now - last;
			last = now;
			// Hold the completed groove briefly before starting with fresh stock.
			if (looping) elapsed %= cycle;
			if (previous < end || elapsed < end) paint();
			if (!looping && elapsed >= end) {
				elapsed = end;
				running = false;
				sync();
			} else frame = requestAnimationFrame(tick);
		}

		function sync() {
			play.textContent = running ? 'Pause' : elapsed < end ? (en ? 'Resume' : 'Reprendre') : (en ? 'Simulate' : 'Simuler');
			if (running && visible && !document.hidden) {
				if (frame === undefined) frame = requestAnimationFrame(tick);
			} else {
				if (frame !== undefined) cancelAnimationFrame(frame);
				frame = last = undefined;
			}
		}

		const readouts = (g: ReturnType<typeof drawing>) => {
			const bit = bits[selected];
			const title = en ? choices[selected].dataset.label + ' bit' : 'Mèche ' + bit.label.toLowerCase();
			find('caption').textContent = `${title} · ${bit.ref} · Ø ${length(bit.diameter, unit, en)}`;
			const width = length(g.width, unit, en);
			const cutDepth = length(g.depth, unit, en);
			const height = length(bit.cuttingHeight, unit, en);
			const relation = bit.kind === 'flat'
				? (en?'A straight bit cuts a constant width.':'Avec une mèche droite, la largeur reste constante.')
				: g.depth >= bit.diameter/2
					? (en?'The groove has reached the full bit diameter.':'La rainure atteint le diamètre de la mèche.')
					: bit.kind === 'vee'
						? (en?'Here the width is twice the depth.':'Ici, la largeur vaut deux fois la profondeur.')
						: (en?'The rounded tip cuts a wider groove as it goes deeper.':'Plus la pointe arrondie descend, plus la rainure s’élargit.');
			find('profile').textContent = relation;
			this.querySelector('output')!.textContent = cutDepth;
			find('scene').setAttribute('aria-label', [title, slice ? (en?'Cross section':'Vue en coupe') : (en?'Oblique view':'Vue en relief'),
				(en?'Requested depth ':'Profondeur demandée ')+cutDepth, (en?'Width ':'Largeur ')+width,relation].join('. '));
			find('height').textContent = height;
			find('limit').textContent = bit.ref + ' (' + height + ')';
			warning.hidden = !g.over;
			play.disabled = g.over;
			find('depth-label').textContent = cutDepth;
			find('width-label').textContent = width;
			this.querySelector('[data-value="depth"]')!.textContent = cutDepth;
			this.querySelector('[data-value="width"]')!.textContent = width;
			depth.setAttribute('aria-valuetext', cutDepth.replace(' in', en ? ' inches' : ' pouces'));
		};

		const setUnit = (next: Unit, current: number) => {
			unit = next;
			range = stops(unit, current);
			depth.max = String(range.length - 1);
			depth.value = String(range.indexOf(current));
			units.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.unit === unit)));
			readouts(drawing(bits[selected], current, slice));
		};

		const update = () => {
			running = false;
			elapsed = end;
			sync();
			choices.forEach((button, i) => {
				button.setAttribute('aria-pressed', String(i === selected));
				shapes[i].setAttribute('opacity', i === selected ? '1' : '0');
			});
			section.setAttribute('aria-pressed', String(slice));
			find('relief').setAttribute('opacity', slice ? '0' : '1');
			find('slice').setAttribute('opacity', slice ? '1' : '0');
			find('board').setAttribute('transform', `translate(${slice ? 302 : 243} 288)`);
			const g = paint();
			find('width').setAttribute('d', `M${-g.w} 164v30m0 -9h${2*g.w}m0 -21v30`);
			find('depth').setAttribute('d', `M${slice ? 226 : 285} 0h19m-9 0v${g.target}m-10 0h19`);
			find('excess').setAttribute('d', g.over ? `M0 ${g.d}V${g.target}m-9 0h18` : '');
			find('depth-label').setAttribute('x', slice ? '250' : '309');
			find('depth-label').setAttribute('y', String(g.target/2+7));
			readouts(g);
		};
		units.forEach(button => button.addEventListener('click', () => {
			running=false; sync();
			setUnit(button.dataset.unit as Unit, value());
		}, { signal }));
		choices.forEach((button, i) => button.addEventListener('click', () => {
			selected = i;
			update();
		}, { signal }));
		depth.addEventListener('input', update, { signal });
		section.addEventListener('click', () => {
			slice = !slice;
			update();
		}, { signal });
		loop.addEventListener('click', () => {
			looping = !looping;
			loop.setAttribute('aria-pressed', String(looping));
			if (!looping && elapsed >= end) {
				running = false;
				sync();
			}
		}, { signal });
		play.addEventListener('click', () => {
			if (elapsed >= end) {
				if (slice) {
					slice = false;
					update();
				}
				elapsed = 0;
				paint();
			}
			running = !running;
			sync();
		}, { signal });
		this.querySelector('[data-reset]')!.addEventListener('click', () => {
			looping = false;
			loop.setAttribute('aria-pressed', 'false');
			selected = initial;
			slice = false;
			setUnit('in', start);
			update();
		}, { signal });

		// Start only on explicit request, including with reduced motion.
		document.addEventListener('visibilitychange', sync, { signal });
		const observer = new IntersectionObserver(entries => {
			if (signal.aborted) return;
			visible = entries[entries.length - 1].isIntersecting;
			sync();
		});
		observer.observe(find('scene'));
		this.dispose = () => {
			observer.disconnect();
			listeners.abort();
			if (frame !== undefined) cancelAnimationFrame(frame);
		};
		this.querySelector<HTMLElement>('.choices')!.hidden = false;
		this.querySelector<HTMLElement>('.units')!.hidden = false;
		this.querySelector<HTMLElement>('.controls')!.hidden = false;
		update();
	}

	disconnectedCallback() {
		this.dispose?.();
		this.dispose = undefined;
	}
}
if (!customElements.get('bit-cut')) customElements.define('bit-cut', BitCut);
