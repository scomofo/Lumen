import { i as __toESM } from "../_runtime.mjs";
import { q as require_react, x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as useProgress } from "./router-CDibRvxy.mjs";
import { a as TopBar, c as lessons, i as OrganelleStation, t as Button } from "./organelle-station-BG30HjTu.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-B4I3ttxl.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	const passed = useProgress((state) => state.passed);
	const reset = useProgress((state) => state.reset);
	const [confirming, setConfirming] = (0, import_react.useState)(false);
	const firstOpen = lessons.find((lesson) => !passed[lesson.id]) ?? lessons[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopBar, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 px-4 pb-16 sm:px-8 lg:grid-cols-[minmax(0,1.4fr)_22rem] lg:items-start",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "min-w-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Field plate"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-2 font-display text-2xl text-ink",
						children: "The living cell"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-2xl text-muted",
						children: "Seven stations, from the size of a cell to the way it divides. Read a little, then work the model. Passes stay in this browser."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrganelleStation, { guided: false })
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "min-w-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-end justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-xl",
							children: "Stations"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/lesson/$id",
							params: { id: firstOpen.id },
							className: "inline-flex min-h-11 items-center text-sm text-accent",
							children: passed[firstOpen.id] ? "Review" : "Continue"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "mt-2",
						children: lessons.map((lesson) => {
							const done = Boolean(passed[lesson.id]);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "border-b border-line",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/lesson/$id",
									params: { id: lesson.id },
									className: "flex min-h-16 items-center gap-4 py-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "w-8 shrink-0 text-sm text-faint tabular-nums",
											children: lesson.n
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block font-medium text-ink",
												children: lesson.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block text-sm text-muted",
												children: lesson.kicker
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: done ? "text-sm text-accent" : "text-sm text-faint",
											children: done ? "Passed" : "Open"
										})
									]
								})
							}, lesson.id);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6",
						children: confirming ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								tone: "quiet",
								onClick: () => {
									reset();
									setConfirming(false);
								},
								children: "Confirm clear"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								tone: "quiet",
								onClick: () => setConfirming(false),
								children: "Keep"
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 text-sm text-faint",
							onClick: () => setConfirming(true),
							children: "Clear progress"
						})
					})
				]
			})]
		})]
	});
}
//#endregion
export { Home as component };
