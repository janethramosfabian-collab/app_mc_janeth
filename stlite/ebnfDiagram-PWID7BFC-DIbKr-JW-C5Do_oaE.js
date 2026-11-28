import { n as e, r as t, t as n } from "./chunk-SVP7TREG-DUKf5EfC-Bal7Aeig.js";
import { t as r } from "./chunk-JWPE2WC7-D6JYmIVq-D3orrZ_t.js";
import { b6 as i, c as a } from "./mermaid.core-CB3CC2wY-DOnOYvM5.js";
import "./transform-B2AI7qp--CpY1LtOq.js";
import { a as o, o as s } from "./cynefin-OW5HDTMX--IlWkCwH-CikONuxy.js";
// ../react/build/ebnfDiagram-PWID7BFC-DIbKr-JW.js
var c = s().RailroadEbnf.parser.LangiumParser, l = /* @__PURE__ */ a((e) => {
	let t = e.alternatives.map(u);
	return t.length === 1 ? t[0] : {
		type: "choice",
		alternatives: t
	};
}, "transformChoice"), u = /* @__PURE__ */ a((e) => {
	let t = e.elements.map(p);
	return t.length === 1 ? t[0] : {
		type: "sequence",
		elements: t
	};
}, "transformSequence"), d = /* @__PURE__ */ a((e) => {
	switch (e.$type) {
		case "EbnfTerminal": return {
			type: "terminal",
			value: e.value
		};
		case "EbnfNonTerminal": return {
			type: "nonterminal",
			name: e.name
		};
		case "EbnfSpecial": return {
			type: "special",
			text: e.text
		};
		case "EbnfGroup": return l(e.element);
		case "EbnfOptional": return {
			type: "optional",
			element: l(e.element)
		};
		case "EbnfRepetition": return {
			type: "repetition",
			element: l(e.element),
			min: 0,
			max: 1 / 0
		};
		default: throw Error(`Unsupported EBNF primary node: ${e.$type}`);
	}
}, "transformPrimary"), f = /* @__PURE__ */ a((e, t) => {
	switch (t.$type) {
		case "EbnfOptionalPostfix": return {
			type: "optional",
			element: e
		};
		case "EbnfZeroOrMorePostfix": return {
			type: "repetition",
			element: e,
			min: 0,
			max: 1 / 0
		};
		case "EbnfOneOrMorePostfix": return {
			type: "repetition",
			element: e,
			min: 1,
			max: 1 / 0
		};
		case "EbnfExceptionPostfix": return {
			type: "sequence",
			elements: [
				e,
				{
					type: "terminal",
					value: "-"
				},
				d(t.except)
			]
		};
		default: throw Error(`Unsupported EBNF postfix node: ${t.$type}`);
	}
}, "transformPostfix"), p = /* @__PURE__ */ a((e) => e.postfixes.reduce((e, t) => f(e, t), d(e.base)), "transformTerm"), m = /* @__PURE__ */ a((e) => ({
	name: e.name,
	definition: l(e.definition)
}), "transformRule"), h = /* @__PURE__ */ a((t) => {
	r(t, e), t.title && e.setTitle(t.title), t.rules.map((t) => e.addRule(m(t)));
}, "populateDb"), g = {
	parser: {
		parse: /* @__PURE__ */ a((t) => {
			e.clear(), i.debug("[EBNF Parser] Starting Langium parse");
			let n = c.parse(t);
			if (n.lexerErrors.length > 0 || n.parserErrors.length > 0) throw new o(n);
			let r = n.value;
			i.debug("[EBNF Parser] Parsed rules:", r.rules.length), h(r), i.debug("[EBNF Parser] Parse complete");
		}, "parse"),
		parser: { yy: e }
	},
	db: e,
	renderer: t,
	styles: n
};
export { g as diagram };

//# sourceMappingURL=ebnfDiagram-PWID7BFC-DIbKr-JW-C5Do_oaE.js.map