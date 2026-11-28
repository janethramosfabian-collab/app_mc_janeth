import { r as e } from "./rolldown-runtime-DfEuXgQw.js";
import { Qt as t, an as n, ct as r, ds as i, ht as a, it as o, nt as s, ot as c, rt as l, st as u, tt as d, z as f } from "./index-X0aOpt4L-Nc-1tq2q.js";
import { a as p, n as m } from "./useFormValidation-CanftyAO-DLFfwdTz.js";
import { t as h } from "./Autocomplete-yBl0QZl8-DBIues9r.js";
import { r as g, t as _ } from "./Input-CSnJm87W-lXLIQstR.js";
import { t as v } from "./useTextField-soeyl5Qs-BSAtcbuG.js";
// ../react/build/TextField-D90EI7L-.js
var y = /* @__PURE__ */ e(i(), 1), b = /* @__PURE__ */ (0, y.createContext)({}), x = /* @__PURE__ */ (0, y.createContext)(null), S = /* @__PURE__ */ t(function(e, t) {
	[e, t] = s(e, t, x);
	let { validationBehavior: i } = r(p) || {}, S = e.validationBehavior ?? i ?? "native", C = (0, y.useRef)(null);
	[e, C] = s(e, C, h);
	let [w, T] = o(!e["aria-label"] && !e["aria-labelledby"]), [E, D] = (0, y.useState)("input"), { labelProps: O, inputProps: k, descriptionProps: A, errorMessageProps: j, ...M } = v({
		...u(e),
		inputElementType: E,
		label: T,
		validationBehavior: S
	}, C), N = (0, y.useCallback)((e) => {
		C.current = e, e && D(e instanceof HTMLTextAreaElement ? "textarea" : "input");
	}, [C]), P = l({
		...e,
		values: {
			isDisabled: e.isDisabled || !1,
			isInvalid: M.isInvalid,
			isReadOnly: e.isReadOnly || !1,
			isRequired: e.isRequired || !1
		},
		defaultClassName: "react-aria-TextField"
	}), F = a(e, { global: !0 });
	return delete F.id, /* @__PURE__ */ y.createElement(c.div, {
		...F,
		...P,
		ref: t,
		slot: e.slot || void 0,
		"data-disabled": e.isDisabled || void 0,
		"data-invalid": M.isInvalid || void 0,
		"data-readonly": e.isReadOnly || void 0,
		"data-required": e.isRequired || void 0
	}, /* @__PURE__ */ y.createElement(d, { values: [
		[f, {
			...O,
			ref: w
		}],
		[g, {
			...k,
			ref: N
		}],
		[b, {
			...k,
			ref: N
		}],
		[_, {
			role: "presentation",
			isInvalid: M.isInvalid,
			isDisabled: e.isDisabled || !1
		}],
		[n, { slots: {
			description: A,
			errorMessage: j
		} }],
		[m, M]
	] }, P.children));
});
export { S as t };

//# sourceMappingURL=TextField-D90EI7L--BXUl1Kdn.js.map