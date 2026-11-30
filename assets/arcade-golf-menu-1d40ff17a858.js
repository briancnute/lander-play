//#region src/ui/inputMode.ts
var e = typeof window < "u" && window.matchMedia?.("(pointer: coarse)")?.matches ? "touch" : "key", t = /* @__PURE__ */ new Set();
function n(n) {
	if (n !== e) {
		e = n;
		for (let e of t) e(n);
	}
}
typeof window < "u" && (window.addEventListener("pointerdown", (e) => n(e.pointerType === "touch" ? "touch" : "key"), { capture: !0 }), window.addEventListener("pointermove", (e) => {
	e.pointerType === "mouse" && n("key");
}, {
	capture: !0,
	passive: !0
}), window.addEventListener("touchstart", () => n("touch"), {
	capture: !0,
	passive: !0
}), window.addEventListener("keydown", () => n("key"), { capture: !0 }));
function r() {
	return e;
}
function i(e) {
	return t.add(e), () => t.delete(e);
}
//#endregion
//#region moon-golf/golfMenu.ts
function a(e) {
	let t = (e) => document.getElementById(e), n = t("options-dialog"), a = n.querySelector("[data-close]"), o = t("restart-event"), s = t("golf-statistics"), c = t("exit-practice"), l = [...n.querySelectorAll(":scope > details")].find((e) => e.querySelector("summary")?.textContent === "Settings"), u = t("pause-tools"), d = n.querySelector(":scope > button:last-child"), f = [
		a,
		o,
		s,
		c,
		l,
		u,
		d
	].map((e) => ({
		node: e,
		parent: e.parentNode,
		next: e.nextSibling
	})), p = [
		a,
		s,
		c,
		l.querySelector("summary"),
		u.querySelector("summary")
	].map((e) => ({
		node: e,
		text: e.textContent
	})), m = [...n.children], h = /* @__PURE__ */ new Map(), g = document.createElement("div");
	g.className = "golf-menu-shell", g.hidden = !0, g.innerHTML = `<div class="golf-menu-heading"><h2>Moon Golf</h2><span id="golf-menu-course"></span></div>
 <div class="golf-menu-tabs" role="tablist" aria-label="Golf menu">${[
		"Game",
		"Controls",
		"More"
	].map((e, t) => `<button id="golf-tab-${t}" role="tab" aria-controls="golf-panel-${t}" aria-selected="${t === 0}" tabindex="${t === 0 ? 0 : -1}">${e}</button>`).join("")}</div>
 <div class="golf-menu-content">${[
		0,
		1,
		2
	].map((e) => `<section id="golf-panel-${e}" role="tabpanel" aria-labelledby="golf-tab-${e}" ${e ? "hidden" : ""}></section>`).join("")}</div>
 <footer class="golf-menu-footer"></footer>`, n.append(g);
	let _ = [
		0,
		1,
		2
	].map((e) => t("golf-panel-" + e)), v = document.createElement("p");
	v.className = "golf-menu-progress";
	let y = document.createElement("div");
	y.className = "golf-menu-actions", _[0].append(v, y);
	let b = g.querySelector("footer"), x = [...g.querySelectorAll("[role=tab]")];
	function S(e) {
		x.forEach((t, n) => {
			t.setAttribute("aria-selected", String(n === e)), t.tabIndex = n === e ? 0 : -1, _[n].hidden = n !== e;
		});
	}
	x.forEach((e, t) => {
		e.onclick = () => S(t), e.onkeydown = (e) => {
			let n = e.key === "ArrowRight" ? (t + 1) % 3 : e.key === "ArrowLeft" ? (t + 2) % 3 : e.key === "Home" ? 0 : e.key === "End" ? 2 : null;
			n !== null && (e.preventDefault(), S(n), x[n].focus());
		};
	});
	function C() {
		let e = r() === "touch", t = _[1].querySelector("details"), n = t?.open ?? !1, i = t?.querySelector("summary") === document.activeElement;
		_[1].innerHTML = `<dl class="golf-control-list">
   <div><dt>Aim</dt><dd><kbd>←</kbd> <kbd>→</kbd>${e ? "" : " / A D"}</dd></div>
   <div><dt>Swing</dt><dd><kbd>${e ? "Swing" : "Space"}</kbd><small>Start → lock power → strike</small></dd></div>
   <div><dt>Preview</dt><dd><kbd>${e ? "Shot preview" : "Shift"}</kbd></dd></div>
  </dl><details><summary>More</summary><p>${e ? "Hold the screen" : "Hold Space"} during flight for 8× speed.${e ? "" : " Hold Shift for one second for 24×."}</p><p>Clubs are automatic. On the green, one putt preview is available per shot.</p></details>`, _[1].querySelector("details").open = n, i && _[1].querySelector("summary").focus({ preventScroll: !0 });
	}
	C();
	let w = i(C);
	window.addEventListener("pagehide", w, { once: !0 });
	let T = !1;
	function E() {
		let r = e();
		if (!r.active) {
			if (T) {
				for (let { node: e, parent: t, next: n } of [...f].reverse()) t.insertBefore(e, n?.parentNode === t ? n : null);
				for (let e of m) e.hidden = h.get(e) ?? !1;
				for (let { node: e, text: t } of p) e.textContent = t;
			}
			T = !1, g.hidden = !0, n.classList.remove("golf-pause");
			return;
		}
		if (!T) {
			for (let e of m) h.set(e, !!e.hidden), e.hidden = !0;
			y.append(o, s), _[2].append(l, u, d), b.append(a, c);
			for (let e of [
				s,
				l,
				u,
				d,
				c,
				a
			]) e.hidden = !1;
			s.textContent = "Records", a.textContent = "Resume", c.textContent = "Exit", l.querySelector("summary").textContent = "Preferences", u.querySelector("summary").textContent = "Course tools", T = !0;
		}
		t("golf-menu-course").textContent = r.course, v.textContent = `Hole ${r.hole}/${r.holes} · ${r.strokes} ${r.strokes === 1 ? "stroke" : "strokes"}`, o.hidden = !1, g.hidden = !1, n.classList.add("golf-pause");
	}
	n.addEventListener("beforetoggle", E), n.addEventListener("toggle", () => {
		n.open && e().active && a.focus({ preventScroll: !0 });
	});
	let D = t("golf-setup");
	D.classList.add("golf-compact-setup"), D.querySelector(".activity-explanation")?.remove();
	let O = document.createElement("p");
	O.textContent = "Fewest strokes wins. Clubs are automatic.", D.querySelector("h2").after(O);
	let k = document.createElement("div");
	k.className = "golf-setup-footer", k.append(D.querySelector("[data-close]"), t("golf-start")), D.append(k);
}
//#endregion
export { a as compactGolfMenu };
