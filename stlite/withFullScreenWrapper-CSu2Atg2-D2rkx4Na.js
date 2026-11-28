import { r as e } from "./rolldown-runtime-DfEuXgQw.js";
import { Di as t, Vo as n, Wo as r, cs as i, ds as a, qr as o, ua as s, za as c } from "./index-X0aOpt4L-Nc-1tq2q.js";
// ../react/build/withFullScreenWrapper-CSu2Atg2.js
var l = /* @__PURE__ */ e(a(), 1), u = (0, l.createContext)(null);
u.displayName = "ElementFullscreenContext";
var d = /* @__PURE__ */ t("div", { target: "elp1w7k0" })(({ theme: e, isExpanded: t }) => ({
	width: "100%",
	height: "100%",
	...t ? {
		position: "fixed",
		top: 0,
		left: 0,
		bottom: 0,
		right: 0,
		background: e.colors.bgColor,
		zIndex: e.zIndices.fullscreenWrapper,
		padding: e.spacing.md,
		paddingTop: e.sizes.fullScreenHeaderHeight,
		overflow: "auto",
		display: "flex",
		alignItems: "center",
		justifyContent: "center"
	} : {}
}), ""), f = () => {
	let { setFullScreen: e } = (0, l.useContext)(o), [t, n] = (0, l.useState)(!1), { fullHeight: r, fullWidth: a } = i(), s = (0, l.useCallback)((t) => {
		n(t), e(t);
	}, [e]), c = (0, l.useCallback)(() => {
		document.body.style.overflow = "hidden", s(!0);
	}, [s]), u = (0, l.useCallback)(() => {
		document.body.style.overflow = "unset", s(!1);
	}, [s]), d = (0, l.useCallback)((e) => {
		e.key === "Escape" && t && u();
	}, [u, t]);
	return (0, l.useEffect)(() => (document.addEventListener("keydown", d, !1), () => {
		document.removeEventListener("keydown", d, !1);
	}), [d]), (0, l.useMemo)(() => ({
		expanded: t,
		zoomIn: c,
		zoomOut: u,
		fullHeight: r,
		fullWidth: a
	}), [
		t,
		c,
		u,
		r,
		a
	]);
}, p = ({ children: e }) => {
	let t = r(), { expanded: i, fullHeight: a, fullWidth: o, zoomIn: s, zoomOut: p } = f(), { width: m, elementRef: h } = n(), g = (0, l.useMemo)(() => ({
		width: i ? o : m,
		height: i ? a : void 0,
		expanded: i,
		expand: s,
		collapse: p
	}), [
		i,
		a,
		o,
		m,
		s,
		p
	]);
	return /* @__PURE__ */ c.jsx(u.Provider, {
		value: g,
		children: /* @__PURE__ */ c.jsx(d, {
			ref: h,
			isExpanded: i,
			"data-testid": "stFullScreenFrame",
			theme: t,
			children: e
		})
	});
};
function m(e) {
	let t = (t) => /* @__PURE__ */ c.jsx(p, { children: /* @__PURE__ */ c.jsx(e, { ...t }) });
	return t.displayName = `withFullScreenWrapper(${e.displayName || e.name})`, s(t, e);
}
export { m as n, u as t };

//# sourceMappingURL=withFullScreenWrapper-CSu2Atg2-D2rkx4Na.js.map