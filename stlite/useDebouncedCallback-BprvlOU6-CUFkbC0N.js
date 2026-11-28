import { r as e } from "./rolldown-runtime-DfEuXgQw.js";
import { ds as t, os as n } from "./index-X0aOpt4L-Nc-1tq2q.js";
// ../react/build/useDebouncedCallback-BprvlOU6.js
var r = /* @__PURE__ */ e(t(), 1);
function i(e, t) {
	let i = (0, r.useRef)(), a = (0, r.useRef)(e);
	(0, r.useEffect)(() => {
		a.current = e;
	}, [e]);
	let o = (0, r.useCallback)(() => {
		i.current &&= (a.current(...i.current), void 0);
	}, []), { clear: s, restart: c } = n(o, t, { autoStart: !1 }), l = (0, r.useCallback)(() => {
		s(), i.current = void 0;
	}, [s]), u = (0, r.useCallback)(() => {
		s(), o();
	}, [s, o]);
	return {
		debouncedCallback: (0, r.useCallback)((...e) => {
			i.current = e, c();
		}, [c]),
		cancel: l,
		flush: u
	};
}
export { i as t };

//# sourceMappingURL=useDebouncedCallback-BprvlOU6-CUFkbC0N.js.map