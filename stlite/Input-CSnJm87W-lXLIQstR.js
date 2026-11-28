import { r as e } from "./rolldown-runtime-DfEuXgQw.js";
import { Nt as t, Qt as n, a as r, ds as i, nt as a, ot as o, rt as s, tn as c } from "./index-X0aOpt4L-Nc-1tq2q.js";
// ../react/build/Input-CSnJm87W.js
var l = /* @__PURE__ */ e(i(), 1), u = /* @__PURE__ */ (0, l.createContext)({}), d = /* @__PURE__ */ (0, l.forwardRef)(function(e, n) {
	[e, n] = a(e, n, u);
	let { isDisabled: i, isInvalid: d, isReadOnly: f, onHoverStart: p, onHoverChange: m, onHoverEnd: h, ...g } = e;
	i ??= !!e["aria-disabled"] && e["aria-disabled"] !== "false", d ??= !!e["aria-invalid"] && e["aria-invalid"] !== "false";
	let { hoverProps: _, isHovered: v } = c({
		onHoverStart: p,
		onHoverChange: m,
		onHoverEnd: h,
		isDisabled: i
	}), { isFocused: y, isFocusVisible: b, focusProps: x } = r({ within: !0 }), S = s({
		...e,
		values: {
			isHovered: v,
			isFocusWithin: y,
			isFocusVisible: b,
			isDisabled: i,
			isInvalid: d
		},
		defaultClassName: "react-aria-Group"
	});
	return /* @__PURE__ */ l.createElement(o.div, {
		...t(g, x, _),
		...S,
		ref: n,
		role: e.role ?? "group",
		slot: e.slot ?? void 0,
		"data-focus-within": y || void 0,
		"data-hovered": v || void 0,
		"data-focus-visible": b || void 0,
		"data-disabled": i || void 0,
		"data-invalid": d || void 0,
		"data-readonly": f || void 0
	}, S.children);
}), f = /* @__PURE__ */ (0, l.createContext)({}), p = (e) => {
	let { onHoverStart: t, onHoverChange: n, onHoverEnd: r, ...i } = e;
	return i;
}, m = /* @__PURE__ */ n(function(e, n) {
	[e, n] = a(e, n, f);
	let { hoverProps: i, isHovered: u } = c({
		...e,
		isDisabled: e.disabled
	}), { isFocused: d, isFocusVisible: m, focusProps: h } = r({
		isTextInput: !0,
		autoFocus: e.autoFocus
	}), g = !!e["aria-invalid"] && e["aria-invalid"] !== "false", _ = s({
		...e,
		values: {
			isHovered: u,
			isFocused: d,
			isFocusVisible: m,
			isDisabled: e.disabled || !1,
			isInvalid: g
		},
		defaultClassName: "react-aria-Input"
	});
	return /* @__PURE__ */ l.createElement(o.input, {
		...t(p(e), h, i),
		..._,
		ref: n,
		"data-focused": d || void 0,
		"data-disabled": e.disabled || void 0,
		"data-hovered": u || void 0,
		"data-focus-visible": m || void 0,
		"data-invalid": g || void 0
	});
});
export { d as i, m as n, f as r, u as t };

//# sourceMappingURL=Input-CSnJm87W-lXLIQstR.js.map