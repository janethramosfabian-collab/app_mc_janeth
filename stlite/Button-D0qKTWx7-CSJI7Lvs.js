import { r as e } from "./rolldown-runtime-DfEuXgQw.js";
import { Cn as t, Ga as n, Ln as r, Qo as i, Sn as a, bn as o, ds as s, ts as c, wn as l, xn as u, za as d } from "./index-X0aOpt4L-Nc-1tq2q.js";
// ../react/build/Button-D0qKTWx7.js
var f = /* @__PURE__ */ e(s(), 1);
function p(e) {
	let { disabled: s, element: p, widgetMgr: m, fragmentId: h } = e, g = p.shortcut || void 0, _ = c(p.wrap), v = !_ && !p.help, y = u.SECONDARY;
	p.type === "primary" ? y = u.PRIMARY : p.type === "tertiary" && (y = u.TERTIARY);
	let b = (0, f.useCallback)(() => {
		s || m.setTriggerValue(p.id, {
			formId: p.formId,
			fragmentId: h,
			fromUser: !0
		});
	}, [
		s,
		m,
		p,
		h
	]);
	return i({
		shortcut: g,
		disabled: s,
		onActivate: b
	}), /* @__PURE__ */ d.jsx(l, {
		className: "stButton",
		"data-testid": "stButton",
		children: /* @__PURE__ */ d.jsx(t, {
			help: p.help,
			containerWidth: !0,
			children: /* @__PURE__ */ d.jsx(o, {
				kind: y,
				size: a.SMALL,
				disabled: s,
				containerWidth: !0,
				onClick: b,
				children: /* @__PURE__ */ d.jsx(r, {
					icon: p.icon,
					iconPosition: n(p.iconPosition),
					label: p.label,
					shortcut: g,
					wrap: _,
					addTitleTooltip: v
				})
			})
		})
	});
}
var m = (0, f.memo)(p);
export { m as default };

//# sourceMappingURL=Button-D0qKTWx7-CSJI7Lvs.js.map