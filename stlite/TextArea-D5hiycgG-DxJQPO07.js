import { r as e } from "./rolldown-runtime-DfEuXgQw.js";
import { Di as t, Ha as n, Ta as r, Vo as i, Wo as a, ds as o, rr as s, wi as c, za as l } from "./index-X0aOpt4L-Nc-1tq2q.js";
import { t as u } from "./InputInstructions-BU2IBzKb-CiX-TWbJ.js";
import { t as d } from "./WidgetLabel-DVTzYsg1-DMMATxUa.js";
import { t as f } from "./WidgetLabelHelpIcon-CbIO71Zt-Dyx_fyQ2.js";
import { t as ee } from "./useBasicWidgetState-CE6_cQTD-Cd8V1xPQ.js";
import { n as p, t as m } from "./useUpdateUiValue-Bg_gIDUF-d_4PsZUJ.js";
import { t as h } from "./inputUtils-DCYiajnz-CM0Rr0hA.js";
import { t as g } from "./useTextInputAutoExpand-BJNUG9A_-DwykuHgs.js";
// ../react/build/TextArea-D5hiycgG.js
var _ = /* @__PURE__ */ e(o(), 1);
function v(e, t, n, r, i, a = !1) {
	return (0, _.useCallback)((o) => {
		let s = !a || o.metaKey || o.ctrlKey;
		!h(o) || !s || (o.preventDefault(), n && t(), r.allowFormEnterToSubmit(e) && r.submitForm(e, i));
	}, [
		e,
		i,
		n,
		t,
		r,
		a
	]);
}
var y = (e, t) => {
	let r = "auto";
	if (e.heightConfig?.useStretch) r = "100%";
	else if (e.heightConfig?.pixelHeight && e.heightConfig.pixelHeight > 0) {
		let i = n(t.labelVisibility?.value) === s.Collapsed ? 2 : 30, a = e.heightConfig.pixelHeight - i;
		r = `${Math.max(0, a)}px`;
	}
	return r;
}, b = /* @__PURE__ */ t("div", { target: "ezh4s2r2" })({
	name: "kdbhus",
	styles: "height:100%;display:flex;flex-direction:column"
}), x = /* @__PURE__ */ t("div", { target: "ezh4s2r1" })(({ theme: e }) => ({
	border: `${e.sizes.borderWidth} solid`,
	borderColor: e.colors.widgetBorderColor ?? e.colors.secondaryBg,
	borderRadius: e.radii.default,
	backgroundColor: e.colors.secondaryBg,
	flexGrow: 1,
	"&:focus-within": { borderColor: e.colors.primary }
}), ""), S = /* @__PURE__ */ t("textarea", { target: "ezh4s2r0" })(({ theme: e, $height: t, $maxHeight: n, $resize: r }) => ({
	width: "100%",
	height: t,
	maxHeight: n,
	minHeight: e.sizes.largestElementHeight,
	resize: r,
	fontWeight: e.fontWeights.normal,
	lineHeight: e.lineHeights.inputWidget,
	fontFamily: "inherit",
	fontSize: e.fontSizes.sm,
	color: "inherit",
	backgroundColor: "transparent",
	border: "none",
	outline: "none",
	boxSizing: "border-box",
	display: "block",
	overflowY: "auto",
	padding: e.spacing.md,
	"&::placeholder": { color: e.colors.fadedText60 },
	"&:disabled": {
		cursor: "not-allowed",
		color: e.colors.fadedText40,
		WebkitTextFillColor: e.colors.fadedText40
	}
}), ""), C = (e, t) => e.getStringValue(t) ?? null, w = (e) => e.default ?? null, T = (e) => e.value ?? null, E = (e, t, n, r) => {
	t.setStringValue(e.id, n.value, {
		formId: e.formId,
		fragmentId: r,
		fromUser: n.fromUser,
		...e.ignoreRerun ? { triggerRerun: !1 } : {}
	});
}, D = (0, _.memo)(({ disabled: e, element: t, widgetMgr: o, fragmentId: s, outerElement: h }) => {
	let D = (0, _.useId)(), { width: O, elementRef: k } = i(), [A, j] = (0, _.useState)(!1), [M, N] = (0, _.useState)(!1), P = h.heightConfig?.useContent ?? !1, F = h.heightConfig?.useStretch ?? !1, I = y(h, t), L = (0, _.useRef)(null), [R, z] = (0, _.useState)(() => C(o, t) ?? null), B = (0, _.useCallback)(() => {
		z(t.default ?? null), j(!0);
	}, [t]), V = t.queryParamKey ? {
		paramKey: t.queryParamKey,
		valueType: "string_value",
		clearable: !0
	} : void 0, [H, U] = ee({
		getStateFromWidgetMgr: C,
		getDefaultStateFromProto: w,
		getCurrStateFromProto: T,
		updateWidgetMgrState: E,
		element: t,
		widgetMgr: o,
		fragmentId: s,
		formClearBehavior: "resetValueAndRunCallback",
		onFormCleared: B,
		queryParamBinding: V
	});
	p(H, R, z, A);
	let W = a(), G = (0, _.useRef)(!1), { height: K, maxHeight: q, updateScrollHeight: J } = g({
		textareaRef: L,
		dependencies: [t.placeholder, ...P ? [R] : [H]]
	});
	(0, _.useLayoutEffect)(() => {
		P && O > 0 && !G.current && (G.current = !0, J());
	}, [
		P,
		O,
		J
	]);
	let Y = (0, _.useCallback)(() => {
		j(!1), U({
			value: R,
			fromUser: !0
		});
	}, [R, U]), X = (0, _.useCallback)(() => {
		A && Y(), N(!1);
	}, [A, Y]), Z = (0, _.useCallback)(() => {
		N(!0);
	}, []), Q = (0, _.useCallback)(() => {
		P && J();
	}, [P, J]), te = m({
		formId: t.formId,
		maxChars: t.maxChars,
		setDirty: j,
		setUiValue: z,
		setValueWithSource: U,
		additionalAction: Q
	}), ne = v(t.formId, Y, A, o, s, !0), { placeholder: re, formId: $ } = t, ie = r({ formId: $ }) ? o.allowFormEnterToSubmit($) : A, ae = M && O > c(W.breakpoints.hideWidgetDetails);
	return /* @__PURE__ */ l.jsxs(b, {
		className: "stTextArea",
		"data-testid": "stTextArea",
		ref: k,
		children: [
			/* @__PURE__ */ l.jsx(d, {
				label: t.label,
				disabled: e,
				labelVisibility: n(t.labelVisibility?.value),
				htmlFor: D,
				children: t.help && /* @__PURE__ */ l.jsx(f, {
					content: t.help,
					label: t.label
				})
			}),
			/* @__PURE__ */ l.jsx(x, {
				"data-testid": "stTextAreaRootElement",
				children: /* @__PURE__ */ l.jsx(S, {
					ref: P ? L : void 0,
					value: R ?? "",
					placeholder: re,
					onBlur: X,
					onFocus: Z,
					onChange: te,
					onKeyDown: ne,
					"aria-label": t.label,
					disabled: e,
					id: D,
					rows: 3,
					$height: P ? K : I,
					$maxHeight: P ? q : "",
					$resize: F ? "none" : "vertical"
				})
			}),
			ae && /* @__PURE__ */ l.jsx(u, {
				dirty: A,
				value: R ?? "",
				maxLength: t.maxChars,
				type: "multiline",
				inForm: r({ formId: $ }),
				allowEnterToSubmit: ie
			})
		]
	});
});
export { D as default };

//# sourceMappingURL=TextArea-D5hiycgG-DxJQPO07.js.map