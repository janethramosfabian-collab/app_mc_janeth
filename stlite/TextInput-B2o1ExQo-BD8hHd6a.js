import { r as e } from "./rolldown-runtime-DfEuXgQw.js";
import { $a as t, Br as n, Di as r, Ha as i, Oa as a, Rn as o, Ta as ee, Ui as s, Ur as te, Vo as ne, Wa as c, Wo as re, Zn as ie, _r as l, ds as u, ur as ae, wi as oe, za as d } from "./index-X0aOpt4L-Nc-1tq2q.js";
import { t as se } from "./TextField-D90EI7L--BXUl1Kdn.js";
import { t as ce } from "./InputInstructions-BU2IBzKb-CiX-TWbJ.js";
import { t as le } from "./WidgetLabel-DVTzYsg1-DMMATxUa.js";
import { t as ue } from "./WidgetLabelHelpIcon-CbIO71Zt-Dyx_fyQ2.js";
import { t as de } from "./useBasicWidgetState-CE6_cQTD-Cd8V1xPQ.js";
import { t as fe } from "./useDebouncedCallback-BprvlOU6-CUFkbC0N.js";
import { n as pe, t as me } from "./useUpdateUiValue-Bg_gIDUF-d_4PsZUJ.js";
import { t as he } from "./inputUtils-DCYiajnz-CM0Rr0hA.js";
import { n as f } from "./Input-CSnJm87W-lXLIQstR.js";
import { t as ge } from "./ErrorOutline.esm-DgkXfyvZ-DZ-NrmPU.js";
import { t as _e } from "./Cancel.esm-VtljxdaS-CzTYF5Ba.js";
// ../react/build/TextInput-B2o1ExQo.js
var p = /* @__PURE__ */ e(u(), 1), ve = /* @__PURE__ */ r("div", { target: "e96qjds9" })({
	name: "bjn8wh",
	styles: "position:relative"
}), ye = /* @__PURE__ */ r("span", { target: "e96qjds8" })({
	name: "1dja9su",
	styles: "position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0, 0, 0, 0);white-space:nowrap;border:0"
}), be = /* @__PURE__ */ r("div", { target: "e96qjds7" })(({ theme: e, $isFocused: t, $hasIcon: n, $hasError: r }) => ({
	display: "flex",
	alignItems: "center",
	height: e.sizes.minElementHeight,
	borderWidth: e.sizes.borderWidth,
	borderStyle: "solid",
	borderColor: r ? e.colors.redTextColor : s(e.colors, t),
	borderRadius: e.radii.default,
	backgroundColor: r ? e.colors.redBackgroundColor : e.colors.secondaryBg,
	paddingLeft: n ? e.spacing.sm : 0,
	overflow: "hidden",
	transitionDuration: "200ms",
	transitionProperty: "border",
	transitionTimingFunction: "cubic-bezier(0.2, 0.8, 0.4, 1)",
	"&:focus-within": { borderColor: r ? e.colors.redTextColor : s(e.colors, !0) }
}), ""), xe = /* @__PURE__ */ r(f, { target: "e96qjds6" })(({ theme: e }) => ({
	flex: 1,
	minWidth: 0,
	border: "none",
	background: "transparent",
	outline: "none",
	color: e.colors.bodyText,
	fontFamily: e.genericFonts.bodyFont,
	fontSize: e.fontSizes.sm,
	fontWeight: e.fontWeights.normal,
	lineHeight: e.lineHeights.inputWidget,
	paddingTop: e.spacing.sm,
	paddingBottom: e.spacing.sm,
	paddingLeft: e.spacing.md,
	paddingRight: e.spacing.sm,
	"::placeholder": { color: e.colors.fadedText60 },
	"::-webkit-search-cancel-button": { display: "none" },
	"::-webkit-search-decoration": { display: "none" },
	"&[disabled]": {
		cursor: "not-allowed",
		color: e.colors.fadedText40,
		WebkitTextFillColor: e.colors.fadedText40,
		backgroundColor: "transparent"
	}
}), ""), Se = /* @__PURE__ */ r("div", { target: "e96qjds5" })(({ theme: e, $isMaterialIcon: t }) => ({
	display: "flex",
	alignItems: "center",
	paddingLeft: 0,
	paddingRight: 0,
	minWidth: e.iconSizes.base,
	color: t ? e.colors.fadedText60 : "inherit",
	flexShrink: 0
}), ""), Ce = /* @__PURE__ */ r("div", { target: "e96qjds4" })({
	name: "za0kxg",
	styles: "display:flex;align-items:center;flex-shrink:0"
}), we = /* @__PURE__ */ r("div", { target: "e96qjds3" })(({ theme: e }) => ({
	display: "flex",
	alignItems: "center",
	color: e.colors.redTextColor,
	paddingLeft: e.spacing.xs,
	paddingRight: e.spacing.sm
}), ""), Te = /* @__PURE__ */ r("button", { target: "e96qjds2" })(({ theme: e }) => ({
	display: "flex",
	alignItems: "center",
	background: "none",
	border: "none",
	cursor: "pointer",
	padding: `0 ${e.spacing.sm}`,
	color: e.colors.grayTextColor,
	flexShrink: 0,
	"&:hover:not(:disabled)": { color: e.colors.bodyText },
	"&:disabled": { cursor: "not-allowed" }
}), ""), Ee = /* @__PURE__ */ r("div", { target: "e96qjds1" })(({ theme: e, $hasErrorIcon: t, $hasClearButton: n, $hasPasswordToggle: r }) => {
	let i = [];
	return t && i.push(`${e.spacing.xs} + ${e.iconSizes.base} + ${e.spacing.sm}`), n && i.push(`${e.spacing.sm} + ${e.iconSizes.base} + ${e.spacing.sm}`), r && i.push(`${e.spacing.sm} + ${e.iconSizes.base} + ${e.spacing.sm}`), {
		position: "absolute",
		bottom: 0,
		left: 0,
		right: i.length ? `calc(${i.join(" + ")})` : 0
	};
}, ""), De = /* @__PURE__ */ r("button", { target: "e96qjds0" })(({ theme: e }) => ({
	display: "flex",
	alignItems: "center",
	background: "none",
	border: "none",
	cursor: "pointer",
	padding: `0 ${e.spacing.sm}`,
	color: e.colors.bodyText,
	flexShrink: 0,
	"&:hover:not(:disabled)": { opacity: .7 },
	"&:disabled": {
		cursor: "not-allowed",
		color: e.colors.fadedText40
	},
	"&:focus-visible": {
		outline: "none",
		borderRadius: e.radii.default,
		boxShadow: `inset ${e.shadows.focusRing}`
	}
}), ""), m = "Invalid input.", Oe = "This field is required.";
function h(e) {
	return e === null || e.trim() === "";
}
function ke(e) {
	return `${m} Must match pattern: ${e.toString()}`;
}
function Ae(e) {
	if (e) try {
		return new RegExp(e, "us");
	} catch (t) {
		return `Invalid validate regex: ${e}. Error: ${String(t)}`;
	}
}
function je(e, t) {
	return e === null || e === "" || t.test(e);
}
var Me = c.getLogger("TextInput");
function g(e, n) {
	return n.length === 0 || t(e) && n.includes(e);
}
function Ne({ fragmentId: e, dirtyRef: t, pendingLiveCommitsRef: n }) {
	let { scriptRunFinishedSequence: r, scriptRunFinishedFragmentIds: i } = (0, p.useContext)(l), a = (0, p.useRef)(r);
	return (0, p.useEffect)(() => {
		let o = a.current !== r;
		a.current = r, o && !t.current && g(e, i) && n.current.clear();
	}, [
		t,
		e,
		n,
		i,
		r
	]), null;
}
function _({ disabled: e, element: r, widgetMgr: s, fragmentId: c }) {
	let [l, u] = (0, p.useState)(() => v(s, r) ?? null), { width: f, elementRef: g } = ne(), [_, y] = (0, p.useState)(!1), [x, Re] = (0, p.useState)(!1), S = (0, p.useRef)(_);
	S.current = _;
	let C = (0, p.useRef)(l);
	C.current = l;
	let w = (0, p.useRef)(v(s, r) ?? null), T = (0, p.useRef)(/* @__PURE__ */ new Set()), E = (0, p.useRef)(!1), D = (0, p.useRef)(!1), O = (0, p.useCallback)((e) => {
		S.current = e, y(e);
	}, []), k = (0, p.useCallback)((e) => {
		C.current = e, u(e);
	}, []), [A, ze] = (0, p.useState)(!1), [Be, j] = (0, p.useState)(!1), [M, N] = (0, p.useState)(!1), Ve = (0, p.useCallback)(() => {
		C.current = r.default ?? null, u(r.default ?? null), O(!0), j(!1), N(!1);
	}, [r.default, O]), He = r.queryParamKey ? {
		paramKey: r.queryParamKey,
		valueType: "string_value",
		clearable: !0
	} : void 0, { placeholder: Ue, formId: P, icon: F, maxChars: We } = r, I = ee({ formId: P }), Ge = t(r.liveDebounceMs), L = r.liveDebounceMs ?? 0, R = Ge && !I, Ke = (0, p.useCallback)((e) => S.current ? (D.current = !0, !1) : e === w.current ? (T.current.delete(e), !1) : !T.current.has(e), []), [qe, z] = de({
		getStateFromWidgetMgr: v,
		getDefaultStateFromProto: Pe,
		getCurrStateFromProto: Fe,
		updateWidgetMgrState: Ie,
		element: r,
		widgetMgr: s,
		fragmentId: c,
		formClearBehavior: "resetValueAndRunCallback",
		onFormCleared: Ve,
		queryParamBinding: He,
		shouldApplyIncomingValue: R ? Ke : void 0
	});
	_ || (w.current = qe), pe(qe, l, u, _);
	let Je = re(), B = (0, p.useId)(), Ye = `${B}-error`, Xe = r.type === n.Type.PASSWORD, Ze = r.type === n.Type.SEARCH && !e && !r.required && !!l, V = (0, p.useMemo)(() => Ae(r.validateRegex), [r.validateRegex]), H = V instanceof RegExp ? V : void 0, U = typeof V == "string" ? V : null, W = !!r.validateRegex, Qe = Be ? r.validateMessage || (H ? ke(H) : m) : null, $e = r.required && M && h(l) ? Oe : null;
	!M || r.required && h(l) || N(!1);
	let G = $e ?? (W ? U ?? Qe : null), K = (0, p.useCallback)((e = C.current) => {
		w.current = e, R && !r.ignoreRerun && T.current.add(e), O(!1), z({
			value: e,
			fromUser: !0
		});
	}, [
		r.ignoreRerun,
		R,
		O,
		z
	]), et = (0, p.useCallback)((e) => H ? !je(e, H) : !1, [H]), q = (0, p.useCallback)((e = C.current, { showRequiredError: t = !0 } = {}) => {
		if (r.required && h(e)) return t && N(!0), j(!1), !1;
		if (N(!1), e === null || e === "") return j(!1), !0;
		if (U) return !1;
		let n = et(e);
		return j(n), !n;
	}, [
		U,
		r.required,
		et
	]), J = (0, p.useCallback)((e = C.current, { showRequiredError: t = !0 } = {}) => {
		if (!S.current) return !0;
		if (!q(e, { showRequiredError: t })) return !1;
		let n = D.current;
		return e === w.current && !n ? (O(!1), !0) : (D.current = !1, K(e), !0);
	}, [
		K,
		O,
		q
	]), Y = (0, p.useCallback)(() => J(C.current, { showRequiredError: !1 }), [J]), { debouncedCallback: X, cancel: Z } = fe(Y, L);
	(0, p.useEffect)(() => {
		let e = T.current;
		return () => {
			Z(), e.clear();
		};
	}, [Z, R]);
	let tt = (0, p.useRef)(L);
	(0, p.useEffect)(() => {
		let e = tt.current !== L;
		if (tt.current = L, e && R && S.current) {
			if (L === 0) {
				Y();
				return;
			}
			X();
		}
	}, [
		L,
		R,
		X,
		Y
	]);
	let nt = (0, p.useCallback)((e = C.current) => {
		if (R && !E.current) {
			if (L === 0) {
				J(e, { showRequiredError: !1 });
				return;
			}
			X();
		}
	}, [
		L,
		R,
		X,
		J
	]), rt = (0, p.useCallback)((e) => {
		j(!1), N(!1), nt(e);
	}, [nt]), it = (0, p.useRef)(() => !0);
	it.current = () => q(C.current) ? (S.current && (s.setStringValue(r.id, C.current, {
		formId: r.formId,
		fragmentId: c,
		fromUser: !0
	}), w.current = C.current, O(!1)), !0) : !1;
	let Q = I ? s.allowFormEnterToSubmit(P) : _ && !Ge, at = x && f > oe(Je.breakpoints.hideWidgetDetails), ot = (0, p.useCallback)(() => {
		Re(!0);
	}, []), st = (0, p.useCallback)((e) => {
		g.current?.contains(e.relatedTarget) || (I ? S.current && K() : (Z(), J())), Re(!1);
	}, [
		Z,
		K,
		g,
		I,
		J
	]), ct = (0, p.useCallback)(() => {
		ze((e) => !e);
	}, []), lt = (0, p.useCallback)(() => {
		Z(), k(""), j(!1), K("");
	}, [
		Z,
		K,
		k
	]), $ = me({
		formId: P,
		maxChars: We,
		setDirty: O,
		setUiValue: k,
		setValueWithSource: z,
		additionalAction: rt
	}), ut = (0, p.useCallback)(() => {
		E.current = !0, Z();
	}, [Z]), dt = (0, p.useCallback)((e) => {
		E.current = !1, $({ target: { value: e.currentTarget.value } });
		let t = C.current ?? "";
		e.currentTarget.value !== t && (e.currentTarget.value = t);
	}, [$]), ft = (0, p.useCallback)((e) => {
		if (he(e)) {
			if (e.preventDefault(), I) {
				if (Q) {
					s.submitForm(P, c) && O(!1);
					return;
				}
				S.current && K();
				return;
			}
			Z(), J();
		}
	}, [
		Q,
		Z,
		K,
		P,
		c,
		I,
		O,
		J,
		s
	]);
	return (0, p.useEffect)(() => {
		U && Me.error(U);
	}, [U]), (0, p.useEffect)(() => !I || !r.required && !W ? void 0 : (s.addFormSubmitValidator(P, r.id, () => it.current()), () => {
		s.removeFormSubmitValidator(P, r.id);
	}), [
		r.id,
		r.required,
		P,
		W,
		I,
		s
	]), /* @__PURE__ */ d.jsxs(ve, {
		className: "stTextInput",
		"data-testid": "stTextInput",
		ref: g,
		children: [
			R && /* @__PURE__ */ d.jsx(Ne, {
				fragmentId: c,
				dirtyRef: S,
				pendingLiveCommitsRef: T
			}),
			/* @__PURE__ */ d.jsx(le, {
				label: r.label,
				disabled: e,
				required: r.required,
				labelVisibility: i(r.labelVisibility?.value),
				htmlFor: B,
				children: r.help && /* @__PURE__ */ d.jsx(ue, {
					content: r.help,
					label: r.label
				})
			}),
			/* @__PURE__ */ d.jsx(se, {
				isDisabled: e,
				validationBehavior: "aria",
				children: /* @__PURE__ */ d.jsxs(be, {
					"data-testid": "stTextInputRootElement",
					$isFocused: x,
					$hasIcon: !!F,
					$hasError: !!G,
					children: [
						F && /* @__PURE__ */ d.jsx(Se, {
							$isMaterialIcon: a(F),
							children: /* @__PURE__ */ d.jsx(o, {
								"data-testid": "stTextInputIcon",
								iconValue: F,
								size: "base"
							})
						}),
						/* @__PURE__ */ d.jsx(xe, {
							id: B,
							"data-testid": "stTextInputField",
							"aria-label": r.label,
							"aria-required": r.required ? !0 : void 0,
							"aria-invalid": G ? !0 : void 0,
							"aria-describedby": G ? Ye : void 0,
							value: l ?? "",
							placeholder: Ue,
							type: A ? "text" : Le(r),
							enterKeyHint: r.type === n.Type.SEARCH ? "search" : void 0,
							autoComplete: r.autocomplete,
							onFocus: ot,
							onBlur: st,
							onChange: $,
							onKeyDown: ft,
							onCompositionStart: ut,
							onCompositionEnd: dt
						}),
						/* @__PURE__ */ d.jsxs(Ce, { children: [
							G && /* @__PURE__ */ d.jsx(we, {
								"data-testid": "stTextInputErrorIcon",
								children: /* @__PURE__ */ d.jsx(te, {
									content: G,
									placement: ae.TOP_RIGHT,
									error: !0,
									children: /* @__PURE__ */ d.jsx(ie, {
										content: ge,
										size: "base"
									})
								})
							}),
							Ze && /* @__PURE__ */ d.jsx(Te, {
								type: "button",
								"data-testid": "stTextInputClearButton",
								"aria-label": "Clear entry",
								tabIndex: -1,
								onMouseDown: b,
								onClick: lt,
								children: /* @__PURE__ */ d.jsx(_e, {
									size: Je.iconSizes.base,
									"aria-hidden": "true"
								})
							}),
							Xe && /* @__PURE__ */ d.jsx(De, {
								type: "button",
								onMouseDown: b,
								onClick: ct,
								"aria-label": A ? "Hide password" : "Show password",
								"aria-pressed": A,
								disabled: e,
								children: /* @__PURE__ */ d.jsx(o, {
									iconValue: A ? ":material/visibility_off:" : ":material/visibility:",
									size: "base"
								})
							})
						] })
					]
				})
			}),
			G && /* @__PURE__ */ d.jsx(ye, {
				id: Ye,
				role: "alert",
				children: G
			}),
			at && /* @__PURE__ */ d.jsx(Ee, {
				$hasErrorIcon: !!G,
				$hasClearButton: Ze,
				$hasPasswordToggle: Xe,
				children: /* @__PURE__ */ d.jsx(ce, {
					dirty: _,
					value: l ?? "",
					maxLength: We,
					inForm: I,
					allowEnterToSubmit: Q
				})
			})
		]
	});
}
function v(e, t) {
	return e.getStringValue(t) ?? null;
}
function Pe(e) {
	return e.default ?? null;
}
function Fe(e) {
	return e.value ?? null;
}
function Ie(e, t, n, r) {
	t.setStringValue(e.id, n.value, {
		formId: e.formId,
		fragmentId: r,
		fromUser: n.fromUser,
		...e.ignoreRerun ? { triggerRerun: !1 } : {}
	});
}
var y = {
	[n.Type.DEFAULT]: "text",
	[n.Type.PASSWORD]: "password",
	[n.Type.EMAIL]: "email",
	[n.Type.URL]: "url",
	[n.Type.PHONE]: "tel",
	[n.Type.SEARCH]: "search"
};
function Le(e) {
	return y[e.type] ?? "text";
}
function b(e) {
	e.preventDefault();
}
var x = (0, p.memo)(_);
export { x as default };

//# sourceMappingURL=TextInput-B2o1ExQo-BD8hHd6a.js.map