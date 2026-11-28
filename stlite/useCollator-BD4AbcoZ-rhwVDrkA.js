import { D as e } from "./index-X0aOpt4L-Nc-1tq2q.js";
// ../react/build/useCollator-BD4AbcoZ.js
var t = /* @__PURE__ */ new Map();
function n(n) {
	let { locale: r } = e(), i = r + (n ? Object.entries(n).sort((e, t) => e[0] < t[0] ? -1 : 1).join() : "");
	if (t.has(i)) return t.get(i);
	let a = new Intl.Collator(r, n);
	return t.set(i, a), a;
}
export { n as t };

//# sourceMappingURL=useCollator-BD4AbcoZ-rhwVDrkA.js.map