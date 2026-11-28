import { r as e } from "./rolldown-runtime-DfEuXgQw.js";
import { Di as t, Pr as n, ds as r, wi as i, wr as a, za as o, zr as s } from "./index-X0aOpt4L-Nc-1tq2q.js";
import { a as c, c as l, n as u, s as d, u as f, x as p } from "./pandasStylerUtils-HOoumsuq-RqftBRSJ.js";
import { t as m } from "./range-B8xHJPDZ-C3AXSDLP.js";
// ../react/build/Table-_ykbQM8p.js
var h = /* @__PURE__ */ e(r(), 1), g = /* @__PURE__ */ t("div", { target: "e1artoc06" })(({ theme: e }) => ({
	fontSize: e.fontSizes.sm,
	fontFamily: e.genericFonts.bodyFont,
	lineHeight: e.lineHeights.small,
	captionSide: "bottom",
	height: "100%",
	width: "100%",
	maxWidth: "100%",
	overflow: "clip",
	display: "block"
}), ""), _ = /* @__PURE__ */ t("div", { target: "e1artoc05" })(({ theme: e }) => ({
	fontFamily: e.genericFonts.bodyFont,
	fontSize: e.fontSizes.sm,
	paddingTop: e.spacing.sm,
	paddingBottom: 0,
	color: e.colors.fadedText60,
	textAlign: "left",
	wordWrap: "break-word",
	display: "inline-block"
}), ""), v = /* @__PURE__ */ t("div", { target: "e1artoc04" })(({ theme: e, borderMode: t, hasScrollableHeight: n }) => ({
	border: t === s.BorderMode.ALL ? `${e.sizes.borderWidth} solid ${e.colors.dataframeBorderColor}` : "none",
	borderRadius: e.radii.default,
	overflow: "auto",
	width: "100%",
	maxWidth: "100%",
	height: n ? "100%" : void 0,
	position: "relative",
	display: "block",
	overscrollBehaviorX: "contain"
}), ""), y = /* @__PURE__ */ t("table", { target: "e1artoc03" })(({ theme: e, useContentWidth: t, hasScrollableWidth: n }) => ({
	color: e.colors.bodyText,
	borderSpacing: 0,
	display: "inline-table",
	verticalAlign: "top",
	minWidth: t || n ? void 0 : "100%"
}), ""), b = (e, t = s.BorderMode.ALL, r = !1) => ({
	borderBottom: t === s.BorderMode.NONE ? "none" : `${e.sizes.borderWidth} solid ${e.colors.dataframeBorderColor}`,
	"tbody tr:last-child &": { borderBottom: t === s.BorderMode.ALL || t === s.BorderMode.HORIZONTAL ? "none" : void 0 },
	borderRight: t === s.BorderMode.ALL ? `${e.sizes.borderWidth} solid ${e.colors.dataframeBorderColor}` : "none",
	"&:last-child": {
		borderRight: t === s.BorderMode.ALL ? "none" : void 0,
		paddingRight: t === s.BorderMode.NONE ? "0" : e.spacing.xs
	},
	verticalAlign: "middle",
	padding: `${e.spacing.twoXS} ${e.spacing.xs}`,
	"&:not(:first-of-type)": { paddingLeft: t === s.BorderMode.NONE || t === s.BorderMode.HORIZONTAL ? e.spacing.lg : e.spacing.xs },
	"&:first-of-type": { paddingLeft: t === s.BorderMode.NONE ? "0" : e.spacing.xs },
	fontWeight: e.fontWeights.normal,
	[`${n}, ${n} :is(p, ol, ul, dl)`]: { fontSize: "inherit" },
	...r ? {
		whiteSpace: "nowrap",
		maxWidth: e.sizes.tableColumnMaxWidth,
		overflow: "hidden",
		textOverflow: "ellipsis"
	} : {
		whiteSpace: "nowrap",
		[`${n}`]: {
			display: "inline-block",
			width: "fit-content",
			maxWidth: e.sizes.tableColumnMaxWidth,
			whiteSpace: "normal",
			overflowWrap: "normal",
			wordBreak: "normal",
			overflowY: "hidden",
			verticalAlign: "top",
			margin: 0
		},
		[`${n}:has(pre)`]: {
			display: "block",
			width: "100%",
			maxWidth: "none"
		},
		[`${n} p`]: {
			whiteSpace: "normal",
			overflowWrap: "normal",
			wordBreak: "normal",
			margin: 0
		}
	}
}), x = /* @__PURE__ */ t("td", { target: "e1artoc02" })(({ theme: e, borderMode: t, truncateContent: n }) => b(e, t, n), ""), S = {
	corner: 3,
	header: 2,
	index: 1
}, C = /* @__PURE__ */ t("th", { target: "e1artoc01" })(({ theme: e, borderMode: t, stickyType: n, stickyTopOffset: r, stickyLeftOffset: i, truncateContent: a }) => {
	let o = {
		...b(e, t, a),
		textAlign: "inherit",
		color: e.colors.fadedText60,
		"&:first-of-type": { paddingLeft: t === s.BorderMode.NONE ? "0" : e.spacing.sm },
		"&:not(:first-of-type)": { paddingLeft: t === s.BorderMode.NONE || t === s.BorderMode.HORIZONTAL ? e.spacing.lg : e.spacing.sm }
	};
	if (n) {
		let t = {
			position: "sticky",
			backgroundColor: e.colors.bgColor
		};
		return (n === "header" || n === "corner") && (t.top = r ?? 0), (n === "index" || n === "corner") && (t.left = i ?? 0), t.zIndex = S[n], {
			...o,
			...t
		};
	}
	return o;
}, ""), w = /* @__PURE__ */ t(x, { target: "e1artoc00" })(({ theme: e }) => ({
	color: e.colors.gray70,
	fontStyle: "italic",
	fontSize: e.fontSizes.sm,
	textAlign: "center"
}), ""), T = "1.8125rem";
function E(e, t) {
	return e * t;
}
function D(e, t) {
	if (e && t) return "corner";
	if (e) return "header";
	if (t) return "index";
}
function O(e) {
	let { element: t, elementHash: n } = e, r = (0, h.useMemo)(() => {
		if (!t.arrowData) throw Error("Table element is missing arrowData");
		return new l(t.arrowData);
	}, [n, t.arrowData]), { cssId: a, cssStyles: s, caption: c } = r.styler ?? {}, { numHeaderRows: u, numDataRows: d, numColumns: f, numIndexColumns: p } = r.dimensions, b = m(d), x = e.element.borderMode, S = e.element.hideIndex ?? !1, C = e.element.hideHeader ?? !1, D = S ? 0 : p, O = S ? f - p : f, j = !!e.heightConfig?.pixelHeight, M = !!e.widthConfig?.pixelWidth, N = !!e.widthConfig?.useContent, P = j && !C, F = M && D === 1, I = M, L = (0, h.useMemo)(() => m(u).map((e) => E(e, i(T))), [u]), R = [0], z = t.alt?.trim() || void 0;
	return /* @__PURE__ */ o.jsxs(g, {
		className: "stTable",
		"data-testid": "stTable",
		children: [
			s && /* @__PURE__ */ o.jsx("style", { children: s }),
			/* @__PURE__ */ o.jsx(v, {
				borderMode: x,
				hasScrollableHeight: j,
				tabIndex: j || M ? 0 : void 0,
				role: j || M ? "region" : void 0,
				"aria-label": j || M ? "Scrollable table" : void 0,
				children: /* @__PURE__ */ o.jsxs(y, {
					id: a,
					"data-testid": "stTableStyledTable",
					useContentWidth: N,
					hasScrollableWidth: M,
					"aria-label": z,
					children: [u > 0 && !C && k(r, x, P, F, p, L, R, I, S), /* @__PURE__ */ o.jsx("tbody", { children: b.length === 0 ? /* @__PURE__ */ o.jsx("tr", { children: /* @__PURE__ */ o.jsx(w, {
						"data-testid": "stTableStyledEmptyTableCell",
						colSpan: O || 1,
						borderMode: x,
						truncateContent: I,
						children: "empty"
					}) }) : b.map((e) => A(r, e, f, x, F, p, R, I, S)) })]
				})
			}),
			c && /* @__PURE__ */ o.jsx(_, { children: c })
		]
	});
}
function k(e, t, n, r, i, l, u, d, f) {
	let m = t === s.BorderMode.NONE || t === s.BorderMode.HORIZONTAL;
	return /* @__PURE__ */ o.jsx("thead", { children: c(e).map((s, c) => /* @__PURE__ */ o.jsx("tr", { children: s.map((s, h) => {
		if (f && h < i) return null;
		let g = "inherit";
		if (m && e.dimensions.numDataRows > 0) {
			let { contentType: t } = e.getCell(0, h);
			g = p(t) ? "right" : "left";
		}
		let _ = h < i, v = n, y = r && _, b = v ? l[c] : void 0, x = y ? u[h] : void 0, S = D(v, y);
		return /* @__PURE__ */ o.jsx(C, {
			className: s.cssClass,
			scope: "col",
			borderMode: t,
			stickyType: S,
			stickyTopOffset: b,
			stickyLeftOffset: x,
			truncateContent: d,
			style: { textAlign: g },
			children: /* @__PURE__ */ o.jsx(a, {
				source: s.name || "\xA0",
				allowHTML: !1,
				inheritFont: !0
			})
		}, h);
	}) }, c)) });
}
function A(e, t, n, r, i, a, s, c, l) {
	return /* @__PURE__ */ o.jsx("tr", { children: m(n).map((n) => l && n < a ? null : j(e, t, n, r, i, a, s, c)) }, t);
}
function j(e, t, n, r, i, s, c, l) {
	let { type: m, content: h, contentType: g } = e.getCell(t, n), _ = u(e, t, n), v = _?.displayContent || d(h, g), y = !1, b = { textAlign: p(g) ? "right" : "left" };
	switch (v?.endsWith("<span class=\"pd-t\"></span>") && (v = v.replace(/<span class="pd-t"><\/span>$/, ""), y = !0), m) {
		case f.INDEX: {
			let e = i && n < s ? "index" : void 0, t = e === "index" ? c[n] : void 0;
			return /* @__PURE__ */ o.jsxs(C, {
				scope: "row",
				id: _?.cssId,
				className: _?.cssClass,
				borderMode: r,
				stickyType: e,
				stickyLeftOffset: t,
				truncateContent: l,
				children: [y && /* @__PURE__ */ o.jsx("span", { className: "pd-t" }), /* @__PURE__ */ o.jsx(a, {
					source: v || "\xA0",
					allowHTML: !1,
					inheritFont: !0
				})]
			}, n);
		}
		case f.DATA: return /* @__PURE__ */ o.jsxs(x, {
			id: _?.cssId,
			className: _?.cssClass,
			style: b,
			borderMode: r,
			truncateContent: l,
			children: [y && /* @__PURE__ */ o.jsx("span", { className: "pd-t" }), /* @__PURE__ */ o.jsx(a, {
				source: v || "\xA0",
				allowHTML: !1,
				inheritFont: !0
			})]
		}, n);
		default: throw Error(`Cannot parse type "${m}".`);
	}
}
var M = (0, h.memo)(O);
export { T as FALLBACK_HEADER_ROW_OFFSET_REM, O as Table, M as default };

//# sourceMappingURL=Table-_ykbQM8p-BIePQJgA.js.map