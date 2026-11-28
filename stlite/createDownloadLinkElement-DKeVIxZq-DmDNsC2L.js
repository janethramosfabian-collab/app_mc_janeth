import { Cr as e } from "./index-X0aOpt4L-Nc-1tq2q.js";
// ../react/build/createDownloadLinkElement-DKeVIxZq.js
var t = ({ enforceDownloadInNewTab: t, url: n, filename: r }) => {
	let i = document.createElement("a");
	i.setAttribute("href", n), t ? i.setAttribute("target", "_blank") : i.setAttribute("target", "_self");
	let a = e.DOWNLOAD_ASSETS_BASE_URL;
	return a && n.startsWith(a) && !window.navigator.userAgent.includes("Firefox") || i.setAttribute("download", r), i;
};
export { t };

//# sourceMappingURL=createDownloadLinkElement-DKeVIxZq-DmDNsC2L.js.map