import { r as e } from "./rolldown-runtime-DfEuXgQw.js";
import { Ft as t, N as n, ds as r } from "./index-X0aOpt4L-Nc-1tq2q.js";
// ../react/build/useSlot-B9T3KsPK.js
var i = /* @__PURE__ */ e(r(), 1);
function a(e = !0) {
	let [n, r] = (0, i.useState)(e), a = (0, i.useRef)(!1), o = (0, i.useCallback)((e) => {
		a.current = !0, r(!!e);
	}, []);
	return t(() => {
		a.current || r(!1);
	}, []), [o, n];
}
function o(e = !0) {
	let t = n(), [r, i] = a(e);
	return {
		id: i ? t : void 0,
		ref: r
	};
}
export { o as t };

//# sourceMappingURL=useSlot-B9T3KsPK-DGoKBmC5.js.map