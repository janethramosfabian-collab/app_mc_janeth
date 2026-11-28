import { n as e, r as t, t as n } from "./chunk-SVP7TREG-DUKf5EfC-Bal7Aeig.js";
import { t as r } from "./chunk-JWPE2WC7-D6JYmIVq-D3orrZ_t.js";
import { b6 as i, c as a } from "./mermaid.core-CB3CC2wY-DOnOYvM5.js";
import "./transform-B2AI7qp--CpY1LtOq.js";
import { a as o, r as s } from "./cynefin-OW5HDTMX--IlWkCwH-CikONuxy.js";
// ../react/build/railroadDiagram-O6MQD6OU-DcG2_hBE.js
var c = s().Railroad.parser.LangiumParser, l = /* @__PURE__ */ a((e) => {
	switch (e.$type) {
		case "RailroadTerminalExpr": return {
			type: "terminal",
			value: e.value
		};
		case "RailroadNonTerminalExpr": return {
			type: "nonterminal",
			name: e.name
		};
		case "RailroadSpecialExpr": return {
			type: "special",
			text: e.text
		};
		case "RailroadSequenceExpr": {
			let t = e.elements.map(l);
			return t.length === 1 ? t[0] : {
				type: "sequence",
				elements: t
			};
		}
		case "RailroadChoiceExpr": {
			let t = e.alternatives.map(l);
			return t.length === 1 ? t[0] : {
				type: "choice",
				alternatives: t
			};
		}
		case "RailroadOptionalExpr": return {
			type: "optional",
			element: l(e.element)
		};
		case "RailroadOneOrMoreExpr": return {
			type: "repetition",
			element: l(e.element),
			min: 1,
			max: 1 / 0
		};
		case "RailroadZeroOrMoreExpr": return {
			type: "repetition",
			element: l(e.element),
			min: 0,
			max: 1 / 0
		};
		default: throw Error(`Unsupported railroad expression: ${e.$type}`);
	}
}, "transformExpression"), u = /* @__PURE__ */ a((e) => ({
	name: e.name,
	definition: l(e.definition)
}), "transformRule"), d = /* @__PURE__ */ a((t) => {
	r(t, e), t.title && e.setTitle(t.title), t.rules.map((t) => e.addRule(u(t)));
}, "populateDb"), f = {
	parser: {
		parse: /* @__PURE__ */ a((t) => {
			e.clear(), i.debug("[Railroad Parser] Starting Langium parse");
			let n = c.parse(t);
			if (n.lexerErrors.length > 0 || n.parserErrors.length > 0) throw new o(n);
			let r = n.value;
			i.debug("[Railroad Parser] Parsed rules:", r.rules.length), d(r), i.debug("[Railroad Parser] Parse complete");
		}, "parse"),
		parser: { yy: e }
	},
	db: e,
	renderer: t,
	styles: n
};
export { f as diagram };

//# sourceMappingURL=railroadDiagram-O6MQD6OU-DcG2_hBE-7hYu90vU.js.map