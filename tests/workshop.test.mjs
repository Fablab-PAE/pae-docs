import { test } from 'node:test';
import assert from 'node:assert/strict';
import {laserState,radius,scan} from '../src/scripts/visualizations/laser.ts';
import {moves,layers,parameters,printScene,printState} from '../src/scripts/visualizations/filament.ts';
import {supportScene} from '../src/scripts/visualizations/supports.ts';
import {playback} from '../src/scripts/visualizations/workshop.ts';

test('laser: engraving stays inside the disk, sweeps alternate',()=>{
	for(const [i,{x,y}] of scan.entries()) {
		assert.ok(Math.abs(Math.hypot(x,y)-radius)<1e-6);
		if(i) assert.ok(x*scan[i-1].x<0);
	}
	for(let i=0;i<=300;i++){
		const {x,y}=laserState(true,i/300);
		assert.ok(Math.hypot(x,y)<=radius+1e-6);
	}
});

test('laser: the cutting pass meets the left and right sides of the section in turn',()=>{
	for(let i=0;i<=300;i++){
		const {x,y,left,right}=laserState(false,i/100);
		assert.ok(Math.abs(Math.hypot(x,y)-radius)<1e-6);
		assert.equal(left,i<50?0:i<150?32:102);
		assert.equal(right,i===0?0:i<100?29:i<200?79:102);
	}
});

test('print: a single closed square per layer and no extrusion during a lift',()=>{
	assert.equal(moves.length,5*layers-1);
	for(let n=1;n<=layers;n++){
		const layer=moves.filter(m=>m.layer===n);
		const edges=layer.filter(m=>m.kind==='extrude');
		assert.equal(edges.length,4);
		assert.deepEqual(edges[0].start,edges[3].end);
		assert.deepEqual(edges.map(m=>parameters(m).slice(0,2).map(([,v])=>+v)),
			[[64,20],[64,64],[20,64],[20,20]]);
	}
	for(const [i,m] of moves.entries()){
		const a=printState(i), b=printState(i+1);
		assert.deepEqual(a.point,m.start);
		assert.deepEqual(b.point,m.end);
		assert.equal(b.feed-a.feed,m.kind==='extrude'?44:0);
		if(m.kind==='lift'){
			assert.deepEqual(m.start.slice(0,2),m.end.slice(0,2));
			assert.deepEqual(parameters(m),[['Z',(m.layer*.2).toFixed(2)]]);
		} else {
			assert.deepEqual(parameters(m).at(-1),['E',(b.feed*.035).toFixed(2)]);
		}
	}
});

test('orientation: automatic supports only below the upright arm',()=>{
	for(const pose of ['upright','side','flipped']){
		const faces=supportScene(pose);
		assert.equal(faces.filter(f=>f.fill==='#ffbd63').length,pose==='upright'?7*6:0);
		assert.equal(faces.filter(f=>f.fill==='#63bdff').length,pose==='side'?10:8);
	}
});

test('fixed views: all orientations and nozzle positions fit the SVG',()=>{
	function fits(faces) {
		for(const {d} of faces) {
			assert.doesNotMatch(d,/NaN|undefined|Infinity/);
			for(const [,u,v] of d.matchAll(/[ML](-?[\d.]+) (-?[\d.]+)/g)) {
				assert.ok(+u>=0 && +u<=200 && +v>=0 && +v<=126,u+' '+v);
			}
		}
	}
	for(const pose of ['upright','side','flipped']) fits(supportScene(pose));
	for(let t=0;t<=moves.length;t+=.5) fits(printScene(t));
});

test('playback: explicit play, independent instances, viewport, tab, elapsed time and cleanup',()=>{
	const frames=new Map(), observers=[];
	let next=0;
	globalThis.requestAnimationFrame=cb=>{ frames.set(++next,cb); return next; };
	globalThis.cancelAnimationFrame=id=>frames.delete(id);
	globalThis.document=Object.assign(new EventTarget(),{hidden:false});
	globalThis.IntersectionObserver=class{
		constructor(fn){ this.fn=fn; observers.push(this); }
		observe(){}
		disconnect(){this.closed=true;}
		visible(isIntersecting){this.fn([{isIntersecting}]);}
	};
	const tick=time=>{for(const [id,cb] of [...frames]){frames.delete(id);cb(time);}};
	function instance(){
		const button=Object.assign(new EventTarget(),{dataset:{play:'Simuler'}});
		const events=new AbortController(),steps=[];
		playback({querySelector:()=>button},events.signal,dt=>{steps.push(dt);return true;});
		return {button,events,steps};
	}
	const a=instance(), b=instance();
	observers[1].visible(true);
	a.button.dispatchEvent(new Event('click'));
	assert.equal(frames.size,0);
	observers[0].visible(true);
	tick(0);tick(250);
	observers[0].visible(false);
	assert.equal(frames.size,0);
	observers[0].visible(true);
	tick(4000);
	document.hidden=true;
	document.dispatchEvent(new Event('visibilitychange'));
	assert.equal(frames.size,0);
	document.hidden=false;
	document.dispatchEvent(new Event('visibilitychange'));
	tick(5000);tick(5125);
	assert.deepEqual(a.steps,[0,.25,0,0,.125]);
	assert.deepEqual(b.steps,[]);
	a.events.abort();b.events.abort();
	assert.ok(observers.every(o=>o.closed));
	assert.equal(frames.size,0);
});

test('lesson buttons distinguish paused, scrubbed, reset and completed states in both languages',()=>{
	for (const [lang,start,resume] of [['fr','Simuler','Reprendre'],['en','Simulate','Resume']]) {
		const button=Object.assign(new EventTarget(),{dataset:{play:start}});
		const events=new AbortController();
		let callback;
		globalThis.requestAnimationFrame=f=>{callback=f;return 1;};
		globalThis.cancelAnimationFrame=()=>{callback=undefined;};
		globalThis.document=Object.assign(new EventTarget(),{hidden:false});
		globalThis.IntersectionObserver=class{
			constructor(f){this.f=f;}
			observe(){this.f([{isIntersecting:true}]);}
			disconnect(){}
		};
		const stop=playback({lang,querySelector:()=>button},events.signal,()=>false);
		const click=()=>button.dispatchEvent(new Event('click'));
		assert.equal(button.textContent,start);
		click();assert.equal(button.textContent,'Pause');
		click();assert.equal(button.textContent,resume);assert.equal(callback,undefined);
		stop();assert.equal(button.textContent,start);
		stop(true);assert.equal(button.textContent,resume);
		click();callback(5);assert.equal(button.textContent,start);
		events.abort();
	}
});
