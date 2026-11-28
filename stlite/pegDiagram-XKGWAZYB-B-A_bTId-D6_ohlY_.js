import { n as e, r as t, t as n } from "./chunk-SVP7TREG-DUKf5EfC-Bal7Aeig.js";
import { t as r } from "./chunk-JWPE2WC7-D6JYmIVq-D3orrZ_t.js";
import { b6 as i, c as a } from "./mermaid.core-CB3CC2wY-DOnOYvM5.js";
import "./transform-B2AI7qp--CpY1LtOq.js";
import { a as o, s } from "./cynefin-OW5HDTMX--IlWkCwH-CikONuxy.js";
// ../react/build/pegDiagram-XKGWAZYB-B-A_bTId.js
var c = s().RailroadPeg.parser.LangiumParser, l = /* @__PURE__ */ a((e) => {
	let t = e.alternatives.map(u);
	return t.length === 1 ? t[0] : {
		type: "choice",
		alternatives: t
	};
}, "transformOrderedChoice"), u = /* @__PURE__ */ a((e) => {
	let t = e.elements.map(d);
	return t.length === 1 ? t[0] : {
		type: "sequence",
		elements: t
	};
}, "transformSequence"), d = /* @__PURE__ */ a((e) => {
	let t = p(e.suffix);
	return e.operator ? {
		type: "special",
		text: e.operator === "&" ? `&${f(t)}` : `!${f(t)}`
	} : t;
}, "transformPrefix"), f = /* @__PURE__ */ a((e) => {
	switch (e.type) {
		case "terminal": return `"${e.value}"`;
		case "nonterminal": return e.name;
		case "special": return e.text;
		default: return "(...)";
	}
}, "nodeToLabel"), p = /* @__PURE__ */ a((e) => {
	let t = m(e.primary);
	if (!e.operator) return t;
	switch (e.operator) {
		case "?": return {
			type: "optional",
			element: t
		};
		case "*": return {
			type: "repetition",
			element: t,
			min: 0,
			max: 1 / 0
		};
		case "+": return {
			type: "repetition",
			element: t,
			min: 1,
			max: 1 / 0
		};
		default: throw Error(`Unsupported PEG suffix operator: ${e.operator}`);
	}
}, "transformSuffix"), m = /* @__PURE__ */ a((e) => {
	switch (e.$type) {
		case "PegLiteral": return {
			type: "terminal",
			value: e.value
		};
		case "PegIdentifier": return {
			type: "nonterminal",
			name: e.name
		};
		case "PegGroup": return l(e.element);
		case "PegAny": return {
			type: "special",
			text: e.dot
		};
		default: throw Error(`Unsupported PEG primary node: ${e.$type}`);
	}
}, "transformPrimary"), h = /* @__PURE__ */ a((e) => ({
	name: e.name,
	definition: l(e.definition)
}), "transformRule"), g = /* @__PURE__ */ a((t) => {
	r(t, e), t.title && e.setTitle(t.title), t.rules.map((t) => e.addRule(h(t)));
}, "populateDb"), _ = {
	parser: {
		parse: /* @__PURE__ */ a((t) => {
			e.clear(), i.debug("[PEG Parser] Starting Langium parse");
			let n = c.parse(t);
			if (n.lexerErrors.length > 0 || n.parserErrors.length > 0) throw new o(n);
			let r = n.value;
			i.debug("[PEG Parser] Parsed rules:", r.rules.length), g(r), i.debug("[PEG Parser] Parse complete");
		}, "parse"),
		parser: { yy: e }
	},
	db: e,
	renderer: t,
	styles: n
};
export { _ as diagram };

//# sourceMappingURL=pegDiagram-XKGWAZYB-B-A_bTId-D6_ohlY_.js.map