import { r as e } from "./rolldown-runtime-DfEuXgQw.js";
import { Gt as t, Nt as n, P as r, ds as i, g as a, ht as o } from "./index-X0aOpt4L-Nc-1tq2q.js";
import { t as s } from "./useField-TZw-wv0L-GsVIQ5Oh.js";
import { t as c } from "./useFormReset-Bpc97yZ0-Dokv9ZYG.js";
import { i as l, r as u } from "./useFormValidation-CanftyAO-DLFfwdTz.js";
// ../react/build/useTextField-soeyl5Qs.js
var d = /* @__PURE__ */ e(i(), 1);
function f(e, i) {
	let { inputElementType: f = "input", isDisabled: p = !1, isRequired: m = !1, isReadOnly: h = !1, type: g = "text", validationBehavior: _ = "aria" } = e, [v, y] = r(e.value, e.defaultValue || "", e.onChange), { focusableProps: b } = t(e, i), x = u({
		...e,
		value: v
	}), { isInvalid: S, validationErrors: C, validationDetails: w } = x.displayValidation, { labelProps: T, fieldProps: E, descriptionProps: D, errorMessageProps: O } = s({
		...e,
		isInvalid: S,
		errorMessage: e.errorMessage || C
	}), k = o(e, { labelable: !0 }), A = {
		type: g,
		pattern: e.pattern
	}, [j] = (0, d.useState)(v);
	return c(i, e.defaultValue ?? j, y), l(e, x, i), {
		labelProps: T,
		inputProps: n(k, f === "input" ? A : void 0, {
			disabled: p,
			readOnly: h,
			required: m && _ === "native",
			"aria-required": m && _ === "aria" || void 0,
			"aria-invalid": S || void 0,
			"aria-errormessage": e["aria-errormessage"],
			"aria-activedescendant": e["aria-activedescendant"],
			"aria-autocomplete": e["aria-autocomplete"],
			"aria-haspopup": e["aria-haspopup"],
			"aria-controls": e["aria-controls"],
			value: v,
			onChange: (e) => y(a(e).value),
			autoComplete: e.autoComplete,
			autoCapitalize: e.autoCapitalize,
			maxLength: e.maxLength,
			minLength: e.minLength,
			name: e.name,
			form: e.form,
			placeholder: e.placeholder,
			inputMode: e.inputMode,
			autoCorrect: e.autoCorrect,
			spellCheck: e.spellCheck,
			enterKeyHint: e.enterKeyHint,
			onCopy: e.onCopy,
			onCut: e.onCut,
			onPaste: e.onPaste,
			onCompositionEnd: e.onCompositionEnd,
			onCompositionStart: e.onCompositionStart,
			onCompositionUpdate: e.onCompositionUpdate,
			onSelect: e.onSelect,
			onBeforeInput: e.onBeforeInput,
			onInput: e.onInput,
			...b,
			...E
		}),
		descriptionProps: D,
		errorMessageProps: O,
		isInvalid: S,
		validationErrors: C,
		validationDetails: w
	};
}
export { f as t };

//# sourceMappingURL=useTextField-soeyl5Qs-BSAtcbuG.js.map