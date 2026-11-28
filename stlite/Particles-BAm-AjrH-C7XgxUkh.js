import { r as e } from "./rolldown-runtime-DfEuXgQw.js";
import { Di as t, ds as n, fr as r, ir as i, us as a, za as o } from "./index-X0aOpt4L-Nc-1tq2q.js";
import { t as s } from "./range-B8xHJPDZ-C3AXSDLP.js";
// ../react/build/Particles-BAm-AjrH.js
var c = /* @__PURE__ */ e(n(), 1), l = /* @__PURE__ */ e(a(), 1), u = ({ children: e }) => {
	let t = (0, c.useContext)(r)?.();
	return t ? (0, l.createPortal)(e, t) : e;
}, d = /* @__PURE__ */ t("div", { target: "ecnfqzf0" })({
	name: "my9yfq",
	styles: "@media print{display:none;}"
}), f = (0, c.memo)(({ className: e, scriptRunId: t, numParticles: n, numParticleTypes: r, ParticleComponent: a }) => {
	let { resourceCrossOriginMode: l } = (0, c.useContext)(i), u = (0, c.useMemo)(() => s(n).map(() => Math.floor(Math.random() * r)), [n, r]);
	return /* @__PURE__ */ o.jsx(d, {
		className: e,
		"data-testid": e,
		children: u.map((e, n) => /* @__PURE__ */ o.jsx(a, {
			particleType: e,
			resourceCrossOriginMode: l
		}, t + n))
	});
});
export { f as n, u as t };

//# sourceMappingURL=Particles-BAm-AjrH-C7XgxUkh.js.map