import { r as e } from "./rolldown-runtime-DfEuXgQw.js";
import { ds as t, hn as n } from "./index-X0aOpt4L-Nc-1tq2q.js";
// ../react/build/useFormReset-Bpc97yZ0.js
var r = /* @__PURE__ */ e(t(), 1);
function i(e, t, i) {
	let a = n((e) => {
		i && !e.defaultPrevented && i(t);
	});
	(0, r.useEffect)(() => {
		let t = e?.current?.form;
		return t?.addEventListener("reset", a), () => {
			t?.removeEventListener("reset", a);
		};
	}, [e]);
}
export { i as t };

//# sourceMappingURL=useFormReset-Bpc97yZ0-Dokv9ZYG.js.map