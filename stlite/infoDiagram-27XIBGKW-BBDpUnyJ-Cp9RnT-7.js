import { T as e, b6 as t, bx as n, c as r } from "./mermaid.core-CB3CC2wY-DOnOYvM5.js";
import { i } from "./cynefin-OW5HDTMX--IlWkCwH-CikONuxy.js";
// ../react/build/infoDiagram-27XIBGKW-BBDpUnyJ.js
var a = { parse: /* @__PURE__ */ r(async (e) => {
	let n = await i("info", e);
	t.debug(n);
}, "parse") }, o = { version: "11.17.2" }, s = {
	parser: a,
	db: { getVersion: /* @__PURE__ */ r(() => o.version, "getVersion") },
	renderer: { draw: /* @__PURE__ */ r((r, i, a) => {
		t.debug("rendering info diagram\n" + r);
		let o = n(i);
		e(o, 100, 400, !0), o.append("g").append("text").attr("x", 100).attr("y", 40).attr("class", "version").attr("font-size", 32).style("text-anchor", "middle").text(`v${a}`);
	}, "draw") }
};
export { s as diagram };

//# sourceMappingURL=infoDiagram-27XIBGKW-BBDpUnyJ-Cp9RnT-7.js.map