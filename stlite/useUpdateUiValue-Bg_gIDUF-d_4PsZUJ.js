import { r as e } from "./rolldown-runtime-DfEuXgQw.js";
import { Ta as t, ds as n } from "./index-X0aOpt4L-Nc-1tq2q.js";
// ../react/build/useUpdateUiValue-Bg_gIDUF.js
var r = /* @__PURE__ */ e(n(), 1);
function i({ formId: e, maxChars: n, setDirty: i, setUiValue: a, setValueWithSource: o, additionalAction: s }) {
	return (0, r.useCallback)((r) => {
		let { value: c } = r.target;
		n !== 0 && c.length > n || (i(!0), a(c), t({ formId: e }) && o({
			value: c,
			fromUser: !0
		}), s && s(c));
	}, [
		e,
		n,
		i,
		a,
		o,
		s
	]);
}
function a(e, t, n, i) {
	(0, r.useEffect)(() => {
		i || e !== t && n(e);
	}, [
		e,
		t,
		i,
		n
	]);
}
export { a as n, i as t };

//# sourceMappingURL=useUpdateUiValue-Bg_gIDUF-d_4PsZUJ.js.map