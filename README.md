# free-sleep deploy

## Applying the deploy diff

The diff below contains the changes between the previous deploy branch contents
and the current deploy branch (sans this README.md and deploy.diff itself).

To apply it, copy and paste the block below into a terminal:

```sh
# Switch to dac user and change into repo root:
sudo su - dac
cd ~/

# Apply the diff
patch -p1 --dry-run <<'PATCH'
--- a/free-sleep/server/public/index.js
+++ b/free-sleep/server/public/index.js
@@ -1,4 +1,4 @@
-//#region \0rolldown/runtime.js
+// \0rolldown/runtime.js
 var __create = Object.create;
 var __defProp = Object.defineProperty;
 var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
@@ -13,7 +13,7 @@
         throw err = [e], e;
     }
 };
-var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod), cb = null), mod.exports);
+var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod, mod.exports), cb = null), mod.exports);
 var __exportAll = (all, no_symbols) => {
     let target = {};
     for (var name in all) __defProp(target, name, {
@@ -42,8 +42,7 @@
     if (typeof require !== "undefined") return require.apply(this, arguments);
     throw Error("Calling `require` for \"" + x + "\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.");
 });
-//#endregion
-//#region \0vite/modulepreload-polyfill.js
+// \0vite/modulepreload-polyfill.js
 (function polyfill() {
     const relList = document.createElement("link").relList;
     if (relList && relList.supports && relList.supports("modulepreload")) return;
@@ -73,8 +72,7 @@
         fetch(link.href, fetchOpts);
     }
 })();
-//#endregion
-//#region node_modules/react/cjs/react.production.js
+// node_modules/react/cjs/react.production.js
 /**
 * @license React
 * react.production.js
@@ -460,93 +458,12 @@
     };
     exports.version = "19.3.0";
 }));
-//#endregion
-//#region node_modules/react/index.js
+// node_modules/react/index.js
 var require_react = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     module.exports = require_react_production();
 }));
-//#endregion
-//#region \0vite/preload-helper.js
+// node_modules/react-router/dist/development/chunk-OB3PAWPO.mjs
 var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
-var scriptRel = "modulepreload";
-var assetsURL = function(dep) {
-    return "/" + dep;
-};
-var seen = {};
-var isCssPreloadUrl = function isCssPreloadUrl(url) {
-    return url.pathname.endsWith(".css");
-};
-var __vitePreload = function preload(baseModule, deps, importerUrl) {
-    let promise = Promise.resolve();
-    if (deps && deps.length > 0) {
-        let preloadedHrefs;
-        const cspNonceMeta = document.querySelector("meta[property=csp-nonce]");
-        const cspNonce = cspNonceMeta?.nonce || cspNonceMeta?.getAttribute("nonce");
-        function allSettled(promises) {
-            return Promise.all(promises.map((p) => Promise.resolve(p).then((value) => ({
-                status: "fulfilled",
-                value
-            }), (reason) => ({
-                status: "rejected",
-                reason
-            }))));
-        }
-        function importMetaResolve(specifier) {
-            if (import.meta.resolve) return new URL(import.meta.resolve(specifier));
-            return new URL(
-                specifier,
-                /** #__KEEP__ */
-                import.meta.url
-            );
-        }
-        promise = allSettled(deps.map((depString) => {
-            depString = assetsURL(depString, importerUrl);
-            const dep = importMetaResolve(depString);
-            if (dep.href in seen) return;
-            seen[dep.href] = true;
-            const isCss = isCssPreloadUrl(dep);
-            if (preloadedHrefs === void 0) {
-                preloadedHrefs = {
-                    all: /* @__PURE__ */ new Set(),
-                    styles: /* @__PURE__ */ new Set()
-                };
-                const links = document.getElementsByTagName("link");
-                for (let i = links.length - 1; i >= 0; i--) {
-                    const link = links[i];
-                    preloadedHrefs.all.add(link.href);
-                    if (link.rel === "stylesheet") preloadedHrefs.styles.add(link.href);
-                }
-            }
-            if ((isCss ? preloadedHrefs.styles : preloadedHrefs.all).has(dep.href)) return;
-            const link = document.createElement("link");
-            link.rel = isCss ? "stylesheet" : scriptRel;
-            if (!isCss) link.as = "script";
-            link.crossOrigin = "";
-            link.href = dep.href;
-            if (cspNonce) link.setAttribute("nonce", cspNonce);
-            document.head.appendChild(link);
-            if (isCss) return new Promise((res, rej) => {
-                link.addEventListener("load", res);
-                link.addEventListener("error", () => rej(/* @__PURE__ */ new Error(`Unable to preload CSS for ${dep}`)));
-            });
-        }).filter((p) => p !== void 0));
-    }
-    function handlePreloadError(err) {
-        const e = new Event("vite:preloadError", { cancelable: true });
-        e.payload = err;
-        window.dispatchEvent(e);
-        if (!e.defaultPrevented) throw err;
-    }
-    return promise.then((res) => {
-        for (const item of res || []) {
-            if (item.status !== "rejected") continue;
-            handlePreloadError(item.reason);
-        }
-        return baseModule().catch(handlePreloadError);
-    });
-};
-//#endregion
-//#region node_modules/react-router/dist/development/chunk-OB3PAWPO.mjs
 /**
 * react-router v7.18.4
 *
@@ -1777,11 +1694,11 @@
 async function loadRouteModule(route, routeModulesCache) {
     if (route.id in routeModulesCache) return routeModulesCache[route.id];
     try {
-        let routeModule = await __vitePreload(() => import(
+        let routeModule = await import(
             /* @vite-ignore */
             /* webpackIgnore: true */
             route.module
-), []);
+);
         routeModulesCache[route.id] = routeModule;
         return routeModule;
     } catch (error) {
@@ -2535,8 +2452,7 @@
     let nextPath = stripBasename(vtContext.nextLocation.pathname, basename) || vtContext.nextLocation.pathname;
     return matchPath(path.pathname, nextPath) != null || matchPath(path.pathname, currentPath) != null;
 }
-//#endregion
-//#region node_modules/react-dom/cjs/react-dom.production.js
+// node_modules/react-dom/cjs/react-dom.production.js
 /**
 * @license React
 * react-dom.production.js
@@ -2688,8 +2604,7 @@
     };
     exports.version = "19.3.0";
 }));
-//#endregion
-//#region node_modules/react-dom/index.js
+// node_modules/react-dom/index.js
 var require_react_dom = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     function checkDCE() {
         if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") return;
@@ -2702,8 +2617,7 @@
     checkDCE();
     module.exports = require_react_dom_production();
 }));
-//#endregion
-//#region node_modules/scheduler/cjs/scheduler.production.js
+// node_modules/scheduler/cjs/scheduler.production.js
 /**
 * @license React
 * scheduler.production.js
@@ -2957,13 +2871,11 @@
         };
     };
 }));
-//#endregion
-//#region node_modules/scheduler/index.js
+// node_modules/scheduler/index.js
 var require_scheduler = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     module.exports = require_scheduler_production();
 }));
-//#endregion
-//#region node_modules/react-dom/cjs/react-dom-client.production.js
+// node_modules/react-dom/cjs/react-dom-client.production.js
 /**
 * @license React
 * react-dom-client.production.js
@@ -13537,8 +13449,7 @@
         return new ReactDOMRoot(options);
     };
 }));
-//#endregion
-//#region node_modules/react-dom/client.js
+// node_modules/react-dom/client.js
 var require_client = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     function checkDCE() {
         if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") return;
@@ -13551,14 +13462,12 @@
     checkDCE();
     module.exports = require_react_dom_client_production();
 }));
-//#endregion
-//#region node_modules/@mui/material/colors/common.mjs
+// node_modules/@mui/material/colors/common.mjs
 var common = {
     black: "#000",
     white: "#fff"
 };
-//#endregion
-//#region node_modules/@mui/material/colors/red.mjs
+// node_modules/@mui/material/colors/red.mjs
 var red = {
     50: "#ffebee",
     100: "#ffcdd2",
@@ -13575,8 +13484,7 @@
     A400: "#ff1744",
     A700: "#d50000"
 };
-//#endregion
-//#region node_modules/@mui/material/colors/purple.mjs
+// node_modules/@mui/material/colors/purple.mjs
 var purple = {
     50: "#f3e5f5",
     100: "#e1bee7",
@@ -13593,8 +13501,7 @@
     A400: "#d500f9",
     A700: "#aa00ff"
 };
-//#endregion
-//#region node_modules/@mui/material/colors/blue.mjs
+// node_modules/@mui/material/colors/blue.mjs
 var blue = {
     50: "#e3f2fd",
     100: "#bbdefb",
@@ -13611,8 +13518,7 @@
     A400: "#2979ff",
     A700: "#2962ff"
 };
-//#endregion
-//#region node_modules/@mui/material/colors/lightBlue.mjs
+// node_modules/@mui/material/colors/lightBlue.mjs
 var lightBlue = {
     50: "#e1f5fe",
     100: "#b3e5fc",
@@ -13629,8 +13535,7 @@
     A400: "#00b0ff",
     A700: "#0091ea"
 };
-//#endregion
-//#region node_modules/@mui/material/colors/green.mjs
+// node_modules/@mui/material/colors/green.mjs
 var green = {
     50: "#e8f5e9",
     100: "#c8e6c9",
@@ -13647,8 +13552,7 @@
     A400: "#00e676",
     A700: "#00c853"
 };
-//#endregion
-//#region node_modules/@mui/material/colors/orange.mjs
+// node_modules/@mui/material/colors/orange.mjs
 var orange = {
     50: "#fff3e0",
     100: "#ffe0b2",
@@ -13665,8 +13569,7 @@
     A400: "#ff9100",
     A700: "#ff6d00"
 };
-//#endregion
-//#region node_modules/@mui/material/colors/grey.mjs
+// node_modules/@mui/material/colors/grey.mjs
 var grey = {
     50: "#fafafa",
     100: "#f5f5f5",
@@ -13683,8 +13586,7 @@
     A400: "#bdbdbd",
     A700: "#616161"
 };
-//#endregion
-//#region node_modules/@mui/utils/formatMuiErrorMessage/formatMuiErrorMessage.mjs
+// node_modules/@mui/utils/formatMuiErrorMessage/formatMuiErrorMessage.mjs
 /**
 * WARNING: Don't import this directly. It's imported by the code generated by
 * `@mui/interal-babel-plugin-minify-errors`. Make sure to always use string literals in `Error`
@@ -13700,11 +13602,9 @@
     args.forEach((arg) => url.searchParams.append("args[]", arg));
     return `Minified MUI error #${code}; visit ${url} for the full message.`;
 }
-//#endregion
-//#region node_modules/@mui/material/styles/identifier.mjs
+// node_modules/@mui/material/styles/identifier.mjs
 var identifier_default = "$$material";
-//#endregion
-//#region node_modules/@babel/runtime/helpers/esm/extends.js
+// node_modules/@babel/runtime/helpers/esm/extends.js
 function _extends() {
     return _extends = Object.assign ? Object.assign.bind() : function(n) {
         for (var e = 1; e < arguments.length; e++) {
@@ -13714,8 +13614,7 @@
         return n;
     }, _extends.apply(null, arguments);
 }
-//#endregion
-//#region node_modules/@emotion/sheet/dist/emotion-sheet.esm.js
+// node_modules/@emotion/sheet/dist/emotion-sheet.esm.js
 function sheetForTag(tag) {
     if (tag.sheet) return tag.sheet;
     /* istanbul ignore next */
@@ -13777,8 +13676,7 @@
     };
     return StyleSheet;
 }();
-//#endregion
-//#region node_modules/stylis/src/Enum.js
+// node_modules/stylis/src/Enum.js
 var MS = "-ms-";
 var MOZ = "-moz-";
 var WEBKIT = "-webkit-";
@@ -13788,8 +13686,7 @@
 var IMPORT = "@import";
 var KEYFRAMES = "@keyframes";
 var LAYER = "@layer";
-//#endregion
-//#region node_modules/stylis/src/Utility.js
+// node_modules/stylis/src/Utility.js
 /**
 * @param {number}
 * @return {number}
@@ -13892,8 +13789,7 @@
 function combine(array, callback) {
     return array.map(callback).join("");
 }
-//#endregion
-//#region node_modules/stylis/src/Tokenizer.js
+// node_modules/stylis/src/Tokenizer.js
 var line = 1;
 var column = 1;
 var length = 0;
@@ -14079,8 +13975,7 @@
     while (!token$1(peek())) next();
     return slice$1(index, position);
 }
-//#endregion
-//#region node_modules/stylis/src/Parser.js
+// node_modules/stylis/src/Parser.js
 /**
 * @param {string} value
 * @return {object[]}
@@ -14233,8 +14128,7 @@
 function declaration(value, root, parent, length) {
     return node(value, root, parent, DECLARATION, substr(value, 0, length), substr(value, length + 1, -1), length);
 }
-//#endregion
-//#region node_modules/stylis/src/Serializer.js
+// node_modules/stylis/src/Serializer.js
 /**
 * @param {object[]} children
 * @param {function} callback
@@ -14264,8 +14158,7 @@
     }
     return strlen(children = serialize(element.children, callback)) ? element.return = element.value + "{" + children + "}" : "";
 }
-//#endregion
-//#region node_modules/stylis/src/Middleware.js
+// node_modules/stylis/src/Middleware.js
 /**
 * @param {function[]} collection
 * @return {function}
@@ -14289,8 +14182,7 @@
         }
     };
 }
-//#endregion
-//#region node_modules/@emotion/memoize/dist/emotion-memoize.esm.js
+// node_modules/@emotion/memoize/dist/emotion-memoize.esm.js
 function memoize(fn) {
     var cache = Object.create(null);
     return function(arg) {
@@ -14298,8 +14190,7 @@
         return cache[arg];
     };
 }
-//#endregion
-//#region node_modules/@emotion/cache/dist/emotion-cache.browser.esm.js
+// node_modules/@emotion/cache/dist/emotion-cache.browser.esm.js
 var identifierWithPointTracking = function identifierWithPointTracking(begin, points, index) {
     var previous = 0;
     var character = 0;
@@ -14525,8 +14416,7 @@
     cache.sheet.hydrate(nodesToHydrate);
     return cache;
 };
-//#endregion
-//#region node_modules/hoist-non-react-statics/node_modules/react-is/cjs/react-is.production.min.js
+// node_modules/hoist-non-react-statics/node_modules/react-is/cjs/react-is.production.min.js
 /** @license React v16.13.1
 * react-is.production.min.js
 *
@@ -14637,13 +14527,11 @@
     };
     exports.typeOf = z;
 }));
-//#endregion
-//#region node_modules/hoist-non-react-statics/node_modules/react-is/index.js
+// node_modules/hoist-non-react-statics/node_modules/react-is/index.js
 var require_react_is$1 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     module.exports = require_react_is_production_min();
 }));
-//#endregion
-//#region node_modules/hoist-non-react-statics/dist/hoist-non-react-statics.cjs.js
+// node_modules/hoist-non-react-statics/dist/hoist-non-react-statics.cjs.js
 var require_hoist_non_react_statics_cjs = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var reactIs = require_react_is$1();
     /**
@@ -14724,8 +14612,7 @@
     }
     module.exports = hoistNonReactStatics;
 }));
-//#endregion
-//#region node_modules/@emotion/utils/dist/emotion-utils.browser.esm.js
+// node_modules/@emotion/utils/dist/emotion-utils.browser.esm.js
 function getRegisteredStyles(registered, registeredStyles, classNames) {
     var rawClassName = "";
     classNames.split(" ").forEach(function(className) {
@@ -14749,8 +14636,7 @@
         } while (current !== void 0);
     }
 };
-//#endregion
-//#region node_modules/@emotion/hash/dist/emotion-hash.esm.js
+// node_modules/@emotion/hash/dist/emotion-hash.esm.js
 function murmur2(str) {
     var h = 0;
     var k, i = 0, len = str.length;
@@ -14771,8 +14657,7 @@
     h = (h & 65535) * 1540483477 + ((h >>> 16) * 59797 << 16);
     return ((h ^ h >>> 15) >>> 0).toString(36);
 }
-//#endregion
-//#region node_modules/@emotion/unitless/dist/emotion-unitless.esm.js
+// node_modules/@emotion/unitless/dist/emotion-unitless.esm.js
 var unitlessKeys = {
     animationIterationCount: 1,
     aspectRatio: 1,
@@ -14822,8 +14707,7 @@
     strokeOpacity: 1,
     strokeWidth: 1
 };
-//#endregion
-//#region node_modules/@emotion/serialize/dist/emotion-serialize.esm.js
+// node_modules/@emotion/serialize/dist/emotion-serialize.esm.js
 var isDevelopment$2 = false;
 var hyphenateRegex = /[A-Z]|^ms/g;
 var animationRegex = /_EMO_([^_]+?)_([^]*?)_EMO_/g;
@@ -14947,8 +14831,7 @@
         next: cursor
     };
 }
-//#endregion
-//#region node_modules/@emotion/use-insertion-effect-with-fallbacks/dist/emotion-use-insertion-effect-with-fallbacks.browser.esm.js
+// node_modules/@emotion/use-insertion-effect-with-fallbacks/dist/emotion-use-insertion-effect-with-fallbacks.browser.esm.js
 var syncFallback = function syncFallback(create) {
     return create();
 };
@@ -15071,14 +14954,12 @@
         }
     };
 }
-//#endregion
-//#region node_modules/@emotion/is-prop-valid/dist/emotion-is-prop-valid.esm.js
+// node_modules/@emotion/is-prop-valid/dist/emotion-is-prop-valid.esm.js
 var reactPropsRegex = /^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|popover|popoverTarget|popoverTargetAction|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/;
 var isPropValid = /* #__PURE__ */ memoize(function(prop) {
     return reactPropsRegex.test(prop) || prop.charCodeAt(0) === 111 && prop.charCodeAt(1) === 110 && prop.charCodeAt(2) < 91;
 });
-//#endregion
-//#region node_modules/@emotion/styled/base/dist/emotion-styled-base.browser.esm.js
+// node_modules/@emotion/styled/base/dist/emotion-styled-base.browser.esm.js
 var isDevelopment = false;
 var testOmitPropsOnStringTag = isPropValid;
 var testOmitPropsOnComponent = function testOmitPropsOnComponent(key) {
@@ -15175,8 +15056,7 @@
         return Styled;
     };
 };
-//#endregion
-//#region node_modules/@emotion/styled/dist/emotion-styled.browser.esm.js
+// node_modules/@emotion/styled/dist/emotion-styled.browser.esm.js
 var tags = [
     "a",
     "abbr",
@@ -15317,8 +15197,7 @@
 tags.forEach(function(tagName) {
     styled$3[tagName] = styled$3(tagName);
 });
-//#endregion
-//#region node_modules/react/cjs/react-jsx-runtime.production.js
+// node_modules/react/cjs/react-jsx-runtime.production.js
 /**
 * @license React
 * react-jsx-runtime.production.js
@@ -15352,8 +15231,7 @@
     exports.jsx = jsxProd;
     exports.jsxs = jsxProd;
 }));
-//#endregion
-//#region node_modules/@mui/styled-engine/GlobalStyles/GlobalStyles.mjs
+// node_modules/@mui/styled-engine/GlobalStyles/GlobalStyles.mjs
 var import_jsx_runtime = (/* @__PURE__ */ __commonJSMin(((exports, module) => {
     module.exports = require_react_jsx_runtime_production();
 })))();
@@ -15364,8 +15242,7 @@
     const { styles, defaultTheme = {} } = props;
     return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Global, { styles: typeof styles === "function" ? (themeInput) => styles(isEmpty$2(themeInput) ? defaultTheme : themeInput) : styles });
 }
-//#endregion
-//#region node_modules/@mui/styled-engine/index.mjs
+// node_modules/@mui/styled-engine/index.mjs
 /**
 * @mui/styled-engine v9.4.0
 *
@@ -15392,8 +15269,7 @@
 * @typeparam ComponentProps  Props which will be included when withComponent is called
 * @typeparam SpecificComponentProps  Props which will *not* be included when withComponent is called
 */
-//#endregion
-//#region node_modules/react-is/cjs/react-is.production.js
+// node_modules/react-is/cjs/react-is.production.js
 /**
 * @license React
 * react-is.production.js
@@ -15420,8 +15296,7 @@
         return "string" === typeof type || "function" === typeof type || type === REACT_FRAGMENT_TYPE || type === REACT_PROFILER_TYPE || type === REACT_STRICT_MODE_TYPE || type === REACT_SUSPENSE_TYPE || type === REACT_SUSPENSE_LIST_TYPE || type === REACT_VIEW_TRANSITION_TYPE || "object" === typeof type && null !== type && (type.$$typeof === REACT_LAZY_TYPE || type.$$typeof === REACT_MEMO_TYPE || type.$$typeof === REACT_CONTEXT_TYPE || type.$$typeof === REACT_CONSUMER_TYPE || type.$$typeof === REACT_FORWARD_REF_TYPE || type.$$typeof === REACT_CLIENT_REFERENCE || void 0 !== type.getModuleId) ? !0 : !1;
     };
 }));
-//#endregion
-//#region node_modules/@mui/utils/deepmerge/deepmerge.mjs
+// node_modules/@mui/utils/deepmerge/deepmerge.mjs
 var import_react_is = (/* @__PURE__ */ __commonJSMin(((exports, module) => {
     module.exports = require_react_is_production();
 })))();
@@ -15466,8 +15341,7 @@
     });
     return output;
 }
-//#endregion
-//#region node_modules/@mui/system/createBreakpoints/createBreakpoints.mjs
+// node_modules/@mui/system/createBreakpoints/createBreakpoints.mjs
 var sortBreakpointsValues = (values) => {
     const breakpointsAsArray = Object.keys(values).map((key) => ({
         key,
@@ -15526,8 +15400,7 @@
         ...other
     };
 }
-//#endregion
-//#region node_modules/@mui/system/cssContainerQueries/cssContainerQueries.mjs
+// node_modules/@mui/system/cssContainerQueries/cssContainerQueries.mjs
 var MIN_WIDTH_PATTERN = /min-width:\s*([0-9.]+)/;
 /**
 * WARN: Mutably updates the `css` object.
@@ -15590,18 +15463,15 @@
         containerQueries
     };
 }
-//#endregion
-//#region node_modules/@mui/system/createTheme/shape.mjs
+// node_modules/@mui/system/createTheme/shape.mjs
 var shape = { borderRadius: 4 };
-//#endregion
-//#region node_modules/@mui/utils/isObjectEmpty/isObjectEmpty.mjs
+// node_modules/@mui/utils/isObjectEmpty/isObjectEmpty.mjs
 function isObjectEmpty$3(object) {
     if (object == null) return true;
     for (const _ in object) return false;
     return true;
 }
-//#endregion
-//#region node_modules/@mui/utils/fastDeepAssign/fastDeepAssign.mjs
+// node_modules/@mui/utils/fastDeepAssign/fastDeepAssign.mjs
 /**
 * Assigns props from one object to another. Focused on performance, only normal objects with no
 * prototype are supported.
@@ -15655,8 +15525,7 @@
     }
     return target;
 }
-//#endregion
-//#region node_modules/@mui/system/breakpoints/breakpoints.mjs
+// node_modules/@mui/system/breakpoints/breakpoints.mjs
 var EMPTY_THEME$3 = {};
 /** @internal */
 var values$1 = {
@@ -15732,14 +15601,12 @@
     }
     return false;
 }
-//#endregion
-//#region node_modules/@mui/utils/capitalize/capitalize.mjs
+// node_modules/@mui/utils/capitalize/capitalize.mjs
 function capitalize$1(string) {
     if (typeof string !== "string") throw new Error(formatMuiErrorMessage(7));
     return string.charAt(0).toUpperCase() + string.slice(1);
 }
-//#endregion
-//#region node_modules/@mui/system/style/style.mjs
+// node_modules/@mui/system/style/style.mjs
 /**
 * HACK: The `alternateProp` logic is there because our theme looks like this:
 * {
@@ -15814,8 +15681,7 @@
     fn.filterProps = [prop];
     return fn;
 }
-//#endregion
-//#region node_modules/@mui/system/spacing/spacing.mjs
+// node_modules/@mui/system/spacing/spacing.mjs
 var EMPTY_THEME$2 = { internal_cache: {} };
 var properties = {
     m: "margin",
@@ -15953,8 +15819,7 @@
 }
 spacingFn.propTypes = {};
 spacingFn.filterProps = spacingKeys;
-//#endregion
-//#region node_modules/@mui/system/createTheme/createSpacing.mjs
+// node_modules/@mui/system/createTheme/createSpacing.mjs
 function createSpacing(spacingInput = 8, transform = createUnarySpacing({ spacing: spacingInput })) {
     if (spacingInput.mui) return spacingInput;
     const spacing = (...argsInput) => {
@@ -15966,8 +15831,7 @@
     spacing.mui = true;
     return spacing;
 }
-//#endregion
-//#region node_modules/@mui/system/compose/compose.mjs
+// node_modules/@mui/system/compose/compose.mjs
 function compose(...styles) {
     const handlers = styles.reduce((acc, style) => {
         style.filterProps.forEach((prop) => {
@@ -15984,8 +15848,7 @@
     fn.filterProps = styles.reduce((acc, style) => acc.concat(style.filterProps), []);
     return fn;
 }
-//#endregion
-//#region node_modules/@mui/system/borders/borders.mjs
+// node_modules/@mui/system/borders/borders.mjs
 /** @internal */
 function borderTransform(value) {
     if (typeof value !== "number") return value;
@@ -16021,8 +15884,7 @@
 borderRadius.propTypes = {};
 borderRadius.filterProps = ["borderRadius"];
 compose(border, borderTop, borderRight, borderBottom, borderLeft, borderColor, borderTopColor, borderRightColor, borderBottomColor, borderLeftColor, borderRadius, outline, outlineColor);
-//#endregion
-//#region node_modules/@mui/system/cssGrid/cssGrid.mjs
+// node_modules/@mui/system/cssGrid/cssGrid.mjs
 var gap = (props) => {
     if (props.gap !== void 0 && props.gap !== null) {
         const transformer = createUnaryUnit(props.theme, "spacing", 8, "gap");
@@ -16054,8 +15916,7 @@
 rowGap.propTypes = {};
 rowGap.filterProps = ["rowGap"];
 compose(gap, columnGap, rowGap, style$1({ prop: "gridColumn" }), style$1({ prop: "gridRow" }), style$1({ prop: "gridAutoFlow" }), style$1({ prop: "gridAutoColumns" }), style$1({ prop: "gridAutoRows" }), style$1({ prop: "gridTemplateColumns" }), style$1({ prop: "gridTemplateRows" }), style$1({ prop: "gridTemplateAreas" }), style$1({ prop: "gridArea" }));
-//#endregion
-//#region node_modules/@mui/system/palette/palette.mjs
+// node_modules/@mui/system/palette/palette.mjs
 /** @internal */
 function paletteTransform(value, userValue) {
     if (userValue === "grey") return userValue;
@@ -16075,8 +15936,7 @@
     themeKey: "palette",
     transform: paletteTransform
 }));
-//#endregion
-//#region node_modules/@mui/system/sizing/sizing.mjs
+// node_modules/@mui/system/sizing/sizing.mjs
 var breakpointsValues = values$1;
 /** @internal */
 function sizingTransform(value) {
@@ -16126,8 +15986,7 @@
     transform: sizingTransform
 });
 compose(width, maxWidth, minWidth, height, maxHeight, minHeight, style$1({ prop: "boxSizing" }));
-//#endregion
-//#region node_modules/@mui/system/styleFunctionSx/defaultSxConfig.mjs
+// node_modules/@mui/system/styleFunctionSx/defaultSxConfig.mjs
 var defaultSxConfig = {
     border: {
         themeKey: "borders",
@@ -16278,8 +16137,7 @@
         themeKey: "typography"
     }
 };
-//#endregion
-//#region node_modules/@mui/system/styleFunctionSx/styleFunctionSx.mjs
+// node_modules/@mui/system/styleFunctionSx/styleFunctionSx.mjs
 var EMPTY_THEME$1 = {};
 function unstable_createStyleFunctionSx() {
     function styleFunctionSx(props) {
@@ -16360,8 +16218,7 @@
 function callIfFn(maybeFn, arg) {
     return typeof maybeFn === "function" ? maybeFn(arg) : maybeFn;
 }
-//#endregion
-//#region node_modules/@mui/system/createTheme/applyStyles.mjs
+// node_modules/@mui/system/createTheme/applyStyles.mjs
 /**
 * A universal utility to style components with multiple color modes. Always use it from the theme object.
 * It works with:
@@ -16436,8 +16293,7 @@
     if (theme.palette.mode === key) return styles;
     return {};
 }
-//#endregion
-//#region node_modules/@mui/system/createTheme/createTheme.mjs
+// node_modules/@mui/system/createTheme/createTheme.mjs
 function createTheme$1(options = {}, ...args) {
     const { breakpoints: breakpointsInput = {}, palette: paletteInput = {}, spacing: spacingInput, shape: shapeInput = {}, ...other } = options;
     const breakpoints = createBreakpoints(breakpointsInput);
@@ -16472,8 +16328,7 @@
     muiTheme.internal_cache = {};
     return muiTheme;
 }
-//#endregion
-//#region node_modules/@mui/system/useThemeWithoutDefault/useThemeWithoutDefault.mjs
+// node_modules/@mui/system/useThemeWithoutDefault/useThemeWithoutDefault.mjs
 function isObjectEmpty$2(obj) {
     return Object.keys(obj).length === 0;
 }
@@ -16481,14 +16336,12 @@
     const contextTheme = import_react.useContext(ThemeContext$1);
     return !contextTheme || isObjectEmpty$2(contextTheme) ? defaultTheme : contextTheme;
 }
-//#endregion
-//#region node_modules/@mui/system/useTheme/useTheme.mjs
+// node_modules/@mui/system/useTheme/useTheme.mjs
 var systemDefaultTheme$1 = createTheme$1();
 function useTheme$2(defaultTheme = systemDefaultTheme$1) {
     return useThemeWithoutDefault(defaultTheme);
 }
-//#endregion
-//#region node_modules/@mui/system/GlobalStyles/GlobalStyles.mjs
+// node_modules/@mui/system/GlobalStyles/GlobalStyles.mjs
 function wrapGlobalLayer(styles) {
     const serialized = internal_serializeStyles(styles);
     if (styles !== serialized && serialized.styles) {
@@ -16510,8 +16363,7 @@
     }
     return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(GlobalStyles$3, { styles: globalStyles });
 }
-//#endregion
-//#region node_modules/@mui/utils/ClassNameGenerator/ClassNameGenerator.mjs
+// node_modules/@mui/utils/ClassNameGenerator/ClassNameGenerator.mjs
 var defaultGenerator = (componentName) => componentName;
 var createClassNameGenerator = () => {
     let generate = defaultGenerator;
@@ -16528,8 +16380,7 @@
     };
 };
 var ClassNameGenerator = createClassNameGenerator();
-//#endregion
-//#region node_modules/clsx/dist/clsx.mjs
+// node_modules/clsx/dist/clsx.mjs
 function r(e) {
     var t, f, n = "";
     if ("string" == typeof e || "number" == typeof e) n += e;
@@ -16543,8 +16394,7 @@
     for (var e, t, f = 0, n = "", o = arguments.length; f < o; f++) (e = arguments[f]) && (t = r(e)) && (n && (n += " "), n += t);
     return n;
 }
-//#endregion
-//#region node_modules/@mui/system/createBox/createBox.mjs
+// node_modules/@mui/system/createBox/createBox.mjs
 function createBox(options = {}) {
     const { themeId, defaultTheme, defaultClassName = "MuiBox-root", generateClassName } = options;
     const BoxRoot = styled$2("div", { shouldForwardProp: (prop) => prop !== "theme" && prop !== "sx" && prop !== "as" })(styleFunctionSx_default);
@@ -16560,8 +16410,7 @@
         });
     });
 }
-//#endregion
-//#region node_modules/@mui/utils/generateUtilityClass/generateUtilityClass.mjs
+// node_modules/@mui/utils/generateUtilityClass/generateUtilityClass.mjs
 var globalStateClasses = {
     active: "active",
     checked: "checked",
@@ -16580,8 +16429,7 @@
     const globalStateClass = globalStateClasses[slot];
     return globalStateClass ? `${globalStatePrefix}-${globalStateClass}` : `${ClassNameGenerator.generate(componentName)}-${slot}`;
 }
-//#endregion
-//#region node_modules/@mui/utils/generateUtilityClasses/generateUtilityClasses.mjs
+// node_modules/@mui/utils/generateUtilityClasses/generateUtilityClasses.mjs
 function generateUtilityClasses(componentName, slots, globalStatePrefix = "Mui") {
     const result = {};
     slots.forEach((slot) => {
@@ -16589,8 +16437,7 @@
     });
     return result;
 }
-//#endregion
-//#region node_modules/@mui/system/preprocessStyles.mjs
+// node_modules/@mui/system/preprocessStyles.mjs
 function preprocessStyles(input) {
     const { variants, ...style } = input;
     const result = {
@@ -16604,8 +16451,7 @@
     });
     return result;
 }
-//#endregion
-//#region node_modules/@mui/system/createStyled/createStyled.mjs
+// node_modules/@mui/system/createStyled/createStyled.mjs
 var systemDefaultTheme = createTheme$1();
 function shouldForwardProp(prop) {
     return prop !== "ownerState" && prop !== "theme" && prop !== "sx" && prop !== "as";
@@ -16749,11 +16595,9 @@
     if (!string) return string;
     return string.charAt(0).toLowerCase() + string.slice(1);
 }
-//#endregion
-//#region node_modules/@mui/system/styled/styled.mjs
+// node_modules/@mui/system/styled/styled.mjs
 var styled$1 = createStyled();
-//#endregion
-//#region node_modules/@mui/utils/resolveProps/resolveProps.mjs
+// node_modules/@mui/utils/resolveProps/resolveProps.mjs
 /**
 * Add keys, values of `defaultProps` that does not exist in `props`
 * @param defaultProps
@@ -16795,15 +16639,13 @@
     }
     return output;
 }
-//#endregion
-//#region node_modules/@mui/system/useThemeProps/getThemeProps.mjs
+// node_modules/@mui/system/useThemeProps/getThemeProps.mjs
 function getThemeProps$1(params) {
     const { theme, name, props } = params;
     if (!theme || !theme.components || !theme.components[name] || !theme.components[name].defaultProps) return props;
     return resolveProps(theme.components[name].defaultProps, props);
 }
-//#endregion
-//#region node_modules/@mui/system/useThemeProps/useThemeProps.mjs
+// node_modules/@mui/system/useThemeProps/useThemeProps.mjs
 function useThemeProps$1(params) {
     const { props, name, defaultTheme, themeId } = params;
     let theme = useTheme$2(defaultTheme);
@@ -16814,8 +16656,7 @@
         props
     });
 }
-//#endregion
-//#region node_modules/@mui/utils/useEnhancedEffect/useEnhancedEffect.mjs
+// node_modules/@mui/utils/useEnhancedEffect/useEnhancedEffect.mjs
 /**
 * A version of `React.useLayoutEffect` that does not show a warning when server-side rendering.
 * This is useful for effects that are only needed for client-side rendering but not for SSR.
@@ -16824,8 +16665,7 @@
 * and confirm it doesn't apply to your use-case.
 */
 var useEnhancedEffect = typeof window !== "undefined" ? import_react.useLayoutEffect : import_react.useEffect;
-//#endregion
-//#region node_modules/@mui/system/useMediaQuery/useMediaQuery.mjs
+// node_modules/@mui/system/useMediaQuery/useMediaQuery.mjs
 function useMediaQueryOld(query, defaultMatches, matchMedia, ssrMatchMedia, noSsr) {
     const [match, setMatch] = import_react.useState(() => {
         if (noSsr && matchMedia) return matchMedia(query).matches;
@@ -16907,13 +16747,11 @@
     };
 }
 unstable_createUseMediaQuery();
-//#endregion
-//#region node_modules/@mui/utils/clamp/clamp.mjs
+// node_modules/@mui/utils/clamp/clamp.mjs
 function clamp(val, min = Number.MIN_SAFE_INTEGER, max = Number.MAX_SAFE_INTEGER) {
     return Math.max(min, Math.min(val, max));
 }
-//#endregion
-//#region node_modules/@mui/system/colorManipulator/colorManipulator.mjs
+// node_modules/@mui/system/colorManipulator/colorManipulator.mjs
 /**
 * Returns a number whose value is limited to the given range.
 * @param {number} value The value to be clamped
@@ -17152,17 +16990,14 @@
         return color;
     }
 }
-//#endregion
-//#region node_modules/@mui/private-theming/useTheme/ThemeContext.mjs
+// node_modules/@mui/private-theming/useTheme/ThemeContext.mjs
 var ThemeContext = /*#__PURE__*/ import_react.createContext(null);
-//#endregion
-//#region node_modules/@mui/private-theming/useTheme/useTheme.mjs
+// node_modules/@mui/private-theming/useTheme/useTheme.mjs
 function useTheme$1() {
     return import_react.useContext(ThemeContext);
 }
 var nested_default = typeof Symbol === "function" && Symbol.for ? Symbol.for("mui.nested") : "__THEME_NESTED__";
-//#endregion
-//#region node_modules/@mui/private-theming/ThemeProvider/ThemeProvider.mjs
+// node_modules/@mui/private-theming/ThemeProvider/ThemeProvider.mjs
 function mergeOuterLocalTheme(outerTheme, localTheme) {
     if (typeof localTheme === "function") return localTheme(outerTheme);
     return {
@@ -17188,8 +17023,7 @@
         children
     });
 }
-//#endregion
-//#region node_modules/@mui/system/RtlProvider/index.mjs
+// node_modules/@mui/system/RtlProvider/index.mjs
 var RtlContext = /*#__PURE__*/ import_react.createContext();
 function RtlProvider({ value, ...props }) {
     return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(RtlContext.Provider, {
@@ -17200,8 +17034,7 @@
 var useRtl = () => {
     return import_react.useContext(RtlContext) ?? false;
 };
-//#endregion
-//#region node_modules/@mui/system/DefaultPropsProvider/DefaultPropsProvider.mjs
+// node_modules/@mui/system/DefaultPropsProvider/DefaultPropsProvider.mjs
 var PropsContext = /*#__PURE__*/ import_react.createContext(void 0);
 function DefaultPropsProvider({ value, children }) {
     return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(PropsContext.Provider, {
@@ -17224,8 +17057,7 @@
         theme: { components: import_react.useContext(PropsContext) }
     });
 }
-//#endregion
-//#region node_modules/@mui/utils/useId/useId.mjs
+// node_modules/@mui/utils/useId/useId.mjs
 var globalId$1 = 0;
 function useGlobalId(idOverride) {
     const [defaultId, setDefaultId] = import_react.useState(idOverride);
@@ -17252,8 +17084,7 @@
     }
     return useGlobalId(idOverride);
 }
-//#endregion
-//#region node_modules/@mui/system/ThemeProvider/useLayerOrder.mjs
+// node_modules/@mui/system/ThemeProvider/useLayerOrder.mjs
 /**
 * This hook returns a `GlobalStyles` component that sets the CSS layer order (for server-side rendering).
 * Then on client-side, it injects the CSS layer order into the document head to ensure that the layer order is always present first before other Emotion styles.
@@ -17281,8 +17112,7 @@
     if (!layerOrder) return null;
     return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(GlobalStyles$2, { styles: layerOrder });
 }
-//#endregion
-//#region node_modules/@mui/system/ThemeProvider/ThemeProvider.mjs
+// node_modules/@mui/system/ThemeProvider/ThemeProvider.mjs
 var EMPTY_THEME = {};
 function useThemeScoping(themeId, upperTheme, localTheme, isPrivate = false) {
     return import_react.useMemo(() => {
@@ -17339,8 +17169,7 @@
         })
     });
 }
-//#endregion
-//#region node_modules/@mui/system/memoTheme.mjs
+// node_modules/@mui/system/memoTheme.mjs
 var arg = { theme: void 0 };
 /**
 * Memoize style function on theme.
@@ -17360,8 +17189,7 @@
         return value;
     };
 }
-//#endregion
-//#region node_modules/@mui/system/InitColorSchemeScript/InitColorSchemeScript.mjs
+// node_modules/@mui/system/InitColorSchemeScript/InitColorSchemeScript.mjs
 var DEFAULT_MODE_STORAGE_KEY = "mode";
 var DEFAULT_COLOR_SCHEME_STORAGE_KEY = "color-scheme";
 var DEFAULT_ATTRIBUTE = "data-color-scheme";
@@ -17415,8 +17243,7 @@
 } catch(e){}})();` }
     }, "mui-color-scheme-init");
 }
-//#endregion
-//#region node_modules/@mui/system/cssVars/localStorageManager.mjs
+// node_modules/@mui/system/cssVars/localStorageManager.mjs
 function noop$8() {}
 var localStorageManager = ({ key, storageWindow }) => {
     if (!storageWindow && typeof window !== "undefined") storageWindow = window;
@@ -17448,8 +17275,7 @@
         }
     };
 };
-//#endregion
-//#region node_modules/@mui/system/cssVars/useCurrentColorScheme.mjs
+// node_modules/@mui/system/cssVars/useCurrentColorScheme.mjs
 function noop$7() {}
 function getSystemMode(mode) {
     if (typeof window !== "undefined" && typeof window.matchMedia === "function" && mode === "system") {
@@ -17639,8 +17465,7 @@
         setColorScheme
     };
 }
-//#endregion
-//#region node_modules/@mui/system/cssVars/createCssVarsProvider.mjs
+// node_modules/@mui/system/cssVars/createCssVarsProvider.mjs
 var DISABLE_CSS_TRANSITION = "*{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}";
 function createCssVarsProvider(options) {
     const { themeId, theme: defaultTheme = {}, modeStorageKey: defaultModeStorageKey = DEFAULT_MODE_STORAGE_KEY, colorSchemeStorageKey: defaultColorSchemeStorageKey = DEFAULT_COLOR_SCHEME_STORAGE_KEY, disableTransitionOnChange: designSystemTransitionOnChange = false, defaultColorScheme, resolveTheme } = options;
@@ -17823,8 +17648,7 @@
         getInitColorSchemeScript
     };
 }
-//#endregion
-//#region node_modules/@mui/system/cssVars/createGetCssVar.mjs
+// node_modules/@mui/system/cssVars/createGetCssVar.mjs
 /**
 * The benefit of this function is to help developers get CSS var from theme without specifying the whole variable
 * and they does not need to remember the prefix (defined once).
@@ -17841,8 +17665,7 @@
     };
     return getCssVar;
 }
-//#endregion
-//#region node_modules/@mui/system/cssVars/cssVarsParser.mjs
+// node_modules/@mui/system/cssVars/cssVarsParser.mjs
 var prototypePollutingKeys = /* @__PURE__ */ new Set([
     "__proto__",
     "constructor",
@@ -17960,8 +17783,7 @@
         varsWithDefaults
     };
 }
-//#endregion
-//#region node_modules/@mui/system/cssVars/prepareCssVars.mjs
+// node_modules/@mui/system/cssVars/prepareCssVars.mjs
 function prepareCssVars(theme, parserConfig = {}) {
     const { getSelector = defaultGetSelector, disableCssColorScheme, colorSchemeSelector: selector, enableContrastVars } = parserConfig;
     const { colorSchemes = {}, components, defaultColorScheme = "light", ...otherTheme } = theme;
@@ -18047,8 +17869,7 @@
         generateStyleSheets
     };
 }
-//#endregion
-//#region node_modules/@mui/system/cssVars/getColorSchemeSelector.mjs
+// node_modules/@mui/system/cssVars/getColorSchemeSelector.mjs
 function createGetColorSchemeSelector(selector) {
     return function getColorSchemeSelector(colorScheme) {
         if (selector === "media") return `@media (prefers-color-scheme: ${colorScheme})`;
@@ -18061,8 +17882,7 @@
         return "&";
     };
 }
-//#endregion
-//#region node_modules/@mui/utils/composeClasses/composeClasses.mjs
+// node_modules/@mui/utils/composeClasses/composeClasses.mjs
 /**
 * Compose classes from multiple sources.
 *
@@ -18109,8 +17929,7 @@
     }
     return output;
 }
-//#endregion
-//#region node_modules/@mui/system/Container/createContainer.mjs
+// node_modules/@mui/system/Container/createContainer.mjs
 var defaultTheme$2 = createTheme$1();
 var defaultCreateStyledComponent = styled$1("div", {
     name: "MuiContainer",
@@ -18186,13 +18005,11 @@
         });
     });
 }
-//#endregion
-//#region node_modules/@mui/utils/isMuiElement/isMuiElement.mjs
+// node_modules/@mui/utils/isMuiElement/isMuiElement.mjs
 function isMuiElement(element, muiNames) {
     return /*#__PURE__*/ import_react.isValidElement(element) && muiNames.indexOf(element.type.muiName ?? element.type?._payload?.value?.muiName) !== -1;
 }
-//#endregion
-//#region node_modules/@mui/material/styles/createPalette.mjs
+// node_modules/@mui/material/styles/createPalette.mjs
 function getLight() {
     return {
         text: {
@@ -18411,8 +18228,7 @@
         ...modeHydrated
     }, other);
 }
-//#endregion
-//#region node_modules/@mui/material/styles/focusVisible.mjs
+// node_modules/@mui/material/styles/focusVisible.mjs
 var focusVisibleOffsetVar = "--_focusVisible-offset";
 var focusVisibleBehaviorVar = "--_focusVisible-behavior";
 var focusVisibleShadowVar = "--_focusVisible-shadow";
@@ -18473,8 +18289,7 @@
     if (typeof resolved.boxShadow === "string" && !standaloneBoxShadows.has(resolved.boxShadow.trim().toLowerCase()) && !/\binset\b/.test(resolved.boxShadow) && !resolved.boxShadow.includes(focusVisibleBehaviorVar)) resolved.boxShadow = `${behaviorValue} ${resolved.boxShadow}`;
     return resolved;
 }
-//#endregion
-//#region node_modules/@mui/system/cssVars/prepareTypographyVars.mjs
+// node_modules/@mui/system/cssVars/prepareTypographyVars.mjs
 function prepareTypographyVars(typography) {
     const vars = {};
     Object.entries(typography).forEach((entry) => {
@@ -18483,8 +18298,7 @@
     });
     return vars;
 }
-//#endregion
-//#region node_modules/@mui/material/styles/createMixins.mjs
+// node_modules/@mui/material/styles/createMixins.mjs
 function createMixins(breakpoints, mixins) {
     return {
         toolbar: {
@@ -18495,8 +18309,7 @@
         ...mixins
     };
 }
-//#endregion
-//#region node_modules/@mui/material/styles/createTypography.mjs
+// node_modules/@mui/material/styles/createTypography.mjs
 function round$3(value) {
     return Math.round(value * 1e5) / 1e5;
 }
@@ -18550,8 +18363,7 @@
         }
     }, other, { clone: false });
 }
-//#endregion
-//#region node_modules/@mui/material/styles/shadows.mjs
+// node_modules/@mui/material/styles/shadows.mjs
 var shadowKeyUmbraOpacity = .2;
 var shadowKeyPenumbraOpacity = .14;
 var shadowAmbientShadowOpacity = .12;
@@ -18589,8 +18401,7 @@
     createShadow(0, 11, 14, -7, 0, 23, 36, 3, 0, 9, 44, 8),
     createShadow(0, 11, 15, -7, 0, 24, 38, 3, 0, 9, 46, 8)
 ];
-//#endregion
-//#region node_modules/@mui/material/styles/createTransitions.mjs
+// node_modules/@mui/material/styles/createTransitions.mjs
 var DEFAULT_TRANSITION_PROPS$1 = ["all"];
 var EMPTY_OPTIONS$1 = {};
 var easing = {
@@ -18639,8 +18450,7 @@
         duration: mergedDuration
     };
 }
-//#endregion
-//#region node_modules/@mui/material/styles/createMotion.mjs
+// node_modules/@mui/material/styles/createMotion.mjs
 var EMPTY_MOTION = {};
 function createMotion(inputMotion = EMPTY_MOTION) {
     return {
@@ -18648,8 +18458,7 @@
         ...inputMotion
     };
 }
-//#endregion
-//#region node_modules/@mui/material/styles/zIndex.mjs
+// node_modules/@mui/material/styles/zIndex.mjs
 var zIndex = {
     mobileStepper: 1e3,
     fab: 1050,
@@ -18660,8 +18469,7 @@
     snackbar: 1400,
     tooltip: 1500
 };
-//#endregion
-//#region node_modules/@mui/material/styles/stringifyTheme.mjs
+// node_modules/@mui/material/styles/stringifyTheme.mjs
 function isSerializable(val) {
     return isPlainObject$2(val) || typeof val === "undefined" || typeof val === "string" || typeof val === "boolean" || typeof val === "number" || Array.isArray(val);
 }
@@ -18708,8 +18516,7 @@
 
 export default theme;`;
 }
-//#endregion
-//#region node_modules/@mui/material/styles/createThemeNoVars.mjs
+// node_modules/@mui/material/styles/createThemeNoVars.mjs
 function coefficientToPercentage(coefficient) {
     if (typeof coefficient === "number") return `${(coefficient * 100).toFixed(0)}%`;
     return `calc((${coefficient}) * 100%)`;
@@ -18777,16 +18584,14 @@
     attachColorManipulators(muiTheme);
     return muiTheme;
 }
-//#endregion
-//#region node_modules/@mui/material/styles/getOverlayAlpha.mjs
+// node_modules/@mui/material/styles/getOverlayAlpha.mjs
 function getOverlayAlpha(elevation) {
     let alphaValue;
     if (elevation < 1) alphaValue = 5.11916 * elevation ** 2;
     else alphaValue = 4.5 * Math.log(elevation + 1) + 2;
     return Math.round(alphaValue * 10) / 1e3;
 }
-//#endregion
-//#region node_modules/@mui/material/styles/createColorScheme.mjs
+// node_modules/@mui/material/styles/createColorScheme.mjs
 var defaultDarkOverlays = [...Array(25)].map((_, index) => {
     if (index === 0) return "none";
     const overlay = getOverlayAlpha(index);
@@ -18819,13 +18624,11 @@
         ...other
     };
 }
-//#endregion
-//#region node_modules/@mui/material/styles/shouldSkipGeneratingVar.mjs
+// node_modules/@mui/material/styles/shouldSkipGeneratingVar.mjs
 function shouldSkipGeneratingVar(keys) {
     return keys[0] === "motion" || keys[0] === "focusVisible" || !!keys[0].match(/(cssVarPrefix|colorSchemeSelector|modularCssLayers|rootSelector|typography|mixins|breakpoints|direction|transitions)/) || !!keys[0].match(/sxConfig$/) || keys[0] === "palette" && !!keys[1]?.match(/(mode|contrastThreshold|tonalOffset)/);
 }
-//#endregion
-//#region node_modules/@mui/material/styles/excludeVariablesFromRoot.mjs
+// node_modules/@mui/material/styles/excludeVariablesFromRoot.mjs
 /**
 * @internal These variables should not appear in the :root stylesheet when the `defaultColorScheme="dark"`
 */
@@ -18834,8 +18637,7 @@
     `--${cssVarPrefix ? `${cssVarPrefix}-` : ""}palette-AppBar-darkBg`,
     `--${cssVarPrefix ? `${cssVarPrefix}-` : ""}palette-AppBar-darkColor`
 ];
-//#endregion
-//#region node_modules/@mui/material/styles/createGetSelector.mjs
+// node_modules/@mui/material/styles/createGetSelector.mjs
 var createGetSelector_default = (theme) => (colorScheme, css) => {
     const root = theme.rootSelector || ":root";
     const selector = theme.colorSchemeSelector;
@@ -18870,8 +18672,7 @@
     }
     return root;
 };
-//#endregion
-//#region node_modules/@mui/material/styles/createThemeWithVars.mjs
+// node_modules/@mui/material/styles/createThemeWithVars.mjs
 function assignNode(obj, keys) {
     keys.forEach((k) => {
         if (!obj[k]) obj[k] = {};
@@ -19200,8 +19001,7 @@
     theme.toRuntimeSource = stringifyTheme;
     return theme;
 }
-//#endregion
-//#region node_modules/@mui/material/styles/createTheme.mjs
+// node_modules/@mui/material/styles/createTheme.mjs
 function attachColorScheme(theme, scheme, colorScheme) {
     if (!theme.colorSchemes) return;
     if (colorScheme) theme.colorSchemes[scheme] = {
@@ -19281,8 +19081,7 @@
         ...typeof cssVariables !== "boolean" && cssVariables
     }, ...args);
 }
-//#endregion
-//#region node_modules/@mui/material/AccordionSummary/accordionSummaryClasses.mjs
+// node_modules/@mui/material/AccordionSummary/accordionSummaryClasses.mjs
 function getAccordionSummaryUtilityClass(slot) {
     return generateUtilityClass("MuiAccordionSummary", slot);
 }
@@ -19295,8 +19094,7 @@
     "content",
     "expandIconWrapper"
 ]);
-//#endregion
-//#region node_modules/@mui/material/Checkbox/checkboxClasses.mjs
+// node_modules/@mui/material/Checkbox/checkboxClasses.mjs
 function getCheckboxUtilityClass(slot) {
     return generateUtilityClass("MuiCheckbox", slot);
 }
@@ -19310,16 +19108,14 @@
     "sizeSmall",
     "sizeMedium"
 ]);
-//#endregion
-//#region node_modules/@mui/utils/isHostComponent/isHostComponent.mjs
+// node_modules/@mui/utils/isHostComponent/isHostComponent.mjs
 /**
 * Determines if a given element is a DOM element name (i.e. not a React component).
 */
 function isHostComponent(element) {
     return typeof element === "string";
 }
-//#endregion
-//#region node_modules/@mui/utils/debounce/debounce.mjs
+// node_modules/@mui/utils/debounce/debounce.mjs
 function debounce$3(func, wait = 166) {
     let timeout;
     function debounced(...args) {
@@ -19334,8 +19130,7 @@
     };
     return debounced;
 }
-//#endregion
-//#region node_modules/@mui/utils/useForkRef/useForkRef.mjs
+// node_modules/@mui/utils/useForkRef/useForkRef.mjs
 /**
 * Merges refs into a single memoized callback ref or `null`.
 *
@@ -19383,8 +19178,7 @@
         };
     }, refs);
 }
-//#endregion
-//#region node_modules/@mui/utils/useEventCallback/useEventCallback.mjs
+// node_modules/@mui/utils/useEventCallback/useEventCallback.mjs
 /**
 * Inspired by https://github.com/react/react/issues/14099#issuecomment-440013892
 * See RFC in https://github.com/reactjs/rfcs/pull/220
@@ -19396,18 +19190,15 @@
     });
     return import_react.useRef((...args) => (0, ref.current)(...args)).current;
 }
-//#endregion
-//#region node_modules/@mui/utils/ownerDocument/ownerDocument.mjs
+// node_modules/@mui/utils/ownerDocument/ownerDocument.mjs
 function ownerDocument(node) {
     return node && node.ownerDocument || document;
 }
-//#endregion
-//#region node_modules/@mui/utils/ownerWindow/ownerWindow.mjs
+// node_modules/@mui/utils/ownerWindow/ownerWindow.mjs
 function ownerWindow(node) {
     return ownerDocument(node).defaultView || window;
 }
-//#endregion
-//#region node_modules/@mui/material/TextareaAutosize/TextareaAutosize.mjs
+// node_modules/@mui/material/TextareaAutosize/TextareaAutosize.mjs
 function getStyleValue(value) {
     return parseInt(value, 10) || 0;
 }
@@ -19558,14 +19349,12 @@
         }
     })] });
 });
-//#endregion
-//#region node_modules/@mui/material/FormControl/FormControlContext.mjs
+// node_modules/@mui/material/FormControl/FormControlContext.mjs
 /**
 * @ignore - internal component.
 */
 var FormControlContext = /*#__PURE__*/ import_react.createContext(void 0);
-//#endregion
-//#region node_modules/@mui/material/FormControl/useFormControl.mjs
+// node_modules/@mui/material/FormControl/useFormControl.mjs
 function useFormControl() {
     return import_react.useContext(FormControlContext);
 }
@@ -19578,17 +19367,14 @@
     });
     return [result, muiFormControl];
 }
-//#endregion
-//#region node_modules/@mui/material/styles/defaultTheme.mjs
+// node_modules/@mui/material/styles/defaultTheme.mjs
 var defaultTheme$1 = createTheme();
-//#endregion
-//#region node_modules/@mui/material/styles/useTheme.mjs
+// node_modules/@mui/material/styles/useTheme.mjs
 function useTheme() {
     const theme = useTheme$2(defaultTheme$1);
     return theme["$$material"] || theme;
 }
-//#endregion
-//#region node_modules/@mui/material/GlobalStyles/GlobalStyles.mjs
+// node_modules/@mui/material/GlobalStyles/GlobalStyles.mjs
 function GlobalStyles$1(props) {
     return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(GlobalStyles$2, {
         ...props,
@@ -19596,23 +19382,19 @@
         themeId: identifier_default
     });
 }
-//#endregion
-//#region node_modules/@mui/material/styles/slotShouldForwardProp.mjs
+// node_modules/@mui/material/styles/slotShouldForwardProp.mjs
 function slotShouldForwardProp(prop) {
     return prop !== "ownerState" && prop !== "theme" && prop !== "sx" && prop !== "as";
 }
-//#endregion
-//#region node_modules/@mui/material/styles/rootShouldForwardProp.mjs
+// node_modules/@mui/material/styles/rootShouldForwardProp.mjs
 var rootShouldForwardProp = (prop) => slotShouldForwardProp(prop) && prop !== "classes";
-//#endregion
-//#region node_modules/@mui/material/styles/styled.mjs
+// node_modules/@mui/material/styles/styled.mjs
 var styled = createStyled({
     themeId: identifier_default,
     defaultTheme: defaultTheme$1,
     rootShouldForwardProp
 });
-//#endregion
-//#region node_modules/@mui/material/zero-styled/index.mjs
+// node_modules/@mui/material/zero-styled/index.mjs
 function globalCss(styles) {
     return function GlobalStylesWrapper(props) {
         return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(GlobalStyles$1, { styles: typeof styles === "function" ? (theme) => styles({
@@ -19621,28 +19403,21 @@
         }) : styles });
     };
 }
-//#endregion
-//#region node_modules/@mui/material/utils/memoTheme.mjs
+// node_modules/@mui/material/utils/memoTheme.mjs
 var memoTheme = unstable_memoTheme;
-//#endregion
-//#region node_modules/@mui/material/DefaultPropsProvider/DefaultPropsProvider.mjs
+// node_modules/@mui/material/DefaultPropsProvider/DefaultPropsProvider.mjs
 function useDefaultProps(params) {
     return useDefaultProps$1(params);
 }
-//#endregion
-//#region node_modules/@mui/material/utils/capitalize.mjs
+// node_modules/@mui/material/utils/capitalize.mjs
 var capitalize_default = capitalize$1;
-//#endregion
-//#region node_modules/@mui/material/utils/useForkRef.mjs
+// node_modules/@mui/material/utils/useForkRef.mjs
 var useForkRef_default = useForkRef;
-//#endregion
-//#region node_modules/@mui/material/utils/useEnhancedEffect.mjs
+// node_modules/@mui/material/utils/useEnhancedEffect.mjs
 var useEnhancedEffect_default = useEnhancedEffect;
-//#endregion
-//#region node_modules/@mui/material/utils/ownerDocument.mjs
+// node_modules/@mui/material/utils/ownerDocument.mjs
 var ownerDocument_default = ownerDocument;
-//#endregion
-//#region node_modules/@mui/utils/getActiveElement/getActiveElement.mjs
+// node_modules/@mui/utils/getActiveElement/getActiveElement.mjs
 /**
 * Gets the actual active element, traversing through shadow roots if necessary.
 *
@@ -19667,11 +19442,9 @@
     while (element?.shadowRoot?.activeElement != null) element = element.shadowRoot.activeElement;
     return element;
 }
-//#endregion
-//#region node_modules/@mui/material/utils/getActiveElement.mjs
+// node_modules/@mui/material/utils/getActiveElement.mjs
 var getActiveElement_default = activeElement;
-//#endregion
-//#region node_modules/@mui/material/InputBase/utils.mjs
+// node_modules/@mui/material/InputBase/utils.mjs
 function hasValue(value) {
     return value != null && !(Array.isArray(value) && value.length === 0);
 }
@@ -19681,8 +19454,7 @@
 function isAdornedStart(obj) {
     return obj.startAdornment;
 }
-//#endregion
-//#region node_modules/@mui/material/InputBase/inputBaseClasses.mjs
+// node_modules/@mui/material/InputBase/inputBaseClasses.mjs
 function getInputBaseUtilityClass(slot) {
     return generateUtilityClass("MuiInputBase", slot);
 }
@@ -19703,16 +19475,14 @@
     "input",
     "inputTypeSearch"
 ]);
-//#endregion
-//#region node_modules/@mui/material/styles/reducedMotion.mjs
+// node_modules/@mui/material/styles/reducedMotion.mjs
 var defaultStyles = { transition: "none" };
 function resolveReducedMotionStyles(reducedMotion, styles) {
     if (reducedMotion === "always") return styles;
     if (reducedMotion === "system") return { "@media (prefers-reduced-motion: reduce)": styles };
     return null;
 }
-//#endregion
-//#region node_modules/@mui/material/transitions/utils.mjs
+// node_modules/@mui/material/transitions/utils.mjs
 var reflow = (node) => node.scrollTop;
 var DEFAULT_TRANSLATE_OFFSET = {
     offsetX: 0,
@@ -19815,8 +19585,7 @@
         ...reducedMotionStyles
     } : transitionStyles;
 }
-//#endregion
-//#region node_modules/@mui/material/InputBase/InputBase.mjs
+// node_modules/@mui/material/InputBase/InputBase.mjs
 var _InputGlobalStyles;
 var MUI_AUTO_FILL = "mui-auto-fill";
 var MUI_AUTO_FILL_CANCEL = "mui-auto-fill-cancel";
@@ -20175,8 +19944,7 @@
         ]
     })] });
 });
-//#endregion
-//#region node_modules/@mui/material/FilledInput/filledInputClasses.mjs
+// node_modules/@mui/material/FilledInput/filledInputClasses.mjs
 function getFilledInputUtilityClass(slot) {
     return generateUtilityClass("MuiFilledInput", slot);
 }
@@ -20193,8 +19961,7 @@
         "hiddenLabel"
     ])
 };
-//#endregion
-//#region node_modules/@mui/material/FormControlLabel/formControlLabelClasses.mjs
+// node_modules/@mui/material/FormControlLabel/formControlLabelClasses.mjs
 function getFormControlLabelUtilityClasses(slot) {
     return generateUtilityClass("MuiFormControlLabel", slot);
 }
@@ -20210,8 +19977,7 @@
     "required",
     "asterisk"
 ]);
-//#endregion
-//#region node_modules/@mui/material/FormHelperText/formHelperTextClasses.mjs
+// node_modules/@mui/material/FormHelperText/formHelperTextClasses.mjs
 function getFormHelperTextUtilityClasses(slot) {
     return generateUtilityClass("MuiFormHelperText", slot);
 }
@@ -20226,8 +19992,7 @@
     "filled",
     "required"
 ]);
-//#endregion
-//#region node_modules/@mui/material/FormLabel/formLabelClasses.mjs
+// node_modules/@mui/material/FormLabel/formLabelClasses.mjs
 function getFormLabelUtilityClasses(slot) {
     return generateUtilityClass("MuiFormLabel", slot);
 }
@@ -20241,8 +20006,7 @@
     "required",
     "asterisk"
 ]);
-//#endregion
-//#region node_modules/@mui/material/Input/inputClasses.mjs
+// node_modules/@mui/material/Input/inputClasses.mjs
 function getInputUtilityClass(slot) {
     return generateUtilityClass("MuiInput", slot);
 }
@@ -20254,8 +20018,7 @@
         "input"
     ])
 };
-//#endregion
-//#region node_modules/@mui/material/ListItemButton/listItemButtonClasses.mjs
+// node_modules/@mui/material/ListItemButton/listItemButtonClasses.mjs
 var listItemButtonClasses = generateUtilityClasses("MuiListItemButton", [
     "root",
     "focusVisible",
@@ -20266,8 +20029,7 @@
     "gutters",
     "selected"
 ]);
-//#endregion
-//#region node_modules/@mui/material/MenuItem/menuItemClasses.mjs
+// node_modules/@mui/material/MenuItem/menuItemClasses.mjs
 function getMenuItemUtilityClass(slot) {
     return generateUtilityClass("MuiMenuItem", slot);
 }
@@ -20280,8 +20042,7 @@
     "gutters",
     "selected"
 ]);
-//#endregion
-//#region node_modules/@mui/material/NativeSelect/nativeSelectClasses.mjs
+// node_modules/@mui/material/NativeSelect/nativeSelectClasses.mjs
 function getNativeSelectUtilityClasses(slot) {
     return generateUtilityClass("MuiNativeSelect", slot);
 }
@@ -20301,8 +20062,7 @@
     "nativeInput",
     "error"
 ]);
-//#endregion
-//#region node_modules/@mui/material/OutlinedInput/outlinedInputClasses.mjs
+// node_modules/@mui/material/OutlinedInput/outlinedInputClasses.mjs
 function getOutlinedInputUtilityClass(slot) {
     return generateUtilityClass("MuiOutlinedInput", slot);
 }
@@ -20314,8 +20074,7 @@
         "input"
     ])
 };
-//#endregion
-//#region node_modules/@mui/material/Slider/sliderClasses.mjs
+// node_modules/@mui/material/Slider/sliderClasses.mjs
 function getSliderUtilityClass(slot) {
     return generateUtilityClass("MuiSlider", slot);
 }
@@ -20348,8 +20107,7 @@
     "valueLabelLabel",
     "vertical"
 ]);
-//#endregion
-//#region node_modules/@mui/material/ToggleButton/toggleButtonClasses.mjs
+// node_modules/@mui/material/ToggleButton/toggleButtonClasses.mjs
 function getToggleButtonUtilityClass(slot) {
     return generateUtilityClass("MuiToggleButton", slot);
 }
@@ -20365,16 +20123,14 @@
     "sizeLarge",
     "fullWidth"
 ]);
-//#endregion
-//#region node_modules/@mui/material/styles/cssUtils.mjs
+// node_modules/@mui/material/styles/cssUtils.mjs
 function getUnit(input) {
     return String(input).match(/[\d.\-+]*\s*(.*)/)[1] || "";
 }
 function toUnitless(length) {
     return parseFloat(length);
 }
-//#endregion
-//#region node_modules/@mui/material/styles/useThemeProps.mjs
+// node_modules/@mui/material/styles/useThemeProps.mjs
 function useThemeProps({ props, name }) {
     return useThemeProps$1({
         props,
@@ -20383,8 +20139,7 @@
         themeId: identifier_default
     });
 }
-//#endregion
-//#region node_modules/@mui/material/styles/ThemeProviderNoVars.mjs
+// node_modules/@mui/material/styles/ThemeProviderNoVars.mjs
 function ThemeProviderNoVars({ theme: themeInput, ...props }) {
     const scopedTheme = "$$material" in themeInput ? themeInput[identifier_default] : void 0;
     return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ThemeProvider$1, {
@@ -20393,8 +20148,7 @@
         theme: scopedTheme || themeInput
     });
 }
-//#endregion
-//#region node_modules/@mui/material/InitColorSchemeScript/InitColorSchemeScript.mjs
+// node_modules/@mui/material/InitColorSchemeScript/InitColorSchemeScript.mjs
 var defaultConfig = {
     attribute: "data-mui-color-scheme",
     colorSchemeStorageKey: "mui-color-scheme",
@@ -20402,8 +20156,7 @@
     defaultDarkColorScheme: "dark",
     modeStorageKey: "mui-mode"
 };
-//#endregion
-//#region node_modules/@mui/material/styles/ThemeProviderWithVars.mjs
+// node_modules/@mui/material/styles/ThemeProviderWithVars.mjs
 var { CssVarsProvider: InternalCssVarsProvider, useColorScheme, getInitColorSchemeScript: deprecatedGetInitColorSchemeScript } = createCssVarsProvider({
     themeId: identifier_default,
     theme: () => createTheme({ cssVariables: true }),
@@ -20451,8 +20204,7 @@
 * To see the full documentation, check out https://mui.com/material-ui/customization/css-theme-variables/usage/.
 */
 var CssVarsProvider = InternalCssVarsProvider;
-//#endregion
-//#region node_modules/@mui/material/styles/ThemeProvider.mjs
+// node_modules/@mui/material/styles/ThemeProvider.mjs
 function ThemeProvider({ theme, ...props }) {
     const noVarsTheme = import_react.useMemo(() => {
         if (typeof theme === "function") return theme;
@@ -20475,8 +20227,7 @@
         ...props
     });
 }
-//#endregion
-//#region node_modules/@mui/utils/createChainedFunction/createChainedFunction.mjs
+// node_modules/@mui/utils/createChainedFunction/createChainedFunction.mjs
 /**
 * Safe chained function.
 *
@@ -20492,8 +20243,7 @@
         };
     }, () => {});
 }
-//#endregion
-//#region node_modules/@mui/material/SvgIcon/svgIconClasses.mjs
+// node_modules/@mui/material/SvgIcon/svgIconClasses.mjs
 function getSvgIconUtilityClass(slot) {
     return generateUtilityClass("MuiSvgIcon", slot);
 }
@@ -20509,8 +20259,7 @@
     "fontSizeMedium",
     "fontSizeLarge"
 ]);
-//#endregion
-//#region node_modules/@mui/material/SvgIcon/SvgIcon.mjs
+// node_modules/@mui/material/SvgIcon/SvgIcon.mjs
 var useUtilityClasses$98 = (ownerState) => {
     const { color, fontSize, classes } = ownerState;
     return composeClasses({ root: [
@@ -20612,8 +20361,7 @@
     });
 });
 SvgIcon.muiName = "SvgIcon";
-//#endregion
-//#region node_modules/@mui/material/SvgIcon/createSvgIcon.mjs
+// node_modules/@mui/material/SvgIcon/createSvgIcon.mjs
 /**
 * Private module reserved for @mui packages.
 */
@@ -20629,17 +20377,13 @@
     Component.muiName = SvgIcon.muiName;
     return /*#__PURE__*/ import_react.memo(/*#__PURE__*/ import_react.forwardRef(Component));
 }
-//#endregion
-//#region node_modules/@mui/material/utils/debounce.mjs
+// node_modules/@mui/material/utils/debounce.mjs
 var debounce_default = debounce$3;
-//#endregion
-//#region node_modules/@mui/material/utils/isMuiElement.mjs
+// node_modules/@mui/material/utils/isMuiElement.mjs
 var isMuiElement_default = isMuiElement;
-//#endregion
-//#region node_modules/@mui/material/utils/ownerWindow.mjs
+// node_modules/@mui/material/utils/ownerWindow.mjs
 var ownerWindow_default = ownerWindow;
-//#endregion
-//#region node_modules/@mui/utils/setRef/setRef.mjs
+// node_modules/@mui/utils/setRef/setRef.mjs
 /**
 * TODO v5: consider making it private
 *
@@ -20657,11 +20401,9 @@
     if (typeof ref === "function") ref(value);
     else if (ref) ref.current = value;
 }
-//#endregion
-//#region node_modules/@mui/material/utils/useId.mjs
+// node_modules/@mui/material/utils/useId.mjs
 var useId_default = useId$1;
-//#endregion
-//#region node_modules/@mui/utils/useControlled/useControlled.mjs
+// node_modules/@mui/utils/useControlled/useControlled.mjs
 function useControlled(props) {
     const { controlled, default: defaultProp, name, state = "value" } = props;
     const { current: isControlled } = import_react.useRef(controlled !== void 0);
@@ -20670,20 +20412,16 @@
         if (!isControlled) setValue(newValue);
     }, [])];
 }
-//#endregion
-//#region node_modules/@mui/material/utils/useControlled.mjs
+// node_modules/@mui/material/utils/useControlled.mjs
 var useControlled_default = useControlled;
-//#endregion
-//#region node_modules/@mui/material/utils/useEventCallback.mjs
+// node_modules/@mui/material/utils/useEventCallback.mjs
 var useEventCallback_default = useEventCallback;
-//#endregion
-//#region node_modules/@mui/utils/isEventHandler/isEventHandler.mjs
+// node_modules/@mui/utils/isEventHandler/isEventHandler.mjs
 function isEventHandler(key, value) {
     const thirdCharCode = key.charCodeAt(2);
     return key[0] === "o" && key[1] === "n" && thirdCharCode >= 65 && thirdCharCode <= 90 && typeof value === "function";
 }
-//#endregion
-//#region node_modules/@mui/material/utils/mergeSlotProps.mjs
+// node_modules/@mui/material/utils/mergeSlotProps.mjs
 function mergeSlotProps$2(externalSlotProps, defaultSlotProps) {
     if (!externalSlotProps) return defaultSlotProps;
     function extractHandlers(externalSlotPropsValue, defaultSlotPropsValue) {
@@ -20731,8 +20469,7 @@
         ...typedDefaultSlotProps?.sx && externalSlotProps?.sx && { sx: [...Array.isArray(typedDefaultSlotProps.sx) ? typedDefaultSlotProps.sx : [typedDefaultSlotProps.sx], ...Array.isArray(externalSlotProps.sx) ? externalSlotProps.sx : [externalSlotProps.sx]] }
     };
 }
-//#endregion
-//#region node_modules/@mui/utils/useLazyRef/useLazyRef.mjs
+// node_modules/@mui/utils/useLazyRef/useLazyRef.mjs
 var UNINITIALIZED = {};
 /**
 * A React.useRef() that is initialized lazily with a function. Note that it accepts an optional
@@ -20746,8 +20483,7 @@
     if (ref.current === UNINITIALIZED) ref.current = init(initArg);
     return ref;
 }
-//#endregion
-//#region node_modules/@mui/utils/useValueAsRef/useValueAsRef.mjs
+// node_modules/@mui/utils/useValueAsRef/useValueAsRef.mjs
 /**
 * Copied from `@base-ui/utils/useValueAsRef`.
 *
@@ -20771,11 +20507,9 @@
     };
     return latest;
 }
-//#endregion
-//#region node_modules/react-transition-group/esm/TransitionGroupContext.js
+// node_modules/react-transition-group/esm/TransitionGroupContext.js
 var TransitionGroupContext_default = import_react.createContext(null);
-//#endregion
-//#region node_modules/@mui/material/internal/Transition.mjs
+// node_modules/@mui/material/internal/Transition.mjs
 function resolveTimeouts(timeout) {
     if (timeout == null) return {
         appear: void 0,
@@ -21007,8 +20741,7 @@
         children: children(status, childProps)
     });
 }
-//#endregion
-//#region node_modules/@mui/material/transitions/useReducedMotion.mjs
+// node_modules/@mui/material/transitions/useReducedMotion.mjs
 var MEDIA_QUERY = "(prefers-reduced-motion: reduce)";
 var REDUCED_MOTION_DURATION = 0;
 var REDUCED_MOTION_DELAY = "0ms";
@@ -21098,8 +20831,7 @@
         }
     }), [shouldReduceMotion]);
 }
-//#endregion
-//#region node_modules/@mui/utils/appendOwnerState/appendOwnerState.mjs
+// node_modules/@mui/utils/appendOwnerState/appendOwnerState.mjs
 /**
 * Type of the ownerState based on the type of an element it applies to.
 * This resolves to the provided OwnerState for React components and `undefined` for host components.
@@ -21122,8 +20854,7 @@
         }
     };
 }
-//#endregion
-//#region node_modules/@mui/utils/resolveComponentProps/resolveComponentProps.mjs
+// node_modules/@mui/utils/resolveComponentProps/resolveComponentProps.mjs
 /**
 * If `componentProps` is a function, calls it with the provided `ownerState`.
 * Otherwise, just returns `componentProps`.
@@ -21132,8 +20863,7 @@
     if (typeof componentProps === "function") return componentProps(ownerState, slotState);
     return componentProps;
 }
-//#endregion
-//#region node_modules/@mui/utils/extractEventHandlers/extractEventHandlers.mjs
+// node_modules/@mui/utils/extractEventHandlers/extractEventHandlers.mjs
 /**
 * Extracts event handlers from a given object.
 * A prop is considered an event handler if it is a function and its name starts with `on`.
@@ -21146,8 +20876,7 @@
     for (const prop of Object.keys(object)) if (isEventHandler(prop, object[prop])) result[prop] = object[prop];
     return result;
 }
-//#endregion
-//#region node_modules/@mui/utils/omitEventHandlers/omitEventHandlers.mjs
+// node_modules/@mui/utils/omitEventHandlers/omitEventHandlers.mjs
 /**
 * Removes event handlers from the given object.
 * A field is considered an event handler if it is a function with a name beginning with `on`.
@@ -21163,8 +20892,7 @@
     });
     return result;
 }
-//#endregion
-//#region node_modules/@mui/utils/mergeSlotProps/mergeSlotProps.mjs
+// node_modules/@mui/utils/mergeSlotProps/mergeSlotProps.mjs
 /**
 * Merges the slot component internal props (usually coming from a hook)
 * with the externally provided ones.
@@ -21226,8 +20954,7 @@
         internalRef: internalSlotProps.ref
     };
 }
-//#endregion
-//#region node_modules/@mui/material/utils/useSlot.mjs
+// node_modules/@mui/material/utils/useSlot.mjs
 /**
 * An internal function to create a Material UI slot.
 *
@@ -21264,8 +20991,7 @@
         ref
     }, ownerState)];
 }
-//#endregion
-//#region node_modules/@mui/material/Collapse/collapseClasses.mjs
+// node_modules/@mui/material/Collapse/collapseClasses.mjs
 function getCollapseUtilityClass(slot) {
     return generateUtilityClass("MuiCollapse", slot);
 }
@@ -21278,8 +21004,7 @@
     "wrapper",
     "wrapperInner"
 ]);
-//#endregion
-//#region node_modules/@mui/material/Collapse/Collapse.mjs
+// node_modules/@mui/material/Collapse/Collapse.mjs
 var EMPTY_OBJECT = {};
 var useUtilityClasses$97 = (ownerState) => {
     const { orientation, classes } = ownerState;
@@ -21517,8 +21242,7 @@
     });
 });
 if (Collapse) Collapse.muiSupportAuto = true;
-//#endregion
-//#region node_modules/@mui/material/Paper/paperClasses.mjs
+// node_modules/@mui/material/Paper/paperClasses.mjs
 function getPaperUtilityClass(slot) {
     return generateUtilityClass("MuiPaper", slot);
 }
@@ -21553,8 +21277,7 @@
     "elevation23",
     "elevation24"
 ]);
-//#endregion
-//#region node_modules/@mui/material/Paper/Paper.mjs
+// node_modules/@mui/material/Paper/Paper.mjs
 var useUtilityClasses$96 = (ownerState) => {
     const { square, elevation, variant, classes } = ownerState;
     return composeClasses({ root: [
@@ -21629,15 +21352,13 @@
         }
     });
 });
-//#endregion
-//#region node_modules/@mui/material/Accordion/AccordionContext.mjs
+// node_modules/@mui/material/Accordion/AccordionContext.mjs
 /**
 * @ignore - internal component.
 * @type {React.Context<{} | {expanded: boolean, disabled: boolean, toggle: () => void}>}
 */
 var AccordionContext = /*#__PURE__*/ import_react.createContext({});
-//#endregion
-//#region node_modules/@mui/material/Accordion/accordionClasses.mjs
+// node_modules/@mui/material/Accordion/accordionClasses.mjs
 function getAccordionUtilityClass(slot) {
     return generateUtilityClass("MuiAccordion", slot);
 }
@@ -21650,8 +21371,7 @@
     "gutters",
     "region"
 ]);
-//#endregion
-//#region node_modules/@mui/material/Accordion/Accordion.mjs
+// node_modules/@mui/material/Accordion/Accordion.mjs
 var useUtilityClasses$95 = (ownerState) => {
     const { classes, square, expanded, disabled, disableGutters } = ownerState;
     return composeClasses({
@@ -21828,14 +21548,12 @@
         })]
     });
 });
-//#endregion
-//#region node_modules/@mui/material/AccordionDetails/accordionDetailsClasses.mjs
+// node_modules/@mui/material/AccordionDetails/accordionDetailsClasses.mjs
 function getAccordionDetailsUtilityClass(slot) {
     return generateUtilityClass("MuiAccordionDetails", slot);
 }
 generateUtilityClasses("MuiAccordionDetails", ["root"]);
-//#endregion
-//#region node_modules/@mui/material/AccordionDetails/AccordionDetails.mjs
+// node_modules/@mui/material/AccordionDetails/AccordionDetails.mjs
 var useUtilityClasses$94 = (ownerState) => {
     const { classes } = ownerState;
     return composeClasses({ root: ["root"] }, getAccordionDetailsUtilityClass, classes);
@@ -21859,8 +21577,7 @@
         ...other
     });
 });
-//#endregion
-//#region node_modules/@mui/utils/isFocusVisible/isFocusVisible.mjs
+// node_modules/@mui/utils/isFocusVisible/isFocusVisible.mjs
 /**
 * Returns a boolean indicating if the event's target has :focus-visible
 */
@@ -21870,8 +21587,7 @@
     } catch (error) {}
     return false;
 }
-//#endregion
-//#region node_modules/@mui/material/utils/useFocusableWhenDisabled.mjs
+// node_modules/@mui/material/utils/useFocusableWhenDisabled.mjs
 function useFocusableWhenDisabled(parameters) {
     const { focusableWhenDisabled, disabled, composite = false, tabIndex: tabIndexProp = 0, isNativeButton } = parameters;
     const isFocusableComposite = composite && focusableWhenDisabled !== false;
@@ -21897,8 +21613,7 @@
         tabIndexProp
     ]);
 }
-//#endregion
-//#region node_modules/@mui/material/ButtonBase/useButtonBase.mjs
+// node_modules/@mui/material/ButtonBase/useButtonBase.mjs
 var EMPTY$1 = {};
 function useButtonBase(parameters) {
     const { nativeButton, nativeButtonProp, internalNativeButton = nativeButton, allowInferredHostMismatch = false, disabled, type, hasFormAction = false, tabIndex = 0, focusableWhenDisabled: focusableWhenDisabledParam, stopEventPropagation = false, onBeforeKeyDown, onBeforeKeyUp } = parameters;
@@ -21991,8 +21706,7 @@
         rootRef
     };
 }
-//#endregion
-//#region node_modules/@mui/material/useLazyRipple/useLazyRipple.mjs
+// node_modules/@mui/material/useLazyRipple/useLazyRipple.mjs
 /**
 * Lazy initialization container for the Ripple instance. This improves
 * performance by delaying mounting the ripple until it's needed.
@@ -22061,8 +21775,7 @@
     p.reject = reject;
     return p;
 }
-//#endregion
-//#region node_modules/@mui/utils/useOnMount/useOnMount.mjs
+// node_modules/@mui/utils/useOnMount/useOnMount.mjs
 var EMPTY = [];
 /**
 * A React.useEffect equivalent that runs once, when the component is mounted.
@@ -22070,8 +21783,7 @@
 function useOnMount(fn) {
     import_react.useEffect(fn, EMPTY);
 }
-//#endregion
-//#region node_modules/@mui/utils/useTimeout/useTimeout.mjs
+// node_modules/@mui/utils/useTimeout/useTimeout.mjs
 var Timeout = class Timeout {
     static create() {
         return new Timeout();
@@ -22102,8 +21814,7 @@
     useOnMount(timeout.disposeEffect);
     return timeout;
 }
-//#endregion
-//#region node_modules/@mui/material/ButtonBase/Ripple.mjs
+// node_modules/@mui/material/ButtonBase/Ripple.mjs
 /**
 * @ignore - internal component.
 */
@@ -22149,8 +21860,7 @@
         children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)("span", { className: childClassName })
     });
 }
-//#endregion
-//#region node_modules/@mui/material/ButtonBase/touchRippleClasses.mjs
+// node_modules/@mui/material/ButtonBase/touchRippleClasses.mjs
 var touchRippleClasses = generateUtilityClasses("MuiTouchRipple", [
     "root",
     "ripple",
@@ -22160,8 +21870,7 @@
     "childLeaving",
     "childPulsate"
 ]);
-//#endregion
-//#region node_modules/@mui/material/ButtonBase/TouchRipple.mjs
+// node_modules/@mui/material/ButtonBase/TouchRipple.mjs
 var DURATION = 550;
 var EMPTY_OBJ$1 = {};
 var EMPTY_ARRAY$2 = [];
@@ -22523,8 +22232,7 @@
         }, ripple.key))
     });
 });
-//#endregion
-//#region node_modules/@mui/material/ButtonBase/buttonBaseClasses.mjs
+// node_modules/@mui/material/ButtonBase/buttonBaseClasses.mjs
 function getButtonBaseUtilityClass(slot) {
     return generateUtilityClass("MuiButtonBase", slot);
 }
@@ -22533,8 +22241,7 @@
     "disabled",
     "focusVisible"
 ]);
-//#endregion
-//#region node_modules/@mui/material/ButtonBase/ButtonBase.mjs
+// node_modules/@mui/material/ButtonBase/ButtonBase.mjs
 var useUtilityClasses$93 = (ownerState) => {
     const { disabled, focusVisible, focusVisibleClassName, suppressFocusVisible, classes } = ownerState;
     const composedClasses = composeClasses({ root: [
@@ -22721,8 +22428,7 @@
         return true;
     });
 }
-//#endregion
-//#region node_modules/@mui/material/AccordionSummary/AccordionSummary.mjs
+// node_modules/@mui/material/AccordionSummary/AccordionSummary.mjs
 var useUtilityClasses$92 = (ownerState) => {
     const { classes, expanded, disabled, disableGutters } = ownerState;
     return composeClasses({
@@ -22851,8 +22557,7 @@
         })]
     });
 });
-//#endregion
-//#region node_modules/@mui/material/utils/createSimplePaletteValueFilter.mjs
+// node_modules/@mui/material/utils/createSimplePaletteValueFilter.mjs
 /**
 * Type guard to check if the object has a "main" property of type string.
 *
@@ -22887,8 +22592,7 @@
 function createSimplePaletteValueFilter(additionalPropertiesToCheck = []) {
     return ([, value]) => value && checkSimplePaletteColorValues(value, additionalPropertiesToCheck);
 }
-//#endregion
-//#region node_modules/@mui/material/Alert/alertClasses.mjs
+// node_modules/@mui/material/Alert/alertClasses.mjs
 function getAlertUtilityClass(slot) {
     return generateUtilityClass("MuiAlert", slot);
 }
@@ -22905,8 +22609,7 @@
     "outlined",
     "standard"
 ]);
-//#endregion
-//#region node_modules/@mui/material/CircularProgress/circularProgressClasses.mjs
+// node_modules/@mui/material/CircularProgress/circularProgressClasses.mjs
 function getCircularProgressUtilityClass(slot) {
     return generateUtilityClass("MuiCircularProgress", slot);
 }
@@ -22921,8 +22624,7 @@
     "circle",
     "circleDisableShrink"
 ]);
-//#endregion
-//#region node_modules/@mui/material/CircularProgress/CircularProgress.mjs
+// node_modules/@mui/material/CircularProgress/CircularProgress.mjs
 var SIZE = 44;
 var circularRotateKeyframe = keyframes`
   0% {
@@ -23126,8 +22828,7 @@
         })
     });
 });
-//#endregion
-//#region node_modules/@mui/material/IconButton/iconButtonClasses.mjs
+// node_modules/@mui/material/IconButton/iconButtonClasses.mjs
 function getIconButtonUtilityClass(slot) {
     return generateUtilityClass("MuiIconButton", slot);
 }
@@ -23150,8 +22851,7 @@
     "loadingIndicator",
     "loadingWrapper"
 ]);
-//#endregion
-//#region node_modules/@mui/material/IconButton/IconButton.mjs
+// node_modules/@mui/material/IconButton/IconButton.mjs
 var useUtilityClasses$90 = (ownerState) => {
     const { classes, disabled, color, edge, size, loading } = ownerState;
     return composeClasses({
@@ -23320,40 +23020,34 @@
         }), children]
     });
 });
-//#endregion
-//#region node_modules/@mui/material/internal/svg-icons/SuccessOutlined.mjs
+// node_modules/@mui/material/internal/svg-icons/SuccessOutlined.mjs
 /**
 * @ignore - internal component.
 */
 var SuccessOutlined_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4C12.76,4 13.5,4.11 14.2, 4.31L15.77,2.74C14.61,2.26 13.34,2 12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0, 0 22,12M7.91,10.08L6.5,11.5L11,16L21,6L19.59,4.58L11,13.17L7.91,10.08Z" }), "SuccessOutlined");
-//#endregion
-//#region node_modules/@mui/material/internal/svg-icons/ReportProblemOutlined.mjs
+// node_modules/@mui/material/internal/svg-icons/ReportProblemOutlined.mjs
 /**
 * @ignore - internal component.
 */
 var ReportProblemOutlined_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M12 5.99L19.53 19H4.47L12 5.99M12 2L1 21h22L12 2zm1 14h-2v2h2v-2zm0-6h-2v4h2v-4z" }), "ReportProblemOutlined");
-//#endregion
-//#region node_modules/@mui/material/internal/svg-icons/ErrorOutline.mjs
+// node_modules/@mui/material/internal/svg-icons/ErrorOutline.mjs
 /**
 * @ignore - internal component.
 */
 var ErrorOutline_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M11 15h2v2h-2zm0-8h2v6h-2zm.99-5C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" }), "ErrorOutline");
-//#endregion
-//#region node_modules/@mui/material/internal/svg-icons/InfoOutlined.mjs
+// node_modules/@mui/material/internal/svg-icons/InfoOutlined.mjs
 /**
 * @ignore - internal component.
 */
 var InfoOutlined_default$1 = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20, 12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10, 10 0 0,0 12,2M11,17H13V11H11V17Z" }), "InfoOutlined");
-//#endregion
-//#region node_modules/@mui/material/internal/svg-icons/Close.mjs
+// node_modules/@mui/material/internal/svg-icons/Close.mjs
 /**
 * @ignore - internal component.
 *
 * Alias to `Clear`.
 */
 var Close_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" }), "Close");
-//#endregion
-//#region node_modules/@mui/material/Alert/Alert.mjs
+// node_modules/@mui/material/Alert/Alert.mjs
 var useUtilityClasses$89 = (ownerState) => {
     const { variant, color, severity, classes } = ownerState;
     return composeClasses({
@@ -23553,8 +23247,7 @@
         ]
     });
 });
-//#endregion
-//#region node_modules/@mui/material/Typography/typographyClasses.mjs
+// node_modules/@mui/material/Typography/typographyClasses.mjs
 function getTypographyUtilityClass(slot) {
     return generateUtilityClass("MuiTypography", slot);
 }
@@ -23581,8 +23274,7 @@
     "noWrap",
     "gutterBottom"
 ]);
-//#endregion
-//#region node_modules/@mui/material/Typography/Typography.mjs
+// node_modules/@mui/material/Typography/Typography.mjs
 var useUtilityClasses$88 = (ownerState) => {
     const { align, gutterBottom, noWrap, variant, classes } = ownerState;
     return composeClasses({ root: [
@@ -23691,14 +23383,12 @@
         }
     });
 });
-//#endregion
-//#region node_modules/@mui/material/AlertTitle/alertTitleClasses.mjs
+// node_modules/@mui/material/AlertTitle/alertTitleClasses.mjs
 function getAlertTitleUtilityClass(slot) {
     return generateUtilityClass("MuiAlertTitle", slot);
 }
 generateUtilityClasses("MuiAlertTitle", ["root"]);
-//#endregion
-//#region node_modules/@mui/material/AlertTitle/AlertTitle.mjs
+// node_modules/@mui/material/AlertTitle/AlertTitle.mjs
 var useUtilityClasses$87 = (ownerState) => {
     const { classes } = ownerState;
     return composeClasses({ root: ["root"] }, getAlertTitleUtilityClass, classes);
@@ -23729,8 +23419,7 @@
         ...other
     });
 });
-//#endregion
-//#region node_modules/@mui/utils/contains/contains.mjs
+// node_modules/@mui/utils/contains/contains.mjs
 /**
 * Copied from @base-ui/utils
 *
@@ -23757,8 +23446,7 @@
     }
     return false;
 }
-//#endregion
-//#region node_modules/@mui/utils/usePreviousProps/usePreviousProps.mjs
+// node_modules/@mui/utils/usePreviousProps/usePreviousProps.mjs
 function usePreviousProps(value) {
     const ref = import_react.useRef({});
     import_react.useEffect(() => {
@@ -23802,13 +23490,11 @@
     "write",
     "afterWrite"
 ];
-//#endregion
-//#region node_modules/@popperjs/core/lib/dom-utils/getNodeName.js
+// node_modules/@popperjs/core/lib/dom-utils/getNodeName.js
 function getNodeName(element) {
     return element ? (element.nodeName || "").toLowerCase() : null;
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/dom-utils/getWindow.js
+// node_modules/@popperjs/core/lib/dom-utils/getWindow.js
 function getWindow(node) {
     if (node == null) return window;
     if (node.toString() !== "[object Window]") {
@@ -23817,8 +23503,7 @@
     }
     return node;
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/dom-utils/instanceOf.js
+// node_modules/@popperjs/core/lib/dom-utils/instanceOf.js
 function isElement(node) {
     return node instanceof getWindow(node).Element || node instanceof Element;
 }
@@ -23829,8 +23514,7 @@
     if (typeof ShadowRoot === "undefined") return false;
     return node instanceof getWindow(node).ShadowRoot || node instanceof ShadowRoot;
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/modifiers/applyStyles.js
+// node_modules/@popperjs/core/lib/modifiers/applyStyles.js
 function applyStyles(_ref) {
     var state = _ref.state;
     Object.keys(state.elements).forEach(function(name) {
@@ -23885,18 +23569,15 @@
     effect: effect$2,
     requires: ["computeStyles"]
 };
-//#endregion
-//#region node_modules/@popperjs/core/lib/utils/getBasePlacement.js
+// node_modules/@popperjs/core/lib/utils/getBasePlacement.js
 function getBasePlacement(placement) {
     return placement.split("-")[0];
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/utils/math.js
+// node_modules/@popperjs/core/lib/utils/math.js
 var max$2 = Math.max;
 var min$2 = Math.min;
 var round$2 = Math.round;
-//#endregion
-//#region node_modules/@popperjs/core/lib/utils/userAgent.js
+// node_modules/@popperjs/core/lib/utils/userAgent.js
 function getUAString() {
     var uaData = navigator.userAgentData;
     if (uaData != null && uaData.brands && Array.isArray(uaData.brands)) return uaData.brands.map(function(item) {
@@ -23904,13 +23585,11 @@
     }).join(" ");
     return navigator.userAgent;
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/dom-utils/isLayoutViewport.js
+// node_modules/@popperjs/core/lib/dom-utils/isLayoutViewport.js
 function isLayoutViewport() {
     return !/^((?!chrome|android).)*safari/i.test(getUAString());
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/dom-utils/getBoundingClientRect.js
+// node_modules/@popperjs/core/lib/dom-utils/getBoundingClientRect.js
 function getBoundingClientRect(element, includeScale, isFixedStrategy) {
     if (includeScale === void 0) includeScale = false;
     if (isFixedStrategy === void 0) isFixedStrategy = false;
@@ -23938,8 +23617,7 @@
         y
     };
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/dom-utils/getLayoutRect.js
+// node_modules/@popperjs/core/lib/dom-utils/getLayoutRect.js
 function getLayoutRect(element) {
     var clientRect = getBoundingClientRect(element);
     var width = element.offsetWidth;
@@ -23953,8 +23631,7 @@
         height
     };
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/dom-utils/contains.js
+// node_modules/@popperjs/core/lib/dom-utils/contains.js
 function contains(parent, child) {
     var rootNode = child.getRootNode && child.getRootNode();
     if (parent.contains(child)) return true;
@@ -23967,13 +23644,11 @@
     }
     return false;
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/dom-utils/getComputedStyle.js
+// node_modules/@popperjs/core/lib/dom-utils/getComputedStyle.js
 function getComputedStyle$1(element) {
     return getWindow(element).getComputedStyle(element);
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/dom-utils/isTableElement.js
+// node_modules/@popperjs/core/lib/dom-utils/isTableElement.js
 function isTableElement(element) {
     return [
         "table",
@@ -23981,19 +23656,16 @@
         "th"
     ].indexOf(getNodeName(element)) >= 0;
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/dom-utils/getDocumentElement.js
+// node_modules/@popperjs/core/lib/dom-utils/getDocumentElement.js
 function getDocumentElement(element) {
     return ((isElement(element) ? element.ownerDocument : element.document) || window.document).documentElement;
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/dom-utils/getParentNode.js
+// node_modules/@popperjs/core/lib/dom-utils/getParentNode.js
 function getParentNode(element) {
     if (getNodeName(element) === "html") return element;
     return element.assignedSlot || element.parentNode || (isShadowRoot(element) ? element.host : null) || getDocumentElement(element);
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/dom-utils/getOffsetParent.js
+// node_modules/@popperjs/core/lib/dom-utils/getOffsetParent.js
 function getTrueOffsetParent(element) {
     if (!isHTMLElement$1(element) || getComputedStyle$1(element).position === "fixed") return null;
     return element.offsetParent;
@@ -24019,13 +23691,11 @@
     if (offsetParent && (getNodeName(offsetParent) === "html" || getNodeName(offsetParent) === "body" && getComputedStyle$1(offsetParent).position === "static")) return window;
     return offsetParent || getContainingBlock(element) || window;
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/utils/getMainAxisFromPlacement.js
+// node_modules/@popperjs/core/lib/utils/getMainAxisFromPlacement.js
 function getMainAxisFromPlacement(placement) {
     return ["top", "bottom"].indexOf(placement) >= 0 ? "x" : "y";
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/utils/within.js
+// node_modules/@popperjs/core/lib/utils/within.js
 function within(min, value, max) {
     return max$2(min, min$2(value, max));
 }
@@ -24033,8 +23703,7 @@
     var v = within(min, value, max);
     return v > max ? max : v;
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/utils/getFreshSideObject.js
+// node_modules/@popperjs/core/lib/utils/getFreshSideObject.js
 function getFreshSideObject() {
     return {
         top: 0,
@@ -24043,21 +23712,18 @@
         left: 0
     };
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/utils/mergePaddingObject.js
+// node_modules/@popperjs/core/lib/utils/mergePaddingObject.js
 function mergePaddingObject(paddingObject) {
     return Object.assign({}, getFreshSideObject(), paddingObject);
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/utils/expandToHashMap.js
+// node_modules/@popperjs/core/lib/utils/expandToHashMap.js
 function expandToHashMap(value, keys) {
     return keys.reduce(function(hashMap, key) {
         hashMap[key] = value;
         return hashMap;
     }, {});
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/modifiers/arrow.js
+// node_modules/@popperjs/core/lib/modifiers/arrow.js
 var toPaddingObject = function toPaddingObject(padding, state) {
     padding = typeof padding === "function" ? padding(Object.assign({}, state.rects, { placement: state.placement })) : padding;
     return mergePaddingObject(typeof padding !== "number" ? padding : expandToHashMap(padding, basePlacements));
@@ -24107,13 +23773,11 @@
     requires: ["popperOffsets"],
     requiresIfExists: ["preventOverflow"]
 };
-//#endregion
-//#region node_modules/@popperjs/core/lib/utils/getVariation.js
+// node_modules/@popperjs/core/lib/utils/getVariation.js
 function getVariation(placement) {
     return placement.split("-")[1];
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/modifiers/computeStyles.js
+// node_modules/@popperjs/core/lib/modifiers/computeStyles.js
 var unsetSides = {
     top: "auto",
     right: "auto",
@@ -24219,8 +23883,7 @@
     fn: computeStyles,
     data: {}
 };
-//#endregion
-//#region node_modules/@popperjs/core/lib/modifiers/eventListeners.js
+// node_modules/@popperjs/core/lib/modifiers/eventListeners.js
 var passive = { passive: true };
 function effect(_ref) {
     var state = _ref.state, instance = _ref.instance, options = _ref.options;
@@ -24246,8 +23909,7 @@
     effect,
     data: {}
 };
-//#endregion
-//#region node_modules/@popperjs/core/lib/utils/getOppositePlacement.js
+// node_modules/@popperjs/core/lib/utils/getOppositePlacement.js
 var hash$1 = {
     left: "right",
     right: "left",
@@ -24259,8 +23921,7 @@
         return hash$1[matched];
     });
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/utils/getOppositeVariationPlacement.js
+// node_modules/@popperjs/core/lib/utils/getOppositeVariationPlacement.js
 var hash = {
     start: "end",
     end: "start"
@@ -24270,8 +23931,7 @@
         return hash[matched];
     });
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/dom-utils/getWindowScroll.js
+// node_modules/@popperjs/core/lib/dom-utils/getWindowScroll.js
 function getWindowScroll(node) {
     var win = getWindow(node);
     return {
@@ -24279,13 +23939,11 @@
         scrollTop: win.pageYOffset
     };
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/dom-utils/getWindowScrollBarX.js
+// node_modules/@popperjs/core/lib/dom-utils/getWindowScrollBarX.js
 function getWindowScrollBarX(element) {
     return getBoundingClientRect(getDocumentElement(element)).left + getWindowScroll(element).scrollLeft;
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/dom-utils/getViewportRect.js
+// node_modules/@popperjs/core/lib/dom-utils/getViewportRect.js
 function getViewportRect(element, strategy) {
     var win = getWindow(element);
     var html = getDocumentElement(element);
@@ -24310,8 +23968,7 @@
         y
     };
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/dom-utils/getDocumentRect.js
+// node_modules/@popperjs/core/lib/dom-utils/getDocumentRect.js
 function getDocumentRect(element) {
     var _element$ownerDocumen;
     var html = getDocumentElement(element);
@@ -24329,14 +23986,12 @@
         y
     };
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/dom-utils/isScrollParent.js
+// node_modules/@popperjs/core/lib/dom-utils/isScrollParent.js
 function isScrollParent(element) {
     var _getComputedStyle = getComputedStyle$1(element), overflow = _getComputedStyle.overflow, overflowX = _getComputedStyle.overflowX, overflowY = _getComputedStyle.overflowY;
     return /auto|scroll|overlay|hidden/.test(overflow + overflowY + overflowX);
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/dom-utils/getScrollParent.js
+// node_modules/@popperjs/core/lib/dom-utils/getScrollParent.js
 function getScrollParent(node) {
     if ([
         "html",
@@ -24346,8 +24001,7 @@
     if (isHTMLElement$1(node) && isScrollParent(node)) return node;
     return getScrollParent(getParentNode(node));
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/dom-utils/listScrollParents.js
+// node_modules/@popperjs/core/lib/dom-utils/listScrollParents.js
 function listScrollParents(element, list) {
     var _element$ownerDocumen;
     if (list === void 0) list = [];
@@ -24358,8 +24012,7 @@
     var updatedList = list.concat(target);
     return isBody ? updatedList : updatedList.concat(listScrollParents(getParentNode(target)));
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/utils/rectToClientRect.js
+// node_modules/@popperjs/core/lib/utils/rectToClientRect.js
 function rectToClientRect(rect) {
     return Object.assign({}, rect, {
         left: rect.x,
@@ -24368,8 +24021,7 @@
         bottom: rect.y + rect.height
     });
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/dom-utils/getClippingRect.js
+// node_modules/@popperjs/core/lib/dom-utils/getClippingRect.js
 function getInnerBoundingClientRect(element, strategy) {
     var rect = getBoundingClientRect(element, false, strategy === "fixed");
     rect.top = rect.top + element.clientTop;
@@ -24411,8 +24063,7 @@
     clippingRect.y = clippingRect.top;
     return clippingRect;
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/utils/computeOffsets.js
+// node_modules/@popperjs/core/lib/utils/computeOffsets.js
 function computeOffsets(_ref) {
     var reference = _ref.reference, element = _ref.element, placement = _ref.placement;
     var basePlacement = placement ? getBasePlacement(placement) : null;
@@ -24462,8 +24113,7 @@
     }
     return offsets;
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/utils/detectOverflow.js
+// node_modules/@popperjs/core/lib/utils/detectOverflow.js
 function detectOverflow(state, options) {
     if (options === void 0) options = {};
     var _options = options, _options$placement = _options.placement, placement = _options$placement === void 0 ? state.placement : _options$placement, _options$strategy = _options.strategy, strategy = _options$strategy === void 0 ? state.strategy : _options$strategy, _options$boundary = _options.boundary, boundary = _options$boundary === void 0 ? clippingParents : _options$boundary, _options$rootBoundary = _options.rootBoundary, rootBoundary = _options$rootBoundary === void 0 ? viewport : _options$rootBoundary, _options$elementConte = _options.elementContext, elementContext = _options$elementConte === void 0 ? popper : _options$elementConte, _options$altBoundary = _options.altBoundary, altBoundary = _options$altBoundary === void 0 ? false : _options$altBoundary, _options$padding = _options.padding, padding = _options$padding === void 0 ? 0 : _options$padding;
@@ -24498,8 +24148,7 @@
     }
     return overflowOffsets;
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/utils/computeAutoPlacement.js
+// node_modules/@popperjs/core/lib/utils/computeAutoPlacement.js
 function computeAutoPlacement(state, options) {
     if (options === void 0) options = {};
     var _options = options, placement = _options.placement, boundary = _options.boundary, rootBoundary = _options.rootBoundary, padding = _options.padding, flipVariations = _options.flipVariations, _options$allowedAutoP = _options.allowedAutoPlacements, allowedAutoPlacements = _options$allowedAutoP === void 0 ? placements : _options$allowedAutoP;
@@ -24524,8 +24173,7 @@
         return overflows[a] - overflows[b];
     });
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/modifiers/flip.js
+// node_modules/@popperjs/core/lib/modifiers/flip.js
 function getExpandedFallbackPlacements(placement) {
     if (getBasePlacement(placement) === "auto") return [];
     var oppositePlacement = getOppositePlacement(placement);
@@ -24615,8 +24263,7 @@
     requiresIfExists: ["offset"],
     data: { _skip: false }
 };
-//#endregion
-//#region node_modules/@popperjs/core/lib/modifiers/hide.js
+// node_modules/@popperjs/core/lib/modifiers/hide.js
 function getSideOffsets(overflow, rect, preventedOffsets) {
     if (preventedOffsets === void 0) preventedOffsets = {
         x: 0,
@@ -24668,8 +24315,7 @@
     requiresIfExists: ["preventOverflow"],
     fn: hide
 };
-//#endregion
-//#region node_modules/@popperjs/core/lib/modifiers/offset.js
+// node_modules/@popperjs/core/lib/modifiers/offset.js
 function distanceAndSkiddingToXY(placement, rects, offset) {
     var basePlacement = getBasePlacement(placement);
     var invertDistance = ["left", "top"].indexOf(basePlacement) >= 0 ? -1 : 1;
@@ -24705,8 +24351,7 @@
     requires: ["popperOffsets"],
     fn: offset$1
 };
-//#endregion
-//#region node_modules/@popperjs/core/lib/modifiers/popperOffsets.js
+// node_modules/@popperjs/core/lib/modifiers/popperOffsets.js
 function popperOffsets(_ref) {
     var state = _ref.state, name = _ref.name;
     state.modifiersData[name] = computeOffsets({
@@ -24723,13 +24368,11 @@
     fn: popperOffsets,
     data: {}
 };
-//#endregion
-//#region node_modules/@popperjs/core/lib/utils/getAltAxis.js
+// node_modules/@popperjs/core/lib/utils/getAltAxis.js
 function getAltAxis(axis) {
     return axis === "x" ? "y" : "x";
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/modifiers/preventOverflow.js
+// node_modules/@popperjs/core/lib/modifiers/preventOverflow.js
 function preventOverflow(_ref) {
     var state = _ref.state, options = _ref.options, name = _ref.name;
     var _options$mainAxis = options.mainAxis, checkMainAxis = _options$mainAxis === void 0 ? true : _options$mainAxis, _options$altAxis = options.altAxis, checkAltAxis = _options$altAxis === void 0 ? false : _options$altAxis, boundary = options.boundary, rootBoundary = options.rootBoundary, altBoundary = options.altBoundary, padding = options.padding, _options$tether = options.tether, tether = _options$tether === void 0 ? true : _options$tether, _options$tetherOffset = options.tetherOffset, tetherOffset = _options$tetherOffset === void 0 ? 0 : _options$tetherOffset;
@@ -24817,22 +24460,19 @@
     fn: preventOverflow,
     requiresIfExists: ["offset"]
 };
-//#endregion
-//#region node_modules/@popperjs/core/lib/dom-utils/getHTMLElementScroll.js
+// node_modules/@popperjs/core/lib/dom-utils/getHTMLElementScroll.js
 function getHTMLElementScroll(element) {
     return {
         scrollLeft: element.scrollLeft,
         scrollTop: element.scrollTop
     };
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/dom-utils/getNodeScroll.js
+// node_modules/@popperjs/core/lib/dom-utils/getNodeScroll.js
 function getNodeScroll(node) {
     if (node === getWindow(node) || !isHTMLElement$1(node)) return getWindowScroll(node);
     else return getHTMLElementScroll(node);
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/dom-utils/getCompositeRect.js
+// node_modules/@popperjs/core/lib/dom-utils/getCompositeRect.js
 function isElementScaled(element) {
     var rect = element.getBoundingClientRect();
     var scaleX = round$2(rect.width) / element.offsetWidth || 1;
@@ -24868,8 +24508,7 @@
         height: rect.height
     };
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/utils/orderModifiers.js
+// node_modules/@popperjs/core/lib/utils/orderModifiers.js
 function order(modifiers) {
     var map = /* @__PURE__ */ new Map();
     var visited = /* @__PURE__ */ new Set();
@@ -24900,8 +24539,7 @@
         }));
     }, []);
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/utils/debounce.js
+// node_modules/@popperjs/core/lib/utils/debounce.js
 function debounce$2(fn) {
     var pending;
     return function() {
@@ -24914,8 +24552,7 @@
         return pending;
     };
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/utils/mergeByName.js
+// node_modules/@popperjs/core/lib/utils/mergeByName.js
 function mergeByName(modifiers) {
     var merged = modifiers.reduce(function(merged, current) {
         var existing = merged[current.name];
@@ -24929,8 +24566,7 @@
         return merged[key];
     });
 }
-//#endregion
-//#region node_modules/@popperjs/core/lib/createPopper.js
+// node_modules/@popperjs/core/lib/createPopper.js
 var DEFAULT_OPTIONS = {
     placement: "bottom",
     modifiers: [],
@@ -25055,8 +24691,7 @@
     arrow_default,
     hide_default
 ] });
-//#endregion
-//#region node_modules/@mui/utils/useSlotProps/useSlotProps.mjs
+// node_modules/@mui/utils/useSlotProps/useSlotProps.mjs
 /**
 * @ignore - do not document.
 * Builds the props to be passed into the slot of an unstyled component.
@@ -25078,8 +24713,7 @@
         ref
     }, ownerState);
 }
-//#endregion
-//#region node_modules/@mui/utils/getReactElementRef/getReactElementRef.mjs
+// node_modules/@mui/utils/getReactElementRef/getReactElementRef.mjs
 /**
 * Returns the ref of a React element handling differences between React 19 and older versions.
 * It will throw runtime error if the element is not a valid React element.
@@ -25091,8 +24725,7 @@
     if (parseInt("19.3.0", 10) >= 19) return element?.props?.ref || null;
     return element?.ref || null;
 }
-//#endregion
-//#region node_modules/@mui/material/Portal/Portal.mjs
+// node_modules/@mui/material/Portal/Portal.mjs
 var import_react_dom = /* @__PURE__ */ __toESM(require_react_dom(), 1);
 function getContainer$1(container) {
     return typeof container === "function" ? container() : container;
@@ -25137,14 +24770,12 @@
     }
     return mountNode ? /*#__PURE__*/ import_react_dom.createPortal(children, mountNode) : mountNode;
 });
-//#endregion
-//#region node_modules/@mui/material/Popper/popperClasses.mjs
+// node_modules/@mui/material/Popper/popperClasses.mjs
 function getPopperUtilityClass(slot) {
     return generateUtilityClass("MuiPopper", slot);
 }
 generateUtilityClasses("MuiPopper", ["root"]);
-//#endregion
-//#region node_modules/@mui/material/Popper/BasePopper.mjs
+// node_modules/@mui/material/Popper/BasePopper.mjs
 function flipPlacement(placement, direction) {
     if (direction === "ltr") return placement;
     switch (placement) {
@@ -25262,8 +24893,7 @@
         children: typeof children === "function" ? children(childProps) : children
     });
 });
-//#endregion
-//#region node_modules/@mui/material/Popper/Popper.mjs
+// node_modules/@mui/material/Popper/Popper.mjs
 var PopperRoot = styled(/* @__PURE__ */ import_react.forwardRef(function Popper(props, forwardedRef) {
     const { anchorEl, children, container: containerProp, direction = "ltr", disablePortal = false, keepMounted = false, modifiers, open, placement = "bottom", popperOptions = defaultPopperOptions, popperRef, style, transition = false, slotProps = {}, slots = {}, ...other } = props;
     const [exited, setExited] = import_react.useState(true);
@@ -25357,14 +24987,12 @@
         ref
     });
 });
-//#endregion
-//#region node_modules/@mui/material/internal/svg-icons/Cancel.mjs
+// node_modules/@mui/material/internal/svg-icons/Cancel.mjs
 /**
 * @ignore - internal component.
 */
 var Cancel_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z" }), "Cancel");
-//#endregion
-//#region node_modules/@mui/material/Chip/chipClasses.mjs
+// node_modules/@mui/material/Chip/chipClasses.mjs
 function getChipUtilityClass(slot) {
     return generateUtilityClass("MuiChip", slot);
 }
@@ -25390,8 +25018,7 @@
     "deleteIcon",
     "focusVisible"
 ]);
-//#endregion
-//#region node_modules/@mui/material/Chip/Chip.mjs
+// node_modules/@mui/material/Chip/Chip.mjs
 var useUtilityClasses$85 = (ownerState) => {
     const { classes, disabled, size, color, onDelete, clickable, variant } = ownerState;
     return composeClasses({
@@ -25762,14 +25389,12 @@
         ]
     });
 });
-//#endregion
-//#region node_modules/@mui/material/internal/svg-icons/ArrowDropDown.mjs
+// node_modules/@mui/material/internal/svg-icons/ArrowDropDown.mjs
 /**
 * @ignore - internal component.
 */
 var ArrowDropDown_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M7 10l5 5 5-5z" }), "ArrowDropDown");
-//#endregion
-//#region node_modules/@mui/material/Fade/Fade.mjs
+// node_modules/@mui/material/Fade/Fade.mjs
 var styles$3 = {
     entering: { opacity: 1 },
     entered: { opacity: 1 },
@@ -25861,14 +25486,12 @@
         }
     });
 });
-//#endregion
-//#region node_modules/@mui/material/Backdrop/backdropClasses.mjs
+// node_modules/@mui/material/Backdrop/backdropClasses.mjs
 function getBackdropUtilityClass(slot) {
     return generateUtilityClass("MuiBackdrop", slot);
 }
 generateUtilityClasses("MuiBackdrop", ["root", "invisible"]);
-//#endregion
-//#region node_modules/@mui/material/Backdrop/Backdrop.mjs
+// node_modules/@mui/material/Backdrop/Backdrop.mjs
 var useUtilityClasses$84 = (ownerState) => {
     const { classes, invisible } = ownerState;
     return composeClasses({ root: ["root", invisible && "invisible"] }, getBackdropUtilityClass, classes);
@@ -25936,8 +25559,7 @@
         })
     });
 });
-//#endregion
-//#region node_modules/@mui/material/Badge/useBadge.mjs
+// node_modules/@mui/material/Badge/useBadge.mjs
 function useBadge(parameters) {
     const { badgeContent: badgeContentProp, invisible: invisibleProp = false, max: maxProp = 99, showZero = false } = parameters;
     const prevProps = usePreviousProps({
@@ -25955,8 +25577,7 @@
         displayValue
     };
 }
-//#endregion
-//#region node_modules/@mui/material/Badge/badgeClasses.mjs
+// node_modules/@mui/material/Badge/badgeClasses.mjs
 function getBadgeUtilityClass(slot) {
     return generateUtilityClass("MuiBadge", slot);
 }
@@ -25987,8 +25608,7 @@
     "anchorOriginBottomRightCircular",
     "anchorOriginBottomRightRectangular"
 ]);
-//#endregion
-//#region node_modules/@mui/material/Badge/Badge.mjs
+// node_modules/@mui/material/Badge/Badge.mjs
 var RADIUS_STANDARD = 10;
 var RADIUS_DOT = 4;
 var useUtilityClasses$83 = (ownerState) => {
@@ -26168,14 +25788,12 @@
         })]
     });
 });
-//#endregion
-//#region node_modules/@mui/material/BottomNavigation/bottomNavigationClasses.mjs
+// node_modules/@mui/material/BottomNavigation/bottomNavigationClasses.mjs
 function getBottomNavigationUtilityClass(slot) {
     return generateUtilityClass("MuiBottomNavigation", slot);
 }
 generateUtilityClasses("MuiBottomNavigation", ["root"]);
-//#endregion
-//#region node_modules/@mui/material/BottomNavigation/BottomNavigation.mjs
+// node_modules/@mui/material/BottomNavigation/BottomNavigation.mjs
 var useUtilityClasses$82 = (ownerState) => {
     const { classes } = ownerState;
     return composeClasses({ root: ["root"] }, getBottomNavigationUtilityClass, classes);
@@ -26219,8 +25837,7 @@
         })
     });
 });
-//#endregion
-//#region node_modules/@mui/material/BottomNavigationAction/bottomNavigationActionClasses.mjs
+// node_modules/@mui/material/BottomNavigationAction/bottomNavigationActionClasses.mjs
 function getBottomNavigationActionUtilityClass(slot) {
     return generateUtilityClass("MuiBottomNavigationAction", slot);
 }
@@ -26230,8 +25847,7 @@
     "selected",
     "label"
 ]);
-//#endregion
-//#region node_modules/@mui/material/BottomNavigationAction/BottomNavigationAction.mjs
+// node_modules/@mui/material/BottomNavigationAction/BottomNavigationAction.mjs
 var useUtilityClasses$81 = (ownerState) => {
     const { classes, showLabel, selected } = ownerState;
     return composeClasses({
@@ -26345,8 +25961,7 @@
         })]
     });
 });
-//#endregion
-//#region node_modules/@mui/material/Box/boxClasses.mjs
+// node_modules/@mui/material/Box/boxClasses.mjs
 var boxClasses = generateUtilityClasses("MuiBox", ["root"]);
 var Box = createBox({
     themeId: identifier_default,
@@ -26354,8 +25969,7 @@
     defaultClassName: boxClasses.root,
     generateClassName: ClassNameGenerator.generate
 });
-//#endregion
-//#region node_modules/@mui/material/Button/buttonClasses.mjs
+// node_modules/@mui/material/Button/buttonClasses.mjs
 function getButtonUtilityClass(slot) {
     return generateUtilityClass("MuiButton", slot);
 }
@@ -26389,20 +26003,17 @@
     "loadingPositionStart",
     "loadingPositionEnd"
 ]);
-//#endregion
-//#region node_modules/@mui/material/ButtonGroup/ButtonGroupContext.mjs
+// node_modules/@mui/material/ButtonGroup/ButtonGroupContext.mjs
 /**
 * @ignore - internal component.
 */
 var ButtonGroupContext = /*#__PURE__*/ import_react.createContext({});
-//#endregion
-//#region node_modules/@mui/material/ButtonGroup/ButtonGroupButtonContext.mjs
+// node_modules/@mui/material/ButtonGroup/ButtonGroupButtonContext.mjs
 /**
 * @ignore - internal component.
 */
 var ButtonGroupButtonContext = /*#__PURE__*/ import_react.createContext(void 0);
-//#endregion
-//#region node_modules/@mui/material/Button/Button.mjs
+// node_modules/@mui/material/Button/Button.mjs
 var useUtilityClasses$80 = (ownerState) => {
     const { color, disableElevation, fullWidth, size, variant, loading, loadingPosition, classes } = ownerState;
     const composedClasses = composeClasses({
@@ -26877,8 +26488,7 @@
         ]
     });
 });
-//#endregion
-//#region node_modules/@mui/utils/getValidReactChildren/getValidReactChildren.mjs
+// node_modules/@mui/utils/getValidReactChildren/getValidReactChildren.mjs
 /**
 * Gets only the valid children of a component,
 * and ignores any nullish or falsy child.
@@ -26888,14 +26498,12 @@
 function getValidReactChildren(children) {
     return import_react.Children.toArray(children).filter((child) => /*#__PURE__*/ import_react.isValidElement(child));
 }
-//#endregion
-//#region node_modules/@mui/material/Card/cardClasses.mjs
+// node_modules/@mui/material/Card/cardClasses.mjs
 function getCardUtilityClass(slot) {
     return generateUtilityClass("MuiCard", slot);
 }
 generateUtilityClasses("MuiCard", ["root"]);
-//#endregion
-//#region node_modules/@mui/material/Card/Card.mjs
+// node_modules/@mui/material/Card/Card.mjs
 var useUtilityClasses$79 = (ownerState) => {
     const { classes } = ownerState;
     return composeClasses({ root: ["root"] }, getCardUtilityClass, classes);
@@ -26923,14 +26531,12 @@
         ...other
     });
 });
-//#endregion
-//#region node_modules/@mui/material/CardContent/cardContentClasses.mjs
+// node_modules/@mui/material/CardContent/cardContentClasses.mjs
 function getCardContentUtilityClass(slot) {
     return generateUtilityClass("MuiCardContent", slot);
 }
 generateUtilityClasses("MuiCardContent", ["root"]);
-//#endregion
-//#region node_modules/@mui/material/CardContent/CardContent.mjs
+// node_modules/@mui/material/CardContent/CardContent.mjs
 var useUtilityClasses$78 = (ownerState) => {
     const { classes } = ownerState;
     return composeClasses({ root: ["root"] }, getCardContentUtilityClass, classes);
@@ -26961,8 +26567,7 @@
         ...other
     });
 });
-//#endregion
-//#region node_modules/@mui/material/internal/switchBaseClasses.mjs
+// node_modules/@mui/material/internal/switchBaseClasses.mjs
 function getSwitchBaseUtilityClass(slot) {
     return generateUtilityClass("PrivateSwitchBase", slot);
 }
@@ -26974,8 +26579,7 @@
     "edgeStart",
     "edgeEnd"
 ]);
-//#endregion
-//#region node_modules/@mui/material/internal/SwitchBase.mjs
+// node_modules/@mui/material/internal/SwitchBase.mjs
 var useUtilityClasses$77 = (ownerState) => {
     const { classes, checked, disabled, edge } = ownerState;
     return composeClasses({
@@ -27136,26 +26740,22 @@
         children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(InputSlot, { ...inputSlotProps }), checked ? checkedIcon : icon]
     });
 });
-//#endregion
-//#region node_modules/@mui/material/internal/svg-icons/CheckBoxOutlineBlank.mjs
+// node_modules/@mui/material/internal/svg-icons/CheckBoxOutlineBlank.mjs
 /**
 * @ignore - internal component.
 */
 var CheckBoxOutlineBlank_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z" }), "CheckBoxOutlineBlank");
-//#endregion
-//#region node_modules/@mui/material/internal/svg-icons/CheckBox.mjs
+// node_modules/@mui/material/internal/svg-icons/CheckBox.mjs
 /**
 * @ignore - internal component.
 */
 var CheckBox_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" }), "CheckBox");
-//#endregion
-//#region node_modules/@mui/material/internal/svg-icons/IndeterminateCheckBox.mjs
+// node_modules/@mui/material/internal/svg-icons/IndeterminateCheckBox.mjs
 /**
 * @ignore - internal component.
 */
 var IndeterminateCheckBox_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10H7v-2h10v2z" }), "IndeterminateCheckBox");
-//#endregion
-//#region node_modules/@mui/material/Checkbox/Checkbox.mjs
+// node_modules/@mui/material/Checkbox/Checkbox.mjs
 var useUtilityClasses$76 = (ownerState) => {
     const { classes, indeterminate, color, size } = ownerState;
     const composedClasses = composeClasses({ root: [
@@ -27265,8 +26865,7 @@
         classes
     });
 });
-//#endregion
-//#region node_modules/@mui/material/Container/Container.mjs
+// node_modules/@mui/material/Container/Container.mjs
 var Container = createContainer({
     createStyledComponent: styled("div", {
         name: "MuiContainer",
@@ -27286,8 +26885,7 @@
         name: "MuiContainer"
     })
 });
-//#endregion
-//#region node_modules/@mui/material/CssBaseline/CssBaseline.mjs
+// node_modules/@mui/material/CssBaseline/CssBaseline.mjs
 var isDynamicSupport = typeof globalCss({}) === "function";
 var html = (theme, enableColorScheme) => ({
     WebkitFontSmoothing: "antialiased",
@@ -27354,14 +26952,12 @@
         children
     ] });
 }
-//#endregion
-//#region node_modules/@mui/utils/getScrollbarSize/getScrollbarSize.mjs
+// node_modules/@mui/utils/getScrollbarSize/getScrollbarSize.mjs
 function getScrollbarSize(win = window) {
     const documentWidth = win.document.documentElement.clientWidth;
     return win.innerWidth - documentWidth;
 }
-//#endregion
-//#region node_modules/@mui/material/Modal/ModalManager.mjs
+// node_modules/@mui/material/Modal/ModalManager.mjs
 function isOverflowing(container) {
     const doc = ownerDocument(container);
     if (container === doc.body || container === doc.documentElement) return ownerWindow(container).innerWidth > doc.documentElement.clientWidth;
@@ -27525,11 +27121,9 @@
         return this.modals.length > 0 && this.modals[this.modals.length - 1] === modal;
     }
 };
-//#endregion
-//#region node_modules/@mui/material/utils/contains.mjs
+// node_modules/@mui/material/utils/contains.mjs
 var contains_default = contains$1;
-//#endregion
-//#region node_modules/@mui/material/utils/focusable.mjs
+// node_modules/@mui/material/utils/focusable.mjs
 var FOCUSABLE_ATTRIBUTE = "data-mui-focusable";
 /**
 * Returns the element marked as the initial focus target inside a focus trap.
@@ -27540,8 +27134,7 @@
     if (!rootElement) return null;
     return rootElement.hasAttribute("data-mui-focusable") ? rootElement : rootElement.querySelector(`[${FOCUSABLE_ATTRIBUTE}]`);
 }
-//#endregion
-//#region node_modules/@mui/material/Unstable_TrapFocus/FocusTrap.mjs
+// node_modules/@mui/material/Unstable_TrapFocus/FocusTrap.mjs
 var candidatesSelector = [
     "input",
     "select",
@@ -27728,8 +27321,7 @@
         })
     ] });
 }
-//#endregion
-//#region node_modules/@mui/material/Modal/useModal.mjs
+// node_modules/@mui/material/Modal/useModal.mjs
 function getContainer(container) {
     return typeof container === "function" ? container() : container;
 }
@@ -27852,8 +27444,7 @@
         hasTransition
     };
 }
-//#endregion
-//#region node_modules/@mui/material/Modal/modalClasses.mjs
+// node_modules/@mui/material/Modal/modalClasses.mjs
 function getModalUtilityClass(slot) {
     return generateUtilityClass("MuiModal", slot);
 }
@@ -27862,8 +27453,7 @@
     "hidden",
     "backdrop"
 ]);
-//#endregion
-//#region node_modules/@mui/material/Modal/Modal.mjs
+// node_modules/@mui/material/Modal/Modal.mjs
 var useUtilityClasses$75 = (ownerState) => {
     const { open, exited, classes } = ownerState;
     return composeClasses({
@@ -27989,8 +27579,7 @@
         })
     });
 });
-//#endregion
-//#region node_modules/@mui/material/Dialog/dialogClasses.mjs
+// node_modules/@mui/material/Dialog/dialogClasses.mjs
 function getDialogUtilityClass(slot) {
     return generateUtilityClass("MuiDialog", slot);
 }
@@ -28010,11 +27599,9 @@
     "paperFullWidth",
     "paperFullScreen"
 ]);
-//#endregion
-//#region node_modules/@mui/material/Dialog/DialogContext.mjs
+// node_modules/@mui/material/Dialog/DialogContext.mjs
 var DialogContext = /*#__PURE__*/ import_react.createContext({});
-//#endregion
-//#region node_modules/@mui/material/Dialog/Dialog.mjs
+// node_modules/@mui/material/Dialog/Dialog.mjs
 var DialogBackdrop = styled(Backdrop, {
     name: "MuiDialog",
     slot: "Backdrop"
@@ -28276,14 +27863,12 @@
         })
     });
 });
-//#endregion
-//#region node_modules/@mui/material/DialogActions/dialogActionsClasses.mjs
+// node_modules/@mui/material/DialogActions/dialogActionsClasses.mjs
 function getDialogActionsUtilityClass(slot) {
     return generateUtilityClass("MuiDialogActions", slot);
 }
 generateUtilityClasses("MuiDialogActions", ["root", "spacing"]);
-//#endregion
-//#region node_modules/@mui/material/DialogActions/DialogActions.mjs
+// node_modules/@mui/material/DialogActions/DialogActions.mjs
 var useUtilityClasses$73 = (ownerState) => {
     const { classes, disableSpacing } = ownerState;
     return composeClasses({ root: ["root", !disableSpacing && "spacing"] }, getDialogActionsUtilityClass, classes);
@@ -28324,20 +27909,17 @@
         ...other
     });
 });
-//#endregion
-//#region node_modules/@mui/material/DialogContent/dialogContentClasses.mjs
+// node_modules/@mui/material/DialogContent/dialogContentClasses.mjs
 function getDialogContentUtilityClass(slot) {
     return generateUtilityClass("MuiDialogContent", slot);
 }
 generateUtilityClasses("MuiDialogContent", ["root", "dividers"]);
-//#endregion
-//#region node_modules/@mui/material/DialogTitle/dialogTitleClasses.mjs
+// node_modules/@mui/material/DialogTitle/dialogTitleClasses.mjs
 function getDialogTitleUtilityClass(slot) {
     return generateUtilityClass("MuiDialogTitle", slot);
 }
 var dialogTitleClasses = generateUtilityClasses("MuiDialogTitle", ["root"]);
-//#endregion
-//#region node_modules/@mui/material/DialogContent/DialogContent.mjs
+// node_modules/@mui/material/DialogContent/DialogContent.mjs
 var useUtilityClasses$72 = (ownerState) => {
     const { classes, dividers } = ownerState;
     return composeClasses({ root: ["root", dividers && "dividers"] }, getDialogContentUtilityClass, classes);
@@ -28384,14 +27966,12 @@
         ...other
     });
 });
-//#endregion
-//#region node_modules/@mui/material/DialogContentText/dialogContentTextClasses.mjs
+// node_modules/@mui/material/DialogContentText/dialogContentTextClasses.mjs
 function getDialogContentTextUtilityClass(slot) {
     return generateUtilityClass("MuiDialogContentText", slot);
 }
 generateUtilityClasses("MuiDialogContentText", ["root"]);
-//#endregion
-//#region node_modules/@mui/material/DialogContentText/DialogContentText.mjs
+// node_modules/@mui/material/DialogContentText/DialogContentText.mjs
 var useUtilityClasses$71 = (ownerState) => {
     const { classes } = ownerState;
     const composedClasses = composeClasses({ root: ["root"] }, getDialogContentTextUtilityClass, classes);
@@ -28423,8 +28003,7 @@
         classes
     });
 });
-//#endregion
-//#region node_modules/@mui/material/DialogTitle/DialogTitle.mjs
+// node_modules/@mui/material/DialogTitle/DialogTitle.mjs
 var useUtilityClasses$70 = (ownerState) => {
     const { classes } = ownerState;
     return composeClasses({ root: ["root"] }, getDialogTitleUtilityClass, classes);
@@ -28455,8 +28034,7 @@
         ...other
     });
 });
-//#endregion
-//#region node_modules/@mui/material/Divider/dividerClasses.mjs
+// node_modules/@mui/material/Divider/dividerClasses.mjs
 function getDividerUtilityClass(slot) {
     return generateUtilityClass("MuiDivider", slot);
 }
@@ -28474,8 +28052,7 @@
     "wrapper",
     "wrapperVertical"
 ]);
-//#endregion
-//#region node_modules/@mui/material/Divider/Divider.mjs
+// node_modules/@mui/material/Divider/Divider.mjs
 var useUtilityClasses$69 = (ownerState) => {
     const { absolute, children, classes, flexItem, orientation, textAlign, variant } = ownerState;
     return composeClasses({
@@ -28665,8 +28242,7 @@
         }) : null
     });
 });
-//#endregion
-//#region node_modules/@mui/material/Slide/Slide.mjs
+// node_modules/@mui/material/Slide/Slide.mjs
 var hiddenStyles$1 = { visibility: "hidden" };
 var DEFAULT_TRANSLATE_OPTIONS = {};
 /**
@@ -28845,8 +28421,7 @@
         }
     });
 });
-//#endregion
-//#region node_modules/@mui/material/Select/selectClasses.mjs
+// node_modules/@mui/material/Select/selectClasses.mjs
 function getSelectUtilityClasses(slot) {
     return generateUtilityClass("MuiSelect", slot);
 }
@@ -28864,8 +28439,7 @@
     "nativeInput",
     "error"
 ]);
-//#endregion
-//#region node_modules/@mui/material/FilledInput/FilledInput.mjs
+// node_modules/@mui/material/FilledInput/FilledInput.mjs
 var useUtilityClasses$68 = (ownerState) => {
     const { classes, disableUnderline, startAdornment, endAdornment, size, hiddenLabel, multiline } = ownerState;
     const composedClasses = composeClasses({
@@ -29096,8 +28670,7 @@
     });
 });
 FilledInput.muiName = "Input";
-//#endregion
-//#region node_modules/@mui/material/FormControl/formControlClasses.mjs
+// node_modules/@mui/material/FormControl/formControlClasses.mjs
 function getFormControlUtilityClasses(slot) {
     return generateUtilityClass("MuiFormControl", slot);
 }
@@ -29109,8 +28682,7 @@
     "fullWidth",
     "disabled"
 ]);
-//#endregion
-//#region node_modules/@mui/material/FormControl/FormControl.mjs
+// node_modules/@mui/material/FormControl/FormControl.mjs
 var useUtilityClasses$67 = (ownerState) => {
     const { classes, margin, fullWidth } = ownerState;
     return composeClasses({ root: [
@@ -29284,8 +28856,7 @@
         })
     });
 });
-//#endregion
-//#region node_modules/@mui/material/FormControlLabel/FormControlLabel.mjs
+// node_modules/@mui/material/FormControlLabel/FormControlLabel.mjs
 var useUtilityClasses$66 = (ownerState) => {
     const { classes, disabled, labelPlacement, error, required } = ownerState;
     return composeClasses({
@@ -29412,8 +28983,7 @@
         })] }) : label]
     });
 });
-//#endregion
-//#region node_modules/@mui/material/FormGroup/formGroupClasses.mjs
+// node_modules/@mui/material/FormGroup/formGroupClasses.mjs
 function getFormGroupUtilityClass(slot) {
     return generateUtilityClass("MuiFormGroup", slot);
 }
@@ -29422,8 +28992,7 @@
     "row",
     "error"
 ]);
-//#endregion
-//#region node_modules/@mui/material/FormGroup/FormGroup.mjs
+// node_modules/@mui/material/FormGroup/FormGroup.mjs
 var useUtilityClasses$65 = (ownerState) => {
     const { classes, row, error } = ownerState;
     return composeClasses({ root: [
@@ -29476,8 +29045,7 @@
         ...other
     });
 });
-//#endregion
-//#region node_modules/@mui/material/FormHelperText/FormHelperText.mjs
+// node_modules/@mui/material/FormHelperText/FormHelperText.mjs
 var _span$3;
 var useUtilityClasses$64 = (ownerState) => {
     const { classes, contained, size, disabled, error, filled, focused, required } = ownerState;
@@ -29570,8 +29138,7 @@
         })) : children
     });
 });
-//#endregion
-//#region node_modules/@mui/material/FormLabel/FormLabel.mjs
+// node_modules/@mui/material/FormLabel/FormLabel.mjs
 var useUtilityClasses$63 = (ownerState) => {
     const { classes, color, focused, disabled, error, filled, required } = ownerState;
     return composeClasses({
@@ -29661,8 +29228,7 @@
         })]
     });
 });
-//#endregion
-//#region node_modules/@mui/material/Grow/Grow.mjs
+// node_modules/@mui/material/Grow/Grow.mjs
 function getScale$1(value) {
     return `scale(${value}, ${value ** 2})`;
 }
@@ -29794,8 +29360,7 @@
     });
 });
 if (Grow) Grow.muiSupportAuto = true;
-//#endregion
-//#region node_modules/@mui/material/InputLabel/inputLabelClasses.mjs
+// node_modules/@mui/material/InputLabel/inputLabelClasses.mjs
 function getInputLabelUtilityClasses(slot) {
     return generateUtilityClass("MuiInputLabel", slot);
 }
@@ -29814,8 +29379,7 @@
     "filled",
     "outlined"
 ]);
-//#endregion
-//#region node_modules/@mui/material/Input/Input.mjs
+// node_modules/@mui/material/Input/Input.mjs
 var useUtilityClasses$62 = (ownerState) => {
     const { classes, disableUnderline } = ownerState;
     const composedClasses = composeClasses({
@@ -29922,8 +29486,7 @@
     });
 });
 Input.muiName = "Input";
-//#endregion
-//#region node_modules/@mui/material/InputAdornment/inputAdornmentClasses.mjs
+// node_modules/@mui/material/InputAdornment/inputAdornmentClasses.mjs
 function getInputAdornmentUtilityClass(slot) {
     return generateUtilityClass("MuiInputAdornment", slot);
 }
@@ -29938,8 +29501,7 @@
     "hiddenLabel",
     "sizeSmall"
 ]);
-//#endregion
-//#region node_modules/@mui/material/InputAdornment/InputAdornment.mjs
+// node_modules/@mui/material/InputAdornment/InputAdornment.mjs
 var _span$2;
 var overridesResolver$2 = (props, styles) => {
     const { ownerState } = props;
@@ -30028,8 +29590,7 @@
         })
     });
 });
-//#endregion
-//#region node_modules/@mui/material/InputLabel/InputLabel.mjs
+// node_modules/@mui/material/InputLabel/InputLabel.mjs
 var useUtilityClasses$60 = (ownerState) => {
     const { classes, formControl, size, shrink, disableAnimation, variant, required } = ownerState;
     const composedClasses = composeClasses({
@@ -30198,8 +29759,7 @@
         classes
     });
 });
-//#endregion
-//#region node_modules/@mui/material/LinearProgress/linearProgressClasses.mjs
+// node_modules/@mui/material/LinearProgress/linearProgressClasses.mjs
 function getLinearProgressUtilityClass(slot) {
     return generateUtilityClass("MuiLinearProgress", slot);
 }
@@ -30216,8 +29776,7 @@
     "bar1",
     "bar2"
 ]);
-//#endregion
-//#region node_modules/@mui/material/LinearProgress/LinearProgress.mjs
+// node_modules/@mui/material/LinearProgress/LinearProgress.mjs
 var TRANSITION_DURATION = 4;
 var EMPTY_STYLE = {};
 var indeterminate1Keyframe = keyframes`
@@ -30571,8 +30130,7 @@
         ]
     });
 });
-//#endregion
-//#region node_modules/@mui/material/Link/linkClasses.mjs
+// node_modules/@mui/material/Link/linkClasses.mjs
 function getLinkUtilityClass(slot) {
     return generateUtilityClass("MuiLink", slot);
 }
@@ -30584,8 +30142,7 @@
     "button",
     "focusVisible"
 ]);
-//#endregion
-//#region node_modules/@mui/material/Link/getTextDecoration.mjs
+// node_modules/@mui/material/Link/getTextDecoration.mjs
 var getTextDecoration = ({ theme, ownerState }) => {
     const transformedColor = ownerState.color;
     if ("colorSpace" in theme && theme.colorSpace) {
@@ -30597,8 +30154,7 @@
     if ("vars" in theme && channelColor) return `rgba(${channelColor} / 0.4)`;
     return alpha(color, .4);
 };
-//#endregion
-//#region node_modules/@mui/material/Link/Link.mjs
+// node_modules/@mui/material/Link/Link.mjs
 var v6Colors = {
     primary: true,
     secondary: true,
@@ -30760,14 +30316,12 @@
         }
     });
 });
-//#endregion
-//#region node_modules/@mui/material/List/ListContext.mjs
+// node_modules/@mui/material/List/ListContext.mjs
 /**
 * @ignore - internal component.
 */
 var ListContext = /*#__PURE__*/ import_react.createContext({});
-//#endregion
-//#region node_modules/@mui/material/List/listClasses.mjs
+// node_modules/@mui/material/List/listClasses.mjs
 function getListUtilityClass(slot) {
     return generateUtilityClass("MuiList", slot);
 }
@@ -30777,8 +30331,7 @@
     "dense",
     "subheader"
 ]);
-//#endregion
-//#region node_modules/@mui/material/List/List.mjs
+// node_modules/@mui/material/List/List.mjs
 var useUtilityClasses$57 = (ownerState) => {
     const { classes, disablePadding, dense, subheader } = ownerState;
     return composeClasses({ root: [
@@ -30845,8 +30398,7 @@
         })
     });
 });
-//#endregion
-//#region node_modules/@mui/material/ListItem/listItemClasses.mjs
+// node_modules/@mui/material/ListItem/listItemClasses.mjs
 function getListItemUtilityClass(slot) {
     return generateUtilityClass("MuiListItem", slot);
 }
@@ -30859,14 +30411,12 @@
     "padding",
     "secondaryAction"
 ]);
-//#endregion
-//#region node_modules/@mui/material/ListItemSecondaryAction/listItemSecondaryActionClasses.mjs
+// node_modules/@mui/material/ListItemSecondaryAction/listItemSecondaryActionClasses.mjs
 function getListItemSecondaryActionClassesUtilityClass(slot) {
     return generateUtilityClass("MuiListItemSecondaryAction", slot);
 }
 generateUtilityClasses("MuiListItemSecondaryAction", ["root", "disableGutters"]);
-//#endregion
-//#region node_modules/@mui/material/ListItemSecondaryAction/ListItemSecondaryAction.mjs
+// node_modules/@mui/material/ListItemSecondaryAction/ListItemSecondaryAction.mjs
 var useUtilityClasses$56 = (ownerState) => {
     const { disableGutters, classes } = ownerState;
     return composeClasses({ root: ["root", disableGutters && "disableGutters"] }, getListItemSecondaryActionClassesUtilityClass, classes);
@@ -30912,8 +30462,7 @@
     });
 });
 ListItemSecondaryAction.muiName = "ListItemSecondaryAction";
-//#endregion
-//#region node_modules/@mui/material/ListItem/ListItem.mjs
+// node_modules/@mui/material/ListItem/ListItem.mjs
 var overridesResolver$1 = (props, styles) => {
     const { ownerState } = props;
     return [
@@ -31070,11 +30619,9 @@
         })
     });
 });
-//#endregion
-//#region node_modules/@mui/material/ListItemIcon/listItemIconClasses.mjs
+// node_modules/@mui/material/ListItemIcon/listItemIconClasses.mjs
 var listItemIconClasses = generateUtilityClasses("MuiListItemIcon", ["root", "alignItemsFlexStart"]);
-//#endregion
-//#region node_modules/@mui/material/ListItemText/listItemTextClasses.mjs
+// node_modules/@mui/material/ListItemText/listItemTextClasses.mjs
 var listItemTextClasses = generateUtilityClasses("MuiListItemText", [
     "root",
     "multiline",
@@ -31083,16 +30630,14 @@
     "primary",
     "secondary"
 ]);
-//#endregion
-//#region node_modules/@mui/utils/useRovingTabIndex/RovingTabIndexContext.mjs
+// node_modules/@mui/utils/useRovingTabIndex/RovingTabIndexContext.mjs
 var RovingTabIndexContext = /*#__PURE__*/ import_react.createContext(void 0);
 function useRovingTabIndexContext() {
     const context = import_react.useContext(RovingTabIndexContext);
     if (context === void 0) throw new Error("MUI: RovingTabIndexContext is missing. Roving tab index items must be placed within a roving tab index provider.");
     return context;
 }
-//#endregion
-//#region node_modules/@mui/utils/fastObjectShallowCompare/fastObjectShallowCompare.mjs
+// node_modules/@mui/utils/fastObjectShallowCompare/fastObjectShallowCompare.mjs
 var is$1 = Object.is;
 /**
 * Fast shallow compare for plain objects.
@@ -31112,8 +30657,7 @@
     for (const _ in b) bLength += 1;
     return aLength === bLength;
 }
-//#endregion
-//#region node_modules/@mui/utils/useRovingTabIndex/useRovingTabIndex.mjs
+// node_modules/@mui/utils/useRovingTabIndex/useRovingTabIndex.mjs
 var SUPPORTED_KEYS = [
     "ArrowRight",
     "ArrowLeft",
@@ -31497,11 +31041,9 @@
         });
     };
 }
-//#endregion
-//#region node_modules/@mui/material/utils/getScrollbarSize.mjs
+// node_modules/@mui/material/utils/getScrollbarSize.mjs
 var getScrollbarSize_default = getScrollbarSize;
-//#endregion
-//#region node_modules/@mui/material/utils/focusWithVisible.mjs
+// node_modules/@mui/material/utils/focusWithVisible.mjs
 /**
 * If `focusSource` is present, attempt to pass `focusVisible` through `focus()` options.
 * Fall back to a plain focus call when the browser does not support it.
@@ -31517,34 +31059,29 @@
         element.focus();
     }
 }
-//#endregion
-//#region node_modules/@mui/material/Select/utils/getOpenInteractionType.mjs
+// node_modules/@mui/material/Select/utils/getOpenInteractionType.mjs
 function getOpenInteractionType(event) {
     if (!event) return null;
     if (event.type === "mousedown" || event.type === "pointerdown" || event.type === "touchstart") return "pointer";
     if (event.type === "keydown" || event.type === "click" && event.detail === 0) return "keyboard";
     return null;
 }
-//#endregion
-//#region node_modules/@mui/material/Select/utils/isEmpty.mjs
+// node_modules/@mui/material/Select/utils/isEmpty.mjs
 function isEmpty(display) {
     return display == null || typeof display === "string" && !display.trim();
 }
-//#endregion
-//#region node_modules/@mui/material/Select/utils/areEqualValues.mjs
+// node_modules/@mui/material/Select/utils/areEqualValues.mjs
 function areEqualValues(a, b) {
     if (typeof b === "object" && b !== null) return a === b;
     return String(a) === String(b);
 }
-//#endregion
-//#region node_modules/@mui/material/Select/utils/SelectFocusSourceContext.mjs
+// node_modules/@mui/material/Select/utils/SelectFocusSourceContext.mjs
 var SelectFocusSourceContext = /*#__PURE__*/ import_react.createContext(null);
 function useSelectFocusSource() {
     return import_react.useContext(SelectFocusSourceContext);
 }
 var SelectFocusSourceProvider = SelectFocusSourceContext.Provider;
-//#endregion
-//#region node_modules/@mui/material/MenuList/MenuListContext.mjs
+// node_modules/@mui/material/MenuList/MenuListContext.mjs
 /**
 * @ignore - internal component.
 */
@@ -31554,8 +31091,7 @@
     if (context === void 0) throw new Error("MUI: MenuListContext is missing. MenuItems must be placed within Menu or MenuList.");
     return context;
 }
-//#endregion
-//#region node_modules/@mui/material/MenuList/MenuList.mjs
+// node_modules/@mui/material/MenuList/MenuList.mjs
 function getItemText(itemOrElement) {
     const element = itemOrElement?.element ?? itemOrElement;
     if (!element) return "";
@@ -31724,14 +31260,12 @@
         })
     });
 });
-//#endregion
-//#region node_modules/@mui/material/Popover/popoverClasses.mjs
+// node_modules/@mui/material/Popover/popoverClasses.mjs
 function getPopoverUtilityClass(slot) {
     return generateUtilityClass("MuiPopover", slot);
 }
 generateUtilityClasses("MuiPopover", ["root", "paper"]);
-//#endregion
-//#region node_modules/@mui/material/Popover/Popover.mjs
+// node_modules/@mui/material/Popover/Popover.mjs
 function getOffsetTop(rect, vertical) {
     let offset = 0;
     if (typeof vertical === "number") offset = vertical;
@@ -31989,8 +31523,7 @@
         })
     });
 });
-//#endregion
-//#region node_modules/@mui/material/Menu/menuClasses.mjs
+// node_modules/@mui/material/Menu/menuClasses.mjs
 function getMenuUtilityClass(slot) {
     return generateUtilityClass("MuiMenu", slot);
 }
@@ -31999,8 +31532,7 @@
     "paper",
     "list"
 ]);
-//#endregion
-//#region node_modules/@mui/material/Menu/Menu.mjs
+// node_modules/@mui/material/Menu/Menu.mjs
 var RTL_ORIGIN = {
     vertical: "top",
     horizontal: "right"
@@ -32137,8 +31669,7 @@
         })
     });
 });
-//#endregion
-//#region node_modules/@mui/material/MenuItem/MenuItem.mjs
+// node_modules/@mui/material/MenuItem/MenuItem.mjs
 var overridesResolver = (props, styles) => {
     const { ownerState } = props;
     return [
@@ -32303,8 +31834,7 @@
         })
     });
 });
-//#endregion
-//#region node_modules/@mui/material/NativeSelect/NativeSelectInput.mjs
+// node_modules/@mui/material/NativeSelect/NativeSelectInput.mjs
 var useUtilityClasses$51 = (ownerState) => {
     const { classes, variant, disabled, multiple, open, error } = ownerState;
     return composeClasses({
@@ -32444,8 +31974,7 @@
         className: classes.icon
     })] });
 });
-//#endregion
-//#region node_modules/@mui/material/NoSsr/NoSsr.mjs
+// node_modules/@mui/material/NoSsr/NoSsr.mjs
 /**
 * NoSsr purposely removes components from the subject of Server Side Rendering (SSR).
 *
@@ -32475,8 +32004,7 @@
     }, [defer]);
     return mountedState ? children : fallback;
 }
-//#endregion
-//#region node_modules/@mui/material/OutlinedInput/NotchedOutline.mjs
+// node_modules/@mui/material/OutlinedInput/NotchedOutline.mjs
 var _span$1;
 var NotchedOutlineRoot$1 = styled("fieldset", {
     name: "MuiNotchedOutlined",
@@ -32578,8 +32106,7 @@
         })
     });
 }
-//#endregion
-//#region node_modules/@mui/material/OutlinedInput/OutlinedInput.mjs
+// node_modules/@mui/material/OutlinedInput/OutlinedInput.mjs
 var useUtilityClasses$50 = (ownerState) => {
     const { classes } = ownerState;
     const composedClasses = composeClasses({
@@ -32757,8 +32284,7 @@
     });
 });
 OutlinedInput.muiName = "Input";
-//#endregion
-//#region node_modules/@mui/utils/visuallyHidden/visuallyHidden.mjs
+// node_modules/@mui/utils/visuallyHidden/visuallyHidden.mjs
 var visuallyHidden = {
     border: 0,
     clipPath: "inset(50%)",
@@ -32770,8 +32296,7 @@
     whiteSpace: "nowrap",
     width: "1px"
 };
-//#endregion
-//#region node_modules/@mui/material/Select/utils/closedTypeahead.mjs
+// node_modules/@mui/material/Select/utils/closedTypeahead.mjs
 function hasOwnValueProp(child) {
     return Object.prototype.hasOwnProperty.call(child.props, "value");
 }
@@ -32816,8 +32341,7 @@
         selectedIndex
     };
 }
-//#endregion
-//#region node_modules/@mui/material/Select/SelectInput.mjs
+// node_modules/@mui/material/Select/SelectInput.mjs
 var _span;
 var OPENING_MOUSE_UP_BOUNDARY_OFFSET = 2;
 var SELECTED_MOUSE_UP_DELAY = 400;
@@ -33381,8 +32905,7 @@
         })
     ] });
 });
-//#endregion
-//#region node_modules/@mui/material/Select/Select.mjs
+// node_modules/@mui/material/Select/Select.mjs
 var useUtilityClasses$48 = (ownerState) => {
     const { classes } = ownerState;
     const composedClasses = composeClasses({ root: ["root"] }, getSelectUtilityClasses, classes);
@@ -33463,8 +32986,7 @@
     }) });
 });
 Select.muiName = "Select";
-//#endregion
-//#region node_modules/@mui/material/Skeleton/skeletonClasses.mjs
+// node_modules/@mui/material/Skeleton/skeletonClasses.mjs
 function getSkeletonUtilityClass(slot) {
     return generateUtilityClass("MuiSkeleton", slot);
 }
@@ -33480,8 +33002,7 @@
     "fitContent",
     "heightAuto"
 ]);
-//#endregion
-//#region node_modules/@mui/material/Skeleton/Skeleton.mjs
+// node_modules/@mui/material/Skeleton/Skeleton.mjs
 var useUtilityClasses$47 = (ownerState) => {
     const { classes, variant, animation, hasChildren, width, height } = ownerState;
     return composeClasses({ root: [
@@ -33656,13 +33177,11 @@
         }
     });
 });
-//#endregion
-//#region node_modules/@mui/material/utils/areArraysEqual.mjs
+// node_modules/@mui/material/utils/areArraysEqual.mjs
 function areArraysEqual(array1, array2, itemComparer = (a, b) => a === b) {
     return array1.length === array2.length && array1.every((value, index) => itemComparer(value, array2[index]));
 }
-//#endregion
-//#region node_modules/@mui/material/Slider/useSlider.mjs
+// node_modules/@mui/material/Slider/useSlider.mjs
 var INTENTIONAL_DRAG_COUNT_THRESHOLD = 2;
 var EMPTY_MARKS = [];
 var EMPTY_OBJ = {};
@@ -34210,8 +33729,7 @@
         getThumbStyle
     };
 }
-//#endregion
-//#region node_modules/@mui/material/Slider/SliderValueLabel.mjs
+// node_modules/@mui/material/Slider/SliderValueLabel.mjs
 var useValueLabelClasses = (props) => {
     const { open } = props;
     return {
@@ -34239,8 +33757,7 @@
         })
     })] }));
 }
-//#endregion
-//#region node_modules/@mui/material/Slider/Slider.mjs
+// node_modules/@mui/material/Slider/Slider.mjs
 function Identity(x) {
     return x;
 }
@@ -34843,8 +34360,7 @@
         ]
     });
 });
-//#endregion
-//#region node_modules/@mui/material/Switch/switchClasses.mjs
+// node_modules/@mui/material/Switch/switchClasses.mjs
 function getSwitchUtilityClass(slot) {
     return generateUtilityClass("MuiSwitch", slot);
 }
@@ -34863,8 +34379,7 @@
     "thumb",
     "track"
 ]);
-//#endregion
-//#region node_modules/@mui/material/Switch/Switch.mjs
+// node_modules/@mui/material/Switch/Switch.mjs
 var useUtilityClasses$45 = (ownerState) => {
     const { classes, edge, size, color, checked, disabled } = ownerState;
     const composedClasses = composeClasses({
@@ -35090,8 +34605,7 @@
         }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(TrackSlot, { ...trackSlotProps })]
     });
 });
-//#endregion
-//#region node_modules/@mui/material/Tab/tabClasses.mjs
+// node_modules/@mui/material/Tab/tabClasses.mjs
 function getTabUtilityClass(slot) {
     return generateUtilityClass("MuiTab", slot);
 }
@@ -35107,8 +34621,7 @@
     "wrapped",
     "icon"
 ]);
-//#endregion
-//#region node_modules/@mui/material/Tab/Tab.mjs
+// node_modules/@mui/material/Tab/Tab.mjs
 var useUtilityClasses$44 = (ownerState) => {
     const { classes, textColor, fullWidth, wrapped, icon, label, selected, disabled } = ownerState;
     return composeClasses({
@@ -35277,20 +34790,17 @@
         children: [iconPosition === "top" || iconPosition === "start" ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [icon, label] }) : /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [label, icon] }), indicator]
     });
 });
-//#endregion
-//#region node_modules/@mui/material/internal/svg-icons/KeyboardArrowLeft.mjs
+// node_modules/@mui/material/internal/svg-icons/KeyboardArrowLeft.mjs
 /**
 * @ignore - internal component.
 */
 var KeyboardArrowLeft_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z" }), "KeyboardArrowLeft");
-//#endregion
-//#region node_modules/@mui/material/internal/svg-icons/KeyboardArrowRight.mjs
+// node_modules/@mui/material/internal/svg-icons/KeyboardArrowRight.mjs
 /**
 * @ignore - internal component.
 */
 var KeyboardArrowRight_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z" }), "KeyboardArrowRight");
-//#endregion
-//#region node_modules/@mui/material/internal/animate.mjs
+// node_modules/@mui/material/internal/animate.mjs
 function easeInOutSin(time) {
     return (1 + Math.sin(Math.PI * time - Math.PI / 2)) / 2;
 }
@@ -35325,8 +34835,7 @@
     requestAnimationFrame(step);
     return cancel;
 }
-//#endregion
-//#region node_modules/@mui/material/Tabs/ScrollbarSize.mjs
+// node_modules/@mui/material/Tabs/ScrollbarSize.mjs
 var styles = {
     width: 99,
     height: 99,
@@ -35370,8 +34879,7 @@
         ref: nodeRef
     });
 }
-//#endregion
-//#region node_modules/@mui/material/TabScrollButton/tabScrollButtonClasses.mjs
+// node_modules/@mui/material/TabScrollButton/tabScrollButtonClasses.mjs
 function getTabScrollButtonUtilityClass(slot) {
     return generateUtilityClass("MuiTabScrollButton", slot);
 }
@@ -35381,8 +34889,7 @@
     "horizontal",
     "disabled"
 ]);
-//#endregion
-//#region node_modules/@mui/material/TabScrollButton/TabScrollButton.mjs
+// node_modules/@mui/material/TabScrollButton/TabScrollButton.mjs
 var useUtilityClasses$43 = (ownerState) => {
     const { classes, orientation, disabled } = ownerState;
     return composeClasses({ root: [
@@ -35454,8 +34961,7 @@
         children: direction === "left" ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(StartButtonIcon, { ...startButtonIconProps }) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(EndButtonIcon, { ...endButtonIconProps })
     });
 });
-//#endregion
-//#region node_modules/@mui/material/Tabs/tabsClasses.mjs
+// node_modules/@mui/material/Tabs/tabsClasses.mjs
 function getTabsUtilityClass(slot) {
     return generateUtilityClass("MuiTabs", slot);
 }
@@ -35473,8 +34979,7 @@
     "scrollButtonsHideMobile",
     "indicator"
 ]);
-//#endregion
-//#region node_modules/@mui/material/Tabs/Tabs.mjs
+// node_modules/@mui/material/Tabs/Tabs.mjs
 var useUtilityClasses$42 = (ownerState) => {
     const { vertical, fixed, hideScrollbar, scrollableX, scrollableY, centered, scrollButtonsHideMobile, classes } = ownerState;
     return composeClasses({
@@ -36030,14 +35535,12 @@
         ]
     });
 });
-//#endregion
-//#region node_modules/@mui/material/TextField/textFieldClasses.mjs
+// node_modules/@mui/material/TextField/textFieldClasses.mjs
 function getTextFieldUtilityClass(slot) {
     return generateUtilityClass("MuiTextField", slot);
 }
 generateUtilityClasses("MuiTextField", ["root"]);
-//#endregion
-//#region node_modules/@mui/material/TextField/TextField.mjs
+// node_modules/@mui/material/TextField/TextField.mjs
 var variantComponent = {
     standard: Input,
     filled: FilledInput,
@@ -36218,27 +35721,23 @@
         ]
     });
 });
-//#endregion
-//#region node_modules/@mui/material/ToggleButtonGroup/ToggleButtonGroupContext.mjs
+// node_modules/@mui/material/ToggleButtonGroup/ToggleButtonGroupContext.mjs
 /**
 * @ignore - internal component.
 */
 var ToggleButtonGroupContext = /*#__PURE__*/ import_react.createContext({});
-//#endregion
-//#region node_modules/@mui/material/ToggleButtonGroup/ToggleButtonGroupButtonContext.mjs
+// node_modules/@mui/material/ToggleButtonGroup/ToggleButtonGroupButtonContext.mjs
 /**
 * @ignore - internal component.
 */
 var ToggleButtonGroupButtonContext = /*#__PURE__*/ import_react.createContext(void 0);
-//#endregion
-//#region node_modules/@mui/material/ToggleButtonGroup/isValueSelected.mjs
+// node_modules/@mui/material/ToggleButtonGroup/isValueSelected.mjs
 function isValueSelected(value, candidate) {
     if (candidate === void 0 || value === void 0) return false;
     if (Array.isArray(candidate)) return candidate.includes(value);
     return value === candidate;
 }
-//#endregion
-//#region node_modules/@mui/material/ToggleButton/RovingToggleButton.mjs
+// node_modules/@mui/material/ToggleButton/RovingToggleButton.mjs
 function RovingToggleButton(props, ref) {
     const { children, disabled = false, selected = false, value } = props;
     const rovingContext = useRovingTabIndexContext();
@@ -36255,8 +35754,7 @@
     });
 }
 var RovingToggleButton_default = /*#__PURE__*/ import_react.forwardRef(RovingToggleButton);
-//#endregion
-//#region node_modules/@mui/material/ToggleButton/ToggleButton.mjs
+// node_modules/@mui/material/ToggleButton/ToggleButton.mjs
 var useUtilityClasses$40 = (ownerState) => {
     const { classes, fullWidth, selected, disabled, size, color } = ownerState;
     return composeClasses({ root: [
@@ -36384,8 +35882,7 @@
     });
     return button;
 });
-//#endregion
-//#region node_modules/@mui/material/ToggleButtonGroup/toggleButtonGroupClasses.mjs
+// node_modules/@mui/material/ToggleButtonGroup/toggleButtonGroupClasses.mjs
 function getToggleButtonGroupUtilityClass(slot) {
     return generateUtilityClass("MuiToggleButtonGroup", slot);
 }
@@ -36401,8 +35898,7 @@
     "lastButton",
     "middleButton"
 ]);
-//#endregion
-//#region node_modules/@mui/material/ToggleButtonGroup/ToggleButtonGroup.mjs
+// node_modules/@mui/material/ToggleButtonGroup/ToggleButtonGroup.mjs
 var useUtilityClasses$39 = (ownerState) => {
     const { classes, orientation, fullWidth, disabled } = ownerState;
     return composeClasses({
@@ -36568,11 +36064,9 @@
         })
     });
 });
-//#endregion
-//#region node_modules/@mui/material/useMediaQuery/index.mjs
+// node_modules/@mui/material/useMediaQuery/index.mjs
 var useMediaQuery = unstable_createUseMediaQuery({ themeId: identifier_default });
-//#endregion
-//#region node_modules/@tanstack/react-query/build/modern/QueryClientProvider.js
+// node_modules/@tanstack/react-query/build/modern/QueryClientProvider.js
 /**
 * The context that `useQueryClient` reads from. `QueryClientProvider` is the normal way to set it.
 */
@@ -36622,8 +36116,7 @@
         children
     });
 };
-//#endregion
-//#region node_modules/@tanstack/query-core/build/modern/timeoutManager.js
+// node_modules/@tanstack/query-core/build/modern/timeoutManager.js
 var defaultTimeoutProvider = {
     setTimeout: (callback, delay) => setTimeout(callback, delay),
     clearTimeout: (timeoutId) => clearTimeout(timeoutId),
@@ -36770,8 +36263,7 @@
 function systemSetTimeoutZero(callback) {
     setTimeout(callback, 0);
 }
-//#endregion
-//#region node_modules/@tanstack/query-core/build/modern/utils.js
+// node_modules/@tanstack/query-core/build/modern/utils.js
 /** @deprecated
 * use `environmentManager.isServer()` instead.
 */
@@ -37007,15 +36499,13 @@
     });
     return object;
 }
-//#endregion
-//#region node_modules/@tanstack/query-core/build/modern/environmentManager.js
+// node_modules/@tanstack/query-core/build/modern/environmentManager.js
 var isServerFn = () => isServer$1;
 /**
 * Returns whether the current runtime should be treated as a server environment.
 */
 var isServer = () => isServerFn();
-//#endregion
-//#region node_modules/@tanstack/query-core/build/modern/subscribable.js
+// node_modules/@tanstack/query-core/build/modern/subscribable.js
 /**
 * The base class behind everything in Query that you can subscribe to: `QueryCache`, `MutationCache`,
 * the observers, and the `FocusManager`/`OnlineManager` behind `focusManager` and `onlineManager`.
@@ -37057,8 +36547,7 @@
     onSubscribe() {}
     onUnsubscribe() {}
 };
-//#endregion
-//#region node_modules/@tanstack/query-core/build/modern/focusManager.js
+// node_modules/@tanstack/query-core/build/modern/focusManager.js
 /**
 * The `FocusManager` manages the focus state within TanStack Query.
 *
@@ -37167,8 +36656,7 @@
 * Singleton instance of {@link FocusManager}, used to manage and observe the focus state within TanStack Query.
 */
 var focusManager = new FocusManager();
-//#endregion
-//#region node_modules/@tanstack/query-core/build/modern/notifyManager.js
+// node_modules/@tanstack/query-core/build/modern/notifyManager.js
 /**
 * Default scheduling function used by the notify manager.
 * Schedules the callback with the system's `setTimeout(callback, 0)`.
@@ -37284,8 +36772,7 @@
 * Handles scheduling and batching callbacks in TanStack Query.
 */
 var notifyManager = createNotifyManager();
-//#endregion
-//#region node_modules/@tanstack/query-core/build/modern/onlineManager.js
+// node_modules/@tanstack/query-core/build/modern/onlineManager.js
 /**
 * The `OnlineManager` manages the online state within TanStack Query. It can
 * be used to change the default event listeners or to manually change the
@@ -37379,8 +36866,7 @@
 * Singleton instance of {@link OnlineManager}, used to manage and observe the online state within TanStack Query.
 */
 var onlineManager = new OnlineManager();
-//#endregion
-//#region node_modules/@tanstack/query-core/build/modern/retryer.js
+// node_modules/@tanstack/query-core/build/modern/retryer.js
 function defaultRetryDelay(failureCount) {
     return Math.min(1e3 * 2 ** failureCount, 3e4);
 }
@@ -37512,8 +36998,7 @@
         }
     };
 }
-//#endregion
-//#region node_modules/@tanstack/query-core/build/modern/removable.js
+// node_modules/@tanstack/query-core/build/modern/removable.js
 /**
 * The base class for cache entries that are garbage collected once nothing is using them —
 * `Query` and `Mutation` both extend it. `gcTime` controls how long an unused entry is kept.
@@ -37544,8 +37029,7 @@
         }
     }
 };
-//#endregion
-//#region node_modules/@tanstack/query-core/build/modern/infiniteQueryBehavior.js
+// node_modules/@tanstack/query-core/build/modern/infiniteQueryBehavior.js
 function infiniteQueryBehavior(pages) {
     return { onFetch: (context, query) => {
         const options = context.options;
@@ -37623,8 +37107,7 @@
 function getPreviousPageParam(options, { pages, pageParams }) {
     return pages.length > 0 ? options.getPreviousPageParam?.(pages[0], pages, pageParams[0], pageParams) : void 0;
 }
-//#endregion
-//#region node_modules/@tanstack/query-core/build/modern/query.js
+// node_modules/@tanstack/query-core/build/modern/query.js
 /**
 * Represents a single cached query. A `Query` holds the query's key, options,
 * state (data/error/status), and the observers currently subscribed to it.
@@ -38137,8 +37620,7 @@
         fetchStatus: "idle"
     };
 }
-//#endregion
-//#region node_modules/@tanstack/query-core/build/modern/queryObserver.js
+// node_modules/@tanstack/query-core/build/modern/queryObserver.js
 /**
 * A `QueryObserver` watches a single query in the `QueryCache` and computes a
 * `QueryObserverResult` from its state, recomputing and notifying subscribers
@@ -38580,8 +38062,7 @@
 function isStale(query, options) {
     return resolveQueryValue(options.enabled, query) !== false && query.isStaleByTime(resolveQueryValue(options.staleTime, query));
 }
-//#endregion
-//#region node_modules/@tanstack/query-core/build/modern/mutation.js
+// node_modules/@tanstack/query-core/build/modern/mutation.js
 /**
 * Represents a single mutation attempt. A `Mutation` holds the mutation's
 * options, state (data/error/status), and the `MutationObserver`s currently
@@ -38871,8 +38352,7 @@
         submittedAt: 0
     };
 }
-//#endregion
-//#region node_modules/@tanstack/query-core/build/modern/mutationCache.js
+// node_modules/@tanstack/query-core/build/modern/mutationCache.js
 /**
 * The `MutationCache` is the storage for mutations.
 *
@@ -39052,8 +38532,7 @@
 function scopeFor(mutation) {
     return mutation.options.scope?.id;
 }
-//#endregion
-//#region node_modules/@tanstack/query-core/build/modern/mutationObserver.js
+// node_modules/@tanstack/query-core/build/modern/mutationObserver.js
 /**
 * Observes a single mutation and derives a `MutationObserverResult` from it.
 * A framework hook like `useMutation` creates one `MutationObserver` per hook
@@ -39233,8 +38712,7 @@
         });
     }
 };
-//#endregion
-//#region node_modules/@tanstack/query-core/build/modern/queryCache.js
+// node_modules/@tanstack/query-core/build/modern/queryCache.js
 /**
 * The `QueryCache` is the storage mechanism for TanStack Query. It stores all the data, meta
 * information, and state of the queries it contains.
@@ -39444,8 +38922,7 @@
         });
     }
 };
-//#endregion
-//#region node_modules/@tanstack/query-core/build/modern/queryClient.js
+// node_modules/@tanstack/query-core/build/modern/queryClient.js
 /**
 * `QueryClient` is used to interact with a cache of queries and mutations. It owns a
 * `QueryCache` and a `MutationCache` (creating default ones if none are passed in) and holds
@@ -40088,8 +39565,7 @@
         this.#mutationCache.clear();
     }
 };
-//#endregion
-//#region node_modules/@tanstack/react-query/build/modern/IsRestoringProvider.js
+// node_modules/@tanstack/react-query/build/modern/IsRestoringProvider.js
 var IsRestoringContext = import_react.createContext(false);
 /**
 * If you are using `PersistQueryClientProvider`, you can also use the `useIsRestoring` hook alongside it to
@@ -40100,8 +39576,7 @@
 */
 var useIsRestoring = () => import_react.useContext(IsRestoringContext);
 IsRestoringContext.Provider;
-//#endregion
-//#region node_modules/@tanstack/react-query/build/modern/QueryErrorResetBoundary.js
+// node_modules/@tanstack/react-query/build/modern/QueryErrorResetBoundary.js
 /**
 * Resets any query errors within the boundary, so queries know they can try again.
 */
@@ -40160,8 +39635,7 @@
 * ```
 */
 var useQueryErrorResetBoundary = () => import_react.useContext(QueryErrorResetBoundaryContext);
-//#endregion
-//#region node_modules/@tanstack/react-query/build/modern/errorBoundaryUtils.js
+// node_modules/@tanstack/react-query/build/modern/errorBoundaryUtils.js
 var ensurePreventErrorBoundaryRetry = (options, errorResetBoundary, query) => {
     const throwOnError = query?.state.error && typeof options.throwOnError === "function" ? shouldThrowError(options.throwOnError, [query.state.error, query]) : options.throwOnError;
     if (options.suspense || throwOnError) {
@@ -40176,8 +39650,7 @@
 var getHasError = ({ result, errorResetBoundary, throwOnError, query, suspense }) => {
     return result.isError && !errorResetBoundary.isReset() && !result.isFetching && query && (suspense && result.data === void 0 || shouldThrowError(throwOnError, [result.error, query]));
 };
-//#endregion
-//#region node_modules/@tanstack/react-query/build/modern/suspense.js
+// node_modules/@tanstack/react-query/build/modern/suspense.js
 var ensureSuspenseTimers = (defaultedOptions) => {
     if (defaultedOptions.suspense) {
         const MIN_SUSPENSE_TIME_MS = 1e3;
@@ -40191,8 +39664,7 @@
 var fetchOptimistic = (defaultedOptions, observer, errorResetBoundary) => observer.fetchOptimistic(defaultedOptions).catch(() => {
     errorResetBoundary.clearReset();
 });
-//#endregion
-//#region node_modules/@tanstack/react-query/build/modern/useBaseQuery.js
+// node_modules/@tanstack/react-query/build/modern/useBaseQuery.js
 function useBaseQuery(options, Observer, queryClient) {
     const isRestoring = useIsRestoring();
     const errorResetBoundary = useQueryErrorResetBoundary();
@@ -40225,13 +39697,11 @@
     })) throw result.error;
     return !defaultedOptions.notifyOnChangeProps ? observer.trackResult(result) : result;
 }
-//#endregion
-//#region node_modules/@tanstack/react-query/build/modern/useQuery.js
+// node_modules/@tanstack/react-query/build/modern/useQuery.js
 function useQuery(options, queryClient) {
     return useBaseQuery(options, QueryObserver, queryClient);
 }
-//#endregion
-//#region node_modules/@tanstack/react-query/build/modern/useMutation.js
+// node_modules/@tanstack/react-query/build/modern/useMutation.js
 /**
 * Unlike queries, mutations are typically used to create/update/delete data or perform server side-effects.
 * `useMutation` is the hook for that.
@@ -40421,8 +39891,7 @@
         mutateAsync: result.mutate
     };
 }
-//#endregion
-//#region src/theme.ts
+// src/theme.ts
 var import_client = require_client();
 var typography = {
     fontFamily: "-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif",
@@ -40677,11 +40146,9 @@
     components: buildComponents()
 });
 var theme = buildTheme("dark");
-//#endregion
-//#region node_modules/@mui/icons-material/ThermostatOutlined.mjs
+// node_modules/@mui/icons-material/ThermostatOutlined.mjs
 var ThermostatOutlined_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M15 13V5c0-1.66-1.34-3-3-3S9 3.34 9 5v8c-1.21.91-2 2.37-2 4 0 2.76 2.24 5 5 5s5-2.24 5-5c0-1.63-.79-3.09-2-4m-4-8c0-.55.45-1 1-1s1 .45 1 1h-1v1h1v2h-1v1h1v2h-2z" }), "ThermostatOutlined");
-//#endregion
-//#region node_modules/zustand/esm/vanilla.mjs
+// node_modules/zustand/esm/vanilla.mjs
 var createStoreImpl = (createState) => {
     let state;
     const listeners = /* @__PURE__ */ new Set();
@@ -40709,8 +40176,7 @@
     return api;
 };
 var createStore = ((createState) => createState ? createStoreImpl(createState) : createStoreImpl);
-//#endregion
-//#region node_modules/zustand/esm/react.mjs
+// node_modules/zustand/esm/react.mjs
 var identity$3 = (arg) => arg;
 function useStore$2(api, selector = identity$3) {
     const slice = import_react.useSyncExternalStore(api.subscribe, import_react.useCallback(() => selector(api.getState()), [api, selector]), import_react.useCallback(() => selector(api.getInitialState()), [api, selector]));
@@ -40724,8 +40190,7 @@
     return useBoundStore;
 };
 var create$1 = ((createState) => createState ? createImpl(createState) : createImpl);
-//#endregion
-//#region node_modules/moment/dist/moment.js
+// node_modules/moment/dist/moment.js
 var moment_exports = /* @__PURE__ */ __exportAll({ default: () => hooks });
 //! moment.js
 //! version : 2.31.0
@@ -44058,9 +43523,8 @@
         MONTH: "YYYY-MM"
     };
 }));
-//#endregion
-//#region node_modules/moment-timezone/moment-timezone.js
-var require_moment_timezone$1 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
+// node_modules/moment-timezone/moment-timezone.js
+var require_moment_timezone$1 = /* @__PURE__ */ __commonJSMin(((exports, module, this$2) => {
     //! moment-timezone.js
     //! version : 0.6.5
     //! Copyright (c) JS Foundation and other contributors
@@ -44071,7 +43535,7 @@
         if (typeof module === "object" && module.exports) module.exports = factory((init_moment(), __toCommonJS(moment_exports)));
         else if (typeof define === "function" && define.amd) define(["moment"], factory);
         else factory(root.moment);
-    })(exports, function(moment) {
+    })(this$2, function(moment) {
         "use strict";
         if (moment.version === void 0 && moment.default) moment = moment.default;
         var VERSION = "0.6.5", zones = {}, links = {}, countries = {}, names = {}, guesses = {}, parsingInZone = false, parsingNow, parsingNowFunction, hasParsingNow = false, ignoreDefaultZoneForInput, hasIgnoredDefaultZoneInput = false, cachedGuess;
@@ -44612,8 +44076,7 @@
         return moment;
     });
 }));
-//#endregion
-//#region node_modules/moment-timezone/data/packed/latest.json
+// node_modules/moment-timezone/data/packed/latest.json
 var latest_exports = /* @__PURE__ */ __exportAll({
     countries: () => countries,
     default: () => latest_default,
@@ -45481,13 +44944,11 @@
         countries
     };
 }));
-//#endregion
-//#region node_modules/moment-timezone/index.js
+// node_modules/moment-timezone/index.js
 var require_moment_timezone = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     (module.exports = require_moment_timezone$1()).tz.load((init_latest(), __toCommonJS(latest_exports).default));
 }));
-//#endregion
-//#region node_modules/axios/lib/helpers/bind.js
+// node_modules/axios/lib/helpers/bind.js
 /**
 * Create a bound version of a function with a specified `this` context
 *
@@ -45500,8 +44961,7 @@
         return fn.apply(thisArg, arguments);
     };
 }
-//#endregion
-//#region node_modules/axios/lib/utils.js
+// node_modules/axios/lib/utils.js
 var { toString } = Object.prototype;
 var { getPrototypeOf } = Object;
 var { iterator, toStringTag } = Symbol;
@@ -45720,7 +45180,7 @@
 var isPlainObject = (val) => {
     if (!isObject(val)) return false;
     const prototype = getPrototypeOf(val);
-    return (prototype === null || prototype === Object.prototype || getPrototypeOf(prototype) === null) && !hasOwnInPrototypeChain(val, toStringTag) && !hasOwnInPrototypeChain(val, iterator);
+    return (prototype === null || prototype === Object.prototype || getPrototypeOf(prototype) === null) && (isPrototypeBoundary(val, prototype, true) || !hasOwnProperty(val, toStringTag) && !hasOwnProperty(val, iterator));
 };
 /**
 * Determine if a value is an empty object (safely handles Buffers)
@@ -45929,9 +45389,16 @@
 function merge(...objs) {
     const { caseless, skipUndefined } = isContextDefined(this) && this || {};
     const result = {};
+    const lowerCaseKeys = caseless ? Object.create(null) : null;
     const assignValue = (val, key) => {
         if (key === "__proto__" || key === "constructor" || key === "prototype") return;
-        const targetKey = caseless && typeof key === "string" && findKey(result, key) || key;
+        let targetKey = key;
+        if (lowerCaseKeys && typeof key === "string") {
+            const lowerKey = key.toLowerCase();
+            const knownKey = lowerCaseKeys[lowerKey];
+            if (knownKey !== void 0 && hasOwnProperty(result, knownKey)) targetKey = knownKey;
+            else lowerCaseKeys[lowerKey] = key;
+        }
         const existing = hasOwnProperty(result, targetKey) ? result[targetKey] : void 0;
         if (isPlainObject(existing) && isPlainObject(val)) result[targetKey] = merge(existing, val);
         else if (isPlainObject(val)) result[targetKey] = merge({}, val);
@@ -45942,7 +45409,7 @@
         const source = objs[i];
         if (!source || isBuffer(source)) continue;
         forEach(source, assignValue);
-        if (typeof source !== "object" || isArray(source)) continue;
+        if (typeof source !== "object" || isArray(source) || !Object.getOwnPropertySymbols) continue;
         const symbols = Object.getOwnPropertySymbols(source);
         for (let j = 0; j < symbols.length; j++) {
             const symbol = symbols[j];
@@ -46073,7 +45540,22 @@
     if (!thing) return null;
     if (isArray(thing)) return thing;
     let i = thing.length;
-    if (!isNumber(i)) return null;
+    if (!Number.isSafeInteger(i) || i < 0 || i > 4294967295) return null;
+    const indexes = /* @__PURE__ */ new Set();
+    const seen = /* @__PURE__ */ new Set();
+    let source = thing;
+    while (source != null && indexes.size < i) {
+        if (seen.has(source)) return null;
+        seen.add(source);
+        const prototype = getPrototypeOf(source);
+        if (isPrototypeBoundary(source, prototype, source === thing)) break;
+        Object.getOwnPropertyNames(source).forEach((key) => {
+            const index = +key;
+            if (Number.isInteger(index) && index >= 0 && index < i && String(index) === key && hasOwnProperty(source, key)) indexes.add(index);
+        });
+        source = prototype;
+    }
+    if (indexes.size !== i) return null;
     const arr = new Array(i);
     while (i-- > 0) arr[i] = thing[i];
     return arr;
@@ -46355,8 +45837,7 @@
     isIterable,
     isSafeIterable
 };
-//#endregion
-//#region node_modules/axios/lib/helpers/parseHeaders.js
+// node_modules/axios/lib/helpers/parseHeaders.js
 var ignoreDuplicateOf = utils_default.toObjectSet([
     "age",
     "authorization",
@@ -46391,7 +45872,7 @@
 * @returns {Object} Headers parsed into an object
 */
 var parseHeaders_default = (rawHeaders) => {
-    const parsed = {};
+    const parsed = Object.create(null);
     let key;
     let val;
     let i;
@@ -46408,8 +45889,7 @@
     });
     return parsed;
 };
-//#endregion
-//#region node_modules/axios/lib/helpers/sanitizeHeaderValue.js
+// node_modules/axios/lib/helpers/sanitizeHeaderValue.js
 function trimSPorHTAB(str) {
     let start = 0;
     let end = str.length;
@@ -46440,8 +45920,7 @@
     });
     return byteStringHeaders;
 }
-//#endregion
-//#region node_modules/axios/lib/core/AxiosHeaders.js
+// node_modules/axios/lib/core/AxiosHeaders.js
 var $internals$1 = Symbol("internals");
 function normalizeHeader(header) {
     return header && String(header).trim().toLowerCase();
@@ -46521,8 +46000,10 @@
     return parameters;
 }
 var isValidHeaderName = (str) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(str.trim());
+var PROTO_HEADER_SLOT = "__Proto__";
+var headerSlot = (name) => name === "__proto__" ? PROTO_HEADER_SLOT : name;
 function matchHeaderValue(context, value, header, filter, isHeaderNameFilter) {
-    if (utils_default.isFunction(filter)) return filter.call(this, value, header);
+    if (utils_default.isFunction(filter)) return filter.call(context, value, header);
     if (isHeaderNameFilter) value = header;
     if (!utils_default.isString(value)) return;
     if (utils_default.isString(filter)) return value.indexOf(filter) !== -1;
@@ -46559,7 +46040,7 @@
             const lHeader = normalizeHeader(_header);
             if (!lHeader) return;
             const key = utils_default.findKey(self, lHeader);
-            if (!key || self[key] === void 0 || _rewrite === true || _rewrite === void 0 && self[key] !== false) self[key || _header] = normalizeValue(_value);
+            if (!key || self[key] === void 0 || _rewrite === true || _rewrite === void 0 && self[key] !== false) self[headerSlot(key || _header)] = normalizeValue(_value);
         }
         const setHeaders = (headers, _rewrite) => utils_default.forEach(headers, (_value, _header) => setHeader(_value, _header, _rewrite));
         if (utils_default.isPlainObject(header) || header instanceof this.constructor) setHeaders(header, valueOrRewrite);
@@ -46632,7 +46113,7 @@
     }
     normalize(format) {
         const self = this;
-        const headers = {};
+        const headers = Object.create(null);
         utils_default.forEach(this, (value, header) => {
             const key = utils_default.findKey(headers, header);
             if (key) {
@@ -46640,7 +46121,7 @@
                 delete self[header];
                 return;
             }
-            const normalized = format ? formatHeader(header) : String(header).trim();
+            const normalized = headerSlot(format ? formatHeader(header) : String(header).trim());
             if (normalized !== header) delete self[header];
             self[normalized] = normalizeValue(value);
             headers[normalized] = true;
@@ -46698,6 +46179,7 @@
 AxiosHeaders.accessor([
     "Content-Type",
     "Content-Length",
+    "Content-Encoding",
     "Accept",
     "Accept-Encoding",
     "User-Agent",
@@ -46713,8 +46195,7 @@
     };
 });
 utils_default.freezeMethods(AxiosHeaders);
-//#endregion
-//#region node_modules/axios/lib/core/AxiosError.js
+// node_modules/axios/lib/core/AxiosError.js
 var REDACTED = "[REDACTED ****]";
 function hasOwnOrPrototypeToJSON(source) {
     if (utils_default.hasOwnProp(source, "toJSON")) return true;
@@ -46773,6 +46254,44 @@
         }
     }).filter(Boolean).join("; ") || error.name || "AggregateError";
 }
+var CAUSED_BY_SEPARATOR = "\nCaused by: ";
+var $causeStack = Symbol("causeStack");
+function getCauseStackIndex(error, stack) {
+    const causeStack = utils_default.hasOwnProp(error, $causeStack) && error[$causeStack];
+    return causeStack && stack.endsWith(causeStack) ? stack.length - causeStack.length : -1;
+}
+/**
+* Append the stack of a wrapped error to `target.stack`.
+*
+* `cause` already exposes the original error for tooling that walks the standard
+* cause chain, but many error reporters read `stack` and nothing else. Inlining
+* the wrapped stack there means those reporters surface the underlying failure
+* instead of the axios frames that normalized it (see #6670).
+*
+* Every read is defensive: a custom `Error.prepareStackTrace` hook, a runtime
+* without stack support, or a replaced `stack` property can leave the value
+* missing, non-string, or read-only, and normalizing an error must not throw
+* because of that.
+*
+* @param {Error} target The AxiosError being built.
+* @param {Error} source The error being wrapped.
+*
+* @returns {void}
+*/
+function appendCauseStack(target, source) {
+    try {
+        const sourceStack = source && source.stack;
+        if (typeof sourceStack !== "string" || !sourceStack) return;
+        const targetStack = target.stack;
+        if (typeof targetStack !== "string" || !targetStack) return;
+        const causeStack = CAUSED_BY_SEPARATOR + sourceStack;
+        target.stack = targetStack + causeStack;
+        Object.defineProperty(target, $causeStack, {
+            __proto__: null,
+            value: causeStack
+        });
+    } catch (e) {}
+}
 var AxiosError = class AxiosError extends Error {
     static from(error, code, config, request, response, customProps) {
         let message = error.message;
@@ -46786,6 +46305,7 @@
             configurable: true
         });
         axiosError.name = error.name;
+        appendCauseStack(axiosError, error);
         if (error.status != null && axiosError.status == null) axiosError.status = error.status;
         customProps && Object.assign(axiosError, customProps);
         return axiosError;
@@ -47016,8 +46536,7 @@
     build(obj);
     return formData;
 }
-//#endregion
-//#region node_modules/axios/lib/helpers/AxiosURLSearchParams.js
+// node_modules/axios/lib/helpers/AxiosURLSearchParams.js
 /**
 * It encodes a string by replacing all characters that are not in the unreserved set with
 * their percent-encoded equivalents
@@ -47061,8 +46580,7 @@
         return _encode(pair[0]) + "=" + _encode(pair[1]);
     }, "").join("&");
 };
-//#endregion
-//#region node_modules/axios/lib/helpers/buildURL.js
+// node_modules/axios/lib/helpers/buildURL.js
 /**
 * It replaces URL-encoded forms of `:`, `$`, `,`, and spaces with
 * their plain counterparts (`:`, `$`, `,`, `+`).
@@ -47099,8 +46617,7 @@
     }
     return url;
 }
-//#endregion
-//#region node_modules/axios/lib/core/InterceptorManager.js
+// node_modules/axios/lib/core/InterceptorManager.js
 var $internals = Symbol("internals");
 function countHandlers(handlers) {
     return handlers ? handlers.length : 0;
@@ -47109,6 +46626,10 @@
     if (!handlers) return;
     while (handlers.length && handlers[handlers.length - 1] === null) handlers.pop();
 }
+function normalizeHandlerId(id) {
+    if (typeof id === "string" && id !== "" && String(Number(id)) === id) return Number(id);
+    return id;
+}
 function syncHandlerEntries(manager, internals) {
     const handlers = manager.handlers;
     const length = countHandlers(handlers);
@@ -47147,8 +46668,8 @@
         const handler = {
             fulfilled,
             rejected,
-            synchronous: options ? options.synchronous : false,
-            runWhen: options ? options.runWhen : null
+            synchronous: options && utils_default.hasOwnInPrototypeChain(options, "synchronous") ? options.synchronous : false,
+            runWhen: options && utils_default.hasOwnInPrototypeChain(options, "runWhen") ? options.runWhen : null
         };
         const internals = this[$internals];
         if (this.handlers == null) this.handlers = [];
@@ -47172,9 +46693,10 @@
     eject(id) {
         const internals = this[$internals];
         syncHandlerEntries(this, internals);
-        const entry = internals.handlerEntries.get(id);
+        const handlerId = normalizeHandlerId(id);
+        const entry = internals.handlerEntries.get(handlerId);
         if (entry) {
-            internals.handlerEntries.delete(id);
+            internals.handlerEntries.delete(handlerId);
             if (this.handlers[entry.index] !== entry.handler) return;
             this.handlers[entry.index] = null;
             if (!internals.iterationDepth) {
@@ -47221,18 +46743,17 @@
         }
     }
 };
-//#endregion
-//#region node_modules/axios/lib/defaults/transitional.js
+// node_modules/axios/lib/defaults/transitional.js
 var transitional_default = {
     silentJSONParsing: true,
     forcedJSONParsing: true,
     clarifyTimeoutError: false,
     legacyInterceptorReqResOrdering: true,
     advertiseZstdAcceptEncoding: false,
-    validateStatusUndefinedResolves: true
+    validateStatusUndefinedResolves: true,
+    encodeBasicAuthUsername: false
 };
-//#endregion
-//#region node_modules/axios/lib/platform/browser/index.js
+// node_modules/axios/lib/platform/browser/index.js
 var browser_default = {
     isBrowser: true,
     classes: {
@@ -47249,8 +46770,7 @@
         "data"
     ]
 };
-//#endregion
-//#region node_modules/axios/lib/platform/common/utils.js
+// node_modules/axios/lib/platform/common/utils.js
 var utils_exports = /* @__PURE__ */ __exportAll({
     hasBrowserEnv: () => hasBrowserEnv,
     hasStandardBrowserEnv: () => hasStandardBrowserEnv,
@@ -47295,14 +46815,12 @@
     return typeof WorkerGlobalScope !== "undefined" && self instanceof WorkerGlobalScope && typeof self.importScripts === "function";
 })();
 var origin = hasBrowserEnv && window.location.href || "http://localhost";
-//#endregion
-//#region node_modules/axios/lib/platform/index.js
+// node_modules/axios/lib/platform/index.js
 var platform_default = {
     ...utils_exports,
     ...browser_default
 };
-//#endregion
-//#region node_modules/axios/lib/helpers/toURLEncodedForm.js
+// node_modules/axios/lib/helpers/toURLEncodedForm.js
 function toURLEncodedForm(data, options) {
     return toFormData(data, new platform_default.classes.URLSearchParams(), {
         visitor: function(value, key, path, helpers) {
@@ -47315,8 +46833,7 @@
         ...options
     });
 }
-//#endregion
-//#region node_modules/axios/lib/helpers/formDataToJSON.js
+// node_modules/axios/lib/helpers/formDataToJSON.js
 var MAX_DEPTH = 100;
 function throwIfDepthExceeded(index) {
     if (index > MAX_DEPTH) throw new AxiosError("FormData field is too deeply nested (" + index + " levels). Max depth: " + MAX_DEPTH, AxiosError.ERR_FORM_DATA_DEPTH_EXCEEDED);
@@ -47357,6 +46874,22 @@
     }
     return obj;
 }
+function normalizeArray(value) {
+    if (!utils_default.isArray(value)) return value;
+    const keys = Object.keys(value);
+    return keys.length !== value.length || keys.some((key, index) => key !== String(index)) ? arrayToObject(value) : value;
+}
+function normalizeArrays(obj) {
+    const pending = [obj];
+    while (pending.length) {
+        const target = pending.pop();
+        Object.keys(target).forEach((key) => {
+            const value = target[key] = normalizeArray(target[key]);
+            if (utils_default.isArray(value) || utils_default.isPlainObject(value)) pending.push(value);
+        });
+    }
+    return obj;
+}
 /**
 * It takes a FormData object and returns a JavaScript object
 *
@@ -47373,8 +46906,10 @@
         const isLast = index >= path.length;
         name = !name && utils_default.isArray(target) ? target.length : name;
         if (isLast) {
-            if (utils_default.hasOwnProp(target, name)) target[name] = utils_default.isArray(target[name]) ? target[name].concat(value) : [target[name], value];
-            else target[name] = value;
+            if (utils_default.hasOwnProp(target, name)) {
+                target[name] = normalizeArray(target[name]);
+                target[name] = utils_default.isArray(target[name]) ? target[name].concat(value) : [target[name], value];
+            } else target[name] = value;
             return !isNumericKey;
         }
         if (!utils_default.hasOwnProp(target, name) || !utils_default.isObject(target[name])) target[name] = [];
@@ -47386,12 +46921,11 @@
         utils_default.forEachEntry(formData, (name, value) => {
             buildPath(parsePropPath(name), value, obj, 0);
         });
-        return obj;
+        return normalizeArrays(obj);
     }
     return null;
 }
-//#endregion
-//#region node_modules/axios/lib/core/methodList.js
+// node_modules/axios/lib/core/methodList.js
 var methodList = Object.freeze([
     "get",
     "delete",
@@ -47405,8 +46939,7 @@
     "unlink",
     "query"
 ]);
-//#endregion
-//#region node_modules/axios/lib/defaults/index.js
+// node_modules/axios/lib/defaults/index.js
 var own = (obj, key) => obj != null && utils_default.hasOwnProp(obj, key) ? obj[key] : void 0;
 /**
 * It takes a string, tries to parse it, and if it fails, it returns the stringified version
@@ -47505,8 +47038,7 @@
 utils_default.forEach(methodList, (method) => {
     defaults.headers[method] = {};
 });
-//#endregion
-//#region node_modules/axios/lib/core/transformData.js
+// node_modules/axios/lib/core/transformData.js
 /**
 * Transform the data for a request or a response
 *
@@ -47526,13 +47058,11 @@
     headers.normalize();
     return data;
 }
-//#endregion
-//#region node_modules/axios/lib/cancel/isCancel.js
+// node_modules/axios/lib/cancel/isCancel.js
 function isCancel(value) {
     return !!(value && value.__CANCEL__);
 }
-//#endregion
-//#region node_modules/axios/lib/cancel/CanceledError.js
+// node_modules/axios/lib/cancel/CanceledError.js
 var CanceledError = class extends AxiosError {
     /**
     * A `CanceledError` is an object that is thrown when an operation is canceled.
@@ -47549,8 +47079,7 @@
         this.__CANCEL__ = true;
     }
 };
-//#endregion
-//#region node_modules/axios/lib/core/settle.js
+// node_modules/axios/lib/core/settle.js
 /**
 * Resolve or reject a Promise based on response status.
 *
@@ -47565,8 +47094,7 @@
     if (!response.status || !validateStatus || validateStatus(response.status)) resolve(response);
     else reject(new AxiosError("Request failed with status code " + response.status, response.status >= 400 && response.status < 500 ? AxiosError.ERR_BAD_REQUEST : AxiosError.ERR_BAD_RESPONSE, response.config, response.request, response));
 }
-//#endregion
-//#region node_modules/axios/lib/helpers/normalizeURLForProtocolCheck.js
+// node_modules/axios/lib/helpers/normalizeURLForProtocolCheck.js
 var urlParserControlCharacters = /[\t\n\r]/g;
 /**
 * Match WHATWG URL preprocessing before checking a URL's protocol.
@@ -47581,14 +47109,66 @@
     while (start < url.length && url.charCodeAt(start) <= 32) start++;
     return url.slice(start).replace(urlParserControlCharacters, "");
 }
-//#endregion
-//#region node_modules/axios/lib/helpers/parseProtocol.js
+// node_modules/axios/lib/helpers/parseProtocol.js
 function parseProtocol(url) {
     const match = /^([-+\w]{1,25}):(?:\/\/)?/.exec(url);
-    return match && match[1] || "";
+    return match && match[1].toLowerCase() || "";
 }
-//#endregion
-//#region node_modules/axios/lib/helpers/speedometer.js
+// node_modules/axios/lib/helpers/cookies.js
+var decodeCookieValue = (value) => {
+    try {
+        return decodeURIComponent(value);
+    } catch (e) {
+        return value;
+    }
+};
+var cookies_default = platform_default.hasStandardBrowserEnv ? {
+    write(name, value, expires, path, domain, secure, sameSite) {
+        if (typeof document === "undefined") return;
+        const cookie = [`${name}=${encodeURIComponent(value)}`];
+        if (utils_default.isNumber(expires)) cookie.push(`expires=${new Date(expires).toUTCString()}`);
+        if (utils_default.isString(path)) cookie.push(`path=${path}`);
+        if (utils_default.isString(domain)) cookie.push(`domain=${domain}`);
+        if (secure === true) cookie.push("secure");
+        if (utils_default.isString(sameSite)) cookie.push(`SameSite=${sameSite}`);
+        document.cookie = cookie.join("; ");
+    },
+    read(name) {
+        if (typeof document === "undefined") return null;
+        const cookieString = document.cookie;
+        if (!cookieString) return null;
+        const cookies = cookieString.split(";");
+        for (let i = 0; i < cookies.length; i++) {
+            const cookie = cookies[i].replace(/^\s+/, "");
+            const eq = cookie.indexOf("=");
+            if (eq !== -1 && cookie.slice(0, eq) === name) return decodeCookieValue(cookie.slice(eq + 1));
+        }
+        return null;
+    },
+    async readAsync(name) {
+        try {
+            const store = typeof window !== "undefined" && window.cookieStore;
+            if (store && utils_default.isFunction(store.get)) {
+                const cookie = await store.get(name);
+                return cookie ? decodeCookieValue(cookie.value) : null;
+            }
+        } catch (e) {}
+        return this.read(name);
+    },
+    remove(name) {
+        this.write(name, "", Date.now() - 864e5, "/");
+    }
+} : {
+    write() {},
+    read() {
+        return null;
+    },
+    async readAsync() {
+        return null;
+    },
+    remove() {}
+};
+// node_modules/axios/lib/helpers/speedometer.js
 /**
 * Calculate data maxRate
 * @param {Number} [samplesCount= 10]
@@ -47622,8 +47202,7 @@
         return passed ? Math.round(bytesCount * 1e3 / passed) : void 0;
     };
 }
-//#endregion
-//#region node_modules/axios/lib/helpers/throttle.js
+// node_modules/axios/lib/helpers/throttle.js
 /**
 * Throttle decorator
 * @param {Function} fn
@@ -47664,8 +47243,7 @@
         flushWith
     ];
 }
-//#endregion
-//#region node_modules/axios/lib/helpers/progressEventReducer.js
+// node_modules/axios/lib/helpers/progressEventReducer.js
 var progressEventReducer = (listener, isDownloadStream, freq = 3) => {
     let bytesNotified = 0;
     const _speedometer = speedometer(50, 250);
@@ -47699,51 +47277,12 @@
     }), throttled[1]];
 };
 var asyncDecorator = (fn, scheduler = utils_default.asap) => (...args) => scheduler(() => fn(...args));
-//#endregion
-//#region node_modules/axios/lib/helpers/isURLSameOrigin.js
-var isURLSameOrigin_default = platform_default.hasStandardBrowserEnv ? ((origin, isMSIE) => (url) => {
-    url = new URL(url, platform_default.origin);
-    return origin.protocol === url.protocol && origin.host === url.host && (isMSIE || origin.port === url.port);
-})(new URL(platform_default.origin), platform_default.navigator && /(msie|trident)/i.test(platform_default.navigator.userAgent)) : () => true;
-//#endregion
-//#region node_modules/axios/lib/helpers/cookies.js
-var cookies_default = platform_default.hasStandardBrowserEnv ? {
-    write(name, value, expires, path, domain, secure, sameSite) {
-        if (typeof document === "undefined") return;
-        const cookie = [`${name}=${encodeURIComponent(value)}`];
-        if (utils_default.isNumber(expires)) cookie.push(`expires=${new Date(expires).toUTCString()}`);
-        if (utils_default.isString(path)) cookie.push(`path=${path}`);
-        if (utils_default.isString(domain)) cookie.push(`domain=${domain}`);
-        if (secure === true) cookie.push("secure");
-        if (utils_default.isString(sameSite)) cookie.push(`SameSite=${sameSite}`);
-        document.cookie = cookie.join("; ");
-    },
-    read(name) {
-        if (typeof document === "undefined") return null;
-        const cookies = document.cookie.split(";");
-        for (let i = 0; i < cookies.length; i++) {
-            const cookie = cookies[i].replace(/^\s+/, "");
-            const eq = cookie.indexOf("=");
-            if (eq !== -1 && cookie.slice(0, eq) === name) try {
-                return decodeURIComponent(cookie.slice(eq + 1));
-            } catch (e) {
-                return cookie.slice(eq + 1);
-            }
-        }
-        return null;
-    },
-    remove(name) {
-        this.write(name, "", Date.now() - 864e5, "/");
-    }
-} : {
-    write() {},
-    read() {
-        return null;
-    },
-    remove() {}
-};
-//#endregion
-//#region node_modules/axios/lib/helpers/isAbsoluteURL.js
+// node_modules/axios/lib/helpers/isURLSameOrigin.js
+var isURLSameOrigin_default = platform_default.hasStandardBrowserEnv ? ((origin) => (url) => {
+    url = new URL(url, document.baseURI || platform_default.origin);
+    return origin.protocol === url.protocol && origin.host === url.host && origin.port === url.port;
+})(new URL(platform_default.origin)) : () => true;
+// node_modules/axios/lib/helpers/isAbsoluteURL.js
 /**
 * Determines whether the specified URL is absolute
 *
@@ -47755,8 +47294,7 @@
     if (typeof url !== "string") return false;
     return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(url);
 }
-//#endregion
-//#region node_modules/axios/lib/helpers/combineURLs.js
+// node_modules/axios/lib/helpers/combineURLs.js
 /**
 * Creates a new URL by combining the specified URLs
 *
@@ -47769,10 +47307,10 @@
     if (!relativeURL) return baseURL;
     let end = baseURL.length;
     while (end > 0 && baseURL.charCodeAt(end - 1) === 47) end--;
+    if (end === 0) return "/" + relativeURL.replace(/^[/\\\t\n\r]+/, "");
     return baseURL.slice(0, end) + "/" + relativeURL.replace(/^\/+/, "");
 }
-//#endregion
-//#region node_modules/axios/lib/core/buildFullPath.js
+// node_modules/axios/lib/core/buildFullPath.js
 var malformedHttpProtocol = /^https?:(?!\/\/)/i;
 function redactFragment(fragment) {
     if (!fragment) return fragment;
@@ -47812,13 +47350,160 @@
     }
     return requestedURL;
 }
-//#endregion
-//#region node_modules/axios/lib/core/mergeConfig.js
+// node_modules/axios/lib/core/assertParamsAcyclic.js
+function assertParamsAcyclic(params) {
+    const pending = [{ value: params }];
+    const active = /* @__PURE__ */ new WeakSet();
+    const visited = /* @__PURE__ */ new WeakSet();
+    while (pending.length) {
+        const { value, done } = pending.pop();
+        if (!utils_default.isPlainObject(value) && !utils_default.isArray(value)) continue;
+        if (done) {
+            active.delete(value);
+            continue;
+        }
+        if (active.has(value)) throw new AxiosError("Circular reference detected in params", AxiosError.ERR_BAD_OPTION_VALUE);
+        if (visited.has(value)) continue;
+        visited.add(value);
+        active.add(value);
+        pending.push({
+            value,
+            done: true
+        });
+        const keys = Object.keys(value);
+        if (Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor) Object.getOwnPropertySymbols(value).forEach((key) => {
+            const descriptor = Object.getOwnPropertyDescriptor(value, key);
+            if (descriptor && descriptor.enumerable) keys.push(key);
+        });
+        keys.forEach((key) => {
+            if (key === "__proto__" || key === "constructor" || key === "prototype") {
+                const descriptor = Object.getOwnPropertyDescriptor(value, key);
+                if (descriptor && utils_default.hasOwnProp(descriptor, "value")) pending.push({ value: descriptor.value });
+            } else pending.push({ value: value[key] });
+        });
+    }
+}
+// node_modules/axios/lib/core/mergeConfig.js
 var headersToObject = (thing) => thing instanceof AxiosHeaders ? { ...thing } : thing;
 var ownEnumerableKeys = (thing) => {
-    if (Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor) return Object.keys(thing).concat(Object.getOwnPropertySymbols(thing).filter((symbol) => Object.getOwnPropertyDescriptor(thing, symbol).enumerable));
+    if (Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor) return Object.keys(thing).concat(Object.getOwnPropertySymbols(thing).filter((symbol) => {
+        const descriptor = Object.getOwnPropertyDescriptor(thing, symbol);
+        return descriptor && descriptor.enumerable;
+    }));
     return Object.keys(thing);
 };
+function mergeParams(a, b) {
+    const pending = [];
+    const copies = /* @__PURE__ */ new WeakMap();
+    const empty = {};
+    function copy(target, source) {
+        if (!utils_default.isPlainObject(source)) return utils_default.isArray(source) ? source.slice() : source;
+        const base = utils_default.isPlainObject(target) ? target : empty;
+        let bases = copies.get(source);
+        if (!bases) {
+            bases = /* @__PURE__ */ new WeakMap();
+            copies.set(source, bases);
+        }
+        if (bases.has(base)) return bases.get(base);
+        const result = {};
+        bases.set(base, result);
+        pending.push({
+            base,
+            source,
+            result
+        });
+        return result;
+    }
+    const result = utils_default.isUndefined(b) ? copy(void 0, a) : copy(a, b);
+    while (pending.length) {
+        const { base, source, result: target } = pending.pop();
+        const baseKeys = new Set(ownEnumerableKeys(base));
+        const sourceKeys = new Set(ownEnumerableKeys(source));
+        (/* @__PURE__ */ new Set([...baseKeys, ...sourceKeys])).forEach((key) => {
+            if (key === "__proto__" || key === "constructor" || key === "prototype") return;
+            const hasSource = sourceKeys.has(key);
+            const value = hasSource ? source[key] : void 0;
+            const previous = (!hasSource || utils_default.isPlainObject(value)) && baseKeys.has(key) ? base[key] : void 0;
+            target[key] = hasSource ? copy(previous, value) : copy(void 0, previous);
+        });
+    }
+    assertParamsAcyclic(result);
+    return result;
+}
+function getMergedValue(target, source, prop, caseless) {
+    if (utils_default.isPlainObject(target) && utils_default.isPlainObject(source)) return utils_default.merge.call({ caseless }, target, source);
+    else if (utils_default.isPlainObject(source)) return utils_default.merge({}, source);
+    else if (utils_default.isArray(source)) return source.slice();
+    return source;
+}
+function mergeDeepProperties(a, b, prop, caseless) {
+    if (!utils_default.isUndefined(b)) return getMergedValue(a, b, prop, caseless);
+    else if (!utils_default.isUndefined(a)) return getMergedValue(void 0, a, prop, caseless);
+}
+function valueFromConfig2(a, b) {
+    if (!utils_default.isUndefined(b)) return getMergedValue(void 0, b);
+}
+function defaultToConfig2(a, b) {
+    if (!utils_default.isUndefined(b)) return getMergedValue(void 0, b);
+    else if (!utils_default.isUndefined(a)) return getMergedValue(void 0, a);
+}
+function getMergedTransitionalOption(config1, config2, prop) {
+    const transitional2 = utils_default.hasOwnProp(config2, "transitional") ? config2.transitional : void 0;
+    if (!utils_default.isUndefined(transitional2)) {
+        if (utils_default.isPlainObject(transitional2)) {
+            if (utils_default.hasOwnProp(transitional2, prop)) return transitional2[prop];
+        } else return;
+    }
+    const transitional1 = utils_default.hasOwnProp(config1, "transitional") ? config1.transitional : void 0;
+    if (utils_default.isPlainObject(transitional1) && utils_default.hasOwnProp(transitional1, prop)) return transitional1[prop];
+}
+function mergeDirectKeys(a, b, prop, config1, config2) {
+    if (utils_default.hasOwnProp(config2, prop)) return getMergedValue(a, b);
+    else if (utils_default.hasOwnProp(config1, prop)) return getMergedValue(void 0, a);
+}
+function mergeHeaders(a, b, prop) {
+    return mergeDeepProperties(headersToObject(a), headersToObject(b), prop, true);
+}
+var hasOwnPropertyDescriptor = Object.freeze({
+    __proto__: null,
+    value: Object.prototype.hasOwnProperty,
+    enumerable: false,
+    writable: true,
+    configurable: true
+});
+var mergeMap = {
+    url: valueFromConfig2,
+    method: valueFromConfig2,
+    data: valueFromConfig2,
+    baseURL: defaultToConfig2,
+    transformRequest: defaultToConfig2,
+    transformResponse: defaultToConfig2,
+    params: mergeParams,
+    paramsSerializer: defaultToConfig2,
+    timeout: defaultToConfig2,
+    timeoutErrorMessage: defaultToConfig2,
+    withCredentials: defaultToConfig2,
+    withXSRFToken: defaultToConfig2,
+    adapter: defaultToConfig2,
+    responseType: defaultToConfig2,
+    xsrfCookieName: defaultToConfig2,
+    xsrfHeaderName: defaultToConfig2,
+    onUploadProgress: defaultToConfig2,
+    onDownloadProgress: defaultToConfig2,
+    decompress: defaultToConfig2,
+    maxContentLength: defaultToConfig2,
+    maxBodyLength: defaultToConfig2,
+    beforeRedirect: defaultToConfig2,
+    transport: defaultToConfig2,
+    httpAgent: defaultToConfig2,
+    httpsAgent: defaultToConfig2,
+    cancelToken: defaultToConfig2,
+    socketPath: defaultToConfig2,
+    allowedSocketPaths: defaultToConfig2,
+    responseEncoding: defaultToConfig2,
+    validateStatus: mergeDirectKeys,
+    headers: mergeHeaders
+};
 /**
 * Config-specific merge-function which creates a new config-object
 * by merging two configuration objects together.
@@ -47832,93 +47517,27 @@
     config1 = config1 || {};
     config2 = config2 || {};
     const config = Object.create(null);
-    Object.defineProperty(config, "hasOwnProperty", {
-        __proto__: null,
-        value: Object.prototype.hasOwnProperty,
-        enumerable: false,
-        writable: true,
-        configurable: true
-    });
-    function getMergedValue(target, source, prop, caseless) {
-        if (utils_default.isPlainObject(target) && utils_default.isPlainObject(source)) return utils_default.merge.call({ caseless }, target, source);
-        else if (utils_default.isPlainObject(source)) return utils_default.merge({}, source);
-        else if (utils_default.isArray(source)) return source.slice();
-        return source;
-    }
-    function mergeDeepProperties(a, b, prop, caseless) {
-        if (!utils_default.isUndefined(b)) return getMergedValue(a, b, prop, caseless);
-        else if (!utils_default.isUndefined(a)) return getMergedValue(void 0, a, prop, caseless);
-    }
-    function valueFromConfig2(a, b) {
-        if (!utils_default.isUndefined(b)) return getMergedValue(void 0, b);
-    }
-    function defaultToConfig2(a, b) {
-        if (!utils_default.isUndefined(b)) return getMergedValue(void 0, b);
-        else if (!utils_default.isUndefined(a)) return getMergedValue(void 0, a);
-    }
-    function getMergedTransitionalOption(prop) {
-        const transitional2 = utils_default.hasOwnProp(config2, "transitional") ? config2.transitional : void 0;
-        if (!utils_default.isUndefined(transitional2)) {
-            if (utils_default.isPlainObject(transitional2)) {
-                if (utils_default.hasOwnProp(transitional2, prop)) return transitional2[prop];
-            } else return;
-        }
-        const transitional1 = utils_default.hasOwnProp(config1, "transitional") ? config1.transitional : void 0;
-        if (utils_default.isPlainObject(transitional1) && utils_default.hasOwnProp(transitional1, prop)) return transitional1[prop];
-    }
-    function mergeDirectKeys(a, b, prop) {
-        if (utils_default.hasOwnProp(config2, prop)) return getMergedValue(a, b);
-        else if (utils_default.hasOwnProp(config1, prop)) return getMergedValue(void 0, a);
-    }
-    const mergeMap = {
-        url: valueFromConfig2,
-        method: valueFromConfig2,
-        data: valueFromConfig2,
-        baseURL: defaultToConfig2,
-        transformRequest: defaultToConfig2,
-        transformResponse: defaultToConfig2,
-        paramsSerializer: defaultToConfig2,
-        timeout: defaultToConfig2,
-        timeoutErrorMessage: defaultToConfig2,
-        withCredentials: defaultToConfig2,
-        withXSRFToken: defaultToConfig2,
-        adapter: defaultToConfig2,
-        responseType: defaultToConfig2,
-        xsrfCookieName: defaultToConfig2,
-        xsrfHeaderName: defaultToConfig2,
-        onUploadProgress: defaultToConfig2,
-        onDownloadProgress: defaultToConfig2,
-        decompress: defaultToConfig2,
-        maxContentLength: defaultToConfig2,
-        maxBodyLength: defaultToConfig2,
-        beforeRedirect: defaultToConfig2,
-        transport: defaultToConfig2,
-        httpAgent: defaultToConfig2,
-        httpsAgent: defaultToConfig2,
-        cancelToken: defaultToConfig2,
-        socketPath: defaultToConfig2,
-        allowedSocketPaths: defaultToConfig2,
-        responseEncoding: defaultToConfig2,
-        validateStatus: mergeDirectKeys,
-        headers: (a, b, prop) => mergeDeepProperties(headersToObject(a), headersToObject(b), prop, true)
-    };
-    utils_default.forEach(ownEnumerableKeys({
+    Object.defineProperty(config, "hasOwnProperty", hasOwnPropertyDescriptor);
+    const keys = ownEnumerableKeys({
         ...config1,
         ...config2
-    }), function computeConfigValue(prop) {
-        if (prop === "__proto__" || prop === "constructor" || prop === "prototype") return;
+    });
+    for (let i = 0, len = keys.length; i < len; i++) {
+        const prop = keys[i];
+        if (prop === "__proto__" || prop === "constructor" || prop === "prototype") continue;
         const merge = utils_default.hasOwnProp(mergeMap, prop) ? mergeMap[prop] : mergeDeepProperties;
-        const configValue = merge(utils_default.hasOwnProp(config1, prop) ? config1[prop] : void 0, utils_default.hasOwnProp(config2, prop) ? config2[prop] : void 0, prop);
+        const a = utils_default.hasOwnProp(config1, prop) ? config1[prop] : void 0;
+        const b = utils_default.hasOwnProp(config2, prop) ? config2[prop] : void 0;
+        const configValue = merge === mergeDirectKeys ? merge(a, b, prop, config1, config2) : merge(a, b, prop);
         utils_default.isUndefined(configValue) && merge !== mergeDirectKeys || (config[prop] = configValue);
-    });
-    if (utils_default.hasOwnProp(config2, "validateStatus") && utils_default.isUndefined(config2.validateStatus) && getMergedTransitionalOption("validateStatusUndefinedResolves") === false) {
+    }
+    if (utils_default.hasOwnProp(config2, "validateStatus") && utils_default.isUndefined(config2.validateStatus) && getMergedTransitionalOption(config1, config2, "validateStatusUndefinedResolves") === false) {
         if (utils_default.hasOwnProp(config1, "validateStatus")) config.validateStatus = getMergedValue(void 0, config1.validateStatus);
         else delete config.validateStatus;
     }
     return config;
 }
-//#endregion
-//#region node_modules/axios/lib/core/setFormDataHeaders.js
+// node_modules/axios/lib/core/setFormDataHeaders.js
 var FORM_DATA_CONTENT_HEADERS = ["content-type", "content-length"];
 /**
 * Apply the headers generated by a FormData implementation to the request headers,
@@ -47940,8 +47559,7 @@
         if (FORM_DATA_CONTENT_HEADERS.includes(key.toLowerCase())) headers.set(key, val);
     });
 }
-//#endregion
-//#region node_modules/axios/lib/helpers/resolveConfig.js
+// node_modules/axios/lib/helpers/resolveConfig.js
 /**
 * Encode a UTF-8 string to a Latin-1 byte string for use with btoa().
 * This is a modern replacement for the deprecated unescape(encodeURIComponent(str)) pattern.
@@ -47951,7 +47569,8 @@
 * @returns {string} UTF-8 bytes as a Latin-1 string
 */
 var encodeUTF8$1 = (str) => encodeURIComponent(str).replace(/%([0-9A-F]{2})/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
-function resolveConfig(config) {
+var readCookie = (name) => cookies_default.read(name);
+function resolveConfig(config, readXsrfCookie = readCookie) {
     const newConfig = mergeConfig({}, config);
     const own = (key) => utils_default.hasOwnProp(newConfig, key) ? newConfig[key] : void 0;
     const data = own("data");
@@ -47968,8 +47587,10 @@
     if (auth) {
         const username = utils_default.getSafeProp(auth, "username") || "";
         const password = utils_default.getSafeProp(auth, "password") || "";
+        const transitional = own("transitional");
+        const encodeUsername = transitional && utils_default.hasOwnProp(transitional, "encodeBasicAuthUsername") && transitional.encodeBasicAuthUsername === true;
         try {
-            headers.set("Authorization", "Basic " + btoa(username + ":" + (password ? encodeUTF8$1(password) : "")));
+            headers.set("Authorization", "Basic " + btoa((encodeUsername ? encodeUTF8$1(username) : username) + ":" + (password ? encodeUTF8$1(password) : "")));
         } catch (e) {
             throw AxiosError.from(e, AxiosError.ERR_BAD_OPTION_VALUE, config);
         }
@@ -47982,7 +47603,7 @@
     if (platform_default.hasStandardBrowserEnv) {
         if (utils_default.isFunction(withXSRFToken)) withXSRFToken = withXSRFToken(newConfig);
         if (withXSRFToken === true || withXSRFToken == null && isURLSameOrigin_default(newConfig.url)) {
-            const xsrfValue = xsrfHeaderName && xsrfCookieName && cookies_default.read(xsrfCookieName);
+            const xsrfValue = xsrfHeaderName && xsrfCookieName && readXsrfCookie(xsrfCookieName);
             if (xsrfValue) headers.set(xsrfHeaderName, xsrfValue);
         }
     }
@@ -47990,16 +47611,46 @@
 }
 var xhr_default = typeof XMLHttpRequest !== "undefined" && function(config) {
     return new Promise(function dispatchXhrRequest(resolve, reject) {
-        const _config = resolveConfig(config);
+        let useAsyncXsrf;
+        try {
+            const store = platform_default.hasStandardBrowserEnv && typeof window !== "undefined" && window.cookieStore;
+            useAsyncXsrf = store && utils_default.isFunction(store.get);
+        } catch (e) {}
+        let xsrfCookieName;
+        const _config = resolveConfig(config, useAsyncXsrf ? (name) => {
+            xsrfCookieName = name;
+            return null;
+        } : void 0);
         let requestData = _config.data;
         const requestHeaders = AxiosHeaders.from(_config.headers).normalize();
         let { responseType, onUploadProgress, onDownloadProgress } = _config;
         let onCanceled;
+        let timeoutId;
         let uploadThrottled, downloadThrottled;
         let flushUpload, flushDownload, flushDownloadWithEvent;
         function done() {
-            flushUpload && flushUpload();
-            flushDownload && flushDownload();
+            clearTimeout(timeoutId);
+            try {
+                flushUpload && flushUpload();
+            } catch (err) {
+                setTimeout(() => {
+                    throw err;
+                });
+            }
+            try {
+                flushDownload && flushDownload();
+            } catch (err) {
+                setTimeout(() => {
+                    throw err;
+                });
+            }
+            if (request) {
+                downloadThrottled && request.removeEventListener("progress", downloadThrottled);
+                if (request.upload) {
+                    uploadThrottled && request.upload.removeEventListener("progress", uploadThrottled);
+                    flushUpload && request.upload.removeEventListener("loadend", flushUpload);
+                }
+            }
             _config.cancelToken && _config.cancelToken.unsubscribe(onCanceled);
             _config.signal && _config.signal.removeEventListener("abort", onCanceled);
         }
@@ -48060,6 +47711,7 @@
             request = null;
         };
         request.ontimeout = function handleTimeout() {
+            if (!request) return;
             let timeoutErrorMessage = _config.timeout ? "timeout of " + _config.timeout + "ms exceeded" : "timeout exceeded";
             const transitional = _config.transitional || transitional_default;
             if (_config.timeoutErrorMessage) timeoutErrorMessage = _config.timeoutErrorMessage;
@@ -48068,9 +47720,6 @@
             request = null;
         };
         requestData === void 0 && requestHeaders.setContentType(null);
-        if ("setRequestHeader" in request) utils_default.forEach(toByteStringHeaderObject(requestHeaders), function setRequestHeader(val, key) {
-            request.setRequestHeader(key, val);
-        });
         if (!utils_default.isUndefined(_config.withCredentials)) request.withCredentials = !!_config.withCredentials;
         if (responseType && responseType !== "json") request.responseType = _config.responseType;
         if (onDownloadProgress) {
@@ -48086,24 +47735,67 @@
             onCanceled = (cancel) => {
                 if (!request) return;
                 reject(!cancel || cancel.type ? new CanceledError(null, config, request) : cancel);
-                request.abort();
+                const xhr = request;
                 done();
                 request = null;
+                xhr.abort();
             };
             _config.cancelToken && _config.cancelToken.subscribe(onCanceled);
+            if (!request) return;
             if (_config.signal) _config.signal.aborted ? onCanceled() : _config.signal.addEventListener("abort", onCanceled);
         }
+        if (!request) return;
         const protocol = parseProtocol(_config.url);
         if (protocol && !platform_default.protocols.includes(protocol)) {
             reject(new AxiosError("Unsupported protocol " + protocol + ":", AxiosError.ERR_BAD_REQUEST, config));
             done();
             return;
         }
-        request.send(requestData || null);
+        const sendRequest = () => {
+            if (!request) return;
+            if ("setRequestHeader" in request) utils_default.forEach(toByteStringHeaderObject(requestHeaders), function setRequestHeader(val, key) {
+                request.setRequestHeader(key, val);
+            });
+            request.send(requestData || null);
+        };
+        if (xsrfCookieName) {
+            const now = typeof performance !== "undefined" && utils_default.isFunction(performance.now) ? () => performance.now() : Date.now;
+            const deadline = request.timeout > 0 ? now() + Number(request.timeout) : void 0;
+            const abortOnTimeout = () => {
+                if (!request) return;
+                const xhr = request;
+                xhr.ontimeout();
+                xhr.abort();
+            };
+            if (deadline !== void 0) {
+                const scheduleTimeout = () => {
+                    const remaining = deadline - now();
+                    if (remaining > 0) timeoutId = setTimeout(scheduleTimeout, Math.min(remaining, 2147483647));
+                    else abortOnTimeout();
+                };
+                scheduleTimeout();
+            }
+            cookies_default.readAsync(xsrfCookieName).then((value) => {
+                if (!request) return;
+                if (deadline !== void 0 && now() >= deadline) {
+                    abortOnTimeout();
+                    return;
+                }
+                if (value) {
+                    const headerName = utils_default.hasOwnProp(_config, "xsrfHeaderName") && _config.xsrfHeaderName;
+                    requestHeaders.set(headerName, value);
+                }
+                sendRequest();
+            }).catch((error) => {
+                if (!request) return;
+                reject(AxiosError.from(error, null, config, request));
+                done();
+                request = null;
+            });
+        } else sendRequest();
     });
 };
-//#endregion
-//#region node_modules/axios/lib/helpers/composeSignals.js
+// node_modules/axios/lib/helpers/composeSignals.js
 var composeSignals = (signals, timeout) => {
     signals = signals ? signals.filter(Boolean) : [];
     if (!timeout && !signals.length) return;
@@ -48126,7 +47818,8 @@
         timer && clearTimeout(timer);
         timer = null;
         signals.forEach((signal) => {
-            signal.unsubscribe ? signal.unsubscribe(onabort) : signal.removeEventListener("abort", onabort);
+            const unsubscribeSignal = utils_default.getSafeProp(signal, "unsubscribe");
+            utils_default.isFunction(unsubscribeSignal) ? unsubscribeSignal.call(signal, onabort) : signal.removeEventListener("abort", onabort);
         });
         signals = null;
     };
@@ -48142,8 +47835,7 @@
     signal.unsubscribe = () => utils_default.asap(unsubscribe);
     return signal;
 };
-//#endregion
-//#region node_modules/axios/lib/helpers/trackStream.js
+// node_modules/axios/lib/helpers/trackStream.js
 var streamChunk = function* (chunk, chunkSize) {
     let len = chunk.byteLength;
     if (!chunkSize || len < chunkSize) {
@@ -48200,6 +47892,7 @@
                 if (onProgress) onProgress(bytes += len);
                 controller.enqueue(new Uint8Array(value));
             } catch (err) {
+                iterator.return().catch(() => {});
                 _onFinish(err);
                 throw err;
             }
@@ -48210,13 +47903,94 @@
         }
     }, { highWaterMark: 2 });
 };
-//#endregion
-//#region node_modules/axios/lib/helpers/estimateDataURLDecodedBytes.js
+// node_modules/axios/lib/helpers/formDataToBlob.js
+var CRLF = "\r\n";
+var normalizeLines = (value) => String(value).replace(/\r\n|\r|\n/g, CRLF);
+var escapeName = (value) => String(value).replace(/[\r\n"]/g, (char) => char === "\r" ? "%0D" : char === "\n" ? "%0A" : "%22");
+var stringBytes = (value, normalize) => {
+    let length = 0;
+    for (let i = 0; i < value.length; i++) {
+        const code = value.charCodeAt(i);
+        if (normalize && (code === 13 || code === 10)) {
+            if (code === 13 && value.charCodeAt(i + 1) === 10) i++;
+            length += 2;
+        } else if (code < 128) length++;
+        else if (code < 2048) length += 2;
+        else if (code >= 55296 && code <= 56319 && value.charCodeAt(i + 1) >= 56320 && value.charCodeAt(i + 1) <= 57343) {
+            length += 4;
+            i++;
+        } else length += 3;
+    }
+    return length;
+};
+var FormDataError = class extends TypeError {
+    constructor(message, reason) {
+        super(message);
+        this.name = "FormDataError";
+        this.reason = reason;
+    }
+};
+function formDataToBlob(form, Blob, limit, limitError, boundary) {
+    if (!utils_default.isFunction(Blob)) throw new FormDataError("Blob is not supported", "blob");
+    if (!utils_default.isString(boundary) || !/^[A-Za-z0-9'()+_,./:=? -]{1,70}$/.test(boundary) || / $/.test(boundary)) throw new FormDataError("Invalid multipart boundary", "boundary");
+    const footer = "--" + boundary + "--\r\n";
+    let length = footer.length;
+    const parts = [];
+    const checkLength = (extra) => {
+        if (length + extra > limit) throw limitError();
+    };
+    checkLength(0);
+    for (const [name, value] of form) {
+        const isString = utils_default.isString(value);
+        const valueLength = isString ? stringBytes(value, true) : value.size;
+        if (!Number.isFinite(valueLength) || valueLength < 0) throw new FormDataError("Unsupported FormData part size", "part");
+        checkLength(valueLength + stringBytes(name, true) + (!isString && value.name ? stringBytes(value.name, false) : 0) + (!isString && value.type ? stringBytes(value.type, false) : 0));
+        let header = "--" + boundary + "\r\nContent-Disposition: form-data; name=\"" + escapeName(normalizeLines(name)) + "\"";
+        if (!isString) header += "; filename=\"" + escapeName(utils_default.isString(value.name) ? value.name : "blob") + "\"\r\nContent-Type: " + String(value.type || "application/octet-stream").replace(/[\r\n]/g, "");
+        header += "\r\n\r\n";
+        const partLength = stringBytes(header, false) + valueLength + 2;
+        checkLength(partLength);
+        length += partLength;
+        parts.push({
+            header,
+            value,
+            isString
+        });
+    }
+    const blobParts = [];
+    for (const part of parts) blobParts.push(part.header, part.isString ? normalizeLines(part.value) : part.value, CRLF);
+    blobParts.push(footer);
+    return new Blob(blobParts, { type: "multipart/form-data; boundary=" + boundary });
+}
+// node_modules/axios/lib/core/createMultipartBody.js
+function createMultipartBody(form, Blob, limit, limitError, boundary) {
+    if (!utils_default.isFunction(Blob)) throw new AxiosError("Blob is not supported", AxiosError.ERR_NOT_SUPPORT);
+    if (boundary === void 0) {
+        if (utils_default.isFunction(platform_default.generateString)) boundary = "axios-" + platform_default.generateString(36, "0123456789abcdef");
+        else {
+            const crypto = utils_default.global.crypto;
+            if (!crypto || !utils_default.isFunction(crypto.getRandomValues)) throw new AxiosError("Random byte generation is not supported", AxiosError.ERR_NOT_SUPPORT);
+            const random = /* @__PURE__ */ new Uint8Array(18);
+            crypto.getRandomValues(random);
+            boundary = "axios-" + Array.from(random, (value) => ("0" + value.toString(16)).slice(-2)).join("");
+        }
+    }
+    try {
+        return formDataToBlob(form, Blob, limit, limitError, boundary);
+    } catch (error) {
+        if (error instanceof FormDataError) {
+            const code = error.reason === "boundary" ? AxiosError.ERR_BAD_OPTION_VALUE : AxiosError.ERR_BAD_REQUEST;
+            throw new AxiosError(error.message, code);
+        }
+        throw error;
+    }
+}
+// node_modules/axios/lib/helpers/estimateDataURLDecodedBytes.js
 /**
 * Estimate data: URL byte lengths *without* allocating large buffers.
 * - Fetch percent-decodes a base64 body before decoding it.
 * - Node's Buffer.from(body, 'base64') sizes its backing allocation from the
-*   raw body, including ignored characters and content after padding.
+*   percent-decoded body, including ignored characters and content after padding.
 * - Non-base64 data is percent-decoded and then encoded as UTF-8.
 */
 var isHexDigit = (charCode) => charCode >= 48 && charCode <= 57 || charCode >= 65 && charCode <= 70 || charCode >= 97 && charCode <= 102;
@@ -48263,14 +48037,14 @@
     if (invalid || padding > 2 || padding > 0 && (significant + padding) % 4 !== 0 || significant % 4 === 1) return estimateBase64BufferAllocation(body);
     return base64Bytes(significant);
 };
-var estimateDataURLBytes = (url, estimateBase64) => {
+var estimateDataURLBytes = (url, estimateBase64, base64Pattern) => {
     if (!url || typeof url !== "string") return 0;
-    if (!url.startsWith("data:")) return 0;
+    if (!/^data:/i.test(url)) return 0;
     const comma = url.indexOf(",");
     if (comma < 0) return 0;
     const meta = url.slice(5, comma);
     const body = url.slice(comma + 1);
-    if (/;base64/i.test(meta)) return estimateBase64(body);
+    if (base64Pattern.test(meta)) return estimateBase64(body);
     let bytes = 0;
     for (let i = 0, len = body.length; i < len; i++) {
         const c = body.charCodeAt(i);
@@ -48297,13 +48071,11 @@
 */
 function estimateDataURLDecodedBytes(url) {
     const fragmentIndex = typeof url === "string" ? url.indexOf("#") : -1;
-    return estimateDataURLBytes(fragmentIndex === -1 ? url : url.slice(0, fragmentIndex), estimatePercentDecodedBase64Bytes);
+    return estimateDataURLBytes(fragmentIndex === -1 ? url : url.slice(0, fragmentIndex), estimatePercentDecodedBase64Bytes, /; *base64[\t\n\f\r ]*$/i);
 }
-//#endregion
-//#region node_modules/axios/lib/env/data.js
-var VERSION$1 = "1.20.0";
-//#endregion
-//#region node_modules/axios/lib/adapters/fetch.js
+// node_modules/axios/lib/env/data.js
+var VERSION$1 = "1.22.0";
+// node_modules/axios/lib/adapters/fetch.js
 var DEFAULT_CHUNK_SIZE = 65536;
 var DEFAULT_REQUEST_OPTIONS = {
     cache: "default",
@@ -48341,6 +48113,21 @@
         return false;
     }
 };
+var ignoreRejection = (result) => {
+    try {
+        if (result !== null && (typeof result === "object" || typeof result === "function")) {
+            const then = result.then;
+            if (isFunction(then)) then.call(result, void 0, utils_default.noop);
+        }
+    } catch (e) {}
+};
+var cancelProbeBody = (body) => {
+    if (body == null) return;
+    try {
+        const cancel = body.cancel;
+        if (isFunction(cancel)) ignoreRejection(cancel.call(body));
+    } catch (e) {}
+};
 var maybeWithAuthCredentials = (url) => {
     const protocolIndex = url.indexOf("://");
     let urlToCheck = url;
@@ -48352,9 +48139,11 @@
     const { ReadableStream, TextEncoder } = globalObject;
     env = utils_default.merge.call({ skipUndefined: true }, {
         Request: globalObject.Request,
-        Response: globalObject.Response
+        Response: globalObject.Response,
+        Blob: globalObject.Blob
     }, env);
-    const { fetch: envFetch, Request, Response } = env;
+    const envFetch = utils_default.hasOwnProp(env, "fetch") ? env.fetch : void 0;
+    const { Request, Response, Blob } = env;
     const isFetchSupported = envFetch ? isFunction(envFetch) : typeof fetch === "function";
     const isRequestSupported = isFunction(Request);
     const isResponseSupported = isFunction(Response);
@@ -48372,10 +48161,22 @@
             }
         });
         const hasContentType = request.headers.has("Content-Type");
-        if (request.body != null) request.body.cancel();
+        if (request.body != null) ignoreRejection(request.body.cancel());
         return duplexAccessed && !hasContentType;
     });
-    const supportsResponseStream = isResponseSupported && isReadableStreamSupported && test(() => utils_default.isReadableStream(new Response("").body));
+    const supportsResponseStream = isResponseSupported && isReadableStreamSupported && test(() => {
+        const probeBody = new Response("").body;
+        try {
+            return utils_default.isReadableStream(probeBody);
+        } finally {
+            cancelProbeBody(probeBody);
+        }
+    });
+    const requestDefaults = Object.assign(Object.create(null), DEFAULT_REQUEST_OPTIONS);
+    if (isRequestSupported && !test(() => new Request(platform_default.origin, requestDefaults))) {
+        delete requestDefaults.cache;
+        if (!test(() => new Request(platform_default.origin, requestDefaults))) requestDefaults.cache = DEFAULT_REQUEST_OPTIONS.cache;
+    }
     const resolvers = { stream: supportsResponseStream && ((res) => res.body) };
     isFetchSupported && (() => {
         [
@@ -48395,10 +48196,6 @@
     const getBodyLength = async (body) => {
         if (body == null) return 0;
         if (utils_default.isBlob(body)) return body.size;
-        if (utils_default.isSpecCompliantForm(body)) return (await new Request(platform_default.origin, {
-            method: "POST",
-            body
-        }).arrayBuffer()).byteLength;
         if (utils_default.isArrayBufferView(body) || utils_default.isArrayBuffer(body)) return body.byteLength;
         if (utils_default.isURLSearchParams(body)) body = body + "";
         if (utils_default.isString(body)) return (await encodeText(body)).byteLength;
@@ -48421,6 +48218,7 @@
         });
         let requestContentLength;
         let pendingBodyError = null;
+        let pendingResponseError = null;
         const maxBodyLengthError = () => new AxiosError("Request body larger than maxBodyLength limit", AxiosError.ERR_BAD_REQUEST, config, request);
         try {
             let auth = void 0;
@@ -48429,8 +48227,9 @@
                 username: utils_default.getSafeProp(configAuth, "username") || "",
                 password: utils_default.getSafeProp(configAuth, "password") || ""
             };
+            let parsedURL;
             if (maybeWithAuthCredentials(url)) {
-                const parsedURL = new URL(url, platform_default.origin);
+                parsedURL = new URL(url, platform_default.origin);
                 if (!auth && (parsedURL.username || parsedURL.password)) auth = {
                     username: decodeURIComponentSafe(parsedURL.username),
                     password: decodeURIComponentSafe(parsedURL.password)
@@ -48445,8 +48244,19 @@
                 headers.delete("authorization");
                 headers.set("Authorization", "Basic " + btoa(encodeUTF8((auth.username || "") + ":" + (auth.password || ""))));
             }
-            if (hasMaxContentLength && typeof url === "string" && url.startsWith("data:")) {
-                if (estimateDataURLDecodedBytes(url) > maxContentLength) throw new AxiosError("maxContentLength size of " + maxContentLength + " exceeded", AxiosError.ERR_BAD_RESPONSE, config, request);
+            if (hasMaxContentLength && parsedURL && parsedURL.protocol === "data:") {
+                if (estimateDataURLDecodedBytes(parsedURL.href) > maxContentLength) throw new AxiosError("maxContentLength size of " + maxContentLength + " exceeded", AxiosError.ERR_BAD_RESPONSE, config, request);
+            }
+            const formContentType = utils_default.isSpecCompliantForm(data) && AxiosHeaders.from(own("headers")).getContentType();
+            let formBoundary;
+            if (utils_default.isString(formContentType) && /^multipart\/form-data(?:\s*;|$)/i.test(formContentType.trim())) {
+                const parameters = AxiosHeaders.parseParameters(formContentType);
+                if (utils_default.hasOwnProp(parameters, "boundary")) formBoundary = parameters.boundary;
+            }
+            if (utils_default.isSpecCompliantForm(data) && method !== "get" && method !== "head" && (hasMaxBodyLength || onUploadProgress && supportsRequestStream || formBoundary !== void 0)) {
+                data = createMultipartBody(data, Blob, hasMaxBodyLength ? maxBodyLength : Infinity, maxBodyLengthError, formBoundary);
+                headers.setContentType(formBoundary === void 0 ? data.type : formContentType);
+                requestContentLength = data.size;
             }
             if (hasMaxBodyLength && method !== "get" && method !== "head") {
                 const outboundLength = await getBodyLength(data);
@@ -48502,7 +48312,7 @@
                 credentials: isCredentialsSupported ? withCredentials : void 0
             });
             if (isRequestSupported) {
-                utils_default.forEach(DEFAULT_REQUEST_OPTIONS, (value, key) => {
+                utils_default.forEach(requestDefaults, (value, key) => {
                     if (resolvedOptions[key] === void 0) resolvedOptions[key] = value;
                 });
                 if (resolvedOptions.signal === void 0) resolvedOptions.signal = null;
@@ -48535,7 +48345,7 @@
                 const onChunkProgress = (loadedBytes) => {
                     if (hasMaxContentLength) {
                         bytesRead = loadedBytes;
-                        if (bytesRead > maxContentLength) throw new AxiosError("maxContentLength size of " + maxContentLength + " exceeded", AxiosError.ERR_BAD_RESPONSE, config, request);
+                        if (bytesRead > maxContentLength) throw pendingResponseError = new AxiosError("maxContentLength size of " + maxContentLength + " exceeded", AxiosError.ERR_BAD_RESPONSE, config, request);
                     }
                     onProgress && onProgress(loadedBytes);
                 };
@@ -48585,6 +48395,7 @@
                 request && !pendingBodyError.request && (pendingBodyError.request = request);
                 throw pendingBodyError;
             }
+            if (pendingResponseError) throw pendingResponseError;
             if (err instanceof AxiosError) {
                 request && !err.request && (err.request = request);
                 throw err;
@@ -48605,26 +48416,49 @@
     };
 };
 var seedCache = /* @__PURE__ */ new Map();
+var createdAdapters = /* @__PURE__ */ new WeakSet();
+var createAdapter = (env) => {
+    const adapter = factory(env);
+    adapter && createdAdapters.add(adapter);
+    return adapter;
+};
+/**
+* Check whether a function was created by the fetch adapter factory.
+*
+* @param {*} adapter The value to check
+*
+* @returns {boolean} `true` for a built-in fetch adapter
+*/
+var isFetchAdapter = (adapter) => createdAdapters.has(adapter);
 var getFetch = (config) => {
-    let env = config && config.env || {};
-    const { fetch, Request, Response } = env;
+    const env = Object.create(null);
+    const configuredEnv = config && utils_default.hasOwnProp(config, "env") && config.env;
+    [
+        "fetch",
+        "Request",
+        "Response",
+        "Blob"
+    ].forEach((key) => {
+        if (configuredEnv && utils_default.hasOwnProp(configuredEnv, key)) env[key] = configuredEnv[key];
+    });
+    const { fetch, Request, Response, Blob } = env;
     const seeds = [
         Request,
         Response,
-        fetch
+        fetch,
+        Blob
     ];
     let i = seeds.length, seed, target, map = seedCache;
     while (i--) {
         seed = seeds[i];
         target = map.get(seed);
-        target === void 0 && map.set(seed, target = i ? /* @__PURE__ */ new Map() : factory(env));
+        target === void 0 && map.set(seed, target = i ? /* @__PURE__ */ new Map() : createAdapter(env));
         map = target;
     }
     return target;
 };
 getFetch();
-//#endregion
-//#region node_modules/axios/lib/adapters/adapters.js
+// node_modules/axios/lib/adapters/adapters.js
 /**
 * Known adapters mapping.
 * Provides environment-specific adapters for Axios:
@@ -48701,6 +48535,15 @@
     return adapter;
 }
 /**
+* Check whether a resolved adapter function is one of the built-in adapters.
+*
+* @param {Function} adapter The adapter resolved by `getAdapter`
+* @returns {boolean} `true` for the built-in `xhr`, `http` or `fetch` adapter
+*/
+function isBuiltinAdapter(adapter) {
+    return !!adapter && (adapter === knownAdapters.xhr || adapter === knownAdapters.http || isFetchAdapter(adapter));
+}
+/**
 * Exports Axios adapters and utility to resolve an adapter
 */
 var adapters_default = {
@@ -48710,13 +48553,54 @@
     */
     getAdapter,
     /**
+    * Check whether a resolved adapter is a built-in one.
+    * @type {Function}
+    */
+    isBuiltinAdapter,
+    /**
     * Exposes all known adapters
     * @type {Object<string, Function|Object>}
     */
     adapters: knownAdapters
 };
-//#endregion
-//#region node_modules/axios/lib/core/dispatchRequest.js
+// node_modules/axios/lib/core/assertValidRequestUrl.js
+/**
+* Reject a `null` or `undefined` url that a built-in adapter would send
+* somewhere the caller did not choose.
+*
+* With params, the nullish url becomes a query-only url such as `?foo=bar`,
+* which a browser resolves against the current page. Without params, XHR
+* requests `./null` or `./undefined` and the Node adapter throws a native
+* `TypeError`.
+*
+* The request still has a destination when `baseURL` is set, or when the Node
+* HTTP adapter is given a `socketPath`. A caller-supplied adapter handles its
+* own destination and is not checked.
+*
+* `dispatchRequest` and `Axios#getUri` both call this, so `getUri` rejects
+* exactly the configs that a request would reject. Request interceptors are
+* not run by `getUri`, so a url that an interceptor would supply is still
+* missing there. Keep this out of `buildURL` and `buildFullPath`: they only
+* format urls and have other callers.
+*
+* @param {Object} config The merged request config
+* @param {Function} resolveAdapter Returns the adapter that handles the
+* request. Called only for a nullish url without `baseURL`, so a usable url
+* never depends on adapter resolution.
+*
+* @returns {void}
+*/
+function assertValidRequestUrl(config, resolveAdapter) {
+    const url = utils_default.getSafeProp(config, "url");
+    if (url !== null && url !== void 0) return;
+    if (utils_default.getSafeProp(config, "baseURL")) return;
+    const adapter = resolveAdapter();
+    const httpAdapter = adapters_default.adapters.http;
+    if (httpAdapter && adapter === httpAdapter && utils_default.getSafeProp(config, "socketPath")) return;
+    if (!adapters_default.isBuiltinAdapter(adapter)) return;
+    throw new AxiosError(`Invalid URL: url cannot be ${url === null ? "null" : "undefined"} when baseURL is not set`, AxiosError.ERR_INVALID_URL, config);
+}
+// node_modules/axios/lib/core/dispatchRequest.js
 /**
 * Throws a `CanceledError` if cancellation has been requested.
 *
@@ -48729,6 +48613,33 @@
     if (config.signal && config.signal.aborted) throw new CanceledError(null, config);
 }
 /**
+* Resolve the clock used to time adapter execution.
+*
+* Prefers the monotonic `performance.now()` so wall-clock adjustments do not
+* skew the measurement, and so frameworks that forbid reading the current
+* time during prerendering (e.g. Next.js Cache Components) accept it. Falls
+* back to `Date.now()` in runtimes without the High Resolution Time API.
+*
+* @returns {() => number} Millisecond clock
+*/
+function resolveClock() {
+    return typeof performance !== "undefined" && utils_default.isFunction(performance.now) ? () => performance.now() : Date.now;
+}
+/**
+* Whole milliseconds elapsed since `start`, floored at zero.
+*
+* Rounded so the value stays an integer as with `Date.now()`. The fallback
+* wall clock can move backwards mid-request, so the result is clamped.
+*
+* @param {() => number} now Clock returned by `resolveClock()`
+* @param {number} start Timestamp read from `now`
+*
+* @returns {number} Non-negative elapsed milliseconds
+*/
+function elapsedSince(now, start) {
+    return Math.max(0, Math.round(now() - start));
+}
+/**
 * Dispatch a request to the server using the configured adapter.
 *
 * @param {object} config The config that is to be used for the request
@@ -48745,8 +48656,13 @@
         "put",
         "patch"
     ].indexOf(config.method) !== -1) config.headers.setContentType("application/x-www-form-urlencoded", false);
-    return adapters_default.getAdapter(config.adapter || defaults.adapter, config)(config).then(function onAdapterResolution(response) {
+    const adapter = adapters_default.getAdapter(config.adapter || defaults.adapter, config);
+    assertValidRequestUrl(config, () => adapter);
+    const now = resolveClock();
+    const start = now();
+    return adapter(config).then(function onAdapterResolution(response) {
         throwIfCancellationRequested(config);
+        response.duration = elapsedSince(now, start);
         config.response = response;
         try {
             response.data = transformData.call(config, config.transformResponse, response);
@@ -48759,6 +48675,7 @@
         if (!isCancel(reason)) {
             throwIfCancellationRequested(config);
             if (reason && reason.response) {
+                reason.response.duration = elapsedSince(now, start);
                 config.response = reason.response;
                 try {
                     reason.response.data = transformData.call(config, config.transformResponse, reason.response);
@@ -48771,8 +48688,7 @@
         return Promise.reject(reason);
     });
 }
-//#endregion
-//#region node_modules/axios/lib/helpers/validator.js
+// node_modules/axios/lib/helpers/validator.js
 var validators$1 = {};
 [
     "object",
@@ -48844,9 +48760,27 @@
     assertOptions,
     validators: validators$1
 };
-//#endregion
-//#region node_modules/axios/lib/core/Axios.js
+// node_modules/axios/lib/core/Axios.js
 var validators = validator_default.validators;
+var isHeadersBucket = (value) => {
+    if (value == null || utils_default.isPlainObject(value) || value instanceof AxiosHeaders) return true;
+    try {
+        return utils_default.isObject(value) && utils_default.getSafeProp(value, Symbol.toStringTag) === "AxiosHeaders" && [
+            "toJSON",
+            "set",
+            "get",
+            "has",
+            "delete",
+            "clear",
+            "normalize",
+            "concat",
+            "toString",
+            Symbol.iterator
+        ].every((method) => utils_default.isFunction(utils_default.getSafeProp(value, method)));
+    } catch (e) {
+        return false;
+    }
+};
 /**
 * Create a new instance of Axios
 *
@@ -48887,8 +48821,12 @@
                 else if (stack) {
                     const firstNewlineIndex = stack.indexOf("\n");
                     const secondNewlineIndex = firstNewlineIndex === -1 ? -1 : stack.indexOf("\n", firstNewlineIndex + 1);
-                    const stackWithoutTwoTopLines = secondNewlineIndex === -1 ? "" : stack.slice(secondNewlineIndex + 1);
-                    if (!String(err.stack).endsWith(stackWithoutTwoTopLines)) err.stack += "\n" + stack;
+                    const duplicateCheckSuffix = secondNewlineIndex === -1 ? stack : stack.slice(secondNewlineIndex + 1);
+                    const currentStack = String(err.stack);
+                    const causeIndex = getCauseStackIndex(err, currentStack);
+                    const stackHead = causeIndex === -1 ? currentStack : currentStack.slice(0, causeIndex);
+                    const causeSection = causeIndex === -1 ? "" : currentStack.slice(causeIndex);
+                    if (!stackHead.endsWith(duplicateCheckSuffix)) err.stack = stackHead + "\n" + stack + causeSection;
                 }
             } catch (e) {}
             throw err;
@@ -48907,7 +48845,8 @@
             clarifyTimeoutError: validators.transitional(validators.boolean),
             legacyInterceptorReqResOrdering: validators.transitional(validators.boolean),
             advertiseZstdAcceptEncoding: validators.transitional(validators.boolean),
-            validateStatusUndefinedResolves: validators.transitional(validators.boolean)
+            validateStatusUndefinedResolves: validators.transitional(validators.boolean),
+            encodeBasicAuthUsername: validators.transitional(validators.boolean)
         }, false);
         if (paramsSerializer != null) {
             if (utils_default.isFunction(paramsSerializer)) config.paramsSerializer = { serialize: paramsSerializer };
@@ -48916,16 +48855,18 @@
                 serialize: validators.function
             }, true);
         }
-        if (config.allowAbsoluteUrls !== void 0) {} else if (this.defaults.allowAbsoluteUrls !== void 0) config.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls;
+        if (config.allowAbsoluteUrls !== void 0) {} else if (utils_default.hasOwnProp(this.defaults, "allowAbsoluteUrls") && this.defaults.allowAbsoluteUrls !== void 0) config.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls;
         else config.allowAbsoluteUrls = true;
         validator_default.assertOptions(config, {
             baseUrl: validators.spelling("baseURL"),
             withXsrfToken: validators.spelling("withXSRFToken")
         }, true);
         config.method = (utils_default.getSafeProp(config, "method") || utils_default.getSafeProp(this.defaults, "method") || "get").toLowerCase();
-        let contextHeaders = headers && utils_default.merge(headers.common, headers[config.method]);
+        const commonHeaders = utils_default.getSafeProp(headers, "common");
+        const methodHeaders = utils_default.getSafeProp(headers, config.method);
+        const contextHeaders = headers && utils_default.merge(isHeadersBucket(commonHeaders) ? commonHeaders : void 0, isHeadersBucket(methodHeaders) ? methodHeaders : void 0);
         headers && utils_default.forEach(methodList.concat("common"), (method) => {
-            delete headers[method];
+            if (isHeadersBucket(utils_default.getSafeProp(headers, method))) delete headers[method];
         });
         config.headers = AxiosHeaders.concat(contextHeaders, headers);
         const requestInterceptorChain = [];
@@ -48986,6 +48927,7 @@
     }
     getUri(config) {
         config = mergeConfig(this.defaults, config);
+        assertValidRequestUrl(config, () => adapters_default.getAdapter(config.adapter || defaults.adapter, config));
         return buildURL(buildFullPath(config.baseURL, config.url, config.allowAbsoluteUrls, config), config.params, config.paramsSerializer);
     }
 };
@@ -48995,7 +48937,7 @@
     "head",
     "options"
 ], function forEachMethodNoData(method) {
-    Axios.prototype[method] = function(url, config) {
+    Axios.prototype[method] = async function(url, config) {
         return this.request(mergeConfig(config || {}, {
             method,
             url,
@@ -49010,7 +48952,7 @@
     "query"
 ], function forEachMethodWithData(method) {
     function generateHTTPMethod(isForm) {
-        return function httpMethod(url, data, config) {
+        return async function httpMethod(url, data, config) {
             return this.request(mergeConfig(config || {}, {
                 method,
                 headers: isForm ? { "Content-Type": "multipart/form-data" } : {},
@@ -49022,8 +48964,7 @@
     Axios.prototype[method] = generateHTTPMethod();
     if (method !== "query") Axios.prototype[method + "Form"] = generateHTTPMethod(true);
 });
-//#endregion
-//#region node_modules/axios/lib/cancel/CancelToken.js
+// node_modules/axios/lib/cancel/CancelToken.js
 /**
 * A `CancelToken` is an object that can be used to request cancellation of an operation.
 *
@@ -49110,8 +49051,7 @@
         };
     }
 };
-//#endregion
-//#region node_modules/axios/lib/helpers/spread.js
+// node_modules/axios/lib/helpers/spread.js
 /**
 * Syntactic sugar for invoking a function and expanding an array for arguments.
 *
@@ -49138,8 +49078,7 @@
         return callback.apply(null, arr);
     };
 }
-//#endregion
-//#region node_modules/axios/lib/helpers/isAxiosError.js
+// node_modules/axios/lib/helpers/isAxiosError.js
 /**
 * Determines whether the payload is an error thrown by Axios
 *
@@ -49150,8 +49089,7 @@
 function isAxiosError(payload) {
     return utils_default.isObject(payload) && payload.isAxiosError === true;
 }
-//#endregion
-//#region node_modules/axios/lib/helpers/HttpStatusCode.js
+// node_modules/axios/lib/helpers/HttpStatusCode.js
 var HttpStatusCode = {
     Continue: 100,
     SwitchingProtocols: 101,
@@ -49235,8 +49173,7 @@
 Object.entries(HttpStatusCode).forEach(([key, value]) => {
     if (HttpStatusCode[value] === void 0) HttpStatusCode[value] = key;
 });
-//#endregion
-//#region node_modules/axios/lib/axios.js
+// node_modules/axios/lib/axios.js
 /**
 * Create an instance of Axios
 *
@@ -49274,40 +49211,122 @@
 axios.getAdapter = adapters_default.getAdapter;
 axios.HttpStatusCode = HttpStatusCode;
 axios.default = axios;
-//#endregion
-//#region src/api/api.ts
+// src/api/api.ts
 var import_moment_timezone = /* @__PURE__ */ __toESM(require_moment_timezone(), 1);
-var baseURL = `${window.location.origin}`;
-var axiosInstance = axios.create({ baseURL: `${baseURL}/api/` });
-axiosInstance.interceptors.request.use((config) => {
-    config.startedAt = performance.now();
-    return config;
-});
-axiosInstance.interceptors.response.use((response) => {
-    const config = response.config;
-    const elapsed = config.startedAt !== void 0 ? Math.round(performance.now() - config.startedAt) : void 0;
-    console.log(`[api] ${config.method?.toUpperCase()} ${config.url} succeeded (HTTP ${response.status})` + (elapsed !== void 0 ? ` in ${elapsed}ms` : ""));
-    return response;
-}, (error) => {
-    const config = error?.config;
-    const elapsed = config?.startedAt !== void 0 ? Math.round(performance.now() - config.startedAt) : void 0;
-    const reason = error?.response ? `HTTP ${error.response.status}` : error?.message ?? "unknown error";
-    console.error(`[api] ${config?.method?.toUpperCase()} ${config?.url} failed (${reason})` + (elapsed !== void 0 ? ` after ${elapsed}ms` : ""));
-    return Promise.reject(error);
-});
-//#endregion
-//#region src/api/settings.ts
+var defaultBaseURL = `${window.location.origin}`;
+var defaultPillowURL = defaultBaseURL;
+var createApiClient = (origin) => {
+    const client = axios.create({ baseURL: `${origin}/api/` });
+    client.interceptors.request.use((config) => {
+        config.startedAt = performance.now();
+        return config;
+    });
+    client.interceptors.response.use((response) => {
+        const config = response.config;
+        const elapsed = config.startedAt !== void 0 ? Math.round(performance.now() - config.startedAt) : void 0;
+        console.log(`[api] ${config.method?.toUpperCase()} ${config.url} succeeded (HTTP ${response.status})` + (elapsed !== void 0 ? ` in ${elapsed}ms` : ""));
+        return response;
+    }, (error) => {
+        const config = error?.config;
+        const elapsed = config?.startedAt !== void 0 ? Math.round(performance.now() - config.startedAt) : void 0;
+        const reason = error?.response ? `HTTP ${error.response.status}` : error?.message ?? "unknown error";
+        console.error(`[api] ${config?.method?.toUpperCase()} ${config?.url} failed (${reason})` + (elapsed !== void 0 ? ` after ${elapsed}ms` : ""));
+        return Promise.reject(error);
+    });
+    return client;
+};
+var apiClients = /* @__PURE__ */ new Map();
+var getApiClient = (origin) => {
+    let client = apiClients.get(origin);
+    if (!client) {
+        client = createApiClient(origin);
+        apiClients.set(origin, client);
+    }
+    return client;
+};
+// src/api/serverSelection.ts
+var TARGET_KEY = "serverTarget";
+var BASE_URL_KEY = "baseUrl";
+var PILLOW_URL_KEY = "pillowUrl";
+var readStoredTarget = () => {
+    try {
+        return localStorage.getItem(TARGET_KEY) === "pillow" ? "pillow" : "base";
+    } catch {
+        return "base";
+    }
+};
+var normalizeServerUrl = (input) => {
+    let url;
+    try {
+        url = new URL(input.trim());
+    } catch {
+        return null;
+    }
+    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
+    if (url.pathname !== "/" || url.search || url.hash) return null;
+    return url.origin;
+};
+var readStoredUrl = (key) => {
+    try {
+        const stored = localStorage.getItem(key);
+        return stored ? normalizeServerUrl(stored) : null;
+    } catch {
+        return null;
+    }
+};
+var writeStoredUrl = (key, value) => {
+    try {
+        if (value === null) localStorage.removeItem(key);
+        else localStorage.setItem(key, value);
+    } catch {}
+};
+var useServerSelection = create$1((set, get) => ({
+    target: readStoredTarget(),
+    setTarget: (target) => {
+        set({ target });
+        try {
+            localStorage.setItem(TARGET_KEY, target);
+        } catch {}
+    },
+    defaultBaseURL,
+    defaultPillowURL,
+    baseURL: readStoredUrl(BASE_URL_KEY) ?? defaultBaseURL,
+    pillowURL: readStoredUrl(PILLOW_URL_KEY) ?? defaultPillowURL,
+    setServerUrls: ({ baseURL, pillowURL }) => {
+        writeStoredUrl(BASE_URL_KEY, baseURL);
+        writeStoredUrl(PILLOW_URL_KEY, pillowURL);
+        const { defaultBaseURL, defaultPillowURL } = get();
+        set({
+            baseURL: baseURL ?? defaultBaseURL,
+            pillowURL: pillowURL ?? defaultPillowURL
+        });
+    },
+    setDefaultServerUrls: (urls) => {
+        const defaultBaseURL = urls.baseURL ?? get().defaultBaseURL;
+        const defaultPillowURL = urls.pillowURL ?? get().defaultPillowURL;
+        set({
+            defaultBaseURL,
+            defaultPillowURL,
+            baseURL: readStoredUrl(BASE_URL_KEY) ?? defaultBaseURL,
+            pillowURL: readStoredUrl(PILLOW_URL_KEY) ?? defaultPillowURL
+        });
+    }
+}));
+var getActiveOrigin = () => {
+    const { target, baseURL, pillowURL } = useServerSelection.getState();
+    return target === "pillow" ? pillowURL : baseURL;
+};
+// src/api/settings.ts
 var useSettings = () => useQuery({
     queryKey: ["useSettings"],
     queryFn: async () => {
-        return (await axiosInstance.get("/settings")).data;
+        return (await getApiClient(getActiveOrigin()).get("/settings")).data;
     }
 });
 var postSettings = (deviceStatus) => {
-    return axiosInstance.post("/settings", deviceStatus);
+    return getApiClient(getActiveOrigin()).post("/settings", deviceStatus);
 };
-//#endregion
-//#region src/state/appStore.tsx
+// src/state/appStore.tsx
 var SIDE_KEY = "side";
 var useAppStore = create$1((set) => ({
     isUpdating: false,
@@ -49326,13 +49345,11 @@
     }, [settings]);
     return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
 }
-//#endregion
-//#region node_modules/@mui/icons-material/Alarm.mjs
+// node_modules/@mui/icons-material/Alarm.mjs
 var Alarm_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "m22 5.72-4.6-3.86-1.29 1.53 4.6 3.86zM7.88 3.39 6.6 1.86 2 5.71l1.29 1.53zM12.5 8H11v6l4.75 2.85.75-1.23-4-2.37zM12 4c-4.97 0-9 4.03-9 9s4.02 9 9 9c4.97 0 9-4.03 9-9s-4.03-9-9-9m0 16c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7" }), "Alarm");
-//#endregion
-//#region src/api/deviceStatus.ts
+// src/api/deviceStatus.ts
 var getDeviceStatus = async () => {
-    return axiosInstance.get("/deviceStatus");
+    return getApiClient(getActiveOrigin()).get("/deviceStatus");
 };
 var useDeviceStatus = () => useQuery({
     queryKey: ["useDeviceStatus"],
@@ -49342,7 +49359,7 @@
     refetchInterval: 3e4
 });
 var postDeviceStatus = (deviceStatus) => {
-    return axiosInstance.post("/deviceStatus", deviceStatus);
+    return getApiClient(getActiveOrigin()).post("/deviceStatus", deviceStatus);
 };
 /**
 * @license
@@ -49352,9 +49369,8 @@
 * Based on Underscore.js 1.8.3 <http://underscorejs.org/LICENSE>
 * Copyright Jeremy Ashkenas, DocumentCloud and Investigative Reporters & Editors
 */
-//#endregion
-//#region src/pages/ControlTempPage/controlTempStore.tsx
-var import_lodash = /* @__PURE__ */ __toESM((/* @__PURE__ */ __commonJSMin(((exports, module) => {
+// src/pages/ControlTempPage/controlTempStore.tsx
+var import_lodash = /* @__PURE__ */ __toESM((/* @__PURE__ */ __commonJSMin(((exports, module, this$1) => {
     (function() {
         /** Used as a safe reference for `undefined` in pre-ES5 environments. */
         var undefined;
@@ -63932,7 +63948,7 @@
             (freeModule.exports = _)._ = _;
             freeExports._ = _;
         } else root._ = _;
-    }).call(exports);
+    }).call(this$1);
 })))(), 1);
 var useControlTempStore = create$1((set, get) => ({
     deviceStatus: void 0,
@@ -63941,8 +63957,7 @@
         set({ deviceStatus: import_lodash.default.merge(deviceStatus, newDeviceStatus) });
     }
 }));
-//#endregion
-//#region src/pages/ControlTempPage/AlarmDismissal.tsx
+// src/pages/ControlTempPage/AlarmDismissal.tsx
 var pulse = keyframes`
     0% { transform: scale(1) translateX(0); }
     10% { transform: scale(1.1) translateX(-3px); }
@@ -64007,25 +64022,21 @@
         })
     });
 }
-//#endregion
-//#region node_modules/@mui/icons-material/AlarmOff.mjs
+// node_modules/@mui/icons-material/AlarmOff.mjs
 var AlarmOff_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M12 6c3.87 0 7 3.13 7 7 0 .84-.16 1.65-.43 2.4l1.52 1.52c.58-1.19.91-2.51.91-3.92 0-4.97-4.03-9-9-9-1.41 0-2.73.33-3.92.91L9.6 6.43C10.35 6.16 11.16 6 12 6m10-.28-4.6-3.86-1.29 1.53 4.6 3.86zM2.92 2.29 1.65 3.57 2.98 4.9l-1.11.93 1.42 1.42 1.11-.94.8.8C3.83 8.69 3 10.75 3 13c0 4.97 4.02 9 9 9 2.25 0 4.31-.83 5.89-2.2l2.2 2.2 1.27-1.27L3.89 3.27zm13.55 16.1C15.26 19.39 13.7 20 12 20c-3.87 0-7-3.13-7-7 0-1.7.61-3.26 1.61-4.47zM8.02 3.28 6.6 1.86l-.86.71 1.42 1.42z" }), "AlarmOff");
-//#endregion
-//#region src/api/schedules.ts
+// src/api/schedules.ts
 var useSchedules = () => useQuery({
     queryKey: ["useSchedules"],
     queryFn: async () => {
-        return (await axiosInstance.get("/schedules")).data;
+        return (await getApiClient(getActiveOrigin()).get("/schedules")).data;
     }
 });
 var postSchedules = (schedules) => {
-    return axiosInstance.post("/schedules", schedules);
+    return getApiClient(getActiveOrigin()).post("/schedules", schedules);
 };
-//#endregion
-//#region node_modules/@mui/icons-material/AccessTime.mjs
+// node_modules/@mui/icons-material/AccessTime.mjs
 var AccessTime_default = createSvgIcon([/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2M12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8" }, "0"), /*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z" }, "1")], "AccessTime");
-//#endregion
-//#region src/pages/ControlTempPage/AlarmOverride.tsx
+// src/pages/ControlTempPage/AlarmOverride.tsx
 function AlarmOverride({ open, setOverrideOpen, alarmTimeLocalOverride, scheduledAlarmTimeHhMm, setAlarmTimeLocalOverride }) {
     const theme = useTheme();
     const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
@@ -64142,8 +64153,7 @@
         })]
     });
 }
-//#endregion
-//#region src/pages/ControlTempPage/AlarmDisabledDialog.tsx
+// src/pages/ControlTempPage/AlarmDisabledDialog.tsx
 function AlarmDisabledDialog({ open, setOpen, scheduledAlarmTimeHhMm, alarmDisabled }) {
     const isSmallScreen = useMediaQuery(useTheme().breakpoints.down("sm"));
     const [isSaving, setIsSaving] = (0, import_react.useState)(false);
@@ -64232,8 +64242,7 @@
         })]
     });
 }
-//#endregion
-//#region src/pages/ControlTempPage/AlarmNotification.tsx
+// src/pages/ControlTempPage/AlarmNotification.tsx
 function AlarmNotification() {
     const { side } = useAppStore();
     const { data: schedules } = useSchedules();
@@ -64342,8 +64351,7 @@
         ]
     });
 }
-//#endregion
-//#region src/pages/ControlTempPage/AwayNotification.tsx
+// src/pages/ControlTempPage/AwayNotification.tsx
 function AwayNotification({ settings }) {
     const { side } = useAppStore();
     const otherSide = side === "right" ? "left" : "right";
@@ -64361,14 +64369,11 @@
     });
     return null;
 }
-//#endregion
-//#region src/components/ErrorBoundary.tsx
-var ErrorMessage = ({ componentName, errorInfo }) => {
-    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
-        severity: "error",
-        children: [componentName, " failed to load"]
-    });
-};
+// src/components/ErrorBoundary.tsx
+var ErrorMessage = ({ componentName }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
+    severity: "error",
+    children: [componentName, " failed to load"]
+});
 var ErrorBoundary = class extends import_react.Component {
     state = {};
     static getDerivedStateFromError(error) {
@@ -64384,15 +64389,11 @@
         } });
     }
     render() {
-        if (this.state.errorInfo) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorMessage, {
-            componentName: this.props.componentName,
-            errorInfo: this.state.errorInfo
-        });
+        if (this.state.errorInfo) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorMessage, { componentName: this.props.componentName });
         return this.props.children;
     }
 };
-//#endregion
-//#region src/pages/PageContainer.tsx
+// src/pages/PageContainer.tsx
 function PageContainer({ children, sx = [], containerProps }) {
     return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBoundary, {
         componentName: "Page container",
@@ -64422,14 +64423,11 @@
         })
     });
 }
-//#endregion
-//#region node_modules/@mui/icons-material/PowerSettingsNew.mjs
+// node_modules/@mui/icons-material/PowerSettingsNew.mjs
 var PowerSettingsNew_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M13 3h-2v10h2zm4.83 2.17-1.42 1.42C17.99 7.86 19 9.81 19 12c0 3.87-3.13 7-7 7s-7-3.13-7-7c0-2.19 1.01-4.14 2.58-5.42L6.17 5.17C4.23 6.82 3 9.26 3 12c0 4.97 4.03 9 9 9s9-4.03 9-9c0-2.74-1.23-5.18-3.17-6.83" }), "PowerSettingsNew");
-//#endregion
-//#region node_modules/@mui/icons-material/Search.mjs
+// node_modules/@mui/icons-material/Search.mjs
 var Search_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14" }), "Search");
-//#endregion
-//#region ../server/node_modules/zod/v3/helpers/util.js
+// ../server/node_modules/zod/v3/helpers/util.js
 var util;
 (function(util) {
     util.assertEqual = (_) => {};
@@ -64524,8 +64522,7 @@
         default: return ZodParsedType.unknown;
     }
 };
-//#endregion
-//#region ../server/node_modules/zod/v3/ZodError.js
+// ../server/node_modules/zod/v3/ZodError.js
 var ZodIssueCode = util.arrayToEnum([
     "invalid_type",
     "invalid_literal",
@@ -64623,8 +64620,7 @@
 ZodError.create = (issues) => {
     return new ZodError(issues);
 };
-//#endregion
-//#region ../server/node_modules/zod/v3/locales/en.js
+// ../server/node_modules/zod/v3/locales/en.js
 var errorMap = (issue, _ctx) => {
     let message;
     switch (issue.code) {
@@ -64701,14 +64697,12 @@
     }
     return { message };
 };
-//#endregion
-//#region ../server/node_modules/zod/v3/errors.js
+// ../server/node_modules/zod/v3/errors.js
 var overrideErrorMap = errorMap;
 function getErrorMap() {
     return overrideErrorMap;
 }
-//#endregion
-//#region ../server/node_modules/zod/v3/helpers/parseUtil.js
+// ../server/node_modules/zod/v3/helpers/parseUtil.js
 var makeIssue = (params) => {
     const { data, path, errorMaps, issueData } = params;
     const fullPath = [...path, ...issueData.path || []];
@@ -64811,15 +64805,13 @@
 var isDirty = (x) => x.status === "dirty";
 var isValid = (x) => x.status === "valid";
 var isAsync = (x) => typeof Promise !== "undefined" && x instanceof Promise;
-//#endregion
-//#region ../server/node_modules/zod/v3/helpers/errorUtil.js
+// ../server/node_modules/zod/v3/helpers/errorUtil.js
 var errorUtil;
 (function(errorUtil) {
     errorUtil.errToObj = (message) => typeof message === "string" ? { message } : message || {};
     errorUtil.toString = (message) => typeof message === "string" ? message : message?.message;
 })(errorUtil || (errorUtil = {}));
-//#endregion
-//#region ../server/node_modules/zod/v3/types.js
+// ../server/node_modules/zod/v3/types.js
 var ParseInputLazyPath = class {
     constructor(parent, value, path, key) {
         this._cachedPath = [];
@@ -67974,8 +67966,7 @@
 ZodNullable.create;
 ZodEffects.createWithPreprocess;
 ZodPipeline.create;
-//#endregion
-//#region ../server/src/routes/serverStatus/serverStatusSchema.ts
+// ../server/src/routes/serverStatus/serverStatusSchema.ts
 var StatusSchema = enumType([
     "failed",
     "healthy",
@@ -68004,21 +67995,19 @@
         calibrateRight: StatusInfoSchema
     })
 }) }).strict();
-//#endregion
-//#region src/api/services.ts
+// src/api/services.ts
 var useServices = () => {
     return useQuery({
         queryKey: ["useServices"],
         queryFn: async () => {
-            return (await axiosInstance.get("/services")).data;
+            return (await getApiClient(getActiveOrigin()).get("/services")).data;
         }
     });
 };
 var postServices = (services) => {
-    return axiosInstance.post("/services", services);
+    return getApiClient(getActiveOrigin()).post("/services", services);
 };
-//#endregion
-//#region ../server/src/routes/jobs/jobsSchema.ts
+// ../server/src/routes/jobs/jobsSchema.ts
 var JobSchema = enumType([
     "analyzeSleepLeft",
     "analyzeSleepRight",
@@ -68028,13 +68017,11 @@
     "update"
 ]);
 arrayType(JobSchema);
-//#endregion
-//#region src/api/jobs.ts
+// src/api/jobs.ts
 var postJobs = (jobs) => {
-    return axiosInstance.post("/jobs", jobs);
+    return getApiClient(getActiveOrigin()).post("/jobs", jobs);
 };
-//#endregion
-//#region src/pages/ControlTempPage/AnalyzeSleepNotification.tsx
+// src/pages/ControlTempPage/AnalyzeSleepNotification.tsx
 function AnalyzeSleepNotification() {
     return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
         severity: "info",
@@ -68044,8 +68031,7 @@
         })]
     });
 }
-//#endregion
-//#region src/pages/ControlTempPage/PowerButton.tsx
+// src/pages/ControlTempPage/PowerButton.tsx
 function PowerButton({ isOn, refetch }) {
     const { isUpdating, setIsUpdating, side } = useAppStore();
     const { data: settings } = useSettings();
@@ -68108,16 +68094,14 @@
         ]
     });
 }
-//#endregion
-//#region src/pages/ControlTempPage/PrimingNotification.tsx
+// src/pages/ControlTempPage/PrimingNotification.tsx
 function PrimingNotification$1() {
     return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
         severity: "info",
         children: "Device is currently priming."
     });
 }
-//#endregion
-//#region src/lib/temperatureConversions.ts
+// src/lib/temperatureConversions.ts
 function farenheitToCelcius(farenheit) {
     const celcius = (farenheit - 32) * 5 / 9;
     return Math.round(celcius * 2) / 2;
@@ -68134,8 +68118,7 @@
     if (tempF <= 95) return "#db5858";
     return "#d32f2f";
 }
-//#endregion
-//#region src/components/SideControl.tsx
+// src/components/SideControl.tsx
 function SideControl({ showTemp }) {
     const { side, setSide } = useAppStore();
     const { data: settings } = useSettings();
@@ -68267,8 +68250,7 @@
         axis: "+x"
     }, angleType);
 }
-//#endregion
-//#region node_modules/react-circular-slider-svg/dist/svgPaths.js
+// node_modules/react-circular-slider-svg/dist/svgPaths.js
 var __assign$1 = function() {
     __assign$1 = Object.assign || function(t) {
         for (var s, i = 1, n = arguments.length; i < n; i++) {
@@ -68296,8 +68278,7 @@
     var secondButt = "\n    A ".concat(thickness / 2, " ").concat(thickness / 2, " 0\n      ").concat(largeArc ? "1" : "0", "\n      ").concat(direction === "cw" ? "0" : "1", "\n      ").concat(innerArcStart.x, " ").concat(innerArcStart.y, "\n  ");
     return startPoint + innerArc + firstButt + outerArc + secondButt + " Z";
 }
-//#endregion
-//#region node_modules/react-circular-slider-svg/dist/index.js
+// node_modules/react-circular-slider-svg/dist/index.js
 var __extends = (function() {
     var extendStatics = function(d, b) {
         extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
@@ -68579,8 +68560,7 @@
     Disabled: "_Disabled_145fg_7",
     Heating: "_Heating_145fg_16"
 };
-//#endregion
-//#region src/pages/ControlTempPage/TemperatureLabel.tsx
+// src/pages/ControlTempPage/TemperatureLabel.tsx
 function TemperatureLabel({ isOn, sliderTemp, sliderColor, currentTargetTemp, currentTemperatureF, displayCelsius }) {
     const { side } = useAppStore();
     const { data: schedules } = useSchedules();
@@ -68663,134 +68643,93 @@
         ]
     });
 }
-//#endregion
-//#region node_modules/@mui/icons-material/AccessAlarm.mjs
+// node_modules/@mui/icons-material/AccessAlarm.mjs
 var AccessAlarm_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "m22 5.72-4.6-3.86-1.29 1.53 4.6 3.86zM7.88 3.39 6.6 1.86 2 5.71l1.29 1.53zM12.5 8H11v6l4.75 2.85.75-1.23-4-2.37zM12 4c-4.97 0-9 4.03-9 9s4.02 9 9 9c4.97 0 9-4.03 9-9s-4.03-9-9-9m0 16c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7" }), "AccessAlarm");
-//#endregion
-//#region node_modules/@mui/icons-material/Add.mjs
+// node_modules/@mui/icons-material/Add.mjs
 var Add_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z" }), "Add");
-//#endregion
-//#region node_modules/@mui/icons-material/ArrowBack.mjs
+// node_modules/@mui/icons-material/ArrowBack.mjs
 var ArrowBack_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20z" }), "ArrowBack");
-//#endregion
-//#region node_modules/@mui/icons-material/ArrowForward.mjs
+// node_modules/@mui/icons-material/ArrowForward.mjs
 var ArrowForward_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "m12 4-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" }), "ArrowForward");
-//#endregion
-//#region node_modules/@mui/icons-material/ArticleOutlined.mjs
+// node_modules/@mui/icons-material/ArticleOutlined.mjs
 var ArticleOutlined_default = createSvgIcon([/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M19 5v14H5V5zm0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2" }, "0"), /*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M14 17H7v-2h7zm3-4H7v-2h10zm0-4H7V7h10z" }, "1")], "ArticleOutlined");
-//#endregion
-//#region node_modules/@mui/icons-material/AutorenewRounded.mjs
+// node_modules/@mui/icons-material/AutorenewRounded.mjs
 var AutorenewRounded_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M12 6v1.79c0 .45.54.67.85.35l2.79-2.79c.2-.2.2-.51 0-.71l-2.79-2.79c-.31-.31-.85-.09-.85.36V4c-4.42 0-8 3.58-8 8 0 1.04.2 2.04.57 2.95.27.67 1.13.85 1.64.34.27-.27.38-.68.23-1.04C6.15 13.56 6 12.79 6 12c0-3.31 2.69-6 6-6m5.79 2.71c-.27.27-.38.69-.23 1.04.28.7.44 1.46.44 2.25 0 3.31-2.69 6-6 6v-1.79c0-.45-.54-.67-.85-.35l-2.79 2.79c-.2.2-.2.51 0 .71l2.79 2.79c.31.31.85.09.85-.35V20c4.42 0 8-3.58 8-8 0-1.04-.2-2.04-.57-2.95-.27-.67-1.13-.85-1.64-.34" }), "AutorenewRounded");
-//#endregion
-//#region node_modules/@mui/icons-material/BarChartOutlined.mjs
+// node_modules/@mui/icons-material/BarChartOutlined.mjs
 var BarChartOutlined_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M4 9h4v11H4zm12 4h4v7h-4zm-6-9h4v16h-4z" }), "BarChartOutlined");
-//#endregion
-//#region node_modules/@mui/icons-material/Bed.mjs
+// node_modules/@mui/icons-material/Bed.mjs
 var Bed_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M21 10.78V8c0-1.65-1.35-3-3-3h-4c-.77 0-1.47.3-2 .78-.53-.48-1.23-.78-2-.78H6C4.35 5 3 6.35 3 8v2.78c-.61.55-1 1.34-1 2.22v6h2v-2h16v2h2v-6c0-.88-.39-1.67-1-2.22M14 7h4c.55 0 1 .45 1 1v2h-6V8c0-.55.45-1 1-1M5 8c0-.55.45-1 1-1h4c.55 0 1 .45 1 1v2H5z" }), "Bed");
-//#endregion
-//#region node_modules/@mui/icons-material/BedOutlined.mjs
+// node_modules/@mui/icons-material/BedOutlined.mjs
 var BedOutlined_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M21 10.78V8c0-1.65-1.35-3-3-3h-4c-.77 0-1.47.3-2 .78-.53-.48-1.23-.78-2-.78H6C4.35 5 3 6.35 3 8v2.78c-.61.55-1 1.34-1 2.22v6h2v-2h16v2h2v-6c0-.88-.39-1.67-1-2.22M14 7h4c.55 0 1 .45 1 1v2h-6V8c0-.55.45-1 1-1M5 8c0-.55.45-1 1-1h4c.55 0 1 .45 1 1v2H5zm-1 7v-2c0-.55.45-1 1-1h14c.55 0 1 .45 1 1v2z" }), "BedOutlined");
-//#endregion
-//#region node_modules/@mui/icons-material/Bedtime.mjs
+// node_modules/@mui/icons-material/Bedtime.mjs
 var Bedtime_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M12.34 2.02C6.59 1.82 2 6.42 2 12c0 5.52 4.48 10 10 10 3.71 0 6.93-2.02 8.66-5.02-7.51-.25-12.09-8.43-8.32-14.96" }), "Bedtime");
-//#endregion
-//#region node_modules/@mui/icons-material/CheckCircle.mjs
+// node_modules/@mui/icons-material/CheckCircle.mjs
 var CheckCircle_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8z" }), "CheckCircle");
-//#endregion
-//#region node_modules/@mui/icons-material/CheckCircleRounded.mjs
+// node_modules/@mui/icons-material/CheckCircleRounded.mjs
 var CheckCircleRounded_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2M9.29 16.29 5.7 12.7a.996.996 0 0 1 0-1.41c.39-.39 1.02-.39 1.41 0L10 14.17l6.88-6.88c.39-.39 1.02-.39 1.41 0s.39 1.02 0 1.41l-7.59 7.59c-.38.39-1.02.39-1.41 0" }), "CheckCircleRounded");
-//#endregion
-//#region node_modules/@mui/icons-material/Delete.mjs
+// node_modules/@mui/icons-material/Delete.mjs
 var Delete_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6zM19 4h-3.5l-1-1h-5l-1 1H5v2h14z" }), "Delete");
-//#endregion
-//#region node_modules/@mui/icons-material/Edit.mjs
+// node_modules/@mui/icons-material/DnsOutlined.mjs
+var DnsOutlined_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M19 15v4H5v-4zm1-2H4c-.55 0-1 .45-1 1v6c0 .55.45 1 1 1h16c.55 0 1-.45 1-1v-6c0-.55-.45-1-1-1M7 18.5c-.82 0-1.5-.67-1.5-1.5s.68-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5M19 5v4H5V5zm1-2H4c-.55 0-1 .45-1 1v6c0 .55.45 1 1 1h16c.55 0 1-.45 1-1V4c0-.55-.45-1-1-1M7 8.5c-.82 0-1.5-.67-1.5-1.5S6.18 5.5 7 5.5s1.5.68 1.5 1.5S7.83 8.5 7 8.5" }), "DnsOutlined");
+// node_modules/@mui/icons-material/Edit.mjs
 var Edit_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M3 17.25V21h3.75L17.81 9.94l-3.75-3.75zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34a.996.996 0 0 0-1.41 0l-1.83 1.83 3.75 3.75z" }), "Edit");
-//#endregion
-//#region node_modules/@mui/icons-material/Error.mjs
+// node_modules/@mui/icons-material/Error.mjs
 var Error_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m1 15h-2v-2h2zm0-4h-2V7h2z" }), "Error");
-//#endregion
-//#region node_modules/@mui/icons-material/ErrorRounded.mjs
+// node_modules/@mui/icons-material/ErrorRounded.mjs
 var ErrorRounded_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m0 11c-.55 0-1-.45-1-1V8c0-.55.45-1 1-1s1 .45 1 1v4c0 .55-.45 1-1 1m1 4h-2v-2h2z" }), "ErrorRounded");
-//#endregion
-//#region node_modules/@mui/icons-material/EventRepeat.mjs
+// node_modules/@mui/icons-material/EventRepeat.mjs
 var EventRepeat_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M21 12V6c0-1.1-.9-2-2-2h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h7v-2H5V10h14v2zm-5.36 8c.43 1.45 1.77 2.5 3.36 2.5 1.93 0 3.5-1.57 3.5-3.5s-1.57-3.5-3.5-3.5c-.95 0-1.82.38-2.45 1H18V18h-4v-4h1.5v1.43c.9-.88 2.14-1.43 3.5-1.43 2.76 0 5 2.24 5 5s-2.24 5-5 5c-2.42 0-4.44-1.72-4.9-4z" }), "EventRepeat");
-//#endregion
-//#region node_modules/@mui/icons-material/ExpandMore.mjs
+// node_modules/@mui/icons-material/ExpandMore.mjs
 var ExpandMore_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z" }), "ExpandMore");
-//#endregion
-//#region node_modules/@mui/icons-material/ExtensionOutlined.mjs
+// node_modules/@mui/icons-material/ExtensionOutlined.mjs
 var ExtensionOutlined_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M10.5 4.5c.28 0 .5.22.5.5v2h6v6h2c.28 0 .5.22.5.5s-.22.5-.5.5h-2v6h-2.12c-.68-1.75-2.39-3-4.38-3s-3.7 1.25-4.38 3H4v-2.12c1.75-.68 3-2.39 3-4.38S5.76 9.8 4.01 9.12L4 7h6V5c0-.28.22-.5.5-.5m0-2C9.12 2.5 8 3.62 8 5H4c-1.1 0-1.99.9-1.99 2v3.8h.29c1.49 0 2.7 1.21 2.7 2.7s-1.21 2.7-2.7 2.7H2V20c0 1.1.9 2 2 2h3.8v-.3c0-1.49 1.21-2.7 2.7-2.7s2.7 1.21 2.7 2.7v.3H17c1.1 0 2-.9 2-2v-4c1.38 0 2.5-1.12 2.5-2.5S20.38 11 19 11V7c0-1.1-.9-2-2-2h-4c0-1.38-1.12-2.5-2.5-2.5" }), "ExtensionOutlined");
-//#endregion
-//#region node_modules/@mui/icons-material/Favorite.mjs
+// node_modules/@mui/icons-material/Favorite.mjs
 var Favorite_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "m12 21.35-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54z" }), "Favorite");
-//#endregion
-//#region node_modules/@mui/icons-material/GraphicEqOutlined.mjs
+// node_modules/@mui/icons-material/GraphicEqOutlined.mjs
 var GraphicEqOutlined_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M7 18h2V6H7zm4 4h2V2h-2zm-8-8h2v-4H3zm12 4h2V6h-2zm4-8v4h2v-4z" }), "GraphicEqOutlined");
-//#endregion
-//#region node_modules/@mui/icons-material/HourglassBottom.mjs
+// node_modules/@mui/icons-material/HourglassBottom.mjs
 var HourglassBottom_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "m18 22-.01-6L14 12l3.99-4.01L18 2H6v6l4 4-4 3.99V22zM8 7.5V4h8v3.5l-4 4z" }), "HourglassBottom");
-//#endregion
-//#region node_modules/@mui/icons-material/HourglassEmptyRounded.mjs
+// node_modules/@mui/icons-material/HourglassEmptyRounded.mjs
 var HourglassEmptyRounded_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M8 2c-1.1 0-2 .9-2 2v3.17c0 .53.21 1.04.59 1.42L10 12l-3.42 3.42c-.37.38-.58.89-.58 1.42V20c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2v-3.16c0-.53-.21-1.04-.58-1.41L14 12l3.41-3.4c.38-.38.59-.89.59-1.42V4c0-1.1-.9-2-2-2zm8 14.5V19c0 .55-.45 1-1 1H9c-.55 0-1-.45-1-1v-2.5l4-4zm-4-5-4-4V5c0-.55.45-1 1-1h6c.55 0 1 .45 1 1v2.5z" }), "HourglassEmptyRounded");
-//#endregion
-//#region node_modules/@mui/icons-material/Info.mjs
+// node_modules/@mui/icons-material/Info.mjs
 var Info_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m1 15h-2v-6h2zm0-8h-2V7h2z" }), "Info");
-//#endregion
-//#region node_modules/@mui/icons-material/InfoOutlined.mjs
+// node_modules/@mui/icons-material/InfoOutlined.mjs
 var InfoOutlined_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M11 7h2v2h-2zm0 4h2v6h-2zm1-9C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8" }), "InfoOutlined");
-//#endregion
-//#region node_modules/@mui/icons-material/InfoRounded.mjs
+// node_modules/@mui/icons-material/InfoRounded.mjs
 var InfoRounded_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m0 15c-.55 0-1-.45-1-1v-4c0-.55.45-1 1-1s1 .45 1 1v4c0 .55-.45 1-1 1m1-8h-2V7h2z" }), "InfoRounded");
-//#endregion
-//#region node_modules/@mui/icons-material/MemoryOutlined.mjs
+// node_modules/@mui/icons-material/MemoryOutlined.mjs
 var MemoryOutlined_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M15 9H9v6h6zm-2 4h-2v-2h2zm8-2V9h-2V7c0-1.1-.9-2-2-2h-2V3h-2v2h-2V3H9v2H7c-1.1 0-2 .9-2 2v2H3v2h2v2H3v2h2v2c0 1.1.9 2 2 2h2v2h2v-2h2v2h2v-2h2c1.1 0 2-.9 2-2v-2h2v-2h-2v-2zm-4 6H7V7h10z" }), "MemoryOutlined");
-//#endregion
-//#region node_modules/@mui/icons-material/NavigateBefore.mjs
+// node_modules/@mui/icons-material/NavigateBefore.mjs
 var NavigateBefore_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z" }), "NavigateBefore");
-//#endregion
-//#region node_modules/@mui/icons-material/NavigateNext.mjs
+// node_modules/@mui/icons-material/NavigateNext.mjs
 var NavigateNext_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" }), "NavigateNext");
-//#endregion
-//#region node_modules/@mui/icons-material/NightsStayOutlined.mjs
+// node_modules/@mui/icons-material/NightsStayOutlined.mjs
 var NightsStayOutlined_default = createSvgIcon([/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M19.78 17.51c-2.47 0-6.57-1.33-8.68-5.43-2.33-4.51-.5-8.48.53-10.07C6.27 2.2 1.98 6.59 1.98 12c0 .14.02.28.02.42.61-.26 1.28-.42 1.98-.42 0-3.09 1.73-5.77 4.3-7.1-.5 2.19-.54 5.04 1.04 8.1 1.57 3.04 4.18 4.95 6.8 5.86-1.23.74-2.65 1.15-4.13 1.15-.5 0-1-.05-1.48-.14-.37.7-.94 1.27-1.64 1.64.98.32 2.03.5 3.11.5 3.5 0 6.58-1.8 8.37-4.52-.17.01-.37.02-.57.02" }, "0"), /*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M7 16h-.18C6.4 14.84 5.3 14 4 14c-1.66 0-3 1.34-3 3s1.34 3 3 3h3c1.1 0 2-.9 2-2s-.9-2-2-2" }, "1")], "NightsStayOutlined");
-//#endregion
-//#region node_modules/@mui/icons-material/PlayArrow.mjs
+// node_modules/@mui/icons-material/PlayArrow.mjs
 var PlayArrow_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M8 5v14l11-7z" }), "PlayArrow");
-//#endregion
-//#region node_modules/@mui/icons-material/Remove.mjs
+// node_modules/@mui/icons-material/Remove.mjs
 var Remove_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M19 13H5v-2h14z" }), "Remove");
-//#endregion
-//#region node_modules/@mui/icons-material/ReplayRounded.mjs
+// node_modules/@mui/icons-material/ReplayRounded.mjs
 var ReplayRounded_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M12 5V2.21c0-.45-.54-.67-.85-.35l-3.8 3.79c-.2.2-.2.51 0 .71l3.79 3.79c.32.31.86.09.86-.36V7c3.73 0 6.68 3.42 5.86 7.29-.47 2.27-2.31 4.1-4.57 4.57-3.57.75-6.75-1.7-7.23-5.01-.07-.48-.49-.85-.98-.85-.6 0-1.08.53-1 1.13.62 4.39 4.8 7.64 9.53 6.72 3.12-.61 5.63-3.12 6.24-6.24C20.84 9.48 16.94 5 12 5" }), "ReplayRounded");
-//#endregion
-//#region node_modules/@mui/icons-material/ScheduleOutlined.mjs
+// node_modules/@mui/icons-material/ScheduleOutlined.mjs
 var ScheduleOutlined_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2M12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8m.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" }), "ScheduleOutlined");
-//#endregion
-//#region node_modules/@mui/icons-material/SettingsOutlined.mjs
+// node_modules/@mui/icons-material/SettingsOutlined.mjs
 var SettingsOutlined_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.09-.16-.26-.25-.44-.25-.06 0-.12.01-.17.03l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1q-.09-.03-.18-.03c-.17 0-.34.09-.43.25l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.09.16.26.25.44.25.06 0 .12-.01.17-.03l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1q.09.03.18.03c.17 0 .34-.09.43-.25l2-3.46c.12-.22.07-.49-.12-.64zm-1.98-1.71c.04.31.05.52.05.73s-.02.43-.05.73l-.14 1.13.89.7 1.08.84-.7 1.21-1.27-.51-1.04-.42-.9.68c-.43.32-.84.56-1.25.73l-1.06.43-.16 1.13-.2 1.35h-1.4l-.19-1.35-.16-1.13-1.06-.43c-.43-.18-.83-.41-1.23-.71l-.91-.7-1.06.43-1.27.51-.7-1.21 1.08-.84.89-.7-.14-1.13c-.03-.31-.05-.54-.05-.74s.02-.43.05-.73l.14-1.13-.89-.7-1.08-.84.7-1.21 1.27.51 1.04.42.9-.68c.43-.32.84-.56 1.25-.73l1.06-.43.16-1.13.2-1.35h1.39l.19 1.35.16 1.13 1.06.43c.43.18.83.41 1.23.71l.91.7 1.06-.43 1.27-.51.7 1.21-1.07.85-.89.7zM12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4m0 6c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2" }), "SettingsOutlined");
-//#endregion
-//#region node_modules/@mui/icons-material/TextSnippet.mjs
+// node_modules/@mui/icons-material/TextSnippet.mjs
 var TextSnippet_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "m20.41 8.41-4.83-4.83c-.37-.37-.88-.58-1.41-.58H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V9.83c0-.53-.21-1.04-.59-1.42M7 7h7v2H7zm10 10H7v-2h10zm0-4H7v-2h10z" }), "TextSnippet");
-//#endregion
-//#region node_modules/@mui/icons-material/Thermostat.mjs
+// node_modules/@mui/icons-material/Thermostat.mjs
 var Thermostat_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M15 13V5c0-1.66-1.34-3-3-3S9 3.34 9 5v8c-1.21.91-2 2.37-2 4 0 2.76 2.24 5 5 5s5-2.24 5-5c0-1.63-.79-3.09-2-4m-4-2V5c0-.55.45-1 1-1s1 .45 1 1v1h-1v1h1v2h-1v1h1v1z" }), "Thermostat");
-//#endregion
-//#region node_modules/@mui/icons-material/TransferWithinAStation.mjs
+// node_modules/@mui/icons-material/TransferWithinAStation.mjs
 var TransferWithinAStation_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M16.49 15.5v-1.75L14 16.25l2.49 2.5V17H22v-1.5zm3.02 4.25H14v1.5h5.51V23L22 20.5 19.51 18zM9.5 5.5c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2M5.75 8.9 3 23h2.1l1.75-8L9 17v6h2v-7.55L8.95 13.4l.6-3C10.85 12 12.8 13 15 13v-2c-1.85 0-3.45-1-4.35-2.45l-.95-1.6C9.35 6.35 8.7 6 8 6q-.375 0-.75.15L2 8.3V13h2V9.65z" }), "TransferWithinAStation");
-//#endregion
-//#region node_modules/@mui/icons-material/TuneOutlined.mjs
+// node_modules/@mui/icons-material/TuneOutlined.mjs
 var TuneOutlined_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M3 17v2h6v-2zM3 5v2h10V5zm10 16v-2h8v-2h-8v-2h-2v6zM7 9v2H3v2h4v2h2V9zm14 4v-2H11v2zm-6-4h2V7h4V5h-4V3h-2z" }), "TuneOutlined");
-//#endregion
-//#region node_modules/@mui/icons-material/Warning.mjs
+// node_modules/@mui/icons-material/Warning.mjs
 var Warning_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M1 21h22L12 2zm12-3h-2v-2h2zm0-4h-2v-4h2z" }), "Warning");
-//#endregion
-//#region node_modules/@mui/icons-material/WarningRounded.mjs
+// node_modules/@mui/icons-material/WarningRounded.mjs
 var WarningRounded_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M4.47 21h15.06c1.54 0 2.5-1.67 1.73-3L13.73 4.99c-.77-1.33-2.69-1.33-3.46 0L2.74 18c-.77 1.33.19 3 1.73 3M12 14c-.55 0-1-.45-1-1v-2c0-.55.45-1 1-1s1 .45 1 1v2c0 .55-.45 1-1 1m1 4h-2v-2h2z" }), "WarningRounded");
-//#endregion
-//#region node_modules/@mui/icons-material/WaterDropOutlined.mjs
+// node_modules/@mui/icons-material/WaterDropOutlined.mjs
 var WaterDropOutlined_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M12 2c-5.33 4.55-8 8.48-8 11.8 0 4.98 3.8 8.2 8 8.2s8-3.22 8-8.2c0-3.32-2.67-7.25-8-11.8m0 18c-3.35 0-6-2.57-6-6.2 0-2.34 1.95-5.44 6-9.14 4.05 3.7 6 6.79 6 9.14 0 3.63-2.65 6.2-6 6.2m-4.17-6c.37 0 .67.26.74.62.41 2.22 2.28 2.98 3.64 2.87.43-.02.79.32.79.75 0 .4-.32.73-.72.75-2.13.13-4.62-1.09-5.19-4.12-.08-.45.28-.87.74-.87" }), "WaterDropOutlined");
-//#endregion
-//#region src/pages/ControlTempPage/TemperatureButtons.tsx
+// src/pages/ControlTempPage/TemperatureButtons.tsx
 var DEBOUNCE_MS = 2e3;
 function TemperatureButtons({ refetch, currentTargetTemp }) {
     const { side, setIsUpdating, isUpdating } = useAppStore();
@@ -68869,8 +68808,7 @@
         })]
     });
 }
-//#endregion
-//#region node_modules/es-toolkit/dist/function/debounce.mjs
+// node_modules/es-toolkit/dist/function/debounce.mjs
 function debounce$1(func, debounceMs, { signal, edges } = {}) {
     let pendingThis = void 0;
     let pendingArgs = null;
@@ -68923,8 +68861,7 @@
     signal?.addEventListener("abort", cancel, { once: true });
     return debounced;
 }
-//#endregion
-//#region node_modules/es-toolkit/dist/compat/function/debounce.mjs
+// node_modules/es-toolkit/dist/compat/function/debounce.mjs
 function debounce(func, debounceMs = 0, options = {}) {
     if (typeof options !== "object") options = {};
     const { leading = false, trailing = true, maxWait } = options;
@@ -68959,8 +68896,7 @@
     debounced.flush = flush;
     return debounced;
 }
-//#endregion
-//#region node_modules/es-toolkit/dist/compat/function/throttle.mjs
+// node_modules/es-toolkit/dist/compat/function/throttle.mjs
 function throttle(func, throttleMs = 0, options = {}) {
     const { leading = true, trailing = true } = options;
     return debounce(func, throttleMs, {
@@ -68969,8 +68905,7 @@
         trailing
     });
 }
-//#endregion
-//#region node_modules/react-resize-detector/build/utils.js
+// node_modules/react-resize-detector/build/utils.js
 /**
 * Wraps the resize callback with a es-toolkit debounce / throttle based on the refresh mode
 */
@@ -69040,8 +68975,7 @@
         height: entry.contentRect.height
     };
 };
-//#endregion
-//#region node_modules/react-resize-detector/build/useResizeDetector.js
+// node_modules/react-resize-detector/build/useResizeDetector.js
 function useResizeDetector({ skipOnMount = false, refreshMode, refreshRate = 1e3, refreshOptions, handleWidth = true, handleHeight = true, targetRef, observerOptions, onResize, disableRerender = false } = {}) {
     const skipResize = (0, import_react.useRef)(skipOnMount);
     const onResizeRef = useCallbackRef(onResize);
@@ -69126,8 +69060,7 @@
     }, [resizeHandler, refElement]);
     return Object.assign({ ref: refProxy }, disableRerender ? sizeRef.current : size);
 }
-//#endregion
-//#region src/pages/ControlTempPage/Slider.tsx
+// src/pages/ControlTempPage/Slider.tsx
 function Slider({ isOn, currentTargetTemp, refetch, currentTemperatureF, displayCelsius }) {
     const { deviceStatus, setDeviceStatus } = useControlTempStore();
     const { isUpdating, setIsUpdating, side } = useAppStore();
@@ -69208,8 +69141,7 @@
         })]
     });
 }
-//#endregion
-//#region src/pages/ControlTempPage/WaterNotification.tsx
+// src/pages/ControlTempPage/WaterNotification.tsx
 function WaterNotification() {
     const { data: deviceStatus } = useDeviceStatus();
     if (deviceStatus?.waterLevel === "false") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
@@ -69230,8 +69162,7 @@
     });
     return null;
 }
-//#endregion
-//#region src/pages/ControlTempPage/ControlTempPage.tsx
+// src/pages/ControlTempPage/ControlTempPage.tsx
 function ControlTempPage() {
     const { isError, isPending, refetch, data: deviceStatus } = useDeviceStatus();
     const setDeviceStatus = useControlTempStore((state) => state.setDeviceStatus);
@@ -69366,8 +69297,7 @@
         ]
     });
 }
-//#endregion
-//#region src/pages/SettingsPage/SettingToggle.tsx
+// src/pages/SettingsPage/SettingToggle.tsx
 function SettingToggle({ label, control, children }) {
     return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
         sx: { minWidth: 0 },
@@ -69401,8 +69331,7 @@
         })]
     });
 }
-//#endregion
-//#region src/pages/SettingsPage/SideSettings.tsx
+// src/pages/SettingsPage/SideSettings.tsx
 function SideSettings({ side, settings, updateSettings }) {
     const { isUpdating } = useAppStore();
     const title = side.charAt(0).toUpperCase() + side.slice(1);
@@ -69453,8 +69382,7 @@
         ]
     });
 }
-//#endregion
-//#region src/pages/SettingsPage/DailyPriming.tsx
+// src/pages/SettingsPage/DailyPriming.tsx
 function DailyPriming({ settings, updateSettings }) {
     const { isUpdating } = useAppStore();
     const theme = useTheme();
@@ -69497,8 +69425,7 @@
         })]
     }) });
 }
-//#endregion
-//#region src/pages/SettingsPage/LicenseModal.tsx
+// src/pages/SettingsPage/LicenseModal.tsx
 var LicenseModal = () => {
     const [open, setOpen] = (0, import_react.useState)(false);
     const handleOpen = () => setOpen(true);
@@ -69621,8 +69548,7 @@
         })
     })] });
 };
-//#endregion
-//#region src/pages/SettingsPage/PrimeButton.tsx
+// src/pages/SettingsPage/PrimeButton.tsx
 function PrimeButton({ refetch }) {
     const { setIsUpdating, isUpdating } = useAppStore();
     const handleClick = () => {
@@ -69640,22 +69566,19 @@
         children: "Prime now"
     });
 }
-//#endregion
-//#region src/pages/SettingsPage/PrimingNotification.tsx
+// src/pages/SettingsPage/PrimingNotification.tsx
 function PrimingNotification() {
     return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
         severity: "info",
         children: "Device is currently priming"
     });
 }
-//#endregion
-//#region src/pages/SettingsPage/PrimeControl.tsx
+// src/pages/SettingsPage/PrimeControl.tsx
 function PrimeControl() {
     const { data: deviceStatus, refetch } = useDeviceStatus();
     return deviceStatus?.isPriming ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrimingNotification, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrimeButton, { refetch });
 }
-//#endregion
-//#region src/pages/SettingsPage/Section.tsx
+// src/pages/SettingsPage/Section.tsx
 function Section({ title, icon, children }) {
     const titleId = (0, import_react.useId)();
     return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
@@ -69735,8 +69658,7 @@
         })]
     });
 }
-//#endregion
-//#region src/pages/SettingsPage/FeaturesSection/FeaturesSection.tsx
+// src/pages/SettingsPage/FeaturesSection/FeaturesSection.tsx
 function FeaturesSection() {
     const { data: services, refetch, isLoading } = useServices();
     const setIsUpdating = useAppStore((state) => state.setIsUpdating);
@@ -69781,8 +69703,7 @@
         })
     });
 }
-//#endregion
-//#region src/pages/SettingsPage/SettingsHint.tsx
+// src/pages/SettingsPage/SettingsHint.tsx
 function SettingsHint({ children }) {
     return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
         sx: {
@@ -69807,8 +69728,7 @@
         })]
     });
 }
-//#endregion
-//#region ../server/src/db/timeZones.ts
+// ../server/src/db/timeZones.ts
 var TIME_ZONES = [
     "UTC",
     "America/Anchorage",
@@ -69832,8 +69752,7 @@
     "Australia/Brisbane",
     "Pacific/Auckland"
 ];
-//#endregion
-//#region src/pages/SettingsPage/DeviceSettingsSection/TimeZoneSelector.tsx
+// src/pages/SettingsPage/DeviceSettingsSection/TimeZoneSelector.tsx
 function TimeZoneSelector({ settings, updateSettings }) {
     const { isUpdating } = useAppStore();
     const handleChange = (event) => {
@@ -69861,8 +69780,7 @@
         })
     });
 }
-//#endregion
-//#region ../server/src/db/schedulesSchema.ts
+// ../server/src/db/schedulesSchema.ts
 var timeRegexFormat = /^([01]\d|2[0-3]):([0-5]\d)$/;
 var SideSchema = enumType(["right", "left"]);
 var TimeSchema = stringType().regex(timeRegexFormat, "Invalid time format, must be HH:mm");
@@ -69904,8 +69822,7 @@
     left: SideScheduleSchema,
     right: SideScheduleSchema
 }).strict();
-//#endregion
-//#region ../server/src/db/settingsSchema.ts
+// ../server/src/db/settingsSchema.ts
 var TEMPERATURES = ["celsius", "fahrenheit"];
 var Temperatures = enumType(TEMPERATURES);
 var TapConfig = discriminatedUnionType("type", [objectType({
@@ -69955,8 +69872,7 @@
     temperatureFormat: Temperatures,
     rebootDaily: booleanType()
 }).strict();
-//#endregion
-//#region src/pages/SettingsPage/DeviceSettingsSection/TemperatureFormatSelector.tsx
+// src/pages/SettingsPage/DeviceSettingsSection/TemperatureFormatSelector.tsx
 function TemperatureFormatSelector({ settings, updateSettings }) {
     const { isUpdating } = useAppStore();
     const handleChange = (_, newFormat) => {
@@ -69992,8 +69908,7 @@
         })]
     });
 }
-//#endregion
-//#region src/pages/SettingsPage/DeviceSettingsSection/LedBrightnessSlider.tsx
+// src/pages/SettingsPage/DeviceSettingsSection/LedBrightnessSlider.tsx
 function LedBrightnessSlider() {
     const { isUpdating, setIsUpdating } = useAppStore();
     const { data: deviceStatus, refetch } = useDeviceStatus();
@@ -70066,8 +69981,7 @@
         })]
     });
 }
-//#endregion
-//#region src/pages/SettingsPage/DeviceSettingsSection/DeviceSettingsSection.tsx
+// src/pages/SettingsPage/DeviceSettingsSection/DeviceSettingsSection.tsx
 function DeviceSettingsSection({ updateSettings }) {
     const { data: settings } = useSettings();
     return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
@@ -70094,8 +70008,7 @@
         })
     });
 }
-//#endregion
-//#region ../server/src/routes/deviceStatus/deviceStatusSchema.ts
+// ../server/src/routes/deviceStatus/deviceStatusSchema.ts
 var SideStatusSchema = objectType({
     currentTemperatureLevel: numberType(),
     currentTemperatureF: numberType(),
@@ -70141,8 +70054,7 @@
     version: "3.0.3",
     branch: "main"
 };
-//#endregion
-//#region node_modules/semver/internal/constants.js
+// node_modules/semver/internal/constants.js
 var require_constants = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     module.exports = {
         MAX_LENGTH: 256,
@@ -70150,6 +70062,33 @@
         MAX_SAFE_BUILD_LENGTH: 250,
         MAX_SAFE_INTEGER: Number.MAX_SAFE_INTEGER || 
         /* istanbul ignore next */ 9007199254740991,
+        WHITESPACE_CHARACTERS: [
+            "    ",
+            "\n",
+            "\v",
+            "\f",
+            "\r",
+            " ",
+            "\xA0",
+            " ",
+            " ",
+            " ",
+            " ",
+            " ",
+            " ",
+            " ",
+            " ",
+            " ",
+            " ",
+            " ",
+            " ",
+            "\u2028",
+            "\u2029",
+            " ",
+            " ",
+            "　",
+            "﻿"
+        ],
         RELEASE_TYPES: [
             "major",
             "premajor",
@@ -70164,13 +70103,11 @@
         FLAG_LOOSE: 2
     };
 }));
-//#endregion
-//#region node_modules/semver/internal/debug.js
+// node_modules/semver/internal/debug.js
 var require_debug = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     module.exports = typeof process === "object" && {}.NODE_DEBUG && /\bsemver\b/i.test({}.NODE_DEBUG) ? (...args) => console.error("SEMVER", ...args) : () => {};
 }));
-//#endregion
-//#region node_modules/semver/internal/re.js
+// node_modules/semver/internal/re.js
 var require_re = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var { MAX_SAFE_COMPONENT_LENGTH, MAX_SAFE_BUILD_LENGTH, MAX_LENGTH } = require_constants();
     var debug = require_debug();
@@ -70248,8 +70185,7 @@
     createToken("GTE0", "^\\s*>=\\s*0\\.0\\.0\\s*$");
     createToken("GTE0PRE", "^\\s*>=\\s*0\\.0\\.0-0\\s*$");
 }));
-//#endregion
-//#region node_modules/semver/internal/parse-options.js
+// node_modules/semver/internal/parse-options.js
 var require_parse_options = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var looseOption = Object.freeze({ loose: true });
     var emptyOpts = Object.freeze({});
@@ -70260,8 +70196,7 @@
     };
     module.exports = parseOptions;
 }));
-//#endregion
-//#region node_modules/semver/internal/identifiers.js
+// node_modules/semver/internal/identifiers.js
 var require_identifiers = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var numeric = /^[0-9]+$/;
     var compareIdentifiers = (a, b) => {
@@ -70280,8 +70215,7 @@
         rcompareIdentifiers
     };
 }));
-//#endregion
-//#region node_modules/semver/classes/semver.js
+// node_modules/semver/classes/semver.js
 var require_semver$1 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var debug = require_debug();
     var { MAX_LENGTH, MAX_SAFE_INTEGER } = require_constants();
@@ -70466,8 +70400,7 @@
         }
     };
 }));
-//#endregion
-//#region node_modules/semver/functions/parse.js
+// node_modules/semver/functions/parse.js
 var require_parse = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var SemVer = require_semver$1();
     var parse = (version, options, throwErrors = false) => {
@@ -70481,8 +70414,7 @@
     };
     module.exports = parse;
 }));
-//#endregion
-//#region node_modules/semver/functions/valid.js
+// node_modules/semver/functions/valid.js
 var require_valid$1 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var parse = require_parse();
     var valid = (version, options) => {
@@ -70491,8 +70423,7 @@
     };
     module.exports = valid;
 }));
-//#endregion
-//#region node_modules/semver/functions/clean.js
+// node_modules/semver/functions/clean.js
 var require_clean = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var parse = require_parse();
     var clean = (version, options) => {
@@ -70501,8 +70432,7 @@
     };
     module.exports = clean;
 }));
-//#endregion
-//#region node_modules/semver/functions/inc.js
+// node_modules/semver/functions/inc.js
 var require_inc = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var SemVer = require_semver$1();
     var inc = (version, release, options, identifier, identifierBase) => {
@@ -70519,8 +70449,7 @@
     };
     module.exports = inc;
 }));
-//#endregion
-//#region node_modules/semver/functions/diff.js
+// node_modules/semver/functions/diff.js
 var require_diff = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var parse = require_parse();
     var diff = (version1, version2) => {
@@ -70547,29 +70476,25 @@
     };
     module.exports = diff;
 }));
-//#endregion
-//#region node_modules/semver/functions/major.js
+// node_modules/semver/functions/major.js
 var require_major = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var SemVer = require_semver$1();
     var major = (a, loose) => new SemVer(a, loose).major;
     module.exports = major;
 }));
-//#endregion
-//#region node_modules/semver/functions/minor.js
+// node_modules/semver/functions/minor.js
 var require_minor = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var SemVer = require_semver$1();
     var minor = (a, loose) => new SemVer(a, loose).minor;
     module.exports = minor;
 }));
-//#endregion
-//#region node_modules/semver/functions/patch.js
+// node_modules/semver/functions/patch.js
 var require_patch = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var SemVer = require_semver$1();
     var patch = (a, loose) => new SemVer(a, loose).patch;
     module.exports = patch;
 }));
-//#endregion
-//#region node_modules/semver/functions/prerelease.js
+// node_modules/semver/functions/prerelease.js
 var require_prerelease = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var parse = require_parse();
     var prerelease = (version, options) => {
@@ -70578,29 +70503,25 @@
     };
     module.exports = prerelease;
 }));
-//#endregion
-//#region node_modules/semver/functions/compare.js
+// node_modules/semver/functions/compare.js
 var require_compare = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var SemVer = require_semver$1();
     var compare = (a, b, loose) => new SemVer(a, loose).compare(new SemVer(b, loose));
     module.exports = compare;
 }));
-//#endregion
-//#region node_modules/semver/functions/rcompare.js
+// node_modules/semver/functions/rcompare.js
 var require_rcompare = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var compare = require_compare();
     var rcompare = (a, b, loose) => compare(b, a, loose);
     module.exports = rcompare;
 }));
-//#endregion
-//#region node_modules/semver/functions/compare-loose.js
+// node_modules/semver/functions/compare-loose.js
 var require_compare_loose = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var compare = require_compare();
     var compareLoose = (a, b) => compare(a, b, true);
     module.exports = compareLoose;
 }));
-//#endregion
-//#region node_modules/semver/functions/compare-build.js
+// node_modules/semver/functions/compare-build.js
 var require_compare_build = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var SemVer = require_semver$1();
     var compareBuild = (a, b, loose) => {
@@ -70610,64 +70531,55 @@
     };
     module.exports = compareBuild;
 }));
-//#endregion
-//#region node_modules/semver/functions/sort.js
+// node_modules/semver/functions/sort.js
 var require_sort = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var compareBuild = require_compare_build();
     var sort = (list, loose) => list.sort((a, b) => compareBuild(a, b, loose));
     module.exports = sort;
 }));
-//#endregion
-//#region node_modules/semver/functions/rsort.js
+// node_modules/semver/functions/rsort.js
 var require_rsort = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var compareBuild = require_compare_build();
     var rsort = (list, loose) => list.sort((a, b) => compareBuild(b, a, loose));
     module.exports = rsort;
 }));
-//#endregion
-//#region node_modules/semver/functions/gt.js
+// node_modules/semver/functions/gt.js
 var require_gt = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var compare = require_compare();
     var gt = (a, b, loose) => compare(a, b, loose) > 0;
     module.exports = gt;
 }));
-//#endregion
-//#region node_modules/semver/functions/lt.js
+// node_modules/semver/functions/lt.js
 var require_lt = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var compare = require_compare();
     var lt = (a, b, loose) => compare(a, b, loose) < 0;
     module.exports = lt;
 }));
-//#endregion
-//#region node_modules/semver/functions/eq.js
+// node_modules/semver/functions/eq.js
 var require_eq = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var compare = require_compare();
     var eq = (a, b, loose) => compare(a, b, loose) === 0;
     module.exports = eq;
 }));
-//#endregion
-//#region node_modules/semver/functions/neq.js
+// node_modules/semver/functions/neq.js
 var require_neq = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var compare = require_compare();
     var neq = (a, b, loose) => compare(a, b, loose) !== 0;
     module.exports = neq;
 }));
-//#endregion
-//#region node_modules/semver/functions/gte.js
+// node_modules/semver/functions/gte.js
 var require_gte = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var compare = require_compare();
     var gte = (a, b, loose) => compare(a, b, loose) >= 0;
     module.exports = gte;
 }));
-//#endregion
-//#region node_modules/semver/functions/lte.js
+// node_modules/semver/functions/lte.js
 var require_lte = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var compare = require_compare();
     var lte = (a, b, loose) => compare(a, b, loose) <= 0;
     module.exports = lte;
 }));
-//#endregion
-//#region node_modules/semver/functions/cmp.js
+// node_modules/semver/functions/cmp.js
 var require_cmp = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var eq = require_eq();
     var neq = require_neq();
@@ -70698,8 +70610,7 @@
     };
     module.exports = cmp;
 }));
-//#endregion
-//#region node_modules/semver/functions/coerce.js
+// node_modules/semver/functions/coerce.js
 var require_coerce = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var SemVer = require_semver$1();
     var parse = require_parse();
@@ -70726,8 +70637,7 @@
     };
     module.exports = coerce;
 }));
-//#endregion
-//#region node_modules/semver/functions/truncate.js
+// node_modules/semver/functions/truncate.js
 var require_truncate = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var parse = require_parse();
     var constants = require_constants();
@@ -70757,8 +70667,7 @@
     };
     module.exports = truncate;
 }));
-//#endregion
-//#region node_modules/semver/internal/lrucache.js
+// node_modules/semver/internal/lrucache.js
 var require_lrucache = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var LRUCache = class {
         constructor() {
@@ -70790,8 +70699,342 @@
     };
     module.exports = LRUCache;
 }));
-//#endregion
-//#region node_modules/semver/classes/range.js
+// node_modules/semver/internal/trim-comparator-whitespace.js
+var require_trim_comparator_whitespace = /* @__PURE__ */ __commonJSMin(((exports, module) => {
+    var { MAX_LENGTH, MAX_SAFE_BUILD_LENGTH, WHITESPACE_CHARACTERS } = require_constants();
+    /**
+    * Remembers the last two rows of digits so their characters need not be reread.
+    * Positions start at -1 until a row has been found.
+    *
+    * @typedef {object} DigitRunCache
+    * @property {number} start The first character of the most recently found row.
+    * @property {number} end The position after that row's last character.
+    * @property {number} previousStart The first character of the previous row.
+    * @property {number} previousEnd The position after the previous row.
+    */
+    var whitespace = /* @__PURE__ */ new Uint8Array(65536);
+    for (const char of WHITESPACE_CHARACTERS) whitespace[char.charCodeAt(0)] = 1;
+    /**
+    * Checks whether a character is whitespace, like a space, tab, or newline.
+    * Looking past the end of the string returns false.
+    *
+    * @param {string|undefined} char One character, or undefined past the string's end.
+    * @returns {boolean} Whether the character is whitespace.
+    * @example isWhitespace(' ') // true
+    * @example isWhitespace('1') // false
+    */
+    var isWhitespace = (char) => char !== void 0 && whitespace[char.charCodeAt(0)] === 1;
+    /**
+    * Checks for v, =, or whitespace before the version number.
+    * These are historical version prefixes, not range operators:
+    * < and > are handled separately, as are tilde and caret ranges.
+    *
+    * @param {string|undefined} char One character to check.
+    * @returns {boolean} Whether the character can belong to a version prefix.
+    * @example isVersionPrefix('=') // true
+    * @example isVersionPrefix('>') // false
+    */
+    var isVersionPrefix = (char) => char === "v" || char === "=" || isWhitespace(char);
+    /**
+    * Checks whether a character is one of the digits 0 through 9.
+    *
+    * @param {string|undefined} char One character to check.
+    * @returns {boolean} Whether the character is an ASCII digit.
+    * @example isDigit('7') // true
+    * @example isDigit('.') // false
+    */
+    var isDigit = (char) => char !== void 0 && char >= "0" && char <= "9";
+    /**
+    * Checks whether a character is an English letter, uppercase or lowercase.
+    *
+    * @param {string|undefined} char One character to check.
+    * @returns {boolean} Whether the character is an ASCII letter.
+    * @example isLetter('b') // true
+    * @example isLetter('7') // false
+    */
+    var isLetter = (char) => char !== void 0 && (char >= "a" && char <= "z" || char >= "A" && char <= "Z");
+    /**
+    * Checks for a letter, digit, or hyphen: the characters allowed inside
+    * prerelease and build names such as beta-1.
+    *
+    * @param {string|undefined} char One character to check.
+    * @returns {boolean} Whether the character can be part of an identifier.
+    * @example isIdentifierCharacter('-') // true
+    * @example isIdentifierCharacter('.') // false; dots separate identifiers
+    */
+    var isIdentifierCharacter = (char) => isDigit(char) || isLetter(char) || char === "-";
+    /**
+    * Checks whether a version component can begin here: with a digit or
+    * a wildcard such as x, X, or *.
+    *
+    * @param {string|undefined} char One character to check.
+    * @returns {boolean} Whether a number or wildcard can start with this character.
+    * @example isVersionStart('x') // true
+    * @example isVersionStart('v') // false; v belongs to the prefix
+    */
+    var isVersionStart = (char) => isDigit(char) || char === "x" || char === "X" || char === "*";
+    /**
+    * Finds the end of a row of digits, but returns no more than limit digits.
+    * Remembers the last two rows so looking at them again does not reread them.
+    *
+    * @param {string} range The text to read; it is not changed.
+    * @param {number} start The position of the first character to check.
+    * @param {number} limit The most digit characters the returned match can include.
+    * @param {DigitRunCache} digitRuns Shared cache of digit-run positions, updated in place.
+    * @returns {number} The position after the matched digits, or start if none match.
+    * @example findDigitsEndIndex('123abc', 0, 10, digitRuns) // 3, pointing at a
+    * @example findDigitsEndIndex('123abc', 0, 2, digitRuns) // 2, pointing at the unread 3
+    */
+    var findDigitsEndIndex = (range, start, limit, digitRuns) => {
+        if (!isDigit(range[start])) return start;
+        if (start >= digitRuns.start && start < digitRuns.end) return Math.min(start + limit, digitRuns.end);
+        if (start >= digitRuns.previousStart && start < digitRuns.previousEnd) return Math.min(start + limit, digitRuns.previousEnd);
+        let end = start + 1;
+        while (isDigit(range[end])) end++;
+        digitRuns.previousStart = digitRuns.start;
+        digitRuns.previousEnd = digitRuns.end;
+        digitRuns.start = start;
+        digitRuns.end = end;
+        return Math.min(start + limit, end);
+    };
+    /**
+    * Reads a number using the old regex's length and leading-zero rules.
+    * Strict mode reads just the first zero in 012; loose mode can read all three.
+    *
+    * @param {string} range The text to read; it is not changed.
+    * @param {number} start The position where the number should begin.
+    * @param {boolean} loose Whether to allow leading zeros.
+    * @param {DigitRunCache} digitRuns Shared digit-run cache, updated as needed.
+    * @returns {number} The position after the matched digits, not their numeric value.
+    * @example findVersionNumberEndIndex('012', 0, false, digitRuns) // 1
+    * @example findVersionNumberEndIndex('012', 0, true, digitRuns) // 3
+    */
+    var findVersionNumberEndIndex = (range, start, loose, digitRuns) => {
+        if (!loose && range[start] === "0") return start + 1;
+        return findDigitsEndIndex(range, start, loose ? MAX_LENGTH : MAX_LENGTH + 1, digitRuns);
+    };
+    /**
+    * Reads one piece of a prerelease name, such as beta or 1 in beta.1.
+    * Tries the letter-or-hyphen form first, then the number-only form.
+    *
+    * @param {string} range The text to read; it is not changed.
+    * @param {number} start The position where the identifier should begin.
+    * @param {boolean} loose Whether numeric identifiers may have leading zeros.
+    * @param {DigitRunCache} digitRuns Shared digit-run cache, updated as needed.
+    * @returns {number} The position after the identifier, or start if none matches.
+    * @example findPrereleaseIdentifierEndIndex('beta.1', 0, false, digitRuns) // 4, at the dot
+    * @example findPrereleaseIdentifierEndIndex('001beta', 0, false, digitRuns) // 7
+    */
+    var findPrereleaseIdentifierEndIndex = (range, start, loose, digitRuns) => {
+        const digitsEnd = findDigitsEndIndex(range, start, MAX_LENGTH, digitRuns);
+        if (isLetter(range[digitsEnd]) || range[digitsEnd] === "-") {
+            let end = digitsEnd + 1;
+            const limit = end + MAX_SAFE_BUILD_LENGTH;
+            while (end < limit && isIdentifierCharacter(range[end])) end++;
+            return end;
+        }
+        return findVersionNumberEndIndex(range, start, loose, digitRuns);
+    };
+    /**
+    * Reads a prerelease suffix such as -beta.1, one dot-separated piece at a time.
+    * Loose mode also allows the name without its opening hyphen.
+    *
+    * @param {string} range The text to read; it is not changed.
+    * @param {number} start The position where the suffix should begin, including -.
+    * @param {boolean} loose Whether the opening hyphen is optional and zeros allowed.
+    * @param {DigitRunCache} digitRuns Shared digit-run cache, updated as needed.
+    * @returns {number} The position after the matched suffix, or start if absent.
+    * @example findPrereleaseEndIndex('-beta.1+sha', 0, false, digitRuns) // 7, at the plus
+    * @example findPrereleaseEndIndex('beta', 0, false, digitRuns) // 0; no opening hyphen
+    */
+    var findPrereleaseEndIndex = (range, start, loose, digitRuns) => {
+        const hyphen = range[start] === "-";
+        if (!loose && !hyphen) return start;
+        const identifierStart = start + (hyphen ? 1 : 0);
+        let end = findPrereleaseIdentifierEndIndex(range, identifierStart, loose, digitRuns);
+        if (end === identifierStart) {
+            if (!loose || !hyphen) return start;
+            end = findPrereleaseIdentifierEndIndex(range, start, loose, digitRuns);
+        }
+        while (range[end] === ".") {
+            const next = findPrereleaseIdentifierEndIndex(range, end + 1, loose, digitRuns);
+            if (next === end + 1) break;
+            end = next;
+        }
+        return end;
+    };
+    /**
+    * Reads one build-name piece, such as sha or 123 in +sha.123.
+    * Stops at a disallowed character or the old regex's length limit.
+    *
+    * @param {string} range The text to read; it is not changed.
+    * @param {number} start The position where the identifier should begin.
+    * @returns {number} The position after the identifier, or start if none matches.
+    * @example findBuildIdentifierEndIndex('sha.123', 0) // 3, at the dot
+    * @example findBuildIdentifierEndIndex('001', 0) // 3; leading zeros are allowed
+    */
+    var findBuildIdentifierEndIndex = (range, start) => {
+        let end = start;
+        while (end - start < MAX_SAFE_BUILD_LENGTH && isIdentifierCharacter(range[end])) end++;
+        return end;
+    };
+    /**
+    * Reads optional build metadata such as +sha.123.
+    * Leaves the position unchanged if there is no plus sign followed by a name.
+    *
+    * @param {string} range The text to read; it is not changed.
+    * @param {number} start The position where the opening + should be.
+    * @returns {number} The position after the matched metadata, or start if absent.
+    * @example findBuildEndIndex('+sha.123 <2', 0) // 8, at the space
+    * @example findBuildEndIndex('+', 0) // 0; a plus sign alone is not a match
+    */
+    var findBuildEndIndex = (range, start) => {
+        if (range[start] !== "+") return start;
+        let end = findBuildIdentifierEndIndex(range, start + 1);
+        if (end === start + 1) return start;
+        while (range[end] === ".") {
+            const next = findBuildIdentifierEndIndex(range, end + 1);
+            if (next === end + 1) break;
+            end = next;
+        }
+        return end;
+    };
+    /**
+    * Reads three numbers separated by dots, then any prerelease and build suffixes.
+    * Uses loose rules, so forms such as 01.02.03beta can match here.
+    *
+    * @param {string} range The text to read; it is not changed.
+    * @param {number} start The position of the first number, after any prefix.
+    * @param {DigitRunCache} digitRuns Shared digit-run cache, updated as needed.
+    * @returns {number} The position after the version match, or start if none matches.
+    * @example findLooseFullVersionEndIndex('1.2.3-beta+sha <2', 0, digitRuns) // 14
+    * @example findLooseFullVersionEndIndex('1.2', 0, digitRuns) // 0; needs three numbers
+    */
+    var findLooseFullVersionEndIndex = (range, start, digitRuns) => {
+        let end = start;
+        for (let component = 0; component < 3; component++) {
+            const next = findVersionNumberEndIndex(range, end, true, digitRuns);
+            if (next === end) return start;
+            end = next;
+            if (component < 2) {
+                if (range[end] !== ".") return start;
+                end++;
+            }
+        }
+        return findBuildEndIndex(range, findPrereleaseEndIndex(range, end, true, digitRuns));
+    };
+    /**
+    * Reads one component of a partial or wildcard version, such as 2 or x in 2.x.
+    * Numbers use strict leading-zero rules; wildcards take up one character.
+    *
+    * @param {string} range The text to read; it is not changed.
+    * @param {number} start The position where the component should begin.
+    * @param {DigitRunCache} digitRuns Shared digit-run cache, updated as needed.
+    * @returns {number} The position after the component, or start if none matches.
+    * @example findPartialVersionComponentEndIndex('2.x', 0, digitRuns) // 1, at the dot
+    * @example findPartialVersionComponentEndIndex('2.x', 2, digitRuns) // 3, after x
+    */
+    var findPartialVersionComponentEndIndex = (range, start, digitRuns) => {
+        if (isDigit(range[start])) return findVersionNumberEndIndex(range, start, false, digitRuns);
+        return isVersionStart(range[start]) ? start + 1 : start;
+    };
+    /**
+    * Reads up to three components, allowing forms such as 1, 1.2, or 1.x.
+    * After the third component, also reads any strict prerelease and build suffixes.
+    *
+    * @param {string} range The text to read; it is not changed.
+    * @param {number} start The position of a number or wildcard, after any prefix.
+    * @param {DigitRunCache} digitRuns Shared digit-run cache, updated as needed.
+    * @returns {number} The position after the matched version text.
+    * @example findPartialVersionEndIndex('1.x <2', 0, digitRuns) // 3, at the space
+    * @example findPartialVersionEndIndex('1.', 0, digitRuns) // 1; the trailing dot is unread
+    */
+    var findPartialVersionEndIndex = (range, start, digitRuns) => {
+        let end = findPartialVersionComponentEndIndex(range, start, digitRuns);
+        for (let component = 0; component < 2; component++) {
+            if (range[end] !== ".") return end;
+            const next = findPartialVersionComponentEndIndex(range, end + 1, digitRuns);
+            if (next === end + 1) return end;
+            end = next;
+        }
+        return findBuildEndIndex(range, findPrereleaseEndIndex(range, end, false, digitRuns));
+    };
+    /**
+    * Finds where a version match ends, without deciding whether the range is valid.
+    * Tries a loose full version first, then a partial or wildcard version, just
+    * like the old regex's LOOSEPLAIN and XRANGEPLAIN alternatives.
+    *
+    * @param {string} range The text to read; it is not changed.
+    * @param {number} start The position of a number or wildcard, after any prefix.
+    * @param {DigitRunCache} digitRuns Shared digit-run cache, updated as needed.
+    * @returns {number} The position where scanning the next candidate can resume.
+    * @example findVersionEndIndex('1.2.3 <2', 0, digitRuns) // 5, at the space
+    * @example findVersionEndIndex('1.x <2', 0, digitRuns) // 3, at the space
+    */
+    var findVersionEndIndex = (range, start, digitRuns) => {
+        const fullVersionEnd = findLooseFullVersionEndIndex(range, start, digitRuns);
+        return fullVersionEnd !== start ? fullVersionEnd : findPartialVersionEndIndex(range, start, digitRuns);
+    };
+    /**
+    * Finds the one whitespace character the old replacement would remove.
+    * Keeps leading whitespace, skips an optional operator, and checks immediately
+    * after it. Returns -1 if there is nothing to remove.
+    *
+    * @param {string} range The text containing a candidate already found by the caller.
+    * @param {number} matchStart The candidate's position, including leading whitespace.
+    * @returns {number} The position of the removable whitespace, or -1 if absent.
+    * @example findRemovableWhitespaceIndex(' > 1', 0) // 2; keep the space at position 0
+    * @example findRemovableWhitespaceIndex('>1', 0) // -1
+    */
+    var findRemovableWhitespaceIndex = (range, matchStart) => {
+        let position = matchStart;
+        if (isWhitespace(range[position])) position++;
+        if (range[position] === "<" || range[position] === ">") position++;
+        if (range[position] === "=") position++;
+        return isWhitespace(range[position]) ? position : -1;
+    };
+    /**
+    * Joins an operator to its version, turning > 1.2.3 into >1.2.3.
+    * Copies everything else according to the old regex's matching rules.
+    * Moves forward through prefixes and whole versions to avoid repeatedly
+    * searching the same characters on long inputs.
+    *
+    * @param {string} range The range text to process; the original string is unchanged.
+    * @returns {string} The range with matched operator whitespace removed.
+    * @example trimComparatorWhitespace('> 1.2.3 < 2') // '>1.2.3 <2'
+    * @example trimComparatorWhitespace('> invalid') // '> invalid'
+    */
+    var trimComparatorWhitespace = (range) => {
+        let result = "";
+        let copyFrom = 0;
+        let cursor = 0;
+        const digitRuns = {
+            start: -1,
+            end: -1,
+            previousStart: -1,
+            previousEnd: -1
+        };
+        while (cursor < range.length) {
+            const matchStart = cursor;
+            if (range[cursor] === "<" || range[cursor] === ">") cursor++;
+            else if (!isVersionPrefix(range[cursor]) && !isVersionStart(range[cursor])) {
+                cursor++;
+                continue;
+            }
+            while (cursor < range.length && isVersionPrefix(range[cursor])) cursor++;
+            if (!isVersionStart(range[cursor])) continue;
+            const whitespacePosition = findRemovableWhitespaceIndex(range, matchStart);
+            if (whitespacePosition !== -1) {
+                result += range.slice(copyFrom, whitespacePosition);
+                copyFrom = whitespacePosition + 1;
+            }
+            cursor = findVersionEndIndex(range, cursor, digitRuns);
+        }
+        return result + range.slice(copyFrom);
+    };
+    module.exports = trimComparatorWhitespace;
+}));
+// node_modules/semver/classes/range.js
 var require_range = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var SPACE_CHARACTERS = /\s+/g;
     module.exports = class Range {
@@ -70855,7 +71098,7 @@
             const hr = loose ? re[t.HYPHENRANGELOOSE] : re[t.HYPHENRANGE];
             range = range.replace(hr, hyphenReplace(this.options.includePrerelease));
             debug("hyphen replace", range);
-            range = range.replace(re[t.COMPARATORTRIM], comparatorTrimReplace);
+            range = trimComparatorWhitespace(range);
             debug("comparator trim", range);
             range = range.replace(re[t.TILDETRIM], tildeTrimReplace);
             debug("tilde trim", range);
@@ -70906,7 +71149,8 @@
     var Comparator = require_comparator();
     var debug = require_debug();
     var SemVer = require_semver$1();
-    var { safeRe: re, src, t, comparatorTrimReplace, tildeTrimReplace, caretTrimReplace } = require_re();
+    var trimComparatorWhitespace = require_trim_comparator_whitespace();
+    var { safeRe: re, src, t, tildeTrimReplace, caretTrimReplace } = require_re();
     var { FLAG_INCLUDE_PRERELEASE, FLAG_LOOSE } = require_constants();
     var BUILDSTRIPRE = new RegExp(src[t.BUILD], "g");
     var isNullSet = (c) => c.value === "<0.0.0-0";
@@ -71073,8 +71317,7 @@
         return true;
     };
 }));
-//#endregion
-//#region node_modules/semver/classes/comparator.js
+// node_modules/semver/classes/comparator.js
 var require_comparator = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var ANY = Symbol("SemVer ANY");
     module.exports = class Comparator {
@@ -71145,8 +71388,7 @@
     var SemVer = require_semver$1();
     var Range = require_range();
 }));
-//#endregion
-//#region node_modules/semver/functions/satisfies.js
+// node_modules/semver/functions/satisfies.js
 var require_satisfies = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var Range = require_range();
     var satisfies = (version, range, options) => {
@@ -71159,15 +71401,13 @@
     };
     module.exports = satisfies;
 }));
-//#endregion
-//#region node_modules/semver/ranges/to-comparators.js
+// node_modules/semver/ranges/to-comparators.js
 var require_to_comparators = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var Range = require_range();
     var toComparators = (range, options) => new Range(range, options).set.map((comp) => comp.map((c) => c.value).join(" ").trim().split(" "));
     module.exports = toComparators;
 }));
-//#endregion
-//#region node_modules/semver/ranges/max-satisfying.js
+// node_modules/semver/ranges/max-satisfying.js
 var require_max_satisfying = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var SemVer = require_semver$1();
     var Range = require_range();
@@ -71192,8 +71432,7 @@
     };
     module.exports = maxSatisfying;
 }));
-//#endregion
-//#region node_modules/semver/ranges/min-satisfying.js
+// node_modules/semver/ranges/min-satisfying.js
 var require_min_satisfying = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var SemVer = require_semver$1();
     var Range = require_range();
@@ -71218,8 +71457,7 @@
     };
     module.exports = minSatisfying;
 }));
-//#endregion
-//#region node_modules/semver/ranges/min-version.js
+// node_modules/semver/ranges/min-version.js
 var require_min_version = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var SemVer = require_semver$1();
     var Range = require_range();
@@ -71258,8 +71496,7 @@
     };
     module.exports = minVersion;
 }));
-//#endregion
-//#region node_modules/semver/ranges/valid.js
+// node_modules/semver/ranges/valid.js
 var require_valid = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var Range = require_range();
     var validRange = (range, options) => {
@@ -71271,8 +71508,7 @@
     };
     module.exports = validRange;
 }));
-//#endregion
-//#region node_modules/semver/ranges/outside.js
+// node_modules/semver/ranges/outside.js
 var require_outside = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var SemVer = require_semver$1();
     var Comparator = require_comparator();
@@ -71324,22 +71560,19 @@
     };
     module.exports = outside;
 }));
-//#endregion
-//#region node_modules/semver/ranges/gtr.js
+// node_modules/semver/ranges/gtr.js
 var require_gtr = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var outside = require_outside();
     var gtr = (version, range, options) => outside(version, range, ">", options);
     module.exports = gtr;
 }));
-//#endregion
-//#region node_modules/semver/ranges/ltr.js
+// node_modules/semver/ranges/ltr.js
 var require_ltr = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var outside = require_outside();
     var ltr = (version, range, options) => outside(version, range, "<", options);
     module.exports = ltr;
 }));
-//#endregion
-//#region node_modules/semver/ranges/intersects.js
+// node_modules/semver/ranges/intersects.js
 var require_intersects = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var Range = require_range();
     var intersects = (r1, r2, options) => {
@@ -71349,8 +71582,7 @@
     };
     module.exports = intersects;
 }));
-//#endregion
-//#region node_modules/semver/ranges/simplify.js
+// node_modules/semver/ranges/simplify.js
 var require_simplify = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var satisfies = require_satisfies();
     var compare = require_compare();
@@ -71379,8 +71611,7 @@
         return simplified.length < original.length ? simplified : range;
     };
 }));
-//#endregion
-//#region node_modules/semver/ranges/subset.js
+// node_modules/semver/ranges/subset.js
 var require_subset = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     var Range = require_range();
     var Comparator = require_comparator();
@@ -71478,8 +71709,7 @@
     };
     module.exports = subset;
 }));
-//#endregion
-//#region src/api/serverInfo.ts
+// src/api/serverInfo.ts
 var import_semver = /* @__PURE__ */ __toESM((/* @__PURE__ */ __commonJSMin(((exports, module) => {
     var internalRe = require_re();
     var constants = require_constants();
@@ -71541,7 +71771,7 @@
     queryKey: ["useServerInfo"],
     queryFn: async () => {
         const response = await getLatestVersion();
-        let updateAvailable = import_semver.default.gt(response.data.version, serverInfo_default.version);
+        const updateAvailable = import_semver.default.gt(response.data.version, serverInfo_default.version);
         return {
             ...response.data,
             updateAvailable
@@ -71549,8 +71779,7 @@
     },
     staleTime: 6e4
 });
-//#endregion
-//#region src/pages/SettingsPage/DeviceSettingsSection/UpdateFreeSleepButton.tsx
+// src/pages/SettingsPage/DeviceSettingsSection/UpdateFreeSleepButton.tsx
 var Transition$4 = (0, import_react.forwardRef)(function Transition(props, ref) {
     return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slide, {
         direction: "up",
@@ -71639,8 +71868,7 @@
         ]
     })] });
 }
-//#endregion
-//#region src/components/VersionStatus.tsx
+// src/components/VersionStatus.tsx
 function VersionStatus() {
     const { data: serverInfo, isLoading, isError } = useServerInfo();
     if (isError || isLoading) return null;
@@ -71672,8 +71900,7 @@
         }
     })] });
 }
-//#endregion
-//#region src/pages/SettingsPage/DeviceSettingsSection/WifiStrength.tsx
+// src/pages/SettingsPage/DeviceSettingsSection/WifiStrength.tsx
 function WifiStrength() {
     const { data: deviceStatus } = useDeviceStatus();
     if (!deviceStatus || deviceStatus.wifiStrength === 0) return null;
@@ -71694,8 +71921,7 @@
         sx: { mb: 1 }
     });
 }
-//#endregion
-//#region src/pages/SettingsPage/DeviceSettingsSection/RebootButton.tsx
+// src/pages/SettingsPage/DeviceSettingsSection/RebootButton.tsx
 var Transition$3 = (0, import_react.forwardRef)(function Transition(props, ref) {
     return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slide, {
         direction: "up",
@@ -71736,8 +71962,7 @@
         })] })]
     })] });
 }
-//#endregion
-//#region src/pages/SettingsPage/DeviceSettingsSection/DeviceInfo.tsx
+// src/pages/SettingsPage/DeviceSettingsSection/DeviceInfo.tsx
 function DeviceInfo() {
     const { data: deviceStatus, isLoading } = useDeviceStatus();
     if (isLoading || !deviceStatus) return null;
@@ -71844,8 +72069,7 @@
         ]
     });
 }
-//#endregion
-//#region src/pages/SettingsPage/DeviceSettingsSection/DailyReboot.tsx
+// src/pages/SettingsPage/DeviceSettingsSection/DailyReboot.tsx
 function DailyReboot({ settings, updateSettings }) {
     const { isUpdating } = useAppStore();
     return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingToggle, {
@@ -71858,8 +72082,170 @@
         children: "Automatically reboot the Pod once per day to keep it running smoothly. Reboot time is scheduled 1 hour before the daily prime time."
     });
 }
-//#endregion
-//#region src/components/PageHeader.tsx
+// src/api/pillow.ts
+var isPillowServerAvailable = async () => {
+    const { baseURL, pillowURL } = useServerSelection.getState();
+    if (pillowURL === baseURL) return false;
+    try {
+        const response = await getApiClient(pillowURL).get("/deviceStatus");
+        return response.data.leftPillowLabel !== null || response.data.rightPillowLabel !== null;
+    } catch {
+        return false;
+    }
+};
+var PILLOW_AVAILABLE_QUERY_KEY = ["pillowAvailable"];
+var usePillowAvailable = () => useQuery({
+    queryKey: PILLOW_AVAILABLE_QUERY_KEY,
+    queryFn: isPillowServerAvailable,
+    refetchInterval: 3e4,
+    retry: false
+});
+var usePillowConfigured = () => useServerSelection((state) => state.pillowURL !== state.baseURL);
+var usePillowDeviceStatus = () => {
+    const pillowURL = useServerSelection((state) => state.pillowURL);
+    const configured = usePillowConfigured();
+    return useQuery({
+        queryKey: ["pillowDeviceStatus", pillowURL],
+        queryFn: async () => (await getApiClient(pillowURL).get("/deviceStatus")).data,
+        enabled: configured,
+        refetchInterval: 3e4,
+        retry: false
+    });
+};
+// src/pages/SettingsPage/ServerConnectionSection/ServerConnectionSection.tsx
+var POD_PORT = 3e3;
+var normalizePodAddress = (input) => {
+    const trimmed = input.trim();
+    if (/^[a-z][a-z0-9+.-]*:\/\//i.test(trimmed)) return normalizeServerUrl(trimmed);
+    if (/^[a-z0-9.-]+(:\d+)?$/i.test(trimmed)) return normalizeServerUrl(`http://${trimmed.includes(":") ? trimmed : `${trimmed}:${POD_PORT}`}`);
+    return null;
+};
+var parseAddress = (input, defaultValue, normalize = normalizeServerUrl) => {
+    const trimmed = input.trim();
+    if (trimmed === "") return {
+        ok: true,
+        value: null
+    };
+    const origin = normalize(trimmed);
+    if (origin === null) return { ok: false };
+    return {
+        ok: true,
+        value: origin === defaultValue ? null : origin
+    };
+};
+function ServerConnectionSection() {
+    const queryClient = useQueryClient();
+    const defaultBaseURL = useServerSelection((state) => state.defaultBaseURL);
+    const defaultPillowURL = useServerSelection((state) => state.defaultPillowURL);
+    const baseURL = useServerSelection((state) => state.baseURL);
+    const pillowURL = useServerSelection((state) => state.pillowURL);
+    const setServerUrls = useServerSelection((state) => state.setServerUrls);
+    const [baseInput, setBaseInput] = (0, import_react.useState)(baseURL);
+    const [pillowInput, setPillowInput] = (0, import_react.useState)(pillowURL);
+    const [hasError, setHasError] = (0, import_react.useState)(false);
+    const isDirty = baseInput.trim() !== baseURL || pillowInput.trim() !== pillowURL;
+    const isDefault = baseURL === defaultBaseURL && pillowURL === defaultPillowURL;
+    const applyAddresses = (urls) => {
+        setServerUrls(urls);
+        queryClient.resetQueries({ predicate: (query) => query.queryKey[0] !== PILLOW_AVAILABLE_QUERY_KEY[0] });
+        queryClient.invalidateQueries({ queryKey: PILLOW_AVAILABLE_QUERY_KEY });
+    };
+    const save = () => {
+        const base = parseAddress(baseInput, defaultBaseURL, normalizePodAddress);
+        const pillow = parseAddress(pillowInput, defaultPillowURL);
+        if (!base.ok || !pillow.ok) {
+            setHasError(true);
+            return;
+        }
+        setHasError(false);
+        applyAddresses({
+            baseURL: base.value,
+            pillowURL: pillow.value
+        });
+        setBaseInput(base.value ?? defaultBaseURL);
+        setPillowInput(pillow.value ?? defaultPillowURL);
+    };
+    const resetToDefaults = () => {
+        setHasError(false);
+        setBaseInput(defaultBaseURL);
+        setPillowInput(defaultPillowURL);
+        applyAddresses({
+            baseURL: null,
+            pillowURL: null
+        });
+    };
+    const handleSubmit = (event) => {
+        event.preventDefault();
+        if (isDirty) save();
+    };
+    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
+        title: "Server connection",
+        icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DnsOutlined_default, {}),
+        children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
+            component: "form",
+            onSubmit: handleSubmit,
+            noValidate: true,
+            sx: {
+                display: "flex",
+                flexDirection: "column",
+                gap: 2
+            },
+            children: [
+                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
+                    size: "small",
+                    fullWidth: true,
+                    type: "url",
+                    label: "Base server (pod IP)",
+                    value: baseInput,
+                    placeholder: defaultBaseURL,
+                    helperText: `Pod IP or address. Default: ${defaultBaseURL}`,
+                    error: hasError && !parseAddress(baseInput, defaultBaseURL, normalizePodAddress).ok,
+                    onChange: (event) => setBaseInput(event.target.value)
+                }),
+                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
+                    size: "small",
+                    fullWidth: true,
+                    type: "url",
+                    label: "Pillow server",
+                    value: pillowInput,
+                    placeholder: defaultPillowURL,
+                    helperText: `Default: ${defaultPillowURL}`,
+                    error: hasError && !parseAddress(pillowInput, defaultPillowURL).ok,
+                    onChange: (event) => setPillowInput(event.target.value)
+                }),
+                hasError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
+                    variant: "body2",
+                    role: "alert",
+                    sx: {
+                        color: "error.main",
+                        fontSize: 12
+                    },
+                    children: "Enter a pod IP such as 192.168.1.50, or a full address such as http://192.168.1.50:3000. Use http or https, with no path."
+                }),
+                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
+                    sx: {
+                        display: "flex",
+                        justifyContent: "flex-end",
+                        gap: 1
+                    },
+                    children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
+                        variant: "text",
+                        onClick: resetToDefaults,
+                        disabled: isDefault && !isDirty,
+                        children: "Reset to defaults"
+                    }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
+                        type: "submit",
+                        variant: "contained",
+                        disabled: !isDirty,
+                        children: "Save"
+                    })]
+                }),
+                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsHint, { children: "Saved in this browser only. Point these at another Free Sleep server on your network. Leave a field empty to use its default. Changing the base server reloads all data from it." })
+            ]
+        })
+    });
+}
+// src/components/PageHeader.tsx
 function PageHeader({ title, children }) {
     return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
         sx: {
@@ -71882,15 +72268,12 @@
         }), children]
     });
 }
-//#endregion
-//#region src/components/ConnectionBadge.tsx
-function ConnectionBadge() {
-    const { data, isError } = useDeviceStatus();
-    const connected = Boolean(data) && !isError;
+// src/components/ConnectionChip.tsx
+function ConnectionChip({ connected, label }) {
     return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
         size: "small",
         color: connected ? "success" : "default",
-        label: isError ? "Pod unavailable" : connected ? "Pod connected" : "Connecting",
+        label,
         icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
             component: "span",
             sx: {
@@ -71907,8 +72290,27 @@
         } }
     });
 }
-//#endregion
-//#region src/pages/SettingsPage/SettingsPage.tsx
+// src/components/ConnectionBadge.tsx
+function ConnectionBadge() {
+    const { data, isError } = useDeviceStatus();
+    const connected = Boolean(data) && !isError;
+    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConnectionChip, {
+        connected,
+        label: isError ? "Pod unavailable" : connected ? "Pod connected" : "Connecting"
+    });
+}
+// src/components/PillowConnectionBadge.tsx
+function PillowConnectionBadge() {
+    const configured = usePillowConfigured();
+    const { data, isError } = usePillowDeviceStatus();
+    if (!configured) return null;
+    const connected = Boolean(data) && !isError;
+    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConnectionChip, {
+        connected,
+        label: isError ? "Pillow unavailable" : connected ? "Pillow connected" : "Connecting"
+    });
+}
+// src/pages/SettingsPage/SettingsPage.tsx
 function SettingsPage() {
     const { data: settings, refetch } = useSettings();
     const { setIsUpdating } = useAppStore();
@@ -71926,15 +72328,23 @@
         children: [
             /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
                 title: "Settings",
-                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
-                    sx: { display: {
-                        xs: "flex",
-                        md: "none"
-                    } },
-                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConnectionBadge, {})
+                children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
+                    sx: {
+                        display: {
+                            xs: "flex",
+                            md: "none"
+                        },
+                        gap: 1,
+                        flexWrap: "wrap"
+                    },
+                    children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConnectionBadge, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PillowConnectionBadge, {})]
                 })
             }),
             /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBoundary, {
+                componentName: "Server connection",
+                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServerConnectionSection, {})
+            }),
+            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBoundary, {
                 componentName: "Device settings",
                 children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeviceSettingsSection, { updateSettings })
             }),
@@ -71993,7 +72403,10 @@
                     })
                 })
             }),
-            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeaturesSection, {}),
+            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBoundary, {
+                componentName: "Features",
+                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeaturesSection, {})
+            }),
             /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBoundary, {
                 componentName: "Device info",
                 children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
@@ -72041,8 +72454,7 @@
     lastUpdate: stringType(),
     isConfigured: booleanType().optional()
 });
-//#endregion
-//#region ../server/src/8sleep/presets.ts
+// ../server/src/8sleep/presets.ts
 var BASE_PRESETS = {
     flat: {
         head: 0,
@@ -72065,20 +72477,19 @@
         feedRate: 50
     }
 };
-//#endregion
-//#region src/api/baseControl.ts
+// src/api/baseControl.ts
 var getBaseStatus = async () => {
-    const response = await axiosInstance.get("/base-control");
+    const response = await getApiClient(getActiveOrigin()).get("/base-control");
     return BaseStatusSchema.parse(response.data);
 };
 var setBasePosition = async (position) => {
-    return (await axiosInstance.post("/base-control", position)).data;
+    return (await getApiClient(getActiveOrigin()).post("/base-control", position)).data;
 };
 var setBasePreset = async (preset) => {
-    return (await axiosInstance.post("/base-control/preset", { preset })).data;
+    return (await getApiClient(getActiveOrigin()).post("/base-control/preset", { preset })).data;
 };
 var stopBase = async () => {
-    return (await axiosInstance.post("/base-control/stop")).data;
+    return (await getApiClient(getActiveOrigin()).post("/base-control/stop")).data;
 };
 var useBaseStatus = () => {
     const { pathname } = useLocation();
@@ -72115,8 +72526,7 @@
         onSuccess: () => queryClient.invalidateQueries({ queryKey: ["baseStatus"] })
     });
 };
-//#endregion
-//#region src/components/pages.tsx
+// src/components/pages.tsx
 var TEMPERATURE_ROUTE = "/temperature";
 var ELEVATION_ROUTE = "/base-control";
 var SCHEDULES_ROUTE = "/schedules";
@@ -72163,18 +72573,72 @@
     ].includes(pathname)) return PAGES[0];
     return PAGES.find((page) => pathname === page.route || pathname.startsWith(`${page.route}/`)) ?? PAGES[0];
 };
-//#endregion
-//#region src/components/Navbar.tsx
+// src/components/ServerSwitcher.tsx
+function useServerSwitcher() {
+    const queryClient = useQueryClient();
+    const { data: isPillowAvailable } = usePillowAvailable();
+    const target = useServerSelection((state) => state.target);
+    const setTarget = useServerSelection((state) => state.setTarget);
+    const showTabs = isPillowAvailable === true;
+    const switchServer = (next) => {
+        if (next === target) return;
+        setTarget(next);
+        queryClient.resetQueries({ predicate: (query) => query.queryKey[0] !== "pillowAvailable" });
+    };
+    (0, import_react.useEffect)(() => {
+        if (!showTabs && target === "pillow") switchServer("base");
+    }, [showTabs, target]);
+    return {
+        showTabs,
+        target,
+        switchServer
+    };
+}
+function ServerTabs({ target, onChange, sx }) {
+    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
+        value: target,
+        onChange: (_, next) => onChange(next),
+        variant: "fullWidth",
+        "aria-label": "Server",
+        sx: [{
+            minHeight: 36,
+            "& .MuiTab-root": {
+                minHeight: 36,
+                py: .5,
+                textTransform: "none",
+                fontSize: 13
+            }
+        }, ...Array.isArray(sx) ? sx : [sx]],
+        children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
+            value: "base",
+            label: "Base",
+            "aria-label": "Base server"
+        }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
+            value: "pillow",
+            label: "Pillow",
+            "aria-label": "Pillow server"
+        })]
+    });
+}
+// src/components/Navbar.tsx
 function Navbar() {
     const { pathname } = useLocation();
     const navigate = useNavigate();
     const { isUpdating } = useAppStore();
     const { data: serverInfo, isError: versionError } = useServerInfo();
     const { data: baseStatus } = useBaseStatus();
+    const { showTabs: showServerTabs, target: serverTarget, switchServer } = useServerSwitcher();
     const updateAvailable = Boolean(serverInfo?.updateAvailable) && !versionError;
     const activePage = getPageForPath(pathname);
-    const isElevationAvailable = baseStatus?.isConfigured === true;
+    const isElevationAvailable = baseStatus?.isConfigured === true && serverTarget === "base";
     const visiblePages = (0, import_react.useMemo)(() => PAGES.filter((page) => page.route !== "/base-control" || isElevationAvailable), [isElevationAvailable]);
+    (0, import_react.useEffect)(() => {
+        if (serverTarget === "pillow" && activePage.route === "/base-control") navigate("/", { replace: true });
+    }, [
+        serverTarget,
+        activePage.route,
+        navigate
+    ]);
     const navigationIcon = (route, icon) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
         variant: "dot",
         color: "info",
@@ -72209,6 +72673,11 @@
                 zIndex: 1100
             },
             children: [
+                showServerTabs && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServerTabs, {
+                    target: serverTarget,
+                    onChange: switchServer,
+                    sx: { mb: 2 }
+                }),
                 /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
                     component: Link$1,
                     to: "/",
@@ -72293,16 +72762,45 @@
                         children: title
                     }, route))
                 }),
-                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
+                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
                     sx: {
                         mt: "auto",
                         px: 1,
-                        pt: 3
+                        pt: 3,
+                        display: "flex",
+                        flexDirection: "column",
+                        alignItems: "flex-start",
+                        gap: 1
                     },
-                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConnectionBadge, {})
+                    children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConnectionBadge, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PillowConnectionBadge, {})]
                 })
             ]
         }),
+        showServerTabs && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
+            component: "header",
+            "aria-label": "Server switcher",
+            sx: {
+                display: {
+                    xs: "block",
+                    md: "none"
+                },
+                position: "fixed",
+                top: 0,
+                left: 0,
+                right: 0,
+                zIndex: 1100,
+                borderBottom: "1px solid",
+                borderColor: "divider",
+                bgcolor: "background.default",
+                pt: "env(safe-area-inset-top)",
+                px: 2.5,
+                py: 1
+            },
+            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServerTabs, {
+                target: serverTarget,
+                onChange: switchServer
+            })
+        }),
         /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
             component: "nav",
             "aria-label": "Mobile navigation",
@@ -72351,8 +72849,7 @@
         })
     ] });
 }
-//#endregion
-//#region src/components/BuildInfo.tsx
+// src/components/BuildInfo.tsx
 var formatCommitDate = (isoDate) => {
     const date = new Date(isoDate);
     if (Number.isNaN(date.getTime())) return isoDate;
@@ -72377,18 +72874,17 @@
             variant: "caption",
             color: "text.secondary",
             component: "p",
-            title: "807dfce08abf5fb3465792b019c2743aada4f34b",
+            title: "e7305fd645c75f659127e4f5a281ab358abb9a2d",
             children: [
                 "Commit ",
-                "807dfce08abf5fb3465792b019c2743aada4f34b".slice(0, 7),
+                "e7305fd645c75f659127e4f5a281ab358abb9a2d".slice(0, 7),
                 " · ",
-                formatCommitDate("2026-12-27T18:17:25-06:00")
+                formatCommitDate("2026-12-30T22:54:14-06:00")
             ]
         })
     });
 }
-//#endregion
-//#region src/components/Layout.tsx
+// src/components/Layout.tsx
 function Layout() {
     return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
         id: "Layout",
@@ -72401,7 +72897,10 @@
             sx: {
                 ml: { md: "224px" },
                 minWidth: 0,
-                pt: "env(safe-area-inset-top)",
+                pt: {
+                    xs: "calc(60px + env(safe-area-inset-top))",
+                    md: "env(safe-area-inset-top)"
+                },
                 pb: {
                     xs: "calc(88px + env(safe-area-inset-bottom))",
                     md: 5
@@ -72411,8 +72910,7 @@
         })]
     });
 }
-//#endregion
-//#region src/pages/SchedulePage/days.ts
+// src/pages/SchedulePage/days.ts
 var LOWERCASE_DAYS = [
     "sunday",
     "monday",
@@ -72422,14 +72920,12 @@
     "friday",
     "saturday"
 ];
-//#endregion
-//#region src/pages/SchedulePage/scheduleValidation.ts
+// src/pages/SchedulePage/scheduleValidation.ts
 function isPowerScheduleDurationValid(powerOn, powerOff) {
     const timeFormat = /^([01]\d|2[0-3]):[0-5]\d$/;
     return timeFormat.test(powerOn) && timeFormat.test(powerOff) && powerOn !== powerOff;
 }
-//#endregion
-//#region src/pages/SchedulePage/scheduleStore.tsx
+// src/pages/SchedulePage/scheduleStore.tsx
 var DEFAULT_DAYS_SELECTED = {
     sunday: false,
     monday: false,
@@ -72524,8 +73020,7 @@
         });
     }
 }));
-//#endregion
-//#region src/pages/SchedulePage/AlarmSection/AlarmEnabledSwitch.tsx
+// src/pages/SchedulePage/AlarmSection/AlarmEnabledSwitch.tsx
 function AlarmEnabledSwitch() {
     const { isUpdating } = useAppStore();
     const { selectedSchedule, updateSelectedSchedule } = useScheduleStore();
@@ -72540,8 +73035,7 @@
         label: "Enabled"
     });
 }
-//#endregion
-//#region src/pages/SchedulePage/AlarmSection/AlarmTime.tsx
+// src/pages/SchedulePage/AlarmSection/AlarmTime.tsx
 function AlarmTime() {
     const { isUpdating } = useAppStore();
     const { selectedSchedule, updateSelectedSchedule, validations, setValidations } = useScheduleStore();
@@ -72580,8 +73074,7 @@
         }) } }
     });
 }
-//#endregion
-//#region src/pages/SchedulePage/AlarmSection/AlarmVibrationSlider.tsx
+// src/pages/SchedulePage/AlarmSection/AlarmVibrationSlider.tsx
 function AlarmVibrationSlider() {
     const { isUpdating } = useAppStore();
     const { selectedSchedule, updateSelectedSchedule } = useScheduleStore();
@@ -72633,8 +73126,7 @@
         })]
     });
 }
-//#endregion
-//#region src/pages/SchedulePage/AlarmSection/AlarmDuration.tsx
+// src/pages/SchedulePage/AlarmSection/AlarmDuration.tsx
 var DURATION_LIST = import_lodash.default.range(10, 190, 10);
 function AlarmDuration() {
     const { isUpdating } = useAppStore();
@@ -72658,8 +73150,7 @@
         })
     });
 }
-//#endregion
-//#region src/pages/SchedulePage/AlarmSection/AlarmPattern.tsx
+// src/pages/SchedulePage/AlarmSection/AlarmPattern.tsx
 var PATTERNS = ["rise", "double"];
 function AlarmPattern() {
     const { isUpdating } = useAppStore();
@@ -72683,13 +73174,11 @@
         })
     });
 }
-//#endregion
-//#region src/api/alarm.ts
+// src/api/alarm.ts
 var postAlarm = (alarmJob) => {
-    return axiosInstance.post("/alarm", alarmJob);
+    return getApiClient(getActiveOrigin()).post("/alarm", alarmJob);
 };
-//#endregion
-//#region src/pages/SchedulePage/AlarmSection/AlarmTest.tsx
+// src/pages/SchedulePage/AlarmSection/AlarmTest.tsx
 var TEST_DURATION_SECONDS = 10;
 function AlarmTest() {
     const { side } = useAppStore();
@@ -72739,8 +73228,7 @@
         })]
     });
 }
-//#endregion
-//#region src/pages/SchedulePage/AlarmSection/AlarmAccordion.tsx
+// src/pages/SchedulePage/AlarmSection/AlarmAccordion.tsx
 var ACCORDION_NAME$2 = "alarm";
 var Row = ({ children, sx }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
     sx: {
@@ -72794,8 +73282,7 @@
         })]
     });
 }
-//#endregion
-//#region src/pages/SchedulePage/ApplyToOtherDaysAccordion.tsx
+// src/pages/SchedulePage/ApplyToOtherDaysAccordion.tsx
 var daysOfWeek = [
     "Sunday",
     "Monday",
@@ -72885,8 +73372,7 @@
         })]
     });
 }
-//#endregion
-//#region src/pages/SchedulePage/DayTabs.tsx
+// src/pages/SchedulePage/DayTabs.tsx
 var formatDayLabel$2 = (day) => `${day[0].toUpperCase()}${day.slice(1)}`;
 function DayTabs() {
     const { selectDay, selectedDayIndex } = useScheduleStore();
@@ -72935,8 +73421,7 @@
         })
     });
 }
-//#endregion
-//#region src/pages/SchedulePage/EnabledSwitch.tsx
+// src/pages/SchedulePage/EnabledSwitch.tsx
 function EnabledSwitch() {
     const { isUpdating } = useAppStore();
     const { selectedSchedule, updateSelectedSchedule } = useScheduleStore();
@@ -72951,8 +73436,7 @@
         label: "Enabled"
     });
 }
-//#endregion
-//#region src/pages/SchedulePage/SaveButton.tsx
+// src/pages/SchedulePage/SaveButton.tsx
 function SaveButton({ onSave }) {
     const { isUpdating } = useAppStore();
     const { changesPresent, isValid } = useScheduleStore();
@@ -72965,8 +73449,7 @@
         children: "Save"
     });
 }
-//#endregion
-//#region src/pages/SchedulePage/PowerOffTime.tsx
+// src/pages/SchedulePage/PowerOffTime.tsx
 function PowerOffTime() {
     const { selectedSchedule, updateSelectedSchedule } = useScheduleStore();
     const { isUpdating } = useAppStore();
@@ -73002,8 +73485,7 @@
         }) } }
     });
 }
-//#endregion
-//#region src/pages/SchedulePage/PowerScheduleSection.tsx
+// src/pages/SchedulePage/PowerScheduleSection.tsx
 function PowerScheduleSection({ displayCelsius }) {
     const { isUpdating } = useAppStore();
     const theme = useTheme();
@@ -73099,8 +73581,7 @@
         })]
     });
 }
-//#endregion
-//#region src/pages/SchedulePage/TemperatureAdjustmentsAccordion.tsx
+// src/pages/SchedulePage/TemperatureAdjustmentsAccordion.tsx
 var ACCORDION_NAME = "temperatureAdjustments";
 var TEMPERATURES_LIST = import_lodash.default.range(55, 111);
 function TemperatureAdjustmentsAccordion({ displayCelsius }) {
@@ -73235,8 +73716,7 @@
         })] })]
     });
 }
-//#endregion
-//#region node_modules/@babel/runtime/helpers/esm/objectWithoutPropertiesLoose.js
+// node_modules/@babel/runtime/helpers/esm/objectWithoutPropertiesLoose.js
 function _objectWithoutPropertiesLoose(r, e) {
     if (null == r) return {};
     var t = {};
@@ -73246,8 +73726,7 @@
     }
     return t;
 }
-//#endregion
-//#region node_modules/@mui/x-internals/formatErrorMessage/formatErrorMessage.mjs
+// node_modules/@mui/x-internals/formatErrorMessage/formatErrorMessage.mjs
 /**
 * WARNING: Don't import this directly. It's imported by the code generated by
 * `@mui/internal-babel-plugin-minify-errors`. Make sure to always use string literals in `Error`
@@ -73263,8 +73742,7 @@
     args.forEach((arg) => url.searchParams.append("args[]", arg));
     return `MUI X error #${code}; visit ${url} for the full message.`;
 }
-//#endregion
-//#region node_modules/reselect/dist/reselect.mjs
+// node_modules/reselect/dist/reselect.mjs
 var StrongRef = class {
     constructor(value) {
         this.value = value;
@@ -73558,8 +74036,7 @@
     };
     return memoized;
 }
-//#endregion
-//#region node_modules/@mui/x-internals/store/createSelector.mjs
+// node_modules/@mui/x-internals/store/createSelector.mjs
 var reselectCreateSelector = createSelectorCreator({
     memoize: lruMemoize,
     memoizeOptions: {
@@ -73716,8 +74193,7 @@
 * );
 */
 var createSelectorMemoized = createSelectorMemoizedWithOptions();
-//#endregion
-//#region node_modules/use-sync-external-store/cjs/use-sync-external-store-shim.production.js
+// node_modules/use-sync-external-store/cjs/use-sync-external-store-shim.production.js
 /**
 * @license React
 * use-sync-external-store-shim.production.js
@@ -73776,13 +74252,11 @@
     var shim = "undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement ? useSyncExternalStore$1 : useSyncExternalStore$2;
     exports.useSyncExternalStore = void 0 !== React.useSyncExternalStore ? React.useSyncExternalStore : shim;
 }));
-//#endregion
-//#region node_modules/use-sync-external-store/shim/index.js
+// node_modules/use-sync-external-store/shim/index.js
 var require_shim = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     module.exports = require_use_sync_external_store_shim_production();
 }));
-//#endregion
-//#region node_modules/use-sync-external-store/cjs/use-sync-external-store-shim/with-selector.production.js
+// node_modules/use-sync-external-store/cjs/use-sync-external-store-shim/with-selector.production.js
 /**
 * @license React
 * use-sync-external-store-shim/with-selector.production.js
@@ -73853,16 +74327,13 @@
         return value;
     };
 }));
-//#endregion
-//#region node_modules/use-sync-external-store/shim/with-selector.js
+// node_modules/use-sync-external-store/shim/with-selector.js
 var require_with_selector = /* @__PURE__ */ __commonJSMin(((exports, module) => {
     module.exports = require_with_selector_production();
 }));
-//#endregion
-//#region node_modules/@mui/x-internals/reactMajor/index.mjs
+// node_modules/@mui/x-internals/reactMajor/index.mjs
 var reactMajor_default = parseInt("19.3.0", 10);
-//#endregion
-//#region node_modules/@mui/x-internals/store/useStore.mjs
+// node_modules/@mui/x-internals/store/useStore.mjs
 var import_shim = require_shim();
 var import_with_selector = require_with_selector();
 var useStoreImplementation = reactMajor_default >= 19 ? useStoreR19 : useStoreLegacy;
@@ -73882,8 +74353,7 @@
 function useStoreLegacy(store, selector, a1, a2, a3) {
     return (0, import_with_selector.useSyncExternalStoreWithSelector)(store.subscribe, store.getSnapshot, store.getSnapshot, (state) => selector(state, a1, a2, a3));
 }
-//#endregion
-//#region node_modules/@mui/x-internals/store/useStoreEffect.mjs
+// node_modules/@mui/x-internals/store/useStoreEffect.mjs
 var noop$3 = () => {};
 /**
 * An Effect implementation for the Store. This should be used for side-effects only. To
@@ -73924,8 +74394,7 @@
     instance.subscribe();
     return instance;
 }
-//#endregion
-//#region node_modules/@mui/x-internals/store/Store.mjs
+// node_modules/@mui/x-internals/store/Store.mjs
 var Store = class Store {
     static create(state) {
         return new Store(state);
@@ -73973,8 +74442,7 @@
         return useStore$1(this, selector, a1, a2, a3);
     };
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartAnimation/useChartAnimation.mjs
+// node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartAnimation/useChartAnimation.mjs
 var useChartAnimation = ({ params, store }) => {
     import_react.useEffect(() => {
         store.set("animation", _extends({}, store.state.animation, { skip: params.skipAnimation }));
@@ -74013,12 +74481,10 @@
         skipAnimationRequests: 0
     } };
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartAnimation/useChartAnimation.selectors.mjs
+// node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartAnimation/useChartAnimation.selectors.mjs
 var selectorChartAnimationState = (state) => state.animation;
 var selectorChartSkipAnimation = createSelector(selectorChartAnimationState, (state) => state.skip || state.skipAnimationRequests > 0);
-//#endregion
-//#region node_modules/@mui/x-internals/useEffectAfterFirstRender/useEffectAfterFirstRender.mjs
+// node_modules/@mui/x-internals/useEffectAfterFirstRender/useEffectAfterFirstRender.mjs
 /**
 * Run an effect only after the first render.
 *
@@ -74035,8 +74501,7 @@
         return effect();
     }, deps);
 }
-//#endregion
-//#region node_modules/@mui/x-charts/constants/index.mjs
+// node_modules/@mui/x-charts/constants/index.mjs
 var DEFAULT_X_AXIS_KEY = "DEFAULT_X_AXIS_KEY";
 var DEFAULT_Y_AXIS_KEY = "DEFAULT_Y_AXIS_KEY";
 var DEFAULT_MARGINS = {
@@ -74045,13 +74510,11 @@
     left: 20,
     right: 20
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/useChartCartesianAxisLayout.selectors.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/useChartCartesianAxisLayout.selectors.mjs
 var selectorChartRawXAxis = (state) => state.cartesianAxis?.x;
 var selectorChartRawYAxis = (state) => state.cartesianAxis?.y;
 var selectorChartCartesianAxesGap = (state) => state.cartesianAxis?.axesGap ?? 0;
-//#endregion
-//#region node_modules/@mui/x-charts/internals/domUtils.mjs
+// node_modules/@mui/x-charts/internals/domUtils.mjs
 function isSsr() {
     return typeof window === "undefined";
 }
@@ -74226,14 +74689,12 @@
     }
     return measurementContainer;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/angleConversion.mjs
+// node_modules/@mui/x-charts/internals/angleConversion.mjs
 var deg2rad = (value, defaultRad) => {
     if (value === void 0) return defaultRad;
     return Math.PI * value / 180;
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/getGraphemeCount.mjs
+// node_modules/@mui/x-charts/internals/getGraphemeCount.mjs
 var segmenter$1 = typeof window !== "undefined" && "Intl" in window && "Segmenter" in Intl ? new Intl.Segmenter(void 0, { granularity: "grapheme" }) : null;
 function getGraphemeCountFallback(text) {
     return text.length;
@@ -74246,18 +74707,15 @@
 }
 /** Returns the number of graphemes (basically characters) present in {@link text}. */
 var getGraphemeCount = segmenter$1 ? getGraphemeCountModern : getGraphemeCountFallback;
-//#endregion
-//#region node_modules/d3-array/src/ascending.js
+// node_modules/d3-array/src/ascending.js
 function ascending$1(a, b) {
     return a == null || b == null ? NaN : a < b ? -1 : a > b ? 1 : a >= b ? 0 : NaN;
 }
-//#endregion
-//#region node_modules/d3-array/src/descending.js
+// node_modules/d3-array/src/descending.js
 function descending(a, b) {
     return a == null || b == null ? NaN : b < a ? -1 : b > a ? 1 : b >= a ? 0 : NaN;
 }
-//#endregion
-//#region node_modules/d3-array/src/bisector.js
+// node_modules/d3-array/src/bisector.js
 function bisector(f) {
     let compare1, compare2, delta;
     if (f.length !== 2) {
@@ -74304,19 +74762,16 @@
 function zero$1() {
     return 0;
 }
-//#endregion
-//#region node_modules/d3-array/src/number.js
+// node_modules/d3-array/src/number.js
 function number$3(x) {
     return x === null ? NaN : +x;
 }
-//#endregion
-//#region node_modules/d3-array/src/bisect.js
+// node_modules/d3-array/src/bisect.js
 var ascendingBisect = bisector(ascending$1);
 var bisectRight = ascendingBisect.right;
 ascendingBisect.left;
 bisector(number$3).center;
-//#endregion
-//#region node_modules/internmap/src/index.js
+// node_modules/internmap/src/index.js
 var InternMap = class extends Map {
     constructor(entries, key = keyof$1) {
         super();
@@ -74360,8 +74815,7 @@
 function keyof$1(value) {
     return value !== null && typeof value === "object" ? value.valueOf() : value;
 }
-//#endregion
-//#region node_modules/d3-array/src/ticks.js
+// node_modules/d3-array/src/ticks.js
 var e10 = Math.sqrt(50);
 var e5 = Math.sqrt(10);
 var e2 = Math.sqrt(2);
@@ -74412,16 +74866,14 @@
     const reverse = stop < start, inc = reverse ? tickIncrement(stop, start, count) : tickIncrement(start, stop, count);
     return (reverse ? -1 : 1) * (inc < 0 ? 1 / -inc : inc);
 }
-//#endregion
-//#region node_modules/d3-array/src/range.js
+// node_modules/d3-array/src/range.js
 function range(start, stop, step) {
     start = +start, stop = +stop, step = (n = arguments.length) < 2 ? (stop = start, start = 0, 1) : n < 3 ? 1 : +step;
     var i = -1, n = Math.max(0, Math.ceil((stop - start) / step)) | 0, range = new Array(n);
     while (++i < n) range[i] = start + i * step;
     return range;
 }
-//#endregion
-//#region node_modules/d3-scale/src/init.js
+// node_modules/d3-scale/src/init.js
 function initRange(domain, range) {
     switch (arguments.length) {
         case 0: break;
@@ -74446,8 +74898,7 @@
     }
     return this;
 }
-//#endregion
-//#region node_modules/d3-scale/src/ordinal.js
+// node_modules/d3-scale/src/ordinal.js
 var implicit = Symbol("implicit");
 function ordinal() {
     var index = new InternMap(), domain = [], range = [], unknown = implicit;
@@ -74480,8 +74931,7 @@
     initRange.apply(scale, arguments);
     return scale;
 }
-//#endregion
-//#region node_modules/d3-scale/src/band.js
+// node_modules/d3-scale/src/band.js
 function band() {
     var scale = ordinal().unknown(void 0), domain = scale.domain, ordinalRange = scale.range, r0 = 0, r1 = 1, step, bandwidth, round = false, paddingInner = 0, paddingOuter = 0, align = .5;
     delete scale.unknown;
@@ -74532,8 +74982,7 @@
     };
     return initRange.apply(rescale(), arguments);
 }
-//#endregion
-//#region node_modules/d3-color/src/define.js
+// node_modules/d3-color/src/define.js
 function define_default(constructor, factory, prototype) {
     constructor.prototype = factory.prototype = prototype;
     prototype.constructor = constructor;
@@ -74543,8 +74992,7 @@
     for (var key in definition) prototype[key] = definition[key];
     return prototype;
 }
-//#endregion
-//#region node_modules/d3-color/src/color.js
+// node_modules/d3-color/src/color.js
 function Color() {}
 var darker = .7;
 var brighter = 1 / darker;
@@ -74870,11 +75318,9 @@
 function hsl2rgb(h, m1, m2) {
     return (h < 60 ? m1 + (m2 - m1) * h / 60 : h < 180 ? m2 : h < 240 ? m1 + (m2 - m1) * (240 - h) / 60 : m1) * 255;
 }
-//#endregion
-//#region node_modules/d3-interpolate/src/constant.js
+// node_modules/d3-interpolate/src/constant.js
 var constant_default$2 = (x) => () => x;
-//#endregion
-//#region node_modules/d3-interpolate/src/color.js
+// node_modules/d3-interpolate/src/color.js
 function linear$1(a, d) {
     return function(t) {
         return a + t * d;
@@ -74894,8 +75340,7 @@
     var d = b - a;
     return d ? linear$1(a, d) : constant_default$2(isNaN(a) ? b : a);
 }
-//#endregion
-//#region node_modules/d3-interpolate/src/rgb.js
+// node_modules/d3-interpolate/src/rgb.js
 var rgb_default = (function rgbGamma(y) {
     var color = gamma(y);
     function rgb$1(start, end) {
@@ -74911,8 +75356,7 @@
     rgb$1.gamma = rgbGamma;
     return rgb$1;
 })(1);
-//#endregion
-//#region node_modules/d3-interpolate/src/numberArray.js
+// node_modules/d3-interpolate/src/numberArray.js
 function numberArray_default(a, b) {
     if (!b) b = [];
     var n = a ? Math.min(b.length, a.length) : 0, c = b.slice(), i;
@@ -74924,8 +75368,7 @@
 function isNumberArray(x) {
     return ArrayBuffer.isView(x) && !(x instanceof DataView);
 }
-//#endregion
-//#region node_modules/d3-interpolate/src/array.js
+// node_modules/d3-interpolate/src/array.js
 function genericArray(a, b) {
     var nb = b ? b.length : 0, na = a ? Math.min(nb, a.length) : 0, x = new Array(na), c = new Array(nb), i = 0;
     for (; i < na; ++i) x[i] = value_default(a[i], b[i]);
@@ -74935,23 +75378,20 @@
         return c;
     };
 }
-//#endregion
-//#region node_modules/d3-interpolate/src/date.js
+// node_modules/d3-interpolate/src/date.js
 function date_default(a, b) {
     var d = /* @__PURE__ */ new Date();
     return a = +a, b = +b, function(t) {
         return d.setTime(a * (1 - t) + b * t), d;
     };
 }
-//#endregion
-//#region node_modules/d3-interpolate/src/number.js
+// node_modules/d3-interpolate/src/number.js
 function number_default(a, b) {
     return a = +a, b = +b, function(t) {
         return a * (1 - t) + b * t;
     };
 }
-//#endregion
-//#region node_modules/d3-interpolate/src/object.js
+// node_modules/d3-interpolate/src/object.js
 function object_default(a, b) {
     var i = {}, c = {}, k;
     if (a === null || typeof a !== "object") a = {};
@@ -74963,8 +75403,7 @@
         return c;
     };
 }
-//#endregion
-//#region node_modules/d3-interpolate/src/string.js
+// node_modules/d3-interpolate/src/string.js
 var reA = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g;
 var reB = new RegExp(reA.source, "g");
 function zero(b) {
@@ -75008,21 +75447,18 @@
         return s.join("");
     });
 }
-//#endregion
-//#region node_modules/d3-interpolate/src/value.js
+// node_modules/d3-interpolate/src/value.js
 function value_default(a, b) {
     var t = typeof b, c;
     return b == null || t === "boolean" ? constant_default$2(b) : (t === "number" ? number_default : t === "string" ? (c = color(b)) ? (b = c, rgb_default) : string_default : b instanceof color ? rgb_default : b instanceof Date ? date_default : isNumberArray(b) ? numberArray_default : Array.isArray(b) ? genericArray : typeof b.valueOf !== "function" && typeof b.toString !== "function" || isNaN(b) ? object_default : number_default)(a, b);
 }
-//#endregion
-//#region node_modules/d3-interpolate/src/round.js
+// node_modules/d3-interpolate/src/round.js
 function round_default(a, b) {
     return a = +a, b = +b, function(t) {
         return Math.round(a * (1 - t) + b * t);
     };
 }
-//#endregion
-//#region node_modules/d3-interpolate/src/transform/decompose.js
+// node_modules/d3-interpolate/src/transform/decompose.js
 var degrees = 180 / Math.PI;
 var identity$2 = {
     translateX: 0,
@@ -75047,8 +75483,7 @@
         scaleY
     };
 }
-//#endregion
-//#region node_modules/d3-interpolate/src/transform/parse.js
+// node_modules/d3-interpolate/src/transform/parse.js
 var svgNode;
 function parseCss(value) {
     const m = new (typeof DOMMatrix === "function" ? DOMMatrix : WebKitCSSMatrix)(value + "");
@@ -75062,8 +75497,7 @@
     value = value.matrix;
     return decompose_default(value.a, value.b, value.c, value.d, value.e, value.f);
 }
-//#endregion
-//#region node_modules/d3-interpolate/src/transform/index.js
+// node_modules/d3-interpolate/src/transform/index.js
 function interpolateTransform(parse, pxComma, pxParen, degParen) {
     function pop(s) {
         return s.length ? s.pop() + " " : "";
@@ -75126,20 +75560,17 @@
 }
 var interpolateTransformCss = interpolateTransform(parseCss, "px, ", "px)", "deg)");
 var interpolateTransformSvg = interpolateTransform(parseSvg, ", ", ")", ")");
-//#endregion
-//#region node_modules/d3-scale/src/constant.js
+// node_modules/d3-scale/src/constant.js
 function constants(x) {
     return function() {
         return x;
     };
 }
-//#endregion
-//#region node_modules/d3-scale/src/number.js
+// node_modules/d3-scale/src/number.js
 function number$2(x) {
     return +x;
 }
-//#endregion
-//#region node_modules/d3-scale/src/continuous.js
+// node_modules/d3-scale/src/continuous.js
 var unit = [0, 1];
 function identity$1(x) {
     return x;
@@ -75223,8 +75654,7 @@
 function continuous() {
     return transformer$1()(identity$1, identity$1);
 }
-//#endregion
-//#region node_modules/d3-format/src/formatDecimal.js
+// node_modules/d3-format/src/formatDecimal.js
 function formatDecimal_default(x) {
     return Math.abs(x = Math.round(x)) >= 1e21 ? x.toLocaleString("en").replace(/,/g, "") : x.toString(10);
 }
@@ -75233,13 +75663,11 @@
     var i = (x = p ? x.toExponential(p - 1) : x.toExponential()).indexOf("e"), coefficient = x.slice(0, i);
     return [coefficient.length > 1 ? coefficient[0] + coefficient.slice(2) : coefficient, +x.slice(i + 1)];
 }
-//#endregion
-//#region node_modules/d3-format/src/exponent.js
+// node_modules/d3-format/src/exponent.js
 function exponent_default(x) {
     return x = formatDecimalParts(Math.abs(x)), x ? x[1] : NaN;
 }
-//#endregion
-//#region node_modules/d3-format/src/formatGroup.js
+// node_modules/d3-format/src/formatGroup.js
 function formatGroup_default(grouping, thousands) {
     return function(value, width) {
         var i = value.length, t = [], j = 0, g = grouping[0], length = 0;
@@ -75252,8 +75680,7 @@
         return t.reverse().join(thousands);
     };
 }
-//#endregion
-//#region node_modules/d3-format/src/formatNumerals.js
+// node_modules/d3-format/src/formatNumerals.js
 function formatNumerals_default(numerals) {
     return function(value) {
         return value.replace(/[0-9]/g, function(i) {
@@ -75261,8 +75688,7 @@
         });
     };
 }
-//#endregion
-//#region node_modules/d3-format/src/formatSpecifier.js
+// node_modules/d3-format/src/formatSpecifier.js
 var re = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
 function formatSpecifier(specifier) {
     if (!(match = re.exec(specifier))) throw new Error("invalid format: " + specifier);
@@ -75296,8 +75722,7 @@
 FormatSpecifier.prototype.toString = function() {
     return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (this.width === void 0 ? "" : Math.max(1, this.width | 0)) + (this.comma ? "," : "") + (this.precision === void 0 ? "" : "." + Math.max(0, this.precision | 0)) + (this.trim ? "~" : "") + this.type;
 };
-//#endregion
-//#region node_modules/d3-format/src/formatTrim.js
+// node_modules/d3-format/src/formatTrim.js
 function formatTrim_default(s) {
     out: for (var n = s.length, i = 1, i0 = -1, i1; i < n; ++i) switch (s[i]) {
         case ".":
@@ -75313,8 +75738,7 @@
     }
     return i0 > 0 ? s.slice(0, i0) + s.slice(i1 + 1) : s;
 }
-//#endregion
-//#region node_modules/d3-format/src/formatPrefixAuto.js
+// node_modules/d3-format/src/formatPrefixAuto.js
 var prefixExponent;
 function formatPrefixAuto_default(x, p) {
     var d = formatDecimalParts(x, p);
@@ -75322,16 +75746,14 @@
     var coefficient = d[0], exponent = d[1], i = exponent - (prefixExponent = Math.max(-8, Math.min(8, Math.floor(exponent / 3))) * 3) + 1, n = coefficient.length;
     return i === n ? coefficient : i > n ? coefficient + new Array(i - n + 1).join("0") : i > 0 ? coefficient.slice(0, i) + "." + coefficient.slice(i) : "0." + new Array(1 - i).join("0") + formatDecimalParts(x, Math.max(0, p + i - 1))[0];
 }
-//#endregion
-//#region node_modules/d3-format/src/formatRounded.js
+// node_modules/d3-format/src/formatRounded.js
 function formatRounded_default(x, p) {
     var d = formatDecimalParts(x, p);
     if (!d) return x + "";
     var coefficient = d[0], exponent = d[1];
     return exponent < 0 ? "0." + new Array(-exponent).join("0") + coefficient : coefficient.length > exponent + 1 ? coefficient.slice(0, exponent + 1) + "." + coefficient.slice(exponent + 1) : coefficient + new Array(exponent - coefficient.length + 2).join("0");
 }
-//#endregion
-//#region node_modules/d3-format/src/formatTypes.js
+// node_modules/d3-format/src/formatTypes.js
 var formatTypes_default = {
     "%": (x, p) => (x * 100).toFixed(p),
     "b": (x) => Math.round(x).toString(2),
@@ -75347,13 +75769,11 @@
     "X": (x) => Math.round(x).toString(16).toUpperCase(),
     "x": (x) => Math.round(x).toString(16)
 };
-//#endregion
-//#region node_modules/d3-format/src/identity.js
+// node_modules/d3-format/src/identity.js
 function identity_default$2(x) {
     return x;
 }
-//#endregion
-//#region node_modules/d3-format/src/locale.js
+// node_modules/d3-format/src/locale.js
 var map = Array.prototype.map;
 var prefixes = [
     "y",
@@ -75440,8 +75860,7 @@
         formatPrefix
     };
 }
-//#endregion
-//#region node_modules/d3-format/src/defaultLocale.js
+// node_modules/d3-format/src/defaultLocale.js
 var locale$1;
 var format;
 var formatPrefix;
@@ -75456,24 +75875,20 @@
     formatPrefix = locale$1.formatPrefix;
     return locale$1;
 }
-//#endregion
-//#region node_modules/d3-format/src/precisionFixed.js
+// node_modules/d3-format/src/precisionFixed.js
 function precisionFixed_default(step) {
     return Math.max(0, -exponent_default(Math.abs(step)));
 }
-//#endregion
-//#region node_modules/d3-format/src/precisionPrefix.js
+// node_modules/d3-format/src/precisionPrefix.js
 function precisionPrefix_default(step, value) {
     return Math.max(0, Math.max(-8, Math.min(8, Math.floor(exponent_default(value) / 3))) * 3 - exponent_default(Math.abs(step)));
 }
-//#endregion
-//#region node_modules/d3-format/src/precisionRound.js
+// node_modules/d3-format/src/precisionRound.js
 function precisionRound_default(step, max) {
     step = Math.abs(step), max = Math.abs(max) - step;
     return Math.max(0, exponent_default(max) - exponent_default(step)) + 1;
 }
-//#endregion
-//#region node_modules/d3-scale/src/tickFormat.js
+// node_modules/d3-scale/src/tickFormat.js
 function tickFormat(start, stop, count, specifier) {
     var step = tickStep(start, stop, count), precision;
     specifier = formatSpecifier(specifier == null ? ",f" : specifier);
@@ -75494,8 +75909,7 @@
     }
     return format(specifier);
 }
-//#endregion
-//#region node_modules/d3-scale/src/linear.js
+// node_modules/d3-scale/src/linear.js
 function linearish(scale) {
     var domain = scale.domain;
     scale.ticks = function(count) {
@@ -75547,8 +75961,7 @@
     initRange.apply(scale, arguments);
     return linearish(scale);
 }
-//#endregion
-//#region node_modules/d3-scale/src/nice.js
+// node_modules/d3-scale/src/nice.js
 function nice(domain, interval) {
     domain = domain.slice();
     var i0 = 0, i1 = domain.length - 1, x0 = domain[i0], x1 = domain[i1], t;
@@ -75560,8 +75973,7 @@
     domain[i1] = interval.ceil(x1);
     return domain;
 }
-//#endregion
-//#region node_modules/d3-scale/src/log.js
+// node_modules/d3-scale/src/log.js
 function transformLog(x) {
     return Math.log(x);
 }
@@ -75665,8 +76077,7 @@
     initRange.apply(scale, arguments);
     return scale;
 }
-//#endregion
-//#region node_modules/d3-scale/src/symlog.js
+// node_modules/d3-scale/src/symlog.js
 function transformSymlog(c) {
     return function(x) {
         return Math.sign(x) * Math.log1p(Math.abs(x / c));
@@ -75691,8 +76102,7 @@
     };
     return initRange.apply(scale, arguments);
 }
-//#endregion
-//#region node_modules/d3-scale/src/pow.js
+// node_modules/d3-scale/src/pow.js
 function transformPow(exponent) {
     return function(x) {
         return x < 0 ? -Math.pow(-x, exponent) : Math.pow(x, exponent);
@@ -75725,8 +76135,7 @@
 function sqrt$2() {
     return pow.apply(null, arguments).exponent(.5);
 }
-//#endregion
-//#region node_modules/d3-scale/src/threshold.js
+// node_modules/d3-scale/src/threshold.js
 function threshold() {
     var domain = [.5], range = [0, 1], unknown, n = 1;
     function scale(x) {
@@ -75750,8 +76159,7 @@
     };
     return initRange.apply(scale, arguments);
 }
-//#endregion
-//#region node_modules/d3-time/src/interval.js
+// node_modules/d3-time/src/interval.js
 var t0 = /* @__PURE__ */ new Date();
 var t1 = /* @__PURE__ */ new Date();
 function timeInterval(floori, offseti, count, field) {
@@ -75805,8 +76213,7 @@
     }
     return interval;
 }
-//#endregion
-//#region node_modules/d3-time/src/millisecond.js
+// node_modules/d3-time/src/millisecond.js
 var millisecond = timeInterval(() => {}, (date, step) => {
     date.setTime(+date + step);
 }, (start, end) => {
@@ -75825,8 +76232,7 @@
     });
 };
 millisecond.range;
-//#endregion
-//#region node_modules/d3-time/src/duration.js
+// node_modules/d3-time/src/duration.js
 var durationSecond = 1e3;
 var durationMinute = durationSecond * 60;
 var durationHour = durationMinute * 60;
@@ -75834,8 +76240,7 @@
 var durationWeek = durationDay * 7;
 var durationMonth = durationDay * 30;
 var durationYear = durationDay * 365;
-//#endregion
-//#region node_modules/d3-time/src/second.js
+// node_modules/d3-time/src/second.js
 var second = timeInterval((date) => {
     date.setTime(date - date.getMilliseconds());
 }, (date, step) => {
@@ -75846,8 +76251,7 @@
     return date.getUTCSeconds();
 });
 second.range;
-//#endregion
-//#region node_modules/d3-time/src/minute.js
+// node_modules/d3-time/src/minute.js
 var timeMinute = timeInterval((date) => {
     date.setTime(date - date.getMilliseconds() - date.getSeconds() * durationSecond);
 }, (date, step) => {
@@ -75868,8 +76272,7 @@
     return date.getUTCMinutes();
 });
 utcMinute.range;
-//#endregion
-//#region node_modules/d3-time/src/hour.js
+// node_modules/d3-time/src/hour.js
 var timeHour = timeInterval((date) => {
     date.setTime(date - date.getMilliseconds() - date.getSeconds() * durationSecond - date.getMinutes() * durationMinute);
 }, (date, step) => {
@@ -75890,8 +76293,7 @@
     return date.getUTCHours();
 });
 utcHour.range;
-//#endregion
-//#region node_modules/d3-time/src/day.js
+// node_modules/d3-time/src/day.js
 var timeDay = timeInterval((date) => date.setHours(0, 0, 0, 0), (date, step) => date.setDate(date.getDate() + step), (start, end) => (end - start - (end.getTimezoneOffset() - start.getTimezoneOffset()) * durationMinute) / durationDay, (date) => date.getDate() - 1);
 timeDay.range;
 var utcDay = timeInterval((date) => {
@@ -75914,8 +76316,7 @@
     return Math.floor(date / durationDay);
 });
 unixDay.range;
-//#endregion
-//#region node_modules/d3-time/src/week.js
+// node_modules/d3-time/src/week.js
 function timeWeekday(i) {
     return timeInterval((date) => {
         date.setDate(date.getDate() - (date.getDay() + 7 - i) % 7);
@@ -75964,8 +76365,7 @@
 utcThursday.range;
 utcFriday.range;
 utcSaturday.range;
-//#endregion
-//#region node_modules/d3-time/src/month.js
+// node_modules/d3-time/src/month.js
 var timeMonth = timeInterval((date) => {
     date.setDate(1);
     date.setHours(0, 0, 0, 0);
@@ -75988,8 +76388,7 @@
     return date.getUTCMonth();
 });
 utcMonth.range;
-//#endregion
-//#region node_modules/d3-time/src/year.js
+// node_modules/d3-time/src/year.js
 var timeYear = timeInterval((date) => {
     date.setMonth(0, 1);
     date.setHours(0, 0, 0, 0);
@@ -76030,8 +76429,7 @@
     });
 };
 utcYear.range;
-//#endregion
-//#region node_modules/d3-time/src/ticks.js
+// node_modules/d3-time/src/ticks.js
 function ticker(year, month, week, day, hour, minute) {
     const tickIntervals = [
         [
@@ -76144,8 +76542,7 @@
 }
 var [utcTicks, utcTickInterval] = ticker(utcYear, utcMonth, utcSunday, unixDay, utcHour, utcMinute);
 var [timeTicks, timeTickInterval] = ticker(timeYear, timeMonth, timeSunday, timeDay, timeHour, timeMinute);
-//#endregion
-//#region node_modules/d3-time-format/src/locale.js
+// node_modules/d3-time-format/src/locale.js
 function localDate(d) {
     if (0 <= d.y && d.y < 100) {
         var date = new Date(-1, d.m, d.d, d.H, d.M, d.S, d.L);
@@ -76693,8 +77090,7 @@
 function formatUnixTimestampSeconds(d) {
     return Math.floor(+d / 1e3);
 }
-//#endregion
-//#region node_modules/d3-time-format/src/defaultLocale.js
+// node_modules/d3-time-format/src/defaultLocale.js
 var locale;
 var timeFormat;
 var utcFormat;
@@ -76758,8 +77154,7 @@
     locale.utcParse;
     return locale;
 }
-//#endregion
-//#region node_modules/d3-scale/src/time.js
+// node_modules/d3-scale/src/time.js
 function date(t) {
     return new Date(t);
 }
@@ -76798,13 +77193,11 @@
 function time() {
     return initRange.apply(calendar(timeTicks, timeTickInterval, timeYear, timeMonth, timeSunday, timeDay, timeHour, timeMinute, second, timeFormat).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments);
 }
-//#endregion
-//#region node_modules/d3-scale/src/utcTime.js
+// node_modules/d3-scale/src/utcTime.js
 function utcTime() {
     return initRange.apply(calendar(utcTicks, utcTickInterval, utcYear, utcMonth, utcSunday, utcDay, utcHour, utcMinute, second, utcFormat).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments);
 }
-//#endregion
-//#region node_modules/d3-scale/src/sequential.js
+// node_modules/d3-scale/src/sequential.js
 function transformer() {
     var x0 = 0, x1 = 1, t0, t1, k10, transform, interpolator = identity$1, clamp = false, unknown;
     function scale(x) {
@@ -76862,8 +77255,7 @@
 function sequentialSqrt() {
     return sequentialPow.apply(null, arguments).exponent(.5);
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/scales/scaleBand.mjs
+// node_modules/@mui/x-charts/internals/scales/scaleBand.mjs
 function keyof(value) {
     if (Array.isArray(value)) return JSON.stringify(value);
     if (typeof value === "object" && value !== null) return value.valueOf();
@@ -77006,8 +77398,7 @@
     } else if (arg0) scale.range(arg0);
     return scale;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/scales/scalePoint.mjs
+// node_modules/@mui/x-charts/internals/scales/scalePoint.mjs
 /**
 * Constructs a new point scale with the specified range, no padding, no rounding and center alignment.
 * The domain defaults to the empty domain.
@@ -77042,8 +77433,7 @@
     };
     return scale;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/scales/scaleSymlog.mjs
+// node_modules/@mui/x-charts/internals/scales/scaleSymlog.mjs
 /**
 * Constructs a new continuous scale with the specified range, the constant 1, the default interpolator and clamping disabled.
 * The domain defaults to [0, 1].
@@ -77142,8 +77532,7 @@
         positiveScale: log([Math.max(domain[0], constant), domain[1]], scale.range())
     };
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/getScale.mjs
+// node_modules/@mui/x-charts/internals/getScale.mjs
 function getScale(scaleType, domain, range) {
     switch (scaleType) {
         case "log": return log(domain, range);
@@ -77155,8 +77544,7 @@
         default: return linear(domain, range);
     }
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/computeAxisAutoSize.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/computeAxisAutoSize.mjs
 /**
 * Checks if an axis has groups defined.
 */
@@ -77375,8 +77763,7 @@
     totalSize += 4;
     return { size: Math.max(Math.ceil(totalSize), 20) };
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartSeries/processSeries.mjs
+// node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartSeries/processSeries.mjs
 /**
 * This method groups series by type and adds defaultized values such as the ids and colors.
 * It does NOT apply the series processors - that happens in a selector.
@@ -77445,8 +77832,7 @@
     if (!processingDetected) return {};
     return seriesLayout;
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartSeriesConfig/utils/serializeIdentifier.mjs
+// node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartSeriesConfig/utils/serializeIdentifier.mjs
 /**
 * Serializes a series item identifier into a unique string using the appropriate serializer
 * from the provided series configuration.
@@ -77461,8 +77847,7 @@
     if (!serializer) throw new Error(formatErrorMessage$1(43, identifier.type));
     return serializer(identifier);
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartSeriesConfig/utils/cleanIdentifier.mjs
+// node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartSeriesConfig/utils/cleanIdentifier.mjs
 /**
 * Cleans a series item identifier by extracting only the relevant properties
 * using the appropriate cleaner from the provided series configuration.
@@ -77477,8 +77862,7 @@
     if (!cleaner) throw new Error(formatErrorMessage$1(42, identifier.type));
     return cleaner(identifier);
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartSeriesConfig/useChartSeriesConfig.mjs
+// node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartSeriesConfig/useChartSeriesConfig.mjs
 var useChartSeriesConfig = ({ store }) => {
     return { instance: {
         serializeIdentifier: useEventCallback((identifier) => serializeIdentifier(store.state.seriesConfig.config, identifier)),
@@ -77492,12 +77876,10 @@
 useChartSeriesConfig.getInitialState = ({ seriesConfig }) => {
     return { seriesConfig: { config: seriesConfig } };
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartSeriesConfig/useChartSeriesConfig.selectors.mjs
+// node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartSeriesConfig/useChartSeriesConfig.selectors.mjs
 var selectorChartSeriesConfigState = (state) => state.seriesConfig;
 var selectorChartSeriesConfig = createSelector(selectorChartSeriesConfigState, (seriesConfigState) => seriesConfigState.config);
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartVisibilityManager/useChartVisibilityManager.selectors.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartVisibilityManager/useChartVisibilityManager.selectors.mjs
 /**
 * Selector to get the visibility manager state.
 */
@@ -77517,8 +77899,7 @@
 * Selector that returns a function which returns whether an item is visible.
 */
 var selectorIsItemVisibleGetter = createSelectorMemoized(selectorVisibilityMap, selectorChartSeriesConfig, selectorIsItemVisibleFn);
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartVisibilityManager/visibilityParamToMap.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartVisibilityManager/visibilityParamToMap.mjs
 var visibilityParamToMap = (hiddenItems, seriesConfig) => {
     const visibilityMap = /* @__PURE__ */ new Map();
     if (hiddenItems) hiddenItems.forEach((identifier) => {
@@ -77527,8 +77908,7 @@
     });
     return visibilityMap;
 };
-//#endregion
-//#region node_modules/@mui/x-charts/colorPalettes/categorical/rainbowSurge.mjs
+// node_modules/@mui/x-charts/colorPalettes/categorical/rainbowSurge.mjs
 var rainbowSurgePaletteLight = [
     "#4254FB",
     "#FFB422",
@@ -77548,8 +77928,7 @@
     "#FF8C39"
 ];
 var rainbowSurgePalette = (mode) => mode === "dark" ? rainbowSurgePaletteDark : rainbowSurgePaletteLight;
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartSeries/useChartSeries.mjs
+// node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartSeries/useChartSeries.mjs
 function createIdentifierWithType(state) {
     function identifierWithType(identifier) {
         if (identifier.type !== void 0) return identifier;
@@ -77608,8 +77987,7 @@
         dataset
     } };
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartVisibilityManager/useChartVisibilityManager.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartVisibilityManager/useChartVisibilityManager.mjs
 var useChartVisibilityManager = ({ store, params, instance }) => {
     useEffectAfterFirstRender(() => {
         if (params.hiddenItems === void 0) return;
@@ -77665,8 +78043,7 @@
     hiddenItems: true,
     initialHiddenItems: true
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartSeries/useChartSeries.selectors.mjs
+// node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartSeries/useChartSeries.selectors.mjs
 var selectorChartSeriesState = (state) => state.series;
 var selectorChartDefaultizedSeries = createSelector(selectorChartSeriesState, (seriesState) => seriesState.defaultizedSeries);
 /**
@@ -77692,8 +78069,7 @@
         return null;
     };
 });
-//#endregion
-//#region node_modules/@mui/x-charts/models/axis.mjs
+// node_modules/@mui/x-charts/models/axis.mjs
 /**
 * Use this type instead of `AxisScaleConfig` when the values
 * shouldn't be provided by the user.
@@ -77734,8 +78110,7 @@
 /**
 * The y-axis configuration with missing values filled with default values.
 */
-//#endregion
-//#region node_modules/@mui/x-charts/internals/configInit.mjs
+// node_modules/@mui/x-charts/internals/configInit.mjs
 var cartesianInstance;
 var polarInstance;
 var CartesianSeriesTypes = class {
@@ -77770,16 +78145,14 @@
 cartesianSeriesTypes.addType("scatter");
 var polarSeriesTypes = new PolarSeriesTypes();
 polarSeriesTypes.addType("radar");
-//#endregion
-//#region node_modules/@mui/x-charts/internals/isCartesian.mjs
+// node_modules/@mui/x-charts/internals/isCartesian.mjs
 function isCartesianSeriesType(seriesType) {
     return cartesianSeriesTypes.getTypes().has(seriesType);
 }
 function isCartesianSeries(series) {
     return isCartesianSeriesType(series.type);
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/getAxisExtrema.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/getAxisExtrema.mjs
 var axisExtremumCallback$1 = (chartType, axis, axisDirection, seriesConfig, axisIndex, formattedSeries, getFilters) => {
     const getter = axisDirection === "x" ? seriesConfig[chartType].xExtremumGetter : seriesConfig[chartType].yExtremumGetter;
     const series = formattedSeries[chartType]?.series ?? {};
@@ -77801,8 +78174,7 @@
     if (Number.isNaN(extrema[0]) || Number.isNaN(extrema[1])) return [Infinity, -Infinity];
     return extrema;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/useChartAxisExtrema.selectors.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/useChartAxisExtrema.selectors.mjs
 var EMPTY_EXTREMA = {};
 /**
 * Selector that computes extrema for all non-band/point X axes.
@@ -77834,8 +78206,7 @@
     });
     return hasExtrema ? extrema : EMPTY_EXTREMA;
 });
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/getAxisDomainLimit.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/getAxisDomainLimit.mjs
 var getAxisDomainLimit = (axis, axisDirection, axisIndex, formattedSeries) => {
     if (axis.domainLimit !== void 0) return axis.domainLimit;
     if (axisDirection === "x") for (const seriesId of formattedSeries.line?.seriesOrder ?? []) {
@@ -77844,8 +78215,7 @@
     }
     return "nice";
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/ticks.mjs
+// node_modules/@mui/x-charts/internals/ticks.mjs
 function getTickNumber(params, domain, defaultTickNumber) {
     const { tickMaxStep, tickMinStep, tickNumber } = params;
     const maxTicks = tickMinStep === void 0 ? 999 : Math.floor(Math.abs(domain[1] - domain[0]) / tickMinStep);
@@ -77859,8 +78229,7 @@
 function getDefaultTickNumber(dimension) {
     return Math.floor(Math.abs(dimension) / 50);
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/domain.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/domain.mjs
 function niceDomain(scaleType, domain, tickNumber) {
     return getScale(scaleType ?? "linear", domain, [0, 1]).nice(tickNumber).domain();
 }
@@ -77933,8 +78302,7 @@
     });
     return domains;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/useChartAxisDomains.selectors.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/useChartAxisDomains.selectors.mjs
 /**
 * Default tick number used for auto-size domain computation.
 * We use a fixed value instead of deriving it from the drawing area
@@ -77958,8 +78326,7 @@
     const domains = computeAxisDomainsMap(axes, formattedSeries, DEFAULT_TICK_NUMBER, extremaMap, "y");
     return Object.keys(domains).length > 0 ? domains : EMPTY_DOMAINS;
 });
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/useChartAxisAutoSize.selectors.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/useChartAxisAutoSize.selectors.mjs
 var selectorIsHydrated = (state) => state.dimensions.width && state.dimensions.height;
 var selectorDefaultTickLabelStyle = (state) => state.cartesianAxis?.defaultTickLabelStyle;
 var EMPTY_SIZES = {};
@@ -78026,8 +78393,7 @@
     for (const [axisId, result] of Object.entries(results)) sizes[axisId] = result.size;
     return sizes;
 });
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/useChartAxisSize.selectors.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/useChartAxisSize.selectors.mjs
 /**
 * Returns the default fallback height for an X axis when auto-sizing is not available.
 * This function ensures consistent fallback values between axis size calculation and rendering.
@@ -78084,8 +78450,7 @@
         bottom
     };
 });
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartDimensions/useChartDimensions.selectors.mjs
+// node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartDimensions/useChartDimensions.selectors.mjs
 var selectorChartDimensionsState = (state) => state.dimensions;
 var selectorChartMargin = (state) => state.dimensions.margin;
 var selectorChartDrawingArea = createSelectorMemoized(selectorChartDimensionsState, selectorChartMargin, selectorChartAxisSizes, function selectorChartDrawingArea({ width, height }, { top: marginTop, right: marginRight, bottom: marginBottom, left: marginLeft }, { left: axisSizeLeft, right: axisSizeRight, top: axisSizeTop, bottom: axisSizeBottom }) {
@@ -78102,8 +78467,7 @@
 var selectorChartSvgHeight = createSelector(selectorChartDimensionsState, (dimensionsState) => dimensionsState.height);
 var selectorChartPropsWidth = createSelector(selectorChartDimensionsState, (dimensionsState) => dimensionsState.propsWidth);
 var selectorChartPropsHeight = createSelector(selectorChartDimensionsState, (dimensionsState) => dimensionsState.propsHeight);
-//#endregion
-//#region node_modules/@mui/x-charts/internals/defaultizeMargin.mjs
+// node_modules/@mui/x-charts/internals/defaultizeMargin.mjs
 function defaultizeMargin(input, defaultMargin) {
     if (typeof input === "number") return {
         top: input,
@@ -78114,8 +78478,7 @@
     if (defaultMargin) return _extends({}, defaultMargin, input);
     return input;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartDimensions/useChartDimensions.mjs
+// node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartDimensions/useChartDimensions.mjs
 var MAX_COMPUTE_RUN = 10;
 var useChartDimensions = ({ params, store, instance }) => {
     const { chartsLayerContainerRef } = instance;
@@ -78248,8 +78611,7 @@
         propsHeight: height
     } };
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartElementRef/useChartElementRef.mjs
+// node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartElementRef/useChartElementRef.mjs
 var useChartElementRef = () => {
     return { instance: {
         chartsLayerContainerRef: import_react.useRef(null),
@@ -78258,8 +78620,7 @@
     } };
 };
 useChartElementRef.params = {};
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartExperimentalFeature/useChartExperimentalFeature.mjs
+// node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartExperimentalFeature/useChartExperimentalFeature.mjs
 var useChartExperimentalFeatures = ({ params, store }) => {
     useEnhancedEffect(() => {
         store.set("experimentalFeatures", params.experimentalFeatures);
@@ -78270,8 +78631,7 @@
 useChartExperimentalFeatures.getInitialState = ({ experimentalFeatures }) => {
     return { experimentalFeatures };
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartExperimentalFeature/useChartExperimentalFeature.selectors.mjs
+// node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartExperimentalFeature/useChartExperimentalFeature.selectors.mjs
 /**
 * Reads the value of a single experimental feature flag from the store.
 *
@@ -78282,15 +78642,13 @@
 * );
 */
 var selectorChartExperimentalFeaturesState = (state, featureName) => state.experimentalFeatures?.[featureName];
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartId/useChartId.utils.mjs
+// node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartId/useChartId.utils.mjs
 var globalChartDefaultId = 0;
 var createChartDefaultId = () => {
     globalChartDefaultId += 1;
     return `mui-chart-${globalChartDefaultId}`;
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartId/useChartId.mjs
+// node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartId/useChartId.mjs
 var useChartId$1 = ({ params, store }) => {
     import_react.useEffect(() => {
         if (params.id === void 0 || params.id === store.state.id.providedChartId && store.state.id.chartId !== void 0) return;
@@ -78303,8 +78661,7 @@
     chartId: id,
     providedChartId: id
 } });
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartId/useChartId.selectors.mjs
+// node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartId/useChartId.selectors.mjs
 var selectorChartIdState = (state) => state.id;
 /**
 * Get the id attribute of the chart.
@@ -78312,8 +78669,7 @@
 * @returns {string} The id attribute of the chart.
 */
 var selectorChartId = createSelector(selectorChartIdState, (idState) => idState.chartId);
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartSeries/useChartSeriesLayout.selectors.mjs
+// node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartSeries/useChartSeriesLayout.selectors.mjs
 /**
 * Get the processed series after applying series layout.
 * This selector computes the series layout on-demand from the processed series.
@@ -78322,8 +78678,7 @@
 var selectorChartSeriesLayout = createSelectorMemoized(selectorChartSeriesProcessed, selectorChartSeriesConfig, selectorChartDrawingArea, function selectorChartSeriesLayout(processedSeries, seriesConfig, drawingArea) {
     return applySeriesLayout(processedSeries, seriesConfig, drawingArea);
 });
-//#endregion
-//#region node_modules/@mui/x-internal-gestures/formatErrorMessage.mjs
+// node_modules/@mui/x-internal-gestures/formatErrorMessage.mjs
 /**
 * WARNING: Don't import this directly. It's imported by the code generated by
 * `@mui/internal-babel-plugin-minify-errors`. Make sure to always use string literals in `Error`
@@ -78339,8 +78694,7 @@
     args.forEach((arg) => url.searchParams.append("args[]", arg));
     return `MUI X error #${code}; visit ${url} for the full message.`;
 }
-//#endregion
-//#region node_modules/@mui/x-internal-gestures/core/utils/eventList.mjs
+// node_modules/@mui/x-internal-gestures/core/utils/eventList.mjs
 var eventList = {
     abort: true,
     animationcancel: true,
@@ -78449,8 +78803,7 @@
     beforematch: true,
     pointerrawupdate: true
 };
-//#endregion
-//#region node_modules/@mui/x-internal-gestures/core/Gesture.mjs
+// node_modules/@mui/x-internal-gestures/core/Gesture.mjs
 /**
 * Base Gesture module that provides common functionality for all gesture implementations
 */
@@ -78686,8 +79039,7 @@
         this.element.removeEventListener(changeStateEventName, this.handleStateChange);
     }
 };
-//#endregion
-//#region node_modules/@mui/x-internal-gestures/core/ActiveGesturesRegistry.mjs
+// node_modules/@mui/x-internal-gestures/core/ActiveGesturesRegistry.mjs
 /**
 * ActiveGesturesRegistry - Centralized registry for tracking which gestures are active on elements
 *
@@ -78773,8 +79125,7 @@
         this.activeGestures.delete(element);
     }
 };
-//#endregion
-//#region node_modules/@base-ui/utils/platform/shared.mjs
+// node_modules/@base-ui/utils/platform/shared.mjs
 /**
 * Reads `navigator.userAgent` / `navigator.platform` (legacy but universally
 * supported) into a normalized shape. In development, prefers the modern
@@ -78800,8 +79151,7 @@
 var { userAgent, platform, maxTouchPoints } = readRawData();
 var lowerUserAgent = userAgent.toLowerCase();
 var lowerPlatform = platform.toLowerCase();
-//#endregion
-//#region node_modules/@base-ui/utils/platform/os.mjs
+// node_modules/@base-ui/utils/platform/os.mjs
 /** iPhone, iPad (including iPadOS 13+ reporting as macOS), iPod. */
 var ios = /^i(os$|p)/.test(lowerPlatform) || lowerPlatform === "macintel" && maxTouchPoints > 1;
 /** Android phones, tablets, and embedded Android browsers. */
@@ -78813,8 +79163,7 @@
 !android && /^(linux|chrome os)/.test(lowerPlatform);
 /** Any Apple OS (`mac || ios`). */
 var apple = mac || ios;
-//#endregion
-//#region node_modules/@mui/x-internal-gestures/core/KeyboardManager.mjs
+// node_modules/@mui/x-internal-gestures/core/KeyboardManager.mjs
 /**
 * KeyboardManager - Manager for keyboard events in the gesture recognition system
 *
@@ -78887,8 +79236,7 @@
         this.clearKeys();
     }
 };
-//#endregion
-//#region node_modules/@mui/x-internal-gestures/core/PointerManager.mjs
+// node_modules/@mui/x-internal-gestures/core/PointerManager.mjs
 /**
 * PointerManager - Centralized manager for pointer events in the gesture recognition system
 *
@@ -79088,8 +79436,7 @@
         this.gestureHandlers.clear();
     }
 };
-//#endregion
-//#region node_modules/@mui/x-internal-gestures/core/GestureManager.mjs
+// node_modules/@mui/x-internal-gestures/core/GestureManager.mjs
 /**
 * Configuration options for initializing the GestureManager
 */
@@ -79346,8 +79693,7 @@
         this.pointerManager.destroy();
     }
 };
-//#endregion
-//#region node_modules/@mui/x-internal-gestures/core/PointerGesture.mjs
+// node_modules/@mui/x-internal-gestures/core/PointerGesture.mjs
 /**
 * Base configuration options that can be overridden per pointer mode.
 */
@@ -79462,8 +79808,7 @@
         super.destroy();
     }
 };
-//#endregion
-//#region node_modules/@mui/x-internal-gestures/core/utils/calculateCentroid.mjs
+// node_modules/@mui/x-internal-gestures/core/utils/calculateCentroid.mjs
 /**
 * Calculate the centroid (average position) of multiple pointers
 */
@@ -79485,16 +79830,14 @@
         y: sum.y / pointers.length
     };
 }
-//#endregion
-//#region node_modules/@mui/x-internal-gestures/core/utils/createEventName.mjs
+// node_modules/@mui/x-internal-gestures/core/utils/createEventName.mjs
 /**
 * Creates the event name for a specific gesture and phase
 */
 function createEventName(gesture, phase) {
     return `${gesture}${phase === "ongoing" ? "" : phase.charAt(0).toUpperCase() + phase.slice(1)}`;
 }
-//#endregion
-//#region node_modules/@mui/x-internal-gestures/core/utils/getDirection.mjs
+// node_modules/@mui/x-internal-gestures/core/utils/getDirection.mjs
 var MAIN_THRESHOLD = 1e-5;
 var SECONDARY_THRESHOLD = .15;
 /**
@@ -79523,8 +79866,7 @@
     const angle = Math.atan2(deltaY, deltaX) * 180 / Math.PI;
     return angle >= -44.99999 && angle <= -22.49999 || angle >= 22.50001 && angle <= 45.00001 || angle >= 135.00001 && angle <= 157.50001 || angle >= -157.49999 && angle <= -134.99999;
 }
-//#endregion
-//#region node_modules/@mui/x-internal-gestures/core/utils/isDirectionAllowed.mjs
+// node_modules/@mui/x-internal-gestures/core/utils/isDirectionAllowed.mjs
 /**
 * Check if a direction matches one of the allowed directions
 */
@@ -79535,8 +79877,7 @@
     const horizontalAllowed = direction.horizontal === null || allowedDirections.includes(direction.horizontal);
     return verticalAllowed && horizontalAllowed;
 }
-//#endregion
-//#region node_modules/@mui/x-internal-gestures/core/gestures/MoveGesture.mjs
+// node_modules/@mui/x-internal-gestures/core/gestures/MoveGesture.mjs
 /**
 * MoveGesture - Detects when a pointer enters, moves within, and leaves an element
 *
@@ -79706,8 +80047,7 @@
         element.dispatchEvent(domEvent);
     }
 };
-//#endregion
-//#region node_modules/@mui/x-internal-gestures/core/gestures/PanGesture.mjs
+// node_modules/@mui/x-internal-gestures/core/gestures/PanGesture.mjs
 /**
 * PanGesture - Detects panning (dragging) movements
 *
@@ -79977,8 +80317,7 @@
         this.resetState();
     }
 };
-//#endregion
-//#region node_modules/@mui/x-internal-gestures/core/gestures/PressGesture.mjs
+// node_modules/@mui/x-internal-gestures/core/gestures/PressGesture.mjs
 /**
 * PressGesture - Detects press and hold interactions
 *
@@ -80180,8 +80519,7 @@
         this.resetState();
     }
 };
-//#endregion
-//#region node_modules/@mui/x-internal-gestures/core/gestures/TapGesture.mjs
+// node_modules/@mui/x-internal-gestures/core/gestures/TapGesture.mjs
 /**
 * TapGesture - Detects tap (quick touch without movement) gestures
 *
@@ -80382,8 +80720,7 @@
         this.resetState();
     }
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartInteractionListener/useChartInteractionListener.mjs
+// node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartInteractionListener/useChartInteractionListener.mjs
 var preventDefault = (event) => event.preventDefault();
 var useChartInteractionListener = ({ instance }) => {
     const { chartsLayerContainerRef } = instance;
@@ -80474,8 +80811,7 @@
 useChartInteractionListener.getInitialState = () => {
     return {};
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/corePlugins/corePlugins.mjs
+// node_modules/@mui/x-charts/internals/plugins/corePlugins/corePlugins.mjs
 /**
 * Internal plugins that create the tools used by the other plugins.
 * These plugins are used by the Charts components.
@@ -80490,8 +80826,7 @@
     useChartInteractionListener,
     useChartAnimation
 ];
-//#endregion
-//#region node_modules/@mui/x-charts/internals/store/extractPluginParamsFromProps.mjs
+// node_modules/@mui/x-charts/internals/store/extractPluginParamsFromProps.mjs
 var _excluded$72 = ["apiRef"];
 var extractPluginParamsFromProps = (_ref) => {
     let { plugins } = _ref, props = _objectWithoutPropertiesLoose(_ref.props, _excluded$72);
@@ -80509,8 +80844,7 @@
         return acc;
     }, pluginParams);
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/store/useCharts.mjs
+// node_modules/@mui/x-charts/internals/store/useCharts.mjs
 var globalId = 0;
 /**
 * This is the main hook that setups the plugin system for the chart.
@@ -80565,17 +80899,14 @@
     if (inputApiRef) return initializeInputApiRef(inputApiRef);
     return fallbackPublicApiRef;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/context/ChartsProvider/ChartsContext.mjs
+// node_modules/@mui/x-charts/context/ChartsProvider/ChartsContext.mjs
 /**
 * @ignore - internal component.
 */
 var ChartsContext = /*#__PURE__*/ import_react.createContext(null);
-//#endregion
-//#region node_modules/@mui/x-charts/internals/constants.mjs
+// node_modules/@mui/x-charts/internals/constants.mjs
 var DEFAULT_ZOOM_SLIDER_SHOW_TOOLTIP = "hover";
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/defaultizeZoom.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/defaultizeZoom.mjs
 /**
 * Ordinal Y axes (band/point) render with `domain[0]` at the top of the chart
 * (see the `range.reverse()` applied in `selectorChartYScales`), which is the
@@ -80616,8 +80947,7 @@
         axisDirection
     }, defaultZoomOptions, { reverse: reverse ?? false }, zoom, { slider: _extends({}, defaultZoomOptions.slider, { size: zoom.slider?.preview ?? defaultZoomOptions.slider.preview ? 48 : 28 }, zoom.slider) });
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/defaultizeAxis.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/defaultizeAxis.mjs
 function defaultizeXAxis(inAxes, dataset, axesGap) {
     const offsets = {
         top: 0,
@@ -80680,8 +81010,7 @@
         return _extends({}, sharedConfig, { data: axisConfig.valueGetter ? dataset.map((d) => axisConfig.valueGetter(d)) : dataset.map((d) => d[dataKey]) });
     });
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/defaultValueFormatters.mjs
+// node_modules/@mui/x-charts/internals/defaultValueFormatters.mjs
 /**
 * Creates a default formatter function for continuous scales (e.g., linear, sqrt, log).
 * @returns A formatter function for continuous values.
@@ -80697,8 +81026,7 @@
         return `${value}`;
     };
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/colorScale.mjs
+// node_modules/@mui/x-charts/internals/colorScale.mjs
 function getSequentialColorScale(config) {
     if (config.type === "piecewise") return threshold(config.thresholds, config.colors).unknown(config.unknownColor ?? null);
     return sequential([config.min ?? 0, config.max ?? 100], config.color).unknown(config.unknownColor ?? null);
@@ -80710,8 +81038,7 @@
 function getColorScale(config) {
     return config.type === "ordinal" ? getOrdinalColorScale(config) : getSequentialColorScale(config);
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/dateHelpers.mjs
+// node_modules/@mui/x-charts/internals/dateHelpers.mjs
 /**
 * Checks if the provided data array contains Date objects.
 * @param data The data array to check.
@@ -80729,8 +81056,7 @@
     const timeScale = time(data, range);
     return (v, { location }) => location === "tick" ? timeScale.tickFormat(tickNumber)(v) : `${v.toLocaleString()}`;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/getAxisTriggerTooltip.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/getAxisTriggerTooltip.mjs
 var getAxisTriggerTooltip$1 = (axisDirection, seriesConfig, formattedSeries, defaultAxisId) => {
     const tooltipAxesIds = /* @__PURE__ */ new Set();
     Object.keys(seriesConfig).filter(isCartesianSeriesType).forEach((chartType) => {
@@ -80743,16 +81069,14 @@
     });
     return tooltipAxesIds;
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/scaleGuards.mjs
+// node_modules/@mui/x-charts/internals/scaleGuards.mjs
 function isOrdinalScale(scale) {
     return scale.bandwidth !== void 0;
 }
 function isBandScale(scale) {
     return isOrdinalScale(scale) && scale.paddingOuter !== void 0;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/computeAxisValue.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/computeAxisValue.mjs
 function getRange$2(drawingArea, axisDirection, reverse) {
     const range = axisDirection === "x" ? [drawingArea.left, drawingArea.left + drawingArea.width] : [drawingArea.top + drawingArea.height, drawingArea.top];
     return reverse ? [range[1], range[0]] : range;
@@ -80859,13 +81183,11 @@
         axisIds: allAxis.map(({ id }) => id)
     };
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/isDefined.mjs
+// node_modules/@mui/x-charts/internals/isDefined.mjs
 function isDefined(value) {
     return value !== null && value !== void 0;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/createAxisFilterMapper.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/createAxisFilterMapper.mjs
 function createDiscreteScaleGetAxisFilter(axisData, zoomStart, zoomEnd, direction) {
     const maxIndex = axisData?.length ?? 0;
     const minVal = Math.floor(zoomStart * maxIndex / 100);
@@ -80892,16 +81214,14 @@
         return [seriesYAxisId, seriesXAxisId].filter((id) => id !== currentAxisId).map((id) => filters[id ?? ""]).filter(isDefined).every((f) => f(value, dataIndex));
     };
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/createZoomLookup.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/createZoomLookup.mjs
 var createZoomLookup = (axisDirection) => (axes = []) => axes.reduce((acc, v) => {
     const { zoom, id: axisId, reverse, scaleType } = v;
     const defaultizedZoom = defaultizeZoom(zoom, axisId, axisDirection, getEffectiveZoomReverse(axisDirection, scaleType, reverse));
     if (defaultizedZoom) acc[axisId] = defaultizedZoom;
     return acc;
 }, {});
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/getAxisScale.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/getAxisScale.mjs
 var DEFAULT_CATEGORY_GAP_RATIO$1 = .2;
 function getRange$1(drawingArea, axisDirection, axis) {
     const range = axisDirection === "x" ? [drawingArea.left, drawingArea.left + drawingArea.width] : [drawingArea.top + drawingArea.height, drawingArea.top];
@@ -80942,8 +81262,7 @@
     if (isSymlogScaleConfig(axis) && axis.constant != null) scale.constant(axis.constant);
     return scale;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/zoom.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/zoom.mjs
 /**
 * Applies the zoom into the scale range.
 * It changes the screen coordinates that the scale covers.
@@ -80958,8 +81277,7 @@
     const zoomGap = zoomRange[1] - zoomRange[0];
     return [scaleRange[0] - zoomRange[0] * rangeGap / zoomGap, scaleRange[1] + (100 - zoomRange[1]) * rangeGap / zoomGap];
 };
-//#endregion
-//#region node_modules/flatqueue/index.js
+// node_modules/flatqueue/index.js
 /**
 * @typedef {Float64ArrayConstructor | Float32ArrayConstructor |
 *   Uint32ArrayConstructor | Int32ArrayConstructor | Uint16ArrayConstructor |
@@ -81066,8 +81384,7 @@
         if (Array.isArray(this.values)) this.values.length = this.length;
     }
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/Flatbush.mjs
+// node_modules/@mui/x-charts/internals/Flatbush.mjs
 var ARRAY_TYPES = [
     Int8Array,
     Uint8Array,
@@ -81429,8 +81746,7 @@
     i1 = (i1 | i1 << 1) & 1431655765;
     return (i1 << 1 | i0) >>> 0;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/sizeScale.mjs
+// node_modules/@mui/x-charts/internals/sizeScale.mjs
 var isFunctionInterpolator = (config) => {
     return typeof config.size === "function";
 };
@@ -81456,8 +81772,7 @@
 function getSizeScale(config) {
     return config.type === "ordinal" ? getOrdinalSizeScale(config) : getSequentialSizeScale(config);
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartZAxis/useChartZAxis.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartZAxis/useChartZAxis.mjs
 function addDefaultId(axisConfig, defaultId) {
     if (axisConfig.id !== void 0) return axisConfig;
     return _extends({ id: defaultId }, axisConfig);
@@ -81521,12 +81836,10 @@
     dataset: true
 };
 useChartZAxis.getInitialState = (params) => ({ zAxis: getZAxisState(params.zAxis, params.dataset) });
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartZAxis/useChartZAxis.selectors.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartZAxis/useChartZAxis.selectors.mjs
 var selectRootState = (state) => state;
 var selectorChartZAxis = createSelector(selectRootState, (state) => state.zAxis);
-//#endregion
-//#region node_modules/@mui/x-charts/ScatterChart/seriesConfig/getMarkerSize.mjs
+// node_modules/@mui/x-charts/ScatterChart/seriesConfig/getMarkerSize.mjs
 /**
 * Returns the marker size of a scatter item given its data index.
 * @param {number} dataIndex The index of the scatter item.
@@ -81556,8 +81869,7 @@
         return series.markerSize;
     };
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/useChartCartesianAxisRendering.selectors.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/useChartCartesianAxisRendering.selectors.mjs
 var createZoomMap = (zoom) => {
     const zoomItemMap = /* @__PURE__ */ new Map();
     zoom.forEach((zoomItem) => {
@@ -81776,13 +82088,11 @@
     });
     return flatbushMap;
 });
-//#endregion
-//#region node_modules/@mui/x-charts/internals/getAsNumber.mjs
+// node_modules/@mui/x-charts/internals/getAsNumber.mjs
 function getAsNumber(value) {
     return value instanceof Date ? value.getTime() : value;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/findClosestIndex.mjs
+// node_modules/@mui/x-charts/internals/findClosestIndex.mjs
 /**
 * Returns the index of the entry in `axisData` whose numeric value is closest
 * to `valueAsNumber`. Returns -1 if `axisData` is empty.
@@ -81799,8 +82109,7 @@
         return false;
     });
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/getAxisValue.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/getAxisValue.mjs
 /**
 * For a pointer coordinate, this function returns the dataIndex associated.
 * Returns `-1` if no dataIndex matches.
@@ -81830,8 +82139,7 @@
     if (dataIndex === null || dataIndex < 0 || dataIndex >= axisData.length) return null;
     return axisData[dataIndex];
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/getChartPoint.mjs
+// node_modules/@mui/x-charts/internals/getChartPoint.mjs
 /**
 * Transform mouse event position to coordinates relative to the layer container.
 * (0, 0) is the top-left corner of the layer container.
@@ -81858,8 +82166,7 @@
     const transform = new DOMMatrix(style.transform);
     return new DOMPoint(x, y).matrixTransform(transform.inverse());
 }
-//#endregion
-//#region node_modules/@mui/x-internals/fastObjectShallowCompare/fastObjectShallowCompare.mjs
+// node_modules/@mui/x-internals/fastObjectShallowCompare/fastObjectShallowCompare.mjs
 var is = Object.is;
 /**
 * Fast shallow compare for objects.
@@ -81878,8 +82185,7 @@
     for (const _ in b) bLength += 1;
     return aLength === bLength;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartInteraction/useChartInteraction.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartInteraction/useChartInteraction.mjs
 var useChartInteraction = ({ store }) => {
     return { instance: {
         cleanInteraction: useEventCallback(function cleanInteraction() {
@@ -81921,8 +82227,7 @@
     hoveredItem: null
 } });
 useChartInteraction.params = {};
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartInteraction/useChartInteraction.selectors.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartInteraction/useChartInteraction.selectors.mjs
 var selectInteraction = (state) => state.interaction;
 var selectorChartsInteractionIsInitialized = createSelector(selectInteraction, (interaction) => interaction !== void 0);
 var selectorChartsInteractionPointer = createSelector(selectInteraction, (interaction) => interaction?.pointer ?? null);
@@ -81930,8 +82235,7 @@
 var selectorChartsInteractionPointerY = createSelector(selectorChartsInteractionPointer, (pointer) => pointer && pointer.y);
 var selectorChartsLastInteraction = createSelector(selectInteraction, (interaction) => interaction?.lastUpdate);
 var selectorChartsPointerType = createSelector(selectInteraction, (interaction) => interaction?.pointerType ?? null);
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/useChartCartesianInteraction.selectors.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/useChartCartesianInteraction.selectors.mjs
 /**
 * Get interaction indexes
 */
@@ -81969,13 +82273,11 @@
     if (y === null || yAxes.axisIds.length === 0) return null;
     return valueGetter(y, yAxes, yIndex, id);
 });
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartInteraction/checkHasInteractionPlugin.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartInteraction/checkHasInteractionPlugin.mjs
 function checkHasInteractionPlugin(instance) {
     return instance.setPointerCoordinate !== void 0;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/getAxisClickPayload.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/getAxisClickPayload.mjs
 var AXIS_CLICK_SERIES_TYPES = /* @__PURE__ */ new Set([
     "bar",
     "rangeBar",
@@ -82005,8 +82307,7 @@
         seriesValues
     };
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/useDefaultTickLabelStyle.mjs
+// node_modules/@mui/x-charts/internals/useDefaultTickLabelStyle.mjs
 /**
 * The font the axes render their tick labels with.
 * Axis auto-sizing measures outside React, so it cannot read the theme itself and needs this handed
@@ -82029,8 +82330,7 @@
         textTransform
     ]);
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/components/ChartsAccessibilityProxy/focusAccessibilityProxy.mjs
+// node_modules/@mui/x-charts/internals/components/ChartsAccessibilityProxy/focusAccessibilityProxy.mjs
 /**
 * Moves the DOM focus to the chart tab stop.
 * The proxy root is only tabbable while there is no description, otherwise one of the announcer
@@ -82044,8 +82344,7 @@
     target?.focus({ preventScroll: true });
     return target !== null;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/models/seriesType/composition.mjs
+// node_modules/@mui/x-charts/models/seriesType/composition.mjs
 var composableCartesianSeriesTypes = /* @__PURE__ */ new Set([
     "bar",
     "line",
@@ -82053,8 +82352,7 @@
     "rangeBar",
     "ohlc"
 ]);
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartKeyboardNavigation/utils/getNonEmptySeriesArray.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartKeyboardNavigation/utils/getNonEmptySeriesArray.mjs
 function getNonEmptySeriesArray(series, availableSeriesTypes) {
     return Object.keys(series).filter((type) => availableSeriesTypes.has(type)).flatMap((type) => {
         const seriesOfType = series[type];
@@ -82068,8 +82366,7 @@
         }));
     });
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartKeyboardNavigation/utils/findVisibleDataIndex.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartKeyboardNavigation/utils/findVisibleDataIndex.mjs
 /**
 * Walk forward (or backward) from `startIndex` and return the first dataIndex
 * whose data point is visible. Returns `null` if every traversed index is hidden.
@@ -82105,8 +82402,7 @@
     }
     return null;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartKeyboardNavigation/utils/getItemAtAxisPosition.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartKeyboardNavigation/utils/getItemAtAxisPosition.mjs
 /**
 * Resolves the item a click falls on when it hit no item, by looking at the axis under the
 * pointer. Keeps the focused series when there is one, so clicking the empty space above a bar
@@ -82154,8 +82450,7 @@
     };
     return getNonEmptySeriesArray(processedSeries, composableCartesianSeriesTypes)[0] ?? null;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartKeyboardNavigation/utils/getItemAtRotationIndex.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartKeyboardNavigation/utils/getItemAtRotationIndex.mjs
 /** Series drawn against a rotation axis, and navigable with the keyboard. */
 var rotationSeriesTypes = /* @__PURE__ */ new Set(["radar"]);
 /**
@@ -82195,16 +82490,14 @@
     };
     return getNonEmptySeriesArray(processedSeries, rotationSeriesTypes)[0] ?? null;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/isPolar.mjs
+// node_modules/@mui/x-charts/internals/isPolar.mjs
 function isPolarSeriesType(seriesType) {
     return polarSeriesTypes.getTypes().has(seriesType);
 }
 function isPolarSeries(series) {
     return isPolarSeriesType(series.type);
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartPolarAxis/getAxisExtremum.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartPolarAxis/getAxisExtremum.mjs
 var axisExtremumCallback = (acc, chartType, axis, axisDirection, seriesConfig, axisIndex, formattedSeries) => {
     const getter = axisDirection === "rotation" ? seriesConfig[chartType].rotationExtremumGetter : seriesConfig[chartType].radiusExtremumGetter;
     const series = formattedSeries[chartType]?.series ?? {};
@@ -82222,8 +82515,7 @@
     if (Number.isNaN(extremums[0]) || Number.isNaN(extremums[1])) return [Infinity, -Infinity];
     return extremums;
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartPolarAxis/getAxisTriggerTooltip.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartPolarAxis/getAxisTriggerTooltip.mjs
 var getAxisTriggerTooltip = (axisDirection, seriesConfig, formattedSeries, defaultAxisId) => {
     const tooltipAxesIds = /* @__PURE__ */ new Set();
     Object.keys(seriesConfig).filter(isPolarSeriesType).forEach((chartType) => {
@@ -82236,8 +82528,7 @@
     });
     return tooltipAxesIds;
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/getPercentageValue.mjs
+// node_modules/@mui/x-charts/internals/getPercentageValue.mjs
 /**
 * Helper that converts values and percentages into values.
 * @param value The value provided by the developer. Can either be a number or a string with '%' or 'px'.
@@ -82257,11 +82548,9 @@
     }
     throw new Error(formatErrorMessage$1(26, value));
 }
-//#endregion
-//#region node_modules/@mui/x-charts/utils/epsilon.mjs
+// node_modules/@mui/x-charts/utils/epsilon.mjs
 var EPSILON = .001;
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartPolarAxis/computeAxisValue.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartPolarAxis/computeAxisValue.mjs
 function getRange(drawingArea, axisDirection, axis) {
     if (axisDirection === "rotation") {
         const angles = [deg2rad(axis.startAngle, 0), deg2rad(axis.endAngle, 2 * Math.PI)];
@@ -82363,8 +82652,7 @@
         axisIds: allAxis.map(({ id }) => id)
     };
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartPolarAxis/useChartPolarAxis.selectors.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartPolarAxis/useChartPolarAxis.selectors.mjs
 var selectorChartPolarAxisState = (state) => state.polarAxis;
 var selectorChartRawRotationAxis = createSelector(selectorChartPolarAxisState, (axis) => axis?.rotation);
 var selectorChartRawRadiusAxis = createSelector(selectorChartPolarAxisState, (axis) => axis?.radius);
@@ -82392,8 +82680,7 @@
     };
 }
 var selectorChartPolarCenter = createSelectorMemoized(selectorChartDrawingArea, getDrawingAreaCenter);
-//#endregion
-//#region node_modules/@mui/x-internals/isDeepEqual/isDeepEqual.mjs
+// node_modules/@mui/x-internals/isDeepEqual/isDeepEqual.mjs
 /**
 * Based on `fast-deep-equal`
 *
@@ -82469,11 +82756,9 @@
     }
     return a !== a && b !== b;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartPolarAxis/coordinateTransformation.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartPolarAxis/coordinateTransformation.mjs
 var generateSvg2rotation = (center) => (x, y) => Math.atan2(x - center.cx, center.cy - y);
-//#endregion
-//#region node_modules/@mui/x-charts/internals/clampAngle.mjs
+// node_modules/@mui/x-charts/internals/clampAngle.mjs
 /**
 * Clamp angle to [0, 360[.
 */
@@ -82485,8 +82770,7 @@
 function clampAngleRad(angle) {
     return (angle % TWO_PI + TWO_PI) % TWO_PI;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartPolarAxis/getAxisIndex.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartPolarAxis/getAxisIndex.mjs
 /**
 * For a pointer coordinate, this function returns the value and dataIndex associated.
 * Returns `-1` if the coordinate does not match a value.
@@ -82529,8 +82813,7 @@
     if (dataIndex < 0 || dataIndex >= axisData.length) return -1;
     return reverse ? axisData.length - 1 - dataIndex : dataIndex;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartPolarAxis/useChartPolarInteraction.selectors.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartPolarAxis/useChartPolarInteraction.selectors.mjs
 var optionalGetAxisId = (_, id) => id;
 var optionalGetAxisIds = (_, ids) => ids;
 /**
@@ -82618,8 +82901,7 @@
 * Return `true` if the axis tooltip has something to display.
 */
 var selectorChartsInteractionPolarAxisTooltip = createSelector(selectorChartsInteractionTooltipRotationAxes, selectorChartsInteractionTooltipRadiusAxes, (rotationTooltip, radiusTooltip) => rotationTooltip.length > 0 || radiusTooltip.length > 0);
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartKeyboardNavigation/itemActivation.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartKeyboardNavigation/itemActivation.mjs
 function isItemActivationKey(event) {
     return event.key === "Enter" || event.key === " ";
 }
@@ -82647,8 +82929,7 @@
     }
     return bestHandler;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartKeyboardNavigation/useChartKeyboardNavigation.selectors.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartKeyboardNavigation/useChartKeyboardNavigation.selectors.mjs
 var selectKeyboardNavigation = (state) => state.keyboardNavigation;
 /**
 * The chart owns the DOM focus AND the focus should be rendered.
@@ -82691,8 +82972,7 @@
     if (type === void 0 || seriesId === void 0) return null;
     return keyboardState.item;
 });
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartKeyboardNavigation/useChartKeyboardNavigation.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartKeyboardNavigation/useChartKeyboardNavigation.mjs
 /**
 * Identifier cleaners always emit every key their series type uses, leaving the missing ones
 * `undefined`. A line or area path only knows its series, so it produces a `dataIndex`-less
@@ -82931,8 +83211,7 @@
     disableKeyboardNavigation: true,
     focusItemOnClick: true
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/useChartCartesianAxis.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/useChartCartesianAxis.mjs
 /**
 * Narrows an axis item to one the axis actually has a value for.
 * Axes unrelated to the focused series can exist with empty data, so the index must resolve.
@@ -83144,8 +83423,7 @@
     x: params.defaultizedXAxis,
     y: params.defaultizedYAxis
 } }, params.highlightedAxis === void 0 ? {} : { controlledCartesianAxisHighlight: params.highlightedAxis });
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartBrush/useChartBrush.selectors.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartBrush/useChartBrush.selectors.mjs
 var selectorBrush = (state) => state.brush;
 createSelector(selectorBrush, (brush) => brush?.start);
 createSelector(selectorBrush, (brush) => brush?.current);
@@ -83190,8 +83468,7 @@
 });
 var selectorBrushShouldPreventAxisHighlight = createSelector(selectorBrush, selectorIsBrushSelectionActive, (brush, isBrushSelectionActive) => isBrushSelectionActive && brush?.preventHighlight);
 var selectorBrushShouldPreventTooltip = createSelector(selectorBrush, selectorIsBrushSelectionActive, (brush, isBrushSelectionActive) => isBrushSelectionActive && brush?.preventTooltip);
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartBrush/useChartBrush.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartBrush/useChartBrush.mjs
 var useChartBrush = ({ store, instance, params }) => {
     const { chartsLayerContainerRef } = instance;
     const isEnabled = store.use(selectorIsBrushEnabled);
@@ -83283,8 +83560,7 @@
         current: null
     } };
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/useChartCartesianHighlight.selectors.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/useChartCartesianHighlight.selectors.mjs
 /**
 * The return type of the `selectAxisHighlightWithValue`.
 */
@@ -83335,8 +83611,7 @@
 };
 createSelector(selectorChartControlledCartesianAxisHighlight, selectorChartXAxis, selectAxis);
 createSelector(selectorChartControlledCartesianAxisHighlight, selectorChartYAxis, selectAxis);
-//#endregion
-//#region node_modules/@mui/x-charts/internals/getBandSize.mjs
+// node_modules/@mui/x-charts/internals/getBandSize.mjs
 /**
 * Solution of the equations
 * W = barWidth * N + offset * (N-1)
@@ -83357,16 +83632,14 @@
         offset: gapRatio * barWidth
     };
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/invertScale.mjs
+// node_modules/@mui/x-charts/internals/invertScale.mjs
 /**
 * Get the data index for a given value on an ordinal scale.
 */
 function getDataIndexForOrdinalScaleValue(scale, value) {
     return scale.bandwidth() === 0 ? Math.floor((value - Math.min(...scale.range()) + scale.step() / 2) / scale.step()) : Math.floor((value - Math.min(...scale.range())) / scale.step());
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/useChartCartesianAxisPosition.selectors.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/useChartCartesianAxisPosition.selectors.mjs
 function getBandIndex(bandAxis, stackConfig, coordinate) {
     if (!isBandScale(bandAxis.scale)) return -1;
     const dataIndex = getDataIndexForOrdinalScaleValue(bandAxis.scale, coordinate);
@@ -83419,8 +83692,7 @@
         dataIndex: item.dataIndex
     };
 });
-//#endregion
-//#region node_modules/@mui/x-charts/hooks/getValueToPositionMapper.mjs
+// node_modules/@mui/x-charts/hooks/getValueToPositionMapper.mjs
 /**
 * For a given scale return a function that map value to their position.
 * Useful when dealing with specific scale such as band.
@@ -83433,8 +83705,7 @@
     if (domain[0] === domain[1]) return (value) => value === domain[0] ? scale(value) : NaN;
     return (value) => scale(value);
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/useChartCartesianTooltip.selectors.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/useChartCartesianTooltip.selectors.mjs
 var selectorChartControlledCartesianAxisTooltip = (state) => state.controlledCartesianAxisTooltip;
 var EMPTY_ARRAY = [];
 function getKeyboardAxisTooltip(keyboardIndex, axes) {
@@ -83531,8 +83802,7 @@
     }
     return null;
 });
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/sampling.selectors.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/sampling.selectors.mjs
 var EMPTY_PYRAMIDS = {};
 var EMPTY_BUCKET_SIZES = /* @__PURE__ */ new Map();
 /**
@@ -83594,8 +83864,7 @@
     });
     return bucketSizes;
 });
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartTooltip/useChartTooltip.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartTooltip/useChartTooltip.mjs
 var useChartTooltip = ({ store, params, instance }) => {
     params.tooltipItem;
     useEnhancedEffect(() => {
@@ -83635,15 +83904,13 @@
     tooltipItem: true,
     onTooltipItemChange: true
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartTooltip/useChartTooltip.selectors.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartTooltip/useChartTooltip.selectors.mjs
 var selectTooltip = (state) => state.tooltip;
 var selectorChartsTooltipPointerItem = createSelector(selectTooltip, (tooltip) => tooltip?.item ?? null);
 var selectorChartsTooltipPointerItemIsDefined = createSelector(selectorChartsTooltipPointerItem, (item) => item !== null);
 var selectorChartsTooltipItem = createSelector(selectorChartsLastInteraction, selectorChartsTooltipPointerItem, selectorChartsKeyboardItem, (lastInteraction, pointerItem, keyboardItem) => lastInteraction === "keyboard" ? keyboardItem : pointerItem ?? null);
 var selectorChartsTooltipItemIsDefined = createSelector(selectorChartsLastInteraction, selectorChartsTooltipPointerItemIsDefined, selectorChartsHasFocusedItem, (lastInteraction, pointerItemIsDefined, keyboardItemIsDefined) => lastInteraction === "keyboard" ? keyboardItemIsDefined : pointerItemIsDefined);
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartHighlight/useChartHighlight.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartHighlight/useChartHighlight.mjs
 var useChartHighlight = ({ store, params, instance }) => {
     params.highlightedItem;
     useEnhancedEffect(() => {
@@ -83697,8 +83964,7 @@
     highlightedItem: true,
     onHighlightChange: true
 };
-//#endregion
-//#region node_modules/@mui/x-charts/context/ChartsProvider/ChartsProvider.mjs
+// node_modules/@mui/x-charts/context/ChartsProvider/ChartsProvider.mjs
 var defaultPlugins = [
     useChartZAxis,
     useChartTooltip,
@@ -83714,15 +83980,13 @@
         children
     });
 }
-//#endregion
-//#region node_modules/@mui/x-charts/context/ChartsProvider/useChartsContext.mjs
+// node_modules/@mui/x-charts/context/ChartsProvider/useChartsContext.mjs
 var useChartsContext = () => {
     const context = import_react.useContext(ChartsContext);
     if (context == null) throw new Error(formatErrorMessage$1(30));
     return context;
 };
-//#endregion
-//#region node_modules/@mui/x-charts/hooks/useInteractionItemProps.mjs
+// node_modules/@mui/x-charts/hooks/useInteractionItemProps.mjs
 function onPointerDown(event) {
     if ("hasPointerCapture" in event.currentTarget && event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
 }
@@ -83753,15 +84017,13 @@
         onPointerDown
     }), [onPointerEnter, onPointerLeave]);
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/store/useStore.mjs
+// node_modules/@mui/x-charts/internals/store/useStore.mjs
 function useStore() {
     const context = useChartsContext();
     if (!context) throw new Error(formatErrorMessage$1(32));
     return context.store;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartHighlight/highlightStates.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartHighlight/highlightStates.mjs
 function isSeriesHighlighted(scope, item, seriesId) {
     return scope?.highlight === "series" && item?.seriesId === seriesId;
 }
@@ -83786,8 +84048,7 @@
     if (getSeriesHighlightedDataIndex(scope, item, seriesId) === item?.dataIndex) return null;
     return (scope?.fade === "series" || scope?.fade === "global") && item?.seriesId === seriesId ? item.dataIndex : null;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartHighlight/useChartHighlight.selectors.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartHighlight/useChartHighlight.selectors.mjs
 var selectHighlight = (state) => state.highlight;
 var selectorChartsHighlightScopePerSeriesId = createSelectorMemoized(selectorChartSeriesProcessed, (processedSeries) => {
     const map = {};
@@ -83855,8 +84116,7 @@
 createSelector(selectorChartsHighlightScope, selectorChartsHighlightedItem, function selectorChartSeriesHighlightedItem(scope, item, seriesId) {
     return getSeriesHighlightedDataIndex(scope, item, seriesId);
 });
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartHighlight/createIsHighlighted.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartHighlight/createIsHighlighted.mjs
 function alwaysFalse$1() {
     return false;
 }
@@ -83872,8 +84132,7 @@
         return false;
     };
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartHighlight/createIsFaded.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartHighlight/createIsFaded.mjs
 function alwaysFalse() {
     return false;
 }
@@ -83889,8 +84148,7 @@
         return false;
     };
 }
-//#endregion
-//#region node_modules/@mui/x-charts/hooks/useItemHighlightState.mjs
+// node_modules/@mui/x-charts/hooks/useItemHighlightState.mjs
 /**
 * A hook to check the highlighted state of the item.
 * This function already calculates that an item is not faded if it is highlighted.
@@ -83903,8 +84161,7 @@
 function useItemHighlightState(item) {
     return useStore().use(selectorChartsHighlightState, item);
 }
-//#endregion
-//#region node_modules/bezier-easing/src/index.js
+// node_modules/bezier-easing/src/index.js
 /**
 * https://github.com/gre/bezier-easing
 * BezierEasing - use bezier curve for transition easing function
@@ -83955,12 +84212,10 @@
         return Y$1(X2T(x, e, o, w, d), ay, by, cy);
     };
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/animation/animation.mjs
+// node_modules/@mui/x-charts/internals/animation/animation.mjs
 var ANIMATION_TIMING_FUNCTION = "cubic-bezier(0.66, 0, 0.34, 1)";
 var ANIMATION_TIMING_FUNCTION_JS = bezier(.66, 0, .34, 1);
-//#endregion
-//#region node_modules/d3-timer/src/timer.js
+// node_modules/d3-timer/src/timer.js
 var frame = 0;
 var timeout = 0;
 var interval = 0;
@@ -84058,8 +84313,7 @@
         frame = 1, setFrame(wake);
     }
 }
-//#endregion
-//#region node_modules/d3-timer/src/timeout.js
+// node_modules/d3-timer/src/timeout.js
 function timeout_default(callback, delay, time) {
     var t = new Timer();
     delay = delay == null ? 0 : +delay;
@@ -84069,8 +84323,7 @@
     }, delay, time);
     return t;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/animation/Transition.mjs
+// node_modules/@mui/x-charts/internals/animation/Transition.mjs
 /**
 * A resumable transition class inspired by d3-transition.
 * Allows for starting, and stopping and resuming transitions.
@@ -84134,8 +84387,7 @@
         return this;
     }
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/shallowEqual.mjs
+// node_modules/@mui/x-charts/internals/shallowEqual.mjs
 /**
 * Performs equality by iterating through keys on an object and returning false
 * when any key has values which are not strictly equal between the arguments.
@@ -84155,8 +84407,7 @@
     }
     return true;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/animation/useAnimateInternal.mjs
+// node_modules/@mui/x-charts/internals/animation/useAnimateInternal.mjs
 /** Animates a ref. The animation can be skipped by setting {@link skip} to true.
 *
 * If possible, prefer {@link useAnimate}.
@@ -84218,8 +84469,7 @@
         skip
     ]), lastInterpolatedPropsRef.current];
 }
-//#endregion
-//#region node_modules/@mui/x-charts/hooks/animation/useAnimate.mjs
+// node_modules/@mui/x-charts/hooks/animation/useAnimate.mjs
 /**
 * Hook to customize the animation of an element.
 * Animates a ref from `initialProps` to `props`.
@@ -84255,8 +84505,7 @@
     const usedProps = skip ? transformProps(props) : transformProps(lastInterpolatedProps);
     return _extends({}, usedProps, { ref: useForkRef(animateRef, ref) });
 }
-//#endregion
-//#region node_modules/@mui/x-charts/hooks/animation/useAnimateArea.mjs
+// node_modules/@mui/x-charts/hooks/animation/useAnimateArea.mjs
 /** Animates an area of a line chart using a `path` element.
 * The props object also accepts a `ref` which will be merged with the ref returned from this hook. This means you can
 * pass the ref returned by this hook to the `path` element and the `ref` provided as argument will also be called.
@@ -84273,16 +84522,14 @@
         ref: props.ref
     });
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/cleanId.mjs
+// node_modules/@mui/x-charts/internals/cleanId.mjs
 /**
 * Remove spaces to have viable ids
 */
 function cleanId(id) {
     return id.replace(" ", "_");
 }
-//#endregion
-//#region node_modules/@mui/x-charts/hooks/useDrawingArea.mjs
+// node_modules/@mui/x-charts/hooks/useDrawingArea.mjs
 /**
 * Get the drawing area dimensions and coordinates. The drawing area is the area where the chart is rendered.
 *
@@ -84293,8 +84540,7 @@
 function useDrawingArea() {
     return useStore().use(selectorChartDrawingArea);
 }
-//#endregion
-//#region node_modules/@mui/x-charts/hooks/useChartId.mjs
+// node_modules/@mui/x-charts/hooks/useChartId.mjs
 /**
 * Get the unique identifier of the chart.
 * @returns chartId if it exists.
@@ -84302,8 +84548,7 @@
 function useChartId() {
     return useStore().use(selectorChartId);
 }
-//#endregion
-//#region node_modules/@mui/x-charts/hooks/useAxis.mjs
+// node_modules/@mui/x-charts/hooks/useAxis.mjs
 /**
 * Get all the x-axes.
 *
@@ -84478,8 +84723,7 @@
     const { axis: radiusAxis, axisIds: radiusAxisIds } = useStore().use(selectorChartRadiusAxis);
     return radiusAxis[axisId ?? radiusAxisIds[0]];
 }
-//#endregion
-//#region node_modules/@mui/x-charts/hooks/useZAxis.mjs
+// node_modules/@mui/x-charts/hooks/useZAxis.mjs
 function useZAxes() {
     const { axis: zAxis, axisIds: zAxisIds } = useStore().use(selectorChartZAxis) ?? {
         axis: {},
@@ -84490,8 +84734,7 @@
         zAxisIds
     };
 }
-//#endregion
-//#region node_modules/@mui/x-charts/hooks/useChartsLayerContainerRef.mjs
+// node_modules/@mui/x-charts/hooks/useChartsLayerContainerRef.mjs
 /**
 * Get the ref for the chart surface element.
 * @returns The chart surface ref.
@@ -84500,8 +84743,7 @@
     const { instance } = useChartsContext();
     return instance.chartsLayerContainerRef;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/hooks/useSeries.mjs
+// node_modules/@mui/x-charts/hooks/useSeries.mjs
 /**
 * Get access to the internal state of series.
 * Structured by type of series:
@@ -84511,8 +84753,7 @@
 function useSeries() {
     return useStore().use(selectorChartSeriesProcessed);
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/seriesSelectorOfType.mjs
+// node_modules/@mui/x-charts/internals/seriesSelectorOfType.mjs
 var selectorAllSeriesOfType = createSelector(selectorChartSeriesProcessed, (processedSeries, seriesType) => processedSeries[seriesType]);
 createSelectorMemoized(selectorChartSeriesProcessed, (processedSeries, seriesType, ids) => {
     if (ids === void 0) return processedSeries[seriesType]?.seriesOrder?.map((seriesId) => processedSeries[seriesType]?.series[seriesId]) ?? [];
@@ -84529,8 +84770,7 @@
 var useAllSeriesOfType = (seriesType) => {
     return useStore().use(selectorAllSeriesOfType, seriesType);
 };
-//#endregion
-//#region node_modules/@mui/x-charts/hooks/useLineSeries.mjs
+// node_modules/@mui/x-charts/hooks/useLineSeries.mjs
 /**
 * Get access to the internal state of line series.
 * The returned object contains:
@@ -84542,8 +84782,7 @@
 function useLineSeriesContext() {
     return useAllSeriesOfType("line");
 }
-//#endregion
-//#region node_modules/@mui/x-charts/hooks/useItemHighlightStateGetter.mjs
+// node_modules/@mui/x-charts/hooks/useItemHighlightStateGetter.mjs
 /**
 * A hook to get a callback that returns the highlight state of an item.
 *
@@ -84554,8 +84793,7 @@
 function useItemHighlightStateGetter() {
     return useStore().use(selectorChartsHighlightStateCallback);
 }
-//#endregion
-//#region node_modules/@mui/x-charts/hooks/useLegend.mjs
+// node_modules/@mui/x-charts/hooks/useLegend.mjs
 function getSeriesToDisplay(series, seriesConfig) {
     return Object.keys(series).flatMap((seriesType) => {
         const getter = seriesConfig[seriesType].legendGetter;
@@ -84574,8 +84812,7 @@
 function useLegend() {
     return { items: getSeriesToDisplay(useSeries(), useStore().use(selectorChartSeriesConfig)) };
 }
-//#endregion
-//#region node_modules/@mui/x-charts/hooks/useChartGradientId.mjs
+// node_modules/@mui/x-charts/hooks/useChartGradientId.mjs
 /**
 * Returns a function that generates a gradient id for the given axis id.
 */
@@ -84590,8 +84827,7 @@
     const chartId = useChartId();
     return import_react.useCallback((axisId) => `${chartId}-gradient-${axisId}-object-bound`, [chartId]);
 }
-//#endregion
-//#region node_modules/@mui/x-charts/hooks/animation/useAnimateLine.mjs
+// node_modules/@mui/x-charts/hooks/animation/useAnimateLine.mjs
 /** Animates a line of a line chart using a `path` element.
 * The props object also accepts a `ref` which will be merged with the ref returned from this hook. This means you can
 * pass the ref returned by this hook to the `path` element and the `ref` provided as argument will also be called. */
@@ -84607,8 +84843,7 @@
         ref: props.ref
     });
 }
-//#endregion
-//#region node_modules/@mui/x-charts/hooks/animation/useAnimateMark.mjs
+// node_modules/@mui/x-charts/hooks/animation/useAnimateMark.mjs
 function markPropsInterpolator(from, to) {
     const interpolateX = number_default(from.x, to.x);
     const interpolateY = number_default(from.y, to.y);
@@ -84643,23 +84878,20 @@
         ref: props.ref
     });
 }
-//#endregion
-//#region node_modules/d3-shape/src/constant.js
+// node_modules/d3-shape/src/constant.js
 function constant_default$1(x) {
     return function constant() {
         return x;
     };
 }
-//#endregion
-//#region node_modules/d3-shape/src/math.js
+// node_modules/d3-shape/src/math.js
 var cos = Math.cos;
 var sin = Math.sin;
 var sqrt = Math.sqrt;
 var pi$1 = Math.PI;
 pi$1 / 2;
 var tau$1 = 2 * pi$1;
-//#endregion
-//#region node_modules/d3-path/src/path.js
+// node_modules/d3-path/src/path.js
 var pi = Math.PI;
 var tau = 2 * pi;
 var epsilon$1 = 1e-6;
@@ -84737,8 +84969,7 @@
     return new Path();
 }
 path.prototype = Path.prototype;
-//#endregion
-//#region node_modules/d3-shape/src/path.js
+// node_modules/d3-shape/src/path.js
 function withPath(shape) {
     let digits = 3;
     shape.digits = function(_) {
@@ -84757,8 +84988,7 @@
 function array_default(x) {
     return typeof x === "object" && "length" in x ? x : Array.from(x);
 }
-//#endregion
-//#region node_modules/d3-shape/src/curve/linear.js
+// node_modules/d3-shape/src/curve/linear.js
 function Linear(context) {
     this._context = context;
 }
@@ -84791,16 +85021,14 @@
 function linear_default(context) {
     return new Linear(context);
 }
-//#endregion
-//#region node_modules/d3-shape/src/point.js
+// node_modules/d3-shape/src/point.js
 function x(p) {
     return p[0];
 }
 function y(p) {
     return p[1];
 }
-//#endregion
-//#region node_modules/d3-shape/src/line.js
+// node_modules/d3-shape/src/line.js
 function line_default(x$1, y$1) {
     var defined = constant_default$1(true), context = null, curve = linear_default, output = null, path = withPath(line);
     x$1 = typeof x$1 === "function" ? x$1 : x$1 === void 0 ? x : constant_default$1(x$1);
@@ -84834,8 +85062,7 @@
     };
     return line;
 }
-//#endregion
-//#region node_modules/d3-shape/src/area.js
+// node_modules/d3-shape/src/area.js
 function area_default(x0, y0, y1) {
     var x1 = null, defined = constant_default$1(true), context = null, curve = linear_default, output = null, path = withPath(area);
     x0 = typeof x0 === "function" ? x0 : x0 === void 0 ? x : constant_default$1(+x0);
@@ -84906,18 +85133,15 @@
     };
     return area;
 }
-//#endregion
-//#region node_modules/d3-shape/src/descending.js
+// node_modules/d3-shape/src/descending.js
 function descending_default$1(a, b) {
     return b < a ? -1 : b > a ? 1 : b >= a ? 0 : NaN;
 }
-//#endregion
-//#region node_modules/d3-shape/src/identity.js
+// node_modules/d3-shape/src/identity.js
 function identity_default$1(d) {
     return d;
 }
-//#endregion
-//#region node_modules/d3-shape/src/pie.js
+// node_modules/d3-shape/src/pie.js
 function pie_default() {
     var value = identity_default$1, sortValues = descending_default$1, sort = null, startAngle = constant_default$1(0), endAngle = constant_default$1(tau$1), padAngle = constant_default$1(0);
     function pie(data) {
@@ -84959,8 +85183,7 @@
     };
     return pie;
 }
-//#endregion
-//#region node_modules/d3-shape/src/curve/bump.js
+// node_modules/d3-shape/src/curve/bump.js
 var Bump = class {
     constructor(context, x) {
         this._context = context;
@@ -85000,15 +85223,13 @@
 function bumpY(context) {
     return new Bump(context, false);
 }
-//#endregion
-//#region node_modules/d3-shape/src/symbol/circle.js
+// node_modules/d3-shape/src/symbol/circle.js
 var circle_default = { draw(context, size) {
     const r = sqrt(size / pi$1);
     context.moveTo(r, 0);
     context.arc(0, 0, r, 0, tau$1);
 } };
-//#endregion
-//#region node_modules/d3-shape/src/symbol/cross.js
+// node_modules/d3-shape/src/symbol/cross.js
 var cross_default = { draw(context, size) {
     const r = sqrt(size / 5) / 2;
     context.moveTo(-3 * r, -r);
@@ -85025,8 +85246,7 @@
     context.lineTo(-3 * r, r);
     context.closePath();
 } };
-//#endregion
-//#region node_modules/d3-shape/src/symbol/diamond.js
+// node_modules/d3-shape/src/symbol/diamond.js
 var tan30 = sqrt(1 / 3);
 var tan30_2 = tan30 * 2;
 var diamond_default = { draw(context, size) {
@@ -85038,15 +85258,13 @@
     context.lineTo(-x, 0);
     context.closePath();
 } };
-//#endregion
-//#region node_modules/d3-shape/src/symbol/square.js
+// node_modules/d3-shape/src/symbol/square.js
 var square_default = { draw(context, size) {
     const w = sqrt(size);
     const x = -w / 2;
     context.rect(x, x, w, w);
 } };
-//#endregion
-//#region node_modules/d3-shape/src/symbol/star.js
+// node_modules/d3-shape/src/symbol/star.js
 var ka = .8908130915292852;
 var kr = sin(pi$1 / 10) / sin(7 * pi$1 / 10);
 var kx = sin(tau$1 / 10) * kr;
@@ -85066,8 +85284,7 @@
     }
     context.closePath();
 } };
-//#endregion
-//#region node_modules/d3-shape/src/symbol/triangle.js
+// node_modules/d3-shape/src/symbol/triangle.js
 var sqrt3 = sqrt(3);
 var triangle_default = { draw(context, size) {
     const y = -sqrt(size / (sqrt3 * 3));
@@ -85076,14 +85293,12 @@
     context.lineTo(sqrt3 * y, -y);
     context.closePath();
 } };
-//#endregion
-//#region node_modules/d3-shape/src/symbol/wye.js
+// node_modules/d3-shape/src/symbol/wye.js
 var c = -.5;
 var s = sqrt(3) / 2;
 var k = 1 / sqrt(12);
 var a = (k / 2 + 1) * 3;
-//#endregion
-//#region node_modules/d3-shape/src/symbol.js
+// node_modules/d3-shape/src/symbol.js
 var symbolsFill = [
     circle_default,
     cross_default,
@@ -85129,8 +85344,7 @@
     };
     return symbol;
 }
-//#endregion
-//#region node_modules/d3-shape/src/curve/cardinal.js
+// node_modules/d3-shape/src/curve/cardinal.js
 function point$2(that, x, y) {
     that._context.bezierCurveTo(that._x1 + that._k * (that._x2 - that._x0), that._y1 + that._k * (that._y2 - that._y0), that._x2 + that._k * (that._x1 - x), that._y2 + that._k * (that._y1 - y), that._x2, that._y2);
 }
@@ -85186,8 +85400,7 @@
     };
     return cardinal;
 })(0);
-//#endregion
-//#region node_modules/d3-shape/src/curve/catmullRom.js
+// node_modules/d3-shape/src/curve/catmullRom.js
 function point$1(that, x, y) {
     var x1 = that._x1, y1 = that._y1, x2 = that._x2, y2 = that._y2;
     if (that._l01_a > 1e-12) {
@@ -85259,8 +85472,7 @@
     };
     return catmullRom;
 })(.5);
-//#endregion
-//#region node_modules/d3-shape/src/curve/monotone.js
+// node_modules/d3-shape/src/curve/monotone.js
 function sign(x) {
     return x < 0 ? -1 : 1;
 }
@@ -85352,8 +85564,7 @@
 function monotoneY(context) {
     return new MonotoneY(context);
 }
-//#endregion
-//#region node_modules/d3-shape/src/curve/natural.js
+// node_modules/d3-shape/src/curve/natural.js
 function Natural(context) {
     this._context = context;
 }
@@ -85402,8 +85613,7 @@
 function natural_default(context) {
     return new Natural(context);
 }
-//#endregion
-//#region node_modules/d3-shape/src/curve/step.js
+// node_modules/d3-shape/src/curve/step.js
 function Step(context, t) {
     this._context = context;
     this._t = t;
@@ -85453,8 +85663,7 @@
 function stepAfter(context) {
     return new Step(context, 1);
 }
-//#endregion
-//#region node_modules/d3-shape/src/offset/none.js
+// node_modules/d3-shape/src/offset/none.js
 function none_default$1(series, order) {
     if (!((n = series.length) > 1)) return;
     for (var i = 1, j, s0, s1 = series[order[0]], n, m = s1.length; i < n; ++i) {
@@ -85462,15 +85671,13 @@
         for (j = 0; j < m; ++j) s1[j][1] += s1[j][0] = isNaN(s0[j][1]) ? s0[j][0] : s0[j][1];
     }
 }
-//#endregion
-//#region node_modules/d3-shape/src/order/none.js
+// node_modules/d3-shape/src/order/none.js
 function none_default(series) {
     var n = series.length, o = new Array(n);
     while (--n >= 0) o[n] = n;
     return o;
 }
-//#endregion
-//#region node_modules/d3-shape/src/stack.js
+// node_modules/d3-shape/src/stack.js
 function stackValue(d, key) {
     return d[key];
 }
@@ -85502,8 +85709,7 @@
     };
     return stack;
 }
-//#endregion
-//#region node_modules/d3-shape/src/offset/expand.js
+// node_modules/d3-shape/src/offset/expand.js
 function expand_default(series, order) {
     if (!((n = series.length) > 0)) return;
     for (var i, n, j = 0, m = series[0].length, y; j < m; ++j) {
@@ -85512,8 +85718,7 @@
     }
     none_default$1(series, order);
 }
-//#endregion
-//#region node_modules/d3-shape/src/offset/silhouette.js
+// node_modules/d3-shape/src/offset/silhouette.js
 function silhouette_default(series, order) {
     if (!((n = series.length) > 0)) return;
     for (var j = 0, s0 = series[order[0]], n, m = s0.length; j < m; ++j) {
@@ -85522,8 +85727,7 @@
     }
     none_default$1(series, order);
 }
-//#endregion
-//#region node_modules/d3-shape/src/offset/wiggle.js
+// node_modules/d3-shape/src/offset/wiggle.js
 function wiggle_default(series, order) {
     if (!((n = series.length) > 0) || !((m = (s0 = series[order[0]]).length) > 0)) return;
     for (var y = 0, j = 1, s0, m, n; j < m; ++j) {
@@ -85541,8 +85745,7 @@
     s0[j - 1][1] += s0[j - 1][0] = y;
     none_default$1(series, order);
 }
-//#endregion
-//#region node_modules/d3-shape/src/order/appearance.js
+// node_modules/d3-shape/src/order/appearance.js
 function appearance_default(series) {
     var peaks = series.map(peak);
     return none_default(series).sort(function(a, b) {
@@ -85554,8 +85757,7 @@
     while (++i < n) if ((vi = +series[i][1]) > vj) vj = vi, j = i;
     return j;
 }
-//#endregion
-//#region node_modules/d3-shape/src/order/ascending.js
+// node_modules/d3-shape/src/order/ascending.js
 function ascending_default(series) {
     var sums = series.map(sum);
     return none_default(series).sort(function(a, b) {
@@ -85567,13 +85769,11 @@
     while (++i < n) if (v = +series[i][1]) s += v;
     return s;
 }
-//#endregion
-//#region node_modules/d3-shape/src/order/descending.js
+// node_modules/d3-shape/src/order/descending.js
 function descending_default(series) {
     return ascending_default(series).reverse();
 }
-//#endregion
-//#region node_modules/d3-shape/src/order/insideOut.js
+// node_modules/d3-shape/src/order/insideOut.js
 function insideOut_default(series) {
     var n = series.length, i, j, sums = series.map(sum), order = appearance_default(series), top = 0, bottom = 0, tops = [], bottoms = [];
     for (i = 0; i < n; ++i) {
@@ -85588,13 +85788,11 @@
     }
     return bottoms.reverse().concat(tops);
 }
-//#endregion
-//#region node_modules/d3-shape/src/order/reverse.js
+// node_modules/d3-shape/src/order/reverse.js
 function reverse_default(series) {
     return none_default(series).reverse();
 }
-//#endregion
-//#region node_modules/@mui/x-charts/hooks/useChartRootRef.mjs
+// node_modules/@mui/x-charts/hooks/useChartRootRef.mjs
 /**
 * Get the ref for the root chart element.
 * @returns The root chart element ref.
@@ -85603,15 +85801,13 @@
     const { instance } = useChartsContext();
     return instance.chartRootRef;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/locales/utils/imageMimeTypes.mjs
+// node_modules/@mui/x-charts/locales/utils/imageMimeTypes.mjs
 var imageMimeTypes = {
     "image/png": "PNG",
     "image/jpeg": "JPEG",
     "image/webp": "WebP"
 };
-//#endregion
-//#region node_modules/@mui/x-charts/locales/utils/getChartsLocalization.mjs
+// node_modules/@mui/x-charts/locales/utils/getChartsLocalization.mjs
 /**
 * Helper to pass translation to all charts thanks to the MUI theme.
 * @param chartsTranslations The translation object.
@@ -85620,8 +85816,7 @@
 var getChartsLocalization = (chartsTranslations) => {
     return { components: { MuiChartsLocalizationProvider: { defaultProps: { localeText: _extends({}, chartsTranslations) } } } };
 };
-//#endregion
-//#region node_modules/@mui/x-charts/locales/enUS.mjs
+// node_modules/@mui/x-charts/locales/enUS.mjs
 var enUSLocaleText = {
     loading: "Loading data…",
     noData: "No data to display",
@@ -85799,8 +85994,7 @@
 };
 var DEFAULT_LOCALE$1 = enUSLocaleText;
 getChartsLocalization(enUSLocaleText);
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsLocalizationProvider/ChartsLocalizationProvider.mjs
+// node_modules/@mui/x-charts/ChartsLocalizationProvider/ChartsLocalizationProvider.mjs
 var _excluded$71 = ["localeText"];
 var ChartsLocalizationContext = /*#__PURE__*/ import_react.createContext(null);
 /**
@@ -85832,23 +86026,20 @@
         children
     });
 }
-//#endregion
-//#region node_modules/@mui/x-charts/hooks/useChartsLocalization.mjs
+// node_modules/@mui/x-charts/hooks/useChartsLocalization.mjs
 var useChartsLocalization = () => {
     const localization = import_react.useContext(ChartsLocalizationContext);
     if (localization === null) throw new Error(formatErrorMessage$1(12));
     return localization;
 };
-//#endregion
-//#region node_modules/@mui/x-charts/hooks/useFocusedItem.mjs
+// node_modules/@mui/x-charts/hooks/useFocusedItem.mjs
 /**
 * Get the focused item from keyboard navigation.
 */
 function useFocusedItem() {
     return useStore().use(selectorChartsFocusedItem);
 }
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsAxis/axisClasses.mjs
+// node_modules/@mui/x-charts/ChartsAxis/axisClasses.mjs
 function getAxisUtilityClass(slot) {
     return generateUtilityClass("MuiChartsAxis", slot);
 }
@@ -85866,8 +86057,7 @@
     "left",
     "right"
 ]);
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsXAxis/utilities.mjs
+// node_modules/@mui/x-charts/ChartsXAxis/utilities.mjs
 var useUtilityClasses$38 = (ownerState) => {
     const { classes, position } = ownerState;
     return composeClasses({
@@ -85889,13 +86079,11 @@
     tickSize: 6,
     tickLabelMinGap: 4
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/isInfinity.mjs
+// node_modules/@mui/x-charts/internals/isInfinity.mjs
 function isInfinity(v) {
     return typeof v === "number" && !Number.isFinite(v);
 }
-//#endregion
-//#region node_modules/@mui/x-charts/utils/timeTicks.mjs
+// node_modules/@mui/x-charts/utils/timeTicks.mjs
 function yearNumber(from, to) {
     return Math.abs(to.getFullYear() - from.getFullYear());
 }
@@ -85948,8 +86136,7 @@
         }).format
     }
 };
-//#endregion
-//#region node_modules/@mui/x-charts/hooks/useTicks.mjs
+// node_modules/@mui/x-charts/hooks/useTicks.mjs
 var offsetRatio$1 = {
     start: 0,
     extremities: 0,
@@ -86147,8 +86334,7 @@
         ordinalTimeTicks
     ]);
 }
-//#endregion
-//#region node_modules/@mui/x-charts/LineChart/AppearingMask.mjs
+// node_modules/@mui/x-charts/LineChart/AppearingMask.mjs
 var appearingMaskClasses = generateUtilityClasses("MuiAppearingMask", ["animate"]);
 var AnimatedRect = styled("rect", {
     slot: "internal",
@@ -86180,8 +86366,7 @@
         children: props.children
     })] });
 }
-//#endregion
-//#region node_modules/@mui/x-charts/LineChart/AnimatedArea.mjs
+// node_modules/@mui/x-charts/LineChart/AnimatedArea.mjs
 var _excluded$70 = ["skipAnimation", "ownerState"];
 /**
 * Demos:
@@ -86210,8 +86395,7 @@
         }, other, animatedProps))
     });
 }
-//#endregion
-//#region node_modules/@mui/x-charts/LineChart/lineClasses.mjs
+// node_modules/@mui/x-charts/LineChart/lineClasses.mjs
 function getLineUtilityClass(slot) {
     return generateUtilityClass("MuiLineChart", slot);
 }
@@ -86237,8 +86421,7 @@
         markPlot: ["markPlot"]
     }, getLineUtilityClass, classes);
 };
-//#endregion
-//#region node_modules/@mui/x-charts/LineChart/AreaElement.mjs
+// node_modules/@mui/x-charts/LineChart/AreaElement.mjs
 var _excluded$69 = [
     "seriesId",
     "classes",
@@ -86295,8 +86478,7 @@
     });
     return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Area, _extends({}, other, areaProps));
 }
-//#endregion
-//#region node_modules/@mui/x-charts/hooks/useSkipAnimation.mjs
+// node_modules/@mui/x-charts/hooks/useSkipAnimation.mjs
 /**
 * A hook to get if chart animations should be skipped.
 *
@@ -86306,8 +86488,7 @@
     const storeSkipAnimation = useStore().use(selectorChartSkipAnimation);
     return skipAnimation || storeSkipAnimation;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/useInternalIsZoomInteracting.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/useInternalIsZoomInteracting.mjs
 /**
 * Check if the zoom is interacting.
 *
@@ -86320,8 +86501,7 @@
 function useInternalIsZoomInteracting() {
     return useStore().use(selectorChartZoomIsInteracting);
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/getCurve.mjs
+// node_modules/@mui/x-charts/internals/getCurve.mjs
 function getCurveFactory(curveType) {
     switch (curveType) {
         case "catmullRom": return catmullRom_default.alpha(.5);
@@ -86337,8 +86517,7 @@
         default: return monotoneX;
     }
 }
-//#endregion
-//#region node_modules/@mui/x-charts/LineChart/useAreaPlotData.mjs
+// node_modules/@mui/x-charts/LineChart/useAreaPlotData.mjs
 function useAreaPlotData(xAxes, yAxes) {
     const seriesData = useLineSeriesContext();
     const defaultXAxisId = useXAxes().xAxisIds[0];
@@ -86417,8 +86596,7 @@
         getGradientId
     ]);
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/useRegisterItemActivation.mjs
+// node_modules/@mui/x-charts/internals/useRegisterItemActivation.mjs
 /**
 * Registers a handler fired when the keyboard-focused item is activated with <kbd>Enter</kbd> or
 * <kbd>Space</kbd>. It is a no-op when the `keyboardActivation` experimental feature is off.
@@ -86460,8 +86638,7 @@
         stableHandler
     ]);
 }
-//#endregion
-//#region node_modules/@mui/x-charts/LineChart/useLineItemClickHandler.mjs
+// node_modules/@mui/x-charts/LineChart/useLineItemClickHandler.mjs
 /**
 * Priorities matching the pointer hit-testing order: marks sit above lines, lines above areas.
 * The topmost callback a pointer would reach is the one keyboard activation fires.
@@ -86529,8 +86706,7 @@
         xAxes
     ]);
 }
-//#endregion
-//#region node_modules/@mui/x-charts/LineChart/AreaPlot.mjs
+// node_modules/@mui/x-charts/LineChart/AreaPlot.mjs
 var _excluded$68 = [
     "slots",
     "slotProps",
@@ -86580,8 +86756,7 @@
         skipAnimation
     }, seriesId)) }));
 }
-//#endregion
-//#region node_modules/@mui/x-charts/LineChart/AnimatedLine.mjs
+// node_modules/@mui/x-charts/LineChart/AnimatedLine.mjs
 var _excluded$67 = ["skipAnimation", "ownerState"];
 /**
 * Demos:
@@ -86617,8 +86792,7 @@
         }, other, animateProps))
     });
 });
-//#endregion
-//#region node_modules/@mui/x-charts/LineChart/LineElement.mjs
+// node_modules/@mui/x-charts/LineChart/LineElement.mjs
 var _excluded$66 = [
     "seriesId",
     "classes",
@@ -86677,8 +86851,7 @@
     });
     return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Line, _extends({}, other, lineProps));
 }
-//#endregion
-//#region node_modules/@mui/x-charts/LineChart/useLinePlotData.mjs
+// node_modules/@mui/x-charts/LineChart/useLinePlotData.mjs
 function useLinePlotData(xAxes, yAxes, samplingOverride) {
     const seriesData = useLineSeriesContext();
     const defaultXAxisId = useXAxes().xAxisIds[0];
@@ -86795,8 +86968,7 @@
         skipSamplingAnimation
     ]);
 }
-//#endregion
-//#region node_modules/@mui/x-charts/LineChart/LinePlot.mjs
+// node_modules/@mui/x-charts/LineChart/LinePlot.mjs
 var _excluded$65 = [
     "slots",
     "slotProps",
@@ -86847,8 +87019,7 @@
         }, seriesId);
     }) }));
 }
-//#endregion
-//#region node_modules/@mui/x-charts/LineChart/CircleMarkElement.mjs
+// node_modules/@mui/x-charts/LineChart/CircleMarkElement.mjs
 var _excluded$64 = [
     "x",
     "y",
@@ -86915,8 +87086,7 @@
         opacity: hidden ? 0 : 1
     }));
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/getSymbol.mjs
+// node_modules/@mui/x-charts/internals/getSymbol.mjs
 function getSymbol(shape) {
     switch (shape) {
         case "circle": return 0;
@@ -86929,8 +87099,7 @@
         default: return 0;
     }
 }
-//#endregion
-//#region node_modules/@mui/x-charts/LineChart/MarkElement.mjs
+// node_modules/@mui/x-charts/LineChart/MarkElement.mjs
 var _excluded$63 = [
     "x",
     "y",
@@ -87009,13 +87178,11 @@
         stroke: color
     }));
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/getSeriesColorFn.mjs
+// node_modules/@mui/x-charts/internals/getSeriesColorFn.mjs
 function getSeriesColorFn(series) {
     return series.colorGetter ? series.colorGetter : () => series.color;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/resolveColorProcessor.mjs
+// node_modules/@mui/x-charts/internals/resolveColorProcessor.mjs
 function resolveColorProcessor(params) {
     const { series, valueColorScale, categoryColorScale, categoryValues } = params;
     const getSeriesColor = getSeriesColorFn(series);
@@ -87049,16 +87216,14 @@
         });
     };
 }
-//#endregion
-//#region node_modules/@mui/x-charts/LineChart/seriesConfig/getColor.mjs
+// node_modules/@mui/x-charts/LineChart/seriesConfig/getColor.mjs
 var getColor$3 = (series, xAxis, yAxis) => resolveColorProcessor({
     series,
     valueColorScale: yAxis?.colorScale,
     categoryColorScale: xAxis?.colorScale,
     categoryValues: xAxis?.data
 });
-//#endregion
-//#region node_modules/@mui/x-charts/LineChart/useMarkPlotData.mjs
+// node_modules/@mui/x-charts/LineChart/useMarkPlotData.mjs
 function useMarkPlotData(xAxes, yAxes) {
     const seriesData = useLineSeriesContext();
     const defaultXAxisId = useXAxes().xAxisIds[0];
@@ -87125,8 +87290,7 @@
         instance
     ]);
 }
-//#endregion
-//#region node_modules/@mui/x-charts/LineChart/MarkPlot.mjs
+// node_modules/@mui/x-charts/LineChart/MarkPlot.mjs
 var _excluded$62 = [
     "slots",
     "slotProps",
@@ -87199,8 +87363,7 @@
         }, seriesId);
     }) }));
 }
-//#endregion
-//#region node_modules/@mui/x-internals/useIsHydrated/useIsHydrated.mjs
+// node_modules/@mui/x-internals/useIsHydrated/useIsHydrated.mjs
 var emptySubscribe = () => () => {};
 var getSnapshot = () => true;
 var getServerSnapshot = () => false;
@@ -87208,8 +87371,7 @@
 function useIsHydrated() {
     return import_react.useSyncExternalStore(emptySubscribe, getSnapshot, getServerSnapshot);
 }
-//#endregion
-//#region node_modules/@mui/x-charts/hooks/useMounted.mjs
+// node_modules/@mui/x-charts/hooks/useMounted.mjs
 function useMounted(defer = false) {
     const [mountedState, setMountedState] = import_react.useState(false);
     useEnhancedEffect(() => {
@@ -87220,14 +87382,12 @@
     }, [defer]);
     return mountedState;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/degToRad.mjs
+// node_modules/@mui/x-charts/internals/degToRad.mjs
 /** Converts degrees to radians. */
 function degToRad(degrees) {
     return degrees * (Math.PI / 180);
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/sliceUntil.mjs
+// node_modules/@mui/x-charts/internals/sliceUntil.mjs
 var segmenter = typeof window !== "undefined" && "Intl" in window && "Segmenter" in Intl ? new Intl.Segmenter(void 0, { granularity: "grapheme" }) : null;
 function sliceUntilFallback(text, endIndex) {
     return text.slice(0, endIndex);
@@ -87245,8 +87405,7 @@
 }
 /** Creates a slice of {@link text} from the start until the {@link endIndex}th grapheme (basically character). */
 var sliceUntil = segmenter ? sliceUntilModern : sliceUntilFallback;
-//#endregion
-//#region node_modules/@mui/x-charts/internals/ellipsize.mjs
+// node_modules/@mui/x-charts/internals/ellipsize.mjs
 var ELLIPSIS = "…";
 function doesTextFitInRect(text, config) {
     const { width, height, measureText } = config;
@@ -87333,8 +87492,7 @@
     } while (Math.abs(newLength - lastLength) !== 1);
     return longestFittingText ? longestFittingText + ELLIPSIS : "";
 }
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsXAxis/shortenLabels.mjs
+// node_modules/@mui/x-charts/ChartsXAxis/shortenLabels.mjs
 function shortenLabels$1(visibleLabels, drawingArea, maxHeight, isRtl, tickLabelStyle) {
     const shortenedLabels = /* @__PURE__ */ new Map();
     const angle = clampAngle(tickLabelStyle?.angle ?? 0);
@@ -87364,8 +87522,7 @@
     }
     return shortenedLabels;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/geometry.mjs
+// node_modules/@mui/x-charts/internals/geometry.mjs
 var ANGLE_APPROX = 5;
 /**
 * Return the minimal translation along the x-axis to avoid overflow of a rectangle of a given width, height, and rotation.
@@ -87383,8 +87540,7 @@
     if (radAngle < Math.atan2(height, width)) return width / Math.cos(radAngle);
     return height / Math.sin(radAngle);
 }
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsXAxis/getVisibleLabels.mjs
+// node_modules/@mui/x-charts/ChartsXAxis/getVisibleLabels.mjs
 function getVisibleLabels(xTicks, { tickLabelStyle: style, tickLabelInterval, tickLabelMinGap, reverse, isMounted, isXInside }) {
     if (typeof tickLabelInterval === "function") return new Set(xTicks.filter((item, index) => tickLabelInterval(item.value, index)));
     let previousTextLimit = 0;
@@ -87434,16 +87590,14 @@
     for (const tick of ticks) if (tick.formattedValue) tick.formattedValue.split("\n").forEach((line) => strings.add(line));
     return batchMeasureStrings(strings, style);
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/getWordsByLines.mjs
+// node_modules/@mui/x-charts/internals/getWordsByLines.mjs
 function getWordsByLines({ style, needsComputation, text }) {
     return text.split("\n").map((subText) => _extends({ text: subText }, needsComputation ? getStringSize(subText, style) : {
         width: 0,
         height: 0
     }));
 }
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsText/ChartsText.mjs
+// node_modules/@mui/x-charts/ChartsText/ChartsText.mjs
 var _excluded$61 = [
     "x",
     "y",
@@ -87498,8 +87652,7 @@
         }, index))
     }));
 }
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsText/defaultTextPlacement.mjs
+// node_modules/@mui/x-charts/ChartsText/defaultTextPlacement.mjs
 /**
 * Provide the text-anchor based on the angle between the text and the associated element.
 * - 0 means the element is on top of the text, 180 bellow, and 90 on the right of the text.
@@ -87519,8 +87672,7 @@
     if (adjustedAngle <= 210 && adjustedAngle >= 150) return "auto";
     return "central";
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/invertTextAnchor.mjs
+// node_modules/@mui/x-charts/internals/invertTextAnchor.mjs
 function invertTextAnchor(textAnchor) {
     switch (textAnchor) {
         case "start": return "end";
@@ -87528,8 +87680,7 @@
         default: return textAnchor;
     }
 }
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsXAxis/useAxisTicksProps.mjs
+// node_modules/@mui/x-charts/ChartsXAxis/useAxisTicksProps.mjs
 var _excluded$60 = [
     "scale",
     "tickNumber",
@@ -87575,8 +87726,7 @@
         reverse
     };
 }
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsXAxis/ChartsSingleXAxisTicks.mjs
+// node_modules/@mui/x-charts/ChartsXAxis/ChartsSingleXAxisTicks.mjs
 /**
 * @ignore - internal component.
 */
@@ -87631,8 +87781,7 @@
         }, index);
     }) });
 }
-//#endregion
-//#region node_modules/@mui/x-charts/hooks/useTicksGrouped.mjs
+// node_modules/@mui/x-charts/hooks/useTicksGrouped.mjs
 var offsetRatio = {
     start: 0,
     extremities: 0,
@@ -87705,8 +87854,7 @@
     }
     return allTickItems;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/getGroupingConfig.mjs
+// node_modules/@mui/x-charts/internals/getGroupingConfig.mjs
 var DEFAULT_GROUPING_CONFIG = { tickSize: 6 };
 var getGroupingConfig = (groups, groupIndex, tickSize, computedGroupTickSizes) => {
     const config = groups[groupIndex] ?? {};
@@ -87714,8 +87862,7 @@
     const calculatedTickSize = defaultTickSize * groupIndex * 2 + defaultTickSize;
     return _extends({}, DEFAULT_GROUPING_CONFIG, config, { tickSize: computedGroupTickSizes?.[groupIndex] ?? config.tickSize ?? calculatedTickSize });
 };
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsXAxis/ChartsGroupedXAxisTicks.mjs
+// node_modules/@mui/x-charts/ChartsXAxis/ChartsGroupedXAxisTicks.mjs
 /**
 * @ignore - internal component.
 */
@@ -87765,8 +87912,7 @@
         }, index);
     }) });
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/components/AxisSharedComponents.mjs
+// node_modules/@mui/x-charts/internals/components/AxisSharedComponents.mjs
 var AxisRoot = styled("g", {
     name: "MuiChartsAxis",
     slot: "Root"
@@ -87783,8 +87929,7 @@
         shapeRendering: "crispEdges"
     }
 }));
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsXAxis/ChartsXAxisImpl.mjs
+// node_modules/@mui/x-charts/ChartsXAxis/ChartsXAxisImpl.mjs
 var _excluded$59 = ["axis"];
 var _excluded2$10 = [
     "scale",
@@ -87857,8 +88002,7 @@
         ]
     });
 }
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsXAxis/ChartsXAxis.mjs
+// node_modules/@mui/x-charts/ChartsXAxis/ChartsXAxis.mjs
 /**
 * Demos:
 *
@@ -87874,8 +88018,7 @@
     if (!axis) return null;
     return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ChartsXAxisImpl, _extends({}, inProps, { axis }));
 }
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsYAxis/shortenLabels.mjs
+// node_modules/@mui/x-charts/ChartsYAxis/shortenLabels.mjs
 function shortenLabels(visibleLabels, drawingArea, maxWidth, isRtl, tickLabelStyle) {
     const shortenedLabels = /* @__PURE__ */ new Map();
     const boundsConfig = {
@@ -87897,8 +88040,7 @@
     }
     return shortenedLabels;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsYAxis/utilities.mjs
+// node_modules/@mui/x-charts/ChartsYAxis/utilities.mjs
 var useUtilityClasses$36 = (ownerState) => {
     const { classes, position } = ownerState;
     return composeClasses({
@@ -87919,8 +88061,7 @@
     disableTicks: false,
     tickSize: 6
 };
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsYAxis/useAxisTicksProps.mjs
+// node_modules/@mui/x-charts/ChartsYAxis/useAxisTicksProps.mjs
 var _excluded$58 = [
     "scale",
     "tickNumber",
@@ -87965,8 +88106,7 @@
         })
     };
 }
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsYAxis/ChartsSingleYAxisTicks.mjs
+// node_modules/@mui/x-charts/ChartsYAxis/ChartsSingleYAxisTicks.mjs
 /**
 * @ignore - internal component.
 */
@@ -88014,8 +88154,7 @@
         }, index);
     }) });
 }
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsYAxis/ChartsGroupedYAxisTicks.mjs
+// node_modules/@mui/x-charts/ChartsYAxis/ChartsGroupedYAxisTicks.mjs
 /**
 * @ignore - internal component.
 */
@@ -88065,8 +88204,7 @@
         }, index);
     }) });
 }
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsYAxis/ChartsYAxisImpl.mjs
+// node_modules/@mui/x-charts/ChartsYAxis/ChartsYAxisImpl.mjs
 var _excluded$57 = ["axis"];
 var _excluded2$9 = [
     "scale",
@@ -88147,8 +88285,7 @@
         ]
     });
 }
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsYAxis/ChartsYAxis.mjs
+// node_modules/@mui/x-charts/ChartsYAxis/ChartsYAxis.mjs
 /**
 * Demos:
 *
@@ -88164,8 +88301,7 @@
     if (!axis) return null;
     return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ChartsYAxisImpl, _extends({}, inProps, { axis }));
 }
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsAxis/ChartsAxis.mjs
+// node_modules/@mui/x-charts/ChartsAxis/ChartsAxis.mjs
 /**
 * Demos:
 *
@@ -88197,8 +88333,7 @@
         }, axisId);
     })] });
 }
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsTooltip/chartsTooltipClasses.mjs
+// node_modules/@mui/x-charts/ChartsTooltip/chartsTooltipClasses.mjs
 function getChartsTooltipUtilityClass(slot) {
     return generateUtilityClass("MuiChartsTooltip", slot);
 }
@@ -88228,8 +88363,7 @@
         axisValueCell: ["axisValueCell"]
     }, getChartsTooltipUtilityClass, classes);
 };
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsTooltip/useItemTooltip.mjs
+// node_modules/@mui/x-charts/ChartsTooltip/useItemTooltip.mjs
 function useInternalItemTooltip() {
     const store = useStore();
     const identifier = store.use(selectorChartsTooltipItem);
@@ -88263,8 +88397,7 @@
         identifier
     });
 }
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsTooltip/ChartsTooltipTable.mjs
+// node_modules/@mui/x-charts/ChartsTooltip/ChartsTooltipTable.mjs
 /**
 * @ignore - internal component.
 */
@@ -88338,8 +88471,7 @@
     "td:first-of-type&, th:first-of-type&": { paddingLeft: theme.spacing(1.5) },
     "td:last-of-type&, th:last-of-type&": { paddingRight: theme.spacing(1.5) }
 }));
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsLabel/labelMarkClasses.mjs
+// node_modules/@mui/x-charts/ChartsLabel/labelMarkClasses.mjs
 function getLabelMarkUtilityClass(slot) {
     return generateUtilityClass("MuiChartsLabelMark", slot);
 }
@@ -88358,8 +88490,7 @@
         fill: ["fill"]
     }, getLabelMarkUtilityClass, props.classes);
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/consumeThemeProps.mjs
+// node_modules/@mui/x-charts/internals/consumeThemeProps.mjs
 /**
 * A higher order component that consumes and merges the theme `defaultProps` and handles the `classes` and renders the component.
 *
@@ -88418,8 +88549,7 @@
         ref
     }));
 });
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsLabel/ChartsLabelMark.mjs
+// node_modules/@mui/x-charts/ChartsLabel/ChartsLabelMark.mjs
 var _excluded$56 = [
     "type",
     "markShape",
@@ -88529,8 +88659,7 @@
         })
     ] }) }));
 });
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsTooltip/ChartsItemTooltipContent.mjs
+// node_modules/@mui/x-charts/ChartsTooltip/ChartsItemTooltipContent.mjs
 function ChartsItemTooltipContent(props) {
     const { classes: propClasses, sx } = props;
     const tooltipData = useInternalItemTooltip();
@@ -88622,8 +88751,7 @@
         })]
     });
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartSeries/useColorProcessor.mjs
+// node_modules/@mui/x-charts/internals/plugins/corePlugins/useChartSeries/useColorProcessor.mjs
 function useColorProcessor(seriesType) {
     const seriesConfig = useStore().use(selectorChartSeriesConfig);
     const colorProcessors = import_react.useMemo(() => {
@@ -88636,13 +88764,11 @@
     if (!seriesType) return colorProcessors;
     return colorProcessors[seriesType];
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/getLabel.mjs
+// node_modules/@mui/x-charts/internals/getLabel.mjs
 function getLabel(value, location) {
     return typeof value === "function" ? value(location) : value;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsTooltip/utils.mjs
+// node_modules/@mui/x-charts/ChartsTooltip/utils.mjs
 function utcFormatter(v) {
     if (v instanceof Date) return v.toUTCString();
     return v.toLocaleString();
@@ -88656,8 +88782,7 @@
 var useIsFineMainPointer = () => {
     return useMediaQuery(mainPointerFineMediaQuery, { defaultMatches: true });
 };
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsTooltip/useAxesTooltip.mjs
+// node_modules/@mui/x-charts/ChartsTooltip/useAxesTooltip.mjs
 function defaultAxisTooltipConfig(axis, dataIndex, axisDirection) {
     const axisValue = axis.data?.[dataIndex] ?? null;
     const axisFormattedValue = (axis.valueFormatter ?? ((v) => axis.scaleType === "utc" ? utcFormatter(v) : v.toLocaleString()))(axisValue, {
@@ -88810,8 +88935,7 @@
     });
     return tooltipAxes;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsTooltip/ChartsAxisTooltipContent.mjs
+// node_modules/@mui/x-charts/ChartsTooltip/ChartsAxisTooltipContent.mjs
 function ChartsAxisTooltipContent(props) {
     const { sort } = props;
     const classes = useUtilityClasses$35(props.classes);
@@ -88873,8 +88997,7 @@
         })]
     });
 }
-//#endregion
-//#region node_modules/@mui/x-internals/rafThrottle/rafThrottle.mjs
+// node_modules/@mui/x-internals/rafThrottle/rafThrottle.mjs
 /**
 *  Creates a throttled function that only invokes `fn` at most once per animation frame.
 *
@@ -88906,8 +89029,7 @@
     };
     return throttled;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/hooks/useAxisSystem.mjs
+// node_modules/@mui/x-charts/hooks/useAxisSystem.mjs
 /**
 * @internal
 *
@@ -88923,8 +89045,7 @@
     if (rawXAxis !== void 0) return "cartesian";
     return "none";
 }
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsTooltip/ChartsTooltipContainer.mjs
+// node_modules/@mui/x-charts/ChartsTooltip/ChartsTooltipContainer.mjs
 var _excluded$55 = [
     "trigger",
     "position",
@@ -89094,8 +89215,7 @@
         popperOptions: _extends({}, other.popperOptions, { strategy: "fixed" })
     }), children) })] });
 }
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsTooltip/ChartsTooltip.mjs
+// node_modules/@mui/x-charts/ChartsTooltip/ChartsTooltip.mjs
 var _excluded$54 = [
     "classes",
     "trigger",
@@ -89122,8 +89242,7 @@
         }) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ChartsItemTooltipContent, { classes })
     }));
 }
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsLegend/onClickContextBuilder.mjs
+// node_modules/@mui/x-charts/ChartsLegend/onClickContextBuilder.mjs
 var seriesContextBuilder = (context) => ({
     type: "series",
     color: context.color,
@@ -89131,8 +89250,7 @@
     seriesId: context.seriesId,
     dataIndex: context.dataIndex
 });
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsLegend/chartsLegendClasses.mjs
+// node_modules/@mui/x-charts/ChartsLegend/chartsLegendClasses.mjs
 function getLegendUtilityClass(slot) {
     return generateUtilityClass("MuiChartsLegend", slot);
 }
@@ -89157,8 +89275,7 @@
     "horizontal",
     "hidden"
 ]);
-//#endregion
-//#region node_modules/@mui/x-charts/internals/consumeSlots.mjs
+// node_modules/@mui/x-charts/internals/consumeSlots.mjs
 /**
 * A higher order component that consumes a slot from the props and renders the component provided in the slot.
 *
@@ -89229,8 +89346,7 @@
     }
     return /*#__PURE__*/ import_react.forwardRef(ConsumeSlotsInternal);
 };
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsLabel/labelClasses.mjs
+// node_modules/@mui/x-charts/ChartsLabel/labelClasses.mjs
 function getLabelUtilityClass(slot) {
     return generateUtilityClass("MuiChartsLabel", slot);
 }
@@ -89238,8 +89354,7 @@
 var useUtilityClasses$32 = (props) => {
     return composeClasses({ root: ["root"] }, getLabelUtilityClass, props.classes);
 };
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsLabel/ChartsLabel.mjs
+// node_modules/@mui/x-charts/ChartsLabel/ChartsLabel.mjs
 var _excluded$52 = [
     "children",
     "className",
@@ -89256,8 +89371,7 @@
         ref
     }, other, { children }));
 });
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsLegend/ChartsLegend.mjs
+// node_modules/@mui/x-charts/ChartsLegend/ChartsLegend.mjs
 var _excluded$51 = [
     "direction",
     "onItemClick",
@@ -89364,14 +89478,12 @@
         })
     }));
 }));
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsAxisHighlight/chartsAxisHighlightClasses.mjs
+// node_modules/@mui/x-charts/ChartsAxisHighlight/chartsAxisHighlightClasses.mjs
 function getAxisHighlightUtilityClass(slot) {
     return generateUtilityClass("MuiChartsAxisHighlight", slot);
 }
 generateUtilityClasses("MuiChartsAxisHighlight", ["root"]);
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsAxisHighlight/ChartsAxisHighlightPath.mjs
+// node_modules/@mui/x-charts/ChartsAxisHighlight/ChartsAxisHighlightPath.mjs
 var ChartsAxisHighlightPath = styled("path", {
     name: "MuiChartsAxisHighlight",
     slot: "Root"
@@ -89391,8 +89503,7 @@
         }, theme.applyStyles("light", { stroke: "#000000" }))
     }]
 }));
-//#endregion
-//#region node_modules/@mui/x-charts/internals/getSampledBucketRegion.mjs
+// node_modules/@mui/x-charts/internals/getSampledBucketRegion.mjs
 /**
 * Computes the band region covered by a sampled bucket spanning `data[startIndex..endIndex]`.
 *
@@ -89410,8 +89521,7 @@
         regionSize: (endIndex - startIndex + 1) * step
     };
 }
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsAxisHighlight/getSampledBandHighlight.mjs
+// node_modules/@mui/x-charts/ChartsAxisHighlight/getSampledBandHighlight.mjs
 function findDataIndex(data, value) {
     if (value instanceof Date) {
         const time = value.getTime();
@@ -89442,8 +89552,7 @@
         bandSize
     };
 }
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsAxisHighlight/ChartsYAxisHighlight.mjs
+// node_modules/@mui/x-charts/ChartsAxisHighlight/ChartsYAxisHighlight.mjs
 /**
 * @ignore - internal component.
 */
@@ -89481,8 +89590,7 @@
         })] }, `${axisId}-${value}`);
     });
 }
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsAxisHighlight/ChartsXAxisHighlight.mjs
+// node_modules/@mui/x-charts/ChartsAxisHighlight/ChartsXAxisHighlight.mjs
 /**
 * @ignore - internal component.
 */
@@ -89520,8 +89628,7 @@
         })] }, `${axisId}-${value}`);
     });
 }
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsAxisHighlight/ChartsAxisHighlight.mjs
+// node_modules/@mui/x-charts/ChartsAxisHighlight/ChartsAxisHighlight.mjs
 var useUtilityClasses$31 = () => {
     return composeClasses({ root: ["root"] }, getAxisHighlightUtilityClass);
 };
@@ -89545,8 +89652,7 @@
         classes
     })] });
 }
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsClipPath/ChartsClipPath.mjs
+// node_modules/@mui/x-charts/ChartsClipPath/ChartsClipPath.mjs
 /**
 * API:
 *
@@ -89571,8 +89677,7 @@
         })
     });
 }
-//#endregion
-//#region node_modules/@mui/x-charts/LineChart/LineHighlightElement.mjs
+// node_modules/@mui/x-charts/LineChart/LineHighlightElement.mjs
 var _excluded$50 = [
     "x",
     "y",
@@ -89607,8 +89712,7 @@
         fill: color
     }, transformOrigin, additionalProps, other));
 }
-//#endregion
-//#region node_modules/@mui/x-charts/LineChart/LineHighlightPlot.mjs
+// node_modules/@mui/x-charts/LineChart/LineHighlightPlot.mjs
 var _excluded$49 = ["slots", "slotProps"];
 /**
 * Demos:
@@ -89673,8 +89777,7 @@
     const index = data.findLastIndex((value) => value != null);
     return index < 0 ? void 0 : index;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsGrid/chartsGridClasses.mjs
+// node_modules/@mui/x-charts/ChartsGrid/chartsGridClasses.mjs
 function getChartsGridUtilityClass(slot) {
     return generateUtilityClass("MuiChartsGrid", slot);
 }
@@ -89684,8 +89787,7 @@
     "horizontalLine",
     "verticalLine"
 ]);
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsGrid/styledComponents.mjs
+// node_modules/@mui/x-charts/ChartsGrid/styledComponents.mjs
 var GridRoot = styled("g", {
     name: "MuiChartsGrid",
     slot: "Root",
@@ -89703,8 +89805,7 @@
     shapeRendering: "crispEdges",
     strokeWidth: 1
 }));
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsGrid/ChartsVerticalGrid.mjs
+// node_modules/@mui/x-charts/ChartsGrid/ChartsVerticalGrid.mjs
 /**
 * @ignore - internal component.
 */
@@ -89728,8 +89829,7 @@
         className: classes.verticalLine
     }, `vertical-${value?.getTime?.() ?? value}`)) });
 }
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsGrid/ChartsHorizontalGrid.mjs
+// node_modules/@mui/x-charts/ChartsGrid/ChartsHorizontalGrid.mjs
 /**
 * @ignore - internal component.
 */
@@ -89753,8 +89853,7 @@
         className: classes.horizontalLine
     }, `horizontal-${value?.getTime?.() ?? value}`)) });
 }
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsGrid/ChartsGrid.mjs
+// node_modules/@mui/x-charts/ChartsGrid/ChartsGrid.mjs
 var _excluded$48 = [
     "className",
     "vertical",
@@ -89803,8 +89902,7 @@
         })]
     }));
 }
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsOverlay/common.mjs
+// node_modules/@mui/x-charts/ChartsOverlay/common.mjs
 var StyledText = styled("text", {
     slot: "internal",
     shouldForwardProp: void 0
@@ -89815,8 +89913,7 @@
     textAnchor: "middle",
     dominantBaseline: "middle"
 }));
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsOverlay/ChartsLoadingOverlay.mjs
+// node_modules/@mui/x-charts/ChartsOverlay/ChartsLoadingOverlay.mjs
 function ChartsLoadingOverlay(props) {
     const { top, left, height, width } = useDrawingArea();
     const { localeText } = useChartsLocalization();
@@ -89825,8 +89922,7 @@
         y: top + height / 2
     }, props, { children: localeText.loading }));
 }
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsOverlay/ChartsNoDataOverlay.mjs
+// node_modules/@mui/x-charts/ChartsOverlay/ChartsNoDataOverlay.mjs
 function ChartsNoDataOverlay(props) {
     const { top, left, height, width } = useDrawingArea();
     const { localeText } = useChartsLocalization();
@@ -89835,8 +89931,7 @@
         y: top + height / 2
     }, props, { children: localeText.noData }));
 }
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsOverlay/ChartsOverlay.mjs
+// node_modules/@mui/x-charts/ChartsOverlay/ChartsOverlay.mjs
 function useNoData() {
     const seriesPerType = useSeries();
     return Object.values(seriesPerType).every((seriesOfGivenType) => {
@@ -89861,8 +89956,7 @@
     }
     return null;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/LineChart/LineChart.plugins.mjs
+// node_modules/@mui/x-charts/LineChart/LineChart.plugins.mjs
 var LINE_CHART_PLUGINS = [
     useChartZAxis,
     useChartBrush,
@@ -89873,8 +89967,7 @@
     useChartVisibilityManager,
     useChartKeyboardNavigation
 ];
-//#endregion
-//#region node_modules/@mui/x-charts/LineChart/useLineChartProps.mjs
+// node_modules/@mui/x-charts/LineChart/useLineChartProps.mjs
 var _excluded$47 = [
     "xAxis",
     "yAxis",
@@ -90000,8 +90093,7 @@
         children
     };
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartClosestPoint/findClosestPoints.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartClosestPoint/findClosestPoints.mjs
 var LARGE_NUMBER = 50;
 function findClosestPoints(flatbush, seriesData, xScale, yScale, xZoomStart, xZoomEnd, yZoomStart, yZoomEnd, svgPointX, svgPointY, maxRadius = Infinity, maxResults = 1, getItemRadius = 0) {
     const originalXScale = xScale.copy();
@@ -90049,8 +90141,7 @@
     if (isOrdinalScale(scale)) return getDataPoint(scale.bandwidth() === 0 ? Math.floor((value - Math.min(...scale.range()) + scale.step() / 2) / scale.step()) : Math.floor((value - Math.min(...scale.range())) / scale.step()));
     return scale.invert(value);
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartClosestPoint/useChartClosestPoint.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartClosestPoint/useChartClosestPoint.mjs
 /**
 * Return `true` if the candidate point is closer to the pointer than the current closest point.
 * By priority we prefer:
@@ -90255,8 +90346,7 @@
     hitAreaRadius: true,
     onItemClick: true
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useProgressiveRendering/useProgressiveRendering.selectors.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useProgressiveRendering/useProgressiveRendering.selectors.mjs
 /** Auto mode switches to the progressive renderer above this total point count. */
 var PROGRESSIVE_POINT_THRESHOLD = 2e4;
 /** Target reveal commits. Progressive wall time ≈ `(nb_commits + 1) / 2` × a sync render. */
@@ -90359,8 +90449,7 @@
     for (let i = 0; i < a.length; i += 1) if (a[i] !== b[i]) return false;
     return true;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useProgressiveRendering/useProgressiveRendering.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useProgressiveRendering/useProgressiveRendering.mjs
 var EMPTY_PLANS = /* @__PURE__ */ new Map();
 /** Rounds revealed per tick. One round adds a batch to every series at once. */
 var REVEAL_ROUNDS_PER_FRAME = 1;
@@ -90454,8 +90543,7 @@
     plans: EMPTY_PLANS,
     revealedRounds: 0
 } });
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/allPlugins.mjs
+// node_modules/@mui/x-charts/internals/plugins/allPlugins.mjs
 var DEFAULT_PLUGINS = [
     useChartZAxis,
     useChartBrush,
@@ -90468,8 +90556,7 @@
     useChartKeyboardNavigation,
     useProgressiveRendering
 ];
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsContainer/useChartsContainerProps.mjs
+// node_modules/@mui/x-charts/ChartsContainer/useChartsContainerProps.mjs
 var _excluded$46 = [
     "width",
     "height",
@@ -90572,8 +90659,7 @@
     baseToggleButton: ToggleButton,
     baseToggleButtonGroup: ToggleButtonGroup
 }, {});
-//#endregion
-//#region node_modules/@mui/x-charts/context/ChartsSlotsContext.mjs
+// node_modules/@mui/x-charts/context/ChartsSlotsContext.mjs
 var ChartsSlotsContext = /*#__PURE__*/ import_react.createContext(null);
 function ChartsSlotsProvider(props) {
     const { slots, slotProps = {}, defaultSlots, children } = props;
@@ -90590,8 +90676,7 @@
         children
     });
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/findMinMax.mjs
+// node_modules/@mui/x-charts/internals/findMinMax.mjs
 /**
 * Efficiently finds the minimum and maximum values in an array of numbers.
 * This functions helps preventing maximum call stack errors when dealing with large datasets.
@@ -90608,8 +90693,7 @@
     }
     return [min, max];
 }
-//#endregion
-//#region node_modules/@mui/x-charts/BarChart/seriesConfig/bar/extremums.mjs
+// node_modules/@mui/x-charts/BarChart/seriesConfig/bar/extremums.mjs
 var createResult = (data, direction) => {
     if (direction === "x") return {
         x: data,
@@ -90660,8 +90744,7 @@
     if (Object.keys(params.series).some((seriesId) => params.series[seriesId].layout === "horizontal")) return getBaseExtremum(params);
     return getValueExtremum("y")(params);
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/stacking/offset/offsetDiverging.mjs
+// node_modules/@mui/x-charts/internals/stacking/offset/offsetDiverging.mjs
 /**
 * Positive values are stacked above zero, while negative values are stacked below zero.
 *
@@ -90701,8 +90784,7 @@
         }
     }
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/stacking/stackSeries.mjs
+// node_modules/@mui/x-charts/internals/stacking/stackSeries.mjs
 var StackOrder = {
     /**
     * Series order such that the earliest series (according to the maximum value) is at the bottom.
@@ -90782,8 +90864,7 @@
     });
     return stackingGroups;
 };
-//#endregion
-//#region node_modules/@mui/x-charts/BarChart/seriesConfig/bar/seriesProcessor.mjs
+// node_modules/@mui/x-charts/BarChart/seriesConfig/bar/seriesProcessor.mjs
 var barValueFormatter = (v) => v == null ? "" : v.toLocaleString();
 var seriesProcessor$3 = (params, dataset, isItemVisible) => {
     const { seriesOrder, series } = params;
@@ -90852,8 +90933,7 @@
         series: completedSeries
     };
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/legendUtils.mjs
+// node_modules/@mui/x-charts/internals/legendUtils.mjs
 /** One legend item per series (bar, scatter, rangeBar, radar). */
 function getSeriesLegendItems(type, params, defaultMarkType) {
     const { seriesOrder, series } = params;
@@ -90870,11 +90950,9 @@
         return acc;
     }, []);
 }
-//#endregion
-//#region node_modules/@mui/x-charts/BarChart/seriesConfig/bar/legend.mjs
+// node_modules/@mui/x-charts/BarChart/seriesConfig/bar/legend.mjs
 var legendGetter$3 = (series) => getSeriesLegendItems("bar", series);
-//#endregion
-//#region node_modules/@mui/x-charts/BarChart/seriesConfig/bar/getColor.mjs
+// node_modules/@mui/x-charts/BarChart/seriesConfig/bar/getColor.mjs
 var getColor$2 = (series, xAxis, yAxis) => {
     const verticalLayout = series.layout === "vertical";
     return resolveColorProcessor({
@@ -90884,8 +90962,7 @@
         categoryValues: verticalLayout ? xAxis?.data : yAxis?.data
     });
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartKeyboardNavigation/utils/getPreviousNonEmptySeries.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartKeyboardNavigation/utils/getPreviousNonEmptySeries.mjs
 /**
 * Returns the previous series type and id that contains some data.
 * Returns `null` if no other series have data.
@@ -90897,8 +90974,7 @@
     if (currentSeriesIndex <= 0) return nonEmptySeries[nonEmptySeries.length - 1];
     return nonEmptySeries[(currentSeriesIndex - 1 + nonEmptySeries.length) % nonEmptySeries.length];
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartKeyboardNavigation/utils/getMaxSeriesLength.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartKeyboardNavigation/utils/getMaxSeriesLength.mjs
 function getMaxSeriesLength(series, availableSeriesTypes) {
     return Object.keys(series).filter((type) => availableSeriesTypes.has(type)).flatMap((type) => {
         const seriesOfType = series[type];
@@ -90909,8 +90985,7 @@
         }).map((seriesId) => seriesOfType.series[seriesId].data.length);
     }).reduce((maxLengths, length) => Math.max(maxLengths, length), 0);
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartKeyboardNavigation/utils/getNextNonEmptySeries.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/useChartKeyboardNavigation/utils/getNextNonEmptySeries.mjs
 /**
 * Returns the next series type and id that contains some data.
 * Returns `null` if no other series have data.
@@ -90924,15 +90999,13 @@
     if (nonEmptySeries.length === 0) return null;
     return nonEmptySeries[((type !== void 0 && seriesId !== void 0 ? nonEmptySeries.findIndex((seriesItem) => seriesItem.type === type && seriesItem.seriesId === seriesId) : -1) + 1) % nonEmptySeries.length];
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/seriesHasData.mjs
+// node_modules/@mui/x-charts/internals/seriesHasData.mjs
 function seriesHasData(series, type, seriesId) {
     if (type === "sankey") return false;
     const data = series[type]?.series[seriesId]?.data;
     return data != null && data.length > 0;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/commonNextFocusItem.mjs
+// node_modules/@mui/x-charts/internals/commonNextFocusItem.mjs
 /**
 * The item the navigators work on. Decoupled from the public `FocusedItemIdentifier` because
 * navigation is position-based: series keyed differently (e.g. `mapShape`, keyed by `name`)
@@ -91062,8 +91135,7 @@
         };
     };
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/createCommonKeyboardFocusHandler.mjs
+// node_modules/@mui/x-charts/internals/createCommonKeyboardFocusHandler.mjs
 /**
 * Create a keyboard focus handler for common use cases where focused item are defined by the series is and data index.
 */
@@ -91079,11 +91151,9 @@
     };
     return keyboardFocusHandler;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/BarChart/seriesConfig/bar/keyboardFocusHandler.mjs
+// node_modules/@mui/x-charts/BarChart/seriesConfig/bar/keyboardFocusHandler.mjs
 var keyboardFocusHandler$3 = createCommonKeyboardFocusHandler(composableCartesianSeriesTypes, false, false);
-//#endregion
-//#region node_modules/@mui/x-charts/internals/getLineLikeTooltip.mjs
+// node_modules/@mui/x-charts/internals/getLineLikeTooltip.mjs
 function getLineLikeTooltip(params, options = {}) {
     const { series, getColor, identifier } = params;
     if (!identifier || identifier.dataIndex === void 0) return null;
@@ -91100,8 +91170,7 @@
         markType: series.labelMarkType
     }, options.includeMarkShape && "showMark" in series && { markShape: series.showMark ? series.shape : void 0 });
 }
-//#endregion
-//#region node_modules/@mui/x-charts/BarChart/seriesConfig/bar/tooltip.mjs
+// node_modules/@mui/x-charts/BarChart/seriesConfig/bar/tooltip.mjs
 var tooltipGetter$3 = (params) => getLineLikeTooltip(params, { skipNullValues: true });
 var axisTooltipGetter$1 = (series) => {
     return Object.values(series).map((s) => s.layout === "horizontal" ? {
@@ -91112,8 +91181,7 @@
         axisId: s.xAxisId
     });
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/createGetBarDimensions.mjs
+// node_modules/@mui/x-charts/internals/createGetBarDimensions.mjs
 function shouldInvertStartCoordinate(verticalLayout, baseValue, reverse) {
     const invertStartCoordinate = verticalLayout && baseValue > 0 || !verticalLayout && baseValue < 0;
     return reverse ? !invertStartCoordinate : invertStartCoordinate;
@@ -91147,8 +91215,7 @@
         };
     };
 }
-//#endregion
-//#region node_modules/@mui/x-charts/BarChart/seriesConfig/bar/tooltipPosition.mjs
+// node_modules/@mui/x-charts/BarChart/seriesConfig/bar/tooltipPosition.mjs
 var selectorTooltipItemPosition$3 = createSelectorMemoized(selectorChartsTooltipItem, selectorChartSeriesProcessed, selectorChartXAxis, selectorChartYAxis, function selectorTooltipItemPosition(identifier, series, xAxes, yAxes, placement) {
     if (!identifier || identifier.type !== "bar" || identifier.dataIndex === void 0) return null;
     const itemSeries = series.bar?.series[identifier.seriesId];
@@ -91185,16 +91252,14 @@
         };
     }
 });
-//#endregion
-//#region node_modules/@mui/x-charts/BarChart/seriesConfig/bar/getSeriesWithDefaultValues.mjs
+// node_modules/@mui/x-charts/BarChart/seriesConfig/bar/getSeriesWithDefaultValues.mjs
 function getSeriesWithDefaultValues$3(seriesData, seriesIndex, colors) {
     return _extends({}, seriesData, {
         id: seriesData.id ?? `auto-generated-id-${seriesIndex}`,
         color: seriesData.color ?? colors[seriesIndex % colors.length]
     });
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/identifierSerializer.mjs
+// node_modules/@mui/x-charts/internals/identifierSerializer.mjs
 var typeSerializer = (type) => `Type(${type})`;
 var seriesIdSerializer = (id) => `Series(${id})`;
 var dataIndexSerializer = (dataIndex) => dataIndex === void 0 ? "" : `Index(${dataIndex})`;
@@ -91208,8 +91273,7 @@
 var identifierSerializerSeriesIdDataIndex = (identifier) => {
     return `${typeSerializer(identifier.type)}${seriesIdSerializer(identifier.seriesId)}${dataIndexSerializer(identifier.dataIndex)}`;
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/identifierCleaner.mjs
+// node_modules/@mui/x-charts/internals/identifierCleaner.mjs
 /**
 * Cleans an identifier by extracting only type, seriesId, and dataIndex properties.
 * This is the common cleaner for most series types (bar, line, pie, scatter, radar, etc.).
@@ -91225,8 +91289,7 @@
         dataIndex: identifier.dataIndex
     };
 };
-//#endregion
-//#region node_modules/@mui/x-charts/BarChart/seriesConfig/bar/descriptionGetter.mjs
+// node_modules/@mui/x-charts/BarChart/seriesConfig/bar/descriptionGetter.mjs
 var descriptionGetter$3 = (params) => {
     const { identifier, series, xAxis, yAxis, localeText } = params;
     const label = getLabel(series.label, "tooltip");
@@ -91246,8 +91309,7 @@
         seriesLabel: label
     });
 };
-//#endregion
-//#region node_modules/@mui/x-charts/BarChart/seriesConfig/index.mjs
+// node_modules/@mui/x-charts/BarChart/seriesConfig/index.mjs
 var barSeriesConfig = {
     seriesProcessor: seriesProcessor$3,
     colorProcessor: getColor$2,
@@ -91266,8 +91328,7 @@
     isHighlightedCreator: createIsHighlighted,
     isFadedCreator: createIsFaded
 };
-//#endregion
-//#region node_modules/@mui/x-charts/LineChart/seriesConfig/extremums.mjs
+// node_modules/@mui/x-charts/LineChart/seriesConfig/extremums.mjs
 var getExtremumX$1 = (params) => {
     const { axis } = params;
     return findMinMax(axis.data ?? []);
@@ -91305,8 +91366,7 @@
         return [Math.min(seriesMin, acc[0]), Math.max(seriesMax, acc[1])];
     }, [Infinity, -Infinity]);
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/processLineLikeSeries.mjs
+// node_modules/@mui/x-charts/internals/processLineLikeSeries.mjs
 var defaultShapes = [
     "circle",
     "square",
@@ -91383,11 +91443,9 @@
         series: completedSeries
     };
 }
-//#endregion
-//#region node_modules/@mui/x-charts/LineChart/seriesConfig/seriesProcessor.mjs
+// node_modules/@mui/x-charts/LineChart/seriesConfig/seriesProcessor.mjs
 var seriesProcessor$2 = (params, dataset, isItemVisible) => processLineLikeSeries(params, dataset, isItemVisible, "line");
-//#endregion
-//#region node_modules/@mui/x-charts/LineChart/seriesConfig/legend.mjs
+// node_modules/@mui/x-charts/LineChart/seriesConfig/legend.mjs
 var legendGetter$2 = (params) => {
     const { seriesOrder, series } = params;
     return seriesOrder.reduce((acc, seriesId) => {
@@ -91404,8 +91462,7 @@
         return acc;
     }, []);
 };
-//#endregion
-//#region node_modules/@mui/x-charts/LineChart/seriesConfig/tooltip.mjs
+// node_modules/@mui/x-charts/LineChart/seriesConfig/tooltip.mjs
 var tooltipGetter$2 = (params) => getLineLikeTooltip(params, { includeMarkShape: true });
 var axisTooltipGetter = (series) => {
     return Object.values(series).map((s) => ({
@@ -91413,15 +91470,13 @@
         axisId: s.xAxisId
     }));
 };
-//#endregion
-//#region node_modules/@mui/x-charts/LineChart/seriesConfig/getSeriesWithDefaultValues.mjs
+// node_modules/@mui/x-charts/LineChart/seriesConfig/getSeriesWithDefaultValues.mjs
 var getSeriesWithDefaultValues$2 = (seriesData, seriesIndex, colors) => _extends({}, seriesData, {
     id: seriesData.id ?? `auto-generated-id-${seriesIndex}`,
     color: seriesData.color ?? colors[seriesIndex % colors.length],
     curve: seriesData.curve ?? "monotoneX"
 });
-//#endregion
-//#region node_modules/@mui/x-charts/LineChart/seriesConfig/tooltipPosition.mjs
+// node_modules/@mui/x-charts/LineChart/seriesConfig/tooltipPosition.mjs
 var selectorTooltipItemPosition$2 = createSelectorMemoized(selectorChartsTooltipItem, selectorChartSeriesProcessed, selectorChartXAxis, selectorChartYAxis, function selectorTooltipItemPosition(identifier, series, xAxes, yAxes) {
     if (!identifier || identifier.type !== "line" || identifier.dataIndex === void 0) return null;
     const itemSeries = series.line?.series[identifier.seriesId];
@@ -91437,8 +91492,7 @@
         y: yAxis.scale(yValue)
     };
 });
-//#endregion
-//#region node_modules/@mui/x-charts/LineChart/seriesConfig/curveEvaluation.mjs
+// node_modules/@mui/x-charts/LineChart/seriesConfig/curveEvaluation.mjs
 /**
 * A straight line segment.
 */
@@ -91540,8 +91594,7 @@
     }
     return null;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/LineChart/seriesConfig/getItemAtPosition.mjs
+// node_modules/@mui/x-charts/LineChart/seriesConfig/getItemAtPosition.mjs
 /**
 * For a continuous x-axis, find the two data indices that bracket the pointer's x position.
 * For ordinal axes, returns the single matching index (left === right).
@@ -91732,11 +91785,9 @@
     }
     return closestItem;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/LineChart/seriesConfig/keyboardFocusHandler.mjs
+// node_modules/@mui/x-charts/LineChart/seriesConfig/keyboardFocusHandler.mjs
 var keyboardFocusHandler$2 = createCommonKeyboardFocusHandler(composableCartesianSeriesTypes, false, false);
-//#endregion
-//#region node_modules/@mui/x-charts/LineChart/seriesConfig/descriptionGetter.mjs
+// node_modules/@mui/x-charts/LineChart/seriesConfig/descriptionGetter.mjs
 var descriptionGetter$2 = (params) => {
     const { identifier, series, xAxis, localeText } = params;
     const label = getLabel(series.label, "tooltip");
@@ -91757,8 +91808,7 @@
         seriesLabel: label
     });
 };
-//#endregion
-//#region node_modules/@mui/x-charts/LineChart/seriesConfig/index.mjs
+// node_modules/@mui/x-charts/LineChart/seriesConfig/index.mjs
 var lineSeriesConfig = {
     colorProcessor: getColor$3,
     seriesProcessor: seriesProcessor$2,
@@ -91777,8 +91827,7 @@
     isHighlightedCreator: createIsHighlighted,
     isFadedCreator: createIsFaded
 };
-//#endregion
-//#region node_modules/@mui/x-charts/PieChart/seriesConfig/seriesProcessor.mjs
+// node_modules/@mui/x-charts/PieChart/seriesConfig/seriesProcessor.mjs
 var getSortingComparator = (comparator = "none") => {
     if (typeof comparator === "function") return comparator;
     switch (comparator) {
@@ -91837,15 +91886,13 @@
         series: defaultizedSeries
     };
 };
-//#endregion
-//#region node_modules/@mui/x-charts/PieChart/seriesConfig/getColor.mjs
+// node_modules/@mui/x-charts/PieChart/seriesConfig/getColor.mjs
 var getColor$1 = (series) => {
     return (dataIndex) => {
         return series.data[dataIndex].color;
     };
 };
-//#endregion
-//#region node_modules/@mui/x-charts/PieChart/seriesConfig/legend.mjs
+// node_modules/@mui/x-charts/PieChart/seriesConfig/legend.mjs
 var legendGetter$1 = (params) => {
     const { seriesOrder, series } = params;
     return seriesOrder.reduce((acc, seriesId) => {
@@ -91864,8 +91911,7 @@
         return acc;
     }, []);
 };
-//#endregion
-//#region node_modules/@mui/x-charts/PieChart/seriesConfig/tooltip.mjs
+// node_modules/@mui/x-charts/PieChart/seriesConfig/tooltip.mjs
 var tooltipGetter$1 = (params) => {
     const { series, getColor, identifier } = params;
     if (!identifier || identifier.dataIndex === void 0) return null;
@@ -91883,8 +91929,7 @@
         markType: point.labelMarkType ?? series.labelMarkType
     };
 };
-//#endregion
-//#region node_modules/@mui/x-charts/PieChart/getPieCoordinates.mjs
+// node_modules/@mui/x-charts/PieChart/getPieCoordinates.mjs
 function getPieCoordinates(series, drawing) {
     const { height, width } = drawing;
     const { cx: cxParam, cy: cyParam } = series;
@@ -91895,8 +91940,7 @@
         availableRadius
     };
 }
-//#endregion
-//#region node_modules/@mui/x-charts/PieChart/seriesConfig/seriesLayout.mjs
+// node_modules/@mui/x-charts/PieChart/seriesConfig/seriesLayout.mjs
 var seriesLayout = (series, drawingArea) => {
     const seriesLayoutRecord = {};
     for (const seriesId of series.seriesOrder) {
@@ -91925,16 +91969,14 @@
     }
     return seriesLayoutRecord;
 };
-//#endregion
-//#region node_modules/@mui/x-charts/PieChart/seriesConfig/getSeriesWithDefaultValues.mjs
+// node_modules/@mui/x-charts/PieChart/seriesConfig/getSeriesWithDefaultValues.mjs
 var getSeriesWithDefaultValues$1 = (seriesData, seriesIndex, colors) => {
     return _extends({}, seriesData, {
         id: seriesData.id ?? `auto-generated-id-${seriesIndex}`,
         data: seriesData.data.map((d, index) => _extends({}, d, { color: d.color ?? colors[index % colors.length] }))
     });
 };
-//#endregion
-//#region node_modules/@mui/x-charts/PieChart/seriesConfig/tooltipPosition.mjs
+// node_modules/@mui/x-charts/PieChart/seriesConfig/tooltipPosition.mjs
 var selectorTooltipItemPosition$1 = createSelectorMemoized(selectorChartsTooltipItem, selectorChartSeriesProcessed, selectorChartSeriesLayout, function selectorTooltipItemPosition(identifier, series, seriesLayout, placement) {
     if (!identifier || identifier.type !== "pie" || identifier.dataIndex === void 0) return null;
     const itemSeries = series.pie?.series[identifier.seriesId];
@@ -91974,11 +92016,9 @@
         };
     }
 });
-//#endregion
-//#region node_modules/@mui/x-charts/PieChart/seriesConfig/keyboardFocusHandler.mjs
+// node_modules/@mui/x-charts/PieChart/seriesConfig/keyboardFocusHandler.mjs
 var keyboardFocusHandler$1 = createCommonKeyboardFocusHandler(/* @__PURE__ */ new Set(["pie"]));
-//#endregion
-//#region node_modules/@mui/x-charts/PieChart/seriesConfig/descriptionGetter.mjs
+// node_modules/@mui/x-charts/PieChart/seriesConfig/descriptionGetter.mjs
 var descriptionGetter$1 = (params) => {
     const { identifier, series, localeText } = params;
     const item = series.data[identifier.dataIndex];
@@ -91993,8 +92033,7 @@
         seriesLabel: label
     });
 };
-//#endregion
-//#region node_modules/@mui/x-charts/PieChart/seriesConfig/index.mjs
+// node_modules/@mui/x-charts/PieChart/seriesConfig/index.mjs
 var pieSeriesConfig = {
     colorProcessor: getColor$1,
     seriesProcessor: seriesProcessor$1,
@@ -92010,8 +92049,7 @@
     isHighlightedCreator: createIsHighlighted,
     isFadedCreator: createIsFaded
 };
-//#endregion
-//#region node_modules/@mui/x-charts/ScatterChart/seriesConfig/extremums.mjs
+// node_modules/@mui/x-charts/ScatterChart/seriesConfig/extremums.mjs
 var getExtremumX = (params) => {
     const { series, axis, isDefaultAxis, getFilters } = params;
     let min = Infinity;
@@ -92066,13 +92104,11 @@
     }
     return [min, max];
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/incompleteDatasetKeysError.mjs
+// node_modules/@mui/x-charts/internals/incompleteDatasetKeysError.mjs
 function incompleteDatasetKeysError(seriesType, seriesId, missingKeys) {
     throw new Error(formatErrorMessage$1(279, seriesType, seriesId, missingKeys.map((key) => `"${key}"`).join(", ")));
 }
-//#endregion
-//#region node_modules/@mui/x-charts/ScatterChart/seriesConfig/seriesProcessor.mjs
+// node_modules/@mui/x-charts/ScatterChart/seriesConfig/seriesProcessor.mjs
 var seriesProcessor = ({ series, seriesOrder }, dataset, isItemVisible) => {
     return {
         series: Object.fromEntries(Object.entries(series).map(([seriesId, seriesData]) => {
@@ -92109,8 +92145,7 @@
         seriesOrder
     };
 };
-//#endregion
-//#region node_modules/@mui/x-charts/ScatterChart/seriesConfig/getColor.mjs
+// node_modules/@mui/x-charts/ScatterChart/seriesConfig/getColor.mjs
 var getColor = (series, xAxis, yAxis, zAxis) => {
     const zColorScale = zAxis?.colorScale;
     const yColorScale = yAxis?.colorScale;
@@ -92159,22 +92194,18 @@
         });
     };
 };
-//#endregion
-//#region node_modules/@mui/x-charts/ScatterChart/seriesConfig/legend.mjs
+// node_modules/@mui/x-charts/ScatterChart/seriesConfig/legend.mjs
 var legendGetter = (series) => getSeriesLegendItems("scatter", series);
-//#endregion
-//#region node_modules/@mui/x-charts/ScatterChart/seriesConfig/tooltip.mjs
+// node_modules/@mui/x-charts/ScatterChart/seriesConfig/tooltip.mjs
 var tooltipGetter = (params) => getLineLikeTooltip(params);
-//#endregion
-//#region node_modules/@mui/x-charts/ScatterChart/seriesConfig/getSeriesWithDefaultValues.mjs
+// node_modules/@mui/x-charts/ScatterChart/seriesConfig/getSeriesWithDefaultValues.mjs
 var getSeriesWithDefaultValues = (seriesData, seriesIndex, colors) => {
     return _extends({}, seriesData, {
         id: seriesData.id ?? `auto-generated-id-${seriesIndex}`,
         color: seriesData.color ?? colors[seriesIndex % colors.length]
     });
 };
-//#endregion
-//#region node_modules/@mui/x-charts/ScatterChart/seriesConfig/tooltipPosition.mjs
+// node_modules/@mui/x-charts/ScatterChart/seriesConfig/tooltipPosition.mjs
 var selectorTooltipItemPosition = createSelectorMemoized(selectorChartsTooltipItem, selectorChartSeriesProcessed, selectorChartXAxis, selectorChartYAxis, function selectorTooltipItemPosition(identifier, series, xAxes, yAxes) {
     if (!identifier || identifier.type !== "scatter" || identifier.dataIndex === void 0) return null;
     const itemSeries = series.scatter?.series[identifier.seriesId];
@@ -92190,11 +92221,9 @@
         y: yAxis.scale(yValue)
     };
 });
-//#endregion
-//#region node_modules/@mui/x-charts/ScatterChart/seriesConfig/keyboardFocusHandler.mjs
+// node_modules/@mui/x-charts/ScatterChart/seriesConfig/keyboardFocusHandler.mjs
 var keyboardFocusHandler = createCommonKeyboardFocusHandler(composableCartesianSeriesTypes);
-//#endregion
-//#region node_modules/@mui/x-charts/ScatterChart/seriesConfig/descriptionGetter.mjs
+// node_modules/@mui/x-charts/ScatterChart/seriesConfig/descriptionGetter.mjs
 var descriptionGetter = (params) => {
     const { identifier, series, xAxis, yAxis, localeText } = params;
     const label = getLabel(series.label, "tooltip");
@@ -92215,8 +92244,7 @@
         seriesLabel: label
     });
 };
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/utils/defaultSeriesConfig.mjs
+// node_modules/@mui/x-charts/internals/plugins/utils/defaultSeriesConfig.mjs
 var defaultSeriesConfig = {
     bar: barSeriesConfig,
     scatter: {
@@ -92238,8 +92266,7 @@
     line: lineSeriesConfig,
     pie: pieSeriesConfig
 };
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsDataProvider/useChartsDataProviderProps.mjs
+// node_modules/@mui/x-charts/ChartsDataProvider/useChartsDataProviderProps.mjs
 var _excluded$45 = [
     "children",
     "localeText",
@@ -92269,8 +92296,7 @@
         slotProps
     };
 };
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsDataProvider/ChartsDataProvider.mjs
+// node_modules/@mui/x-charts/ChartsDataProvider/ChartsDataProvider.mjs
 /**
 * Orchestrates the data providers for the chart components and hooks.
 *
@@ -92310,8 +92336,7 @@
         })
     }) }));
 }
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsSurface/chartsSurfaceClasses.mjs
+// node_modules/@mui/x-charts/ChartsSurface/chartsSurfaceClasses.mjs
 function getSurfaceUtilityClass(slot) {
     return generateUtilityClass("MuiChartsSurface", slot);
 }
@@ -92319,8 +92344,7 @@
     return composeClasses({ root: ["root"] }, getSurfaceUtilityClass);
 };
 generateUtilityClasses("MuiChartsSurface", ["root"]);
-//#endregion
-//#region node_modules/@mui/x-charts/internals/components/ChartsAxesGradients/ChartsPiecewiseGradient.mjs
+// node_modules/@mui/x-charts/internals/components/ChartsAxesGradients/ChartsPiecewiseGradient.mjs
 function ChartsPiecewiseGradient(props) {
     const { isReversed, gradientId, size, direction, scale, colorMap } = props;
     if (size <= 0) return null;
@@ -92349,8 +92373,7 @@
         })
     });
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/components/ChartsAxesGradients/ChartsContinuousGradient.mjs
+// node_modules/@mui/x-charts/internals/components/ChartsAxesGradients/ChartsContinuousGradient.mjs
 var PX_PRECISION$1 = 10;
 function ChartsContinuousGradient(props) {
     const { gradientUnits, isReversed, gradientId, size, direction, scale, colorScale, colorMap } = props;
@@ -92384,8 +92407,7 @@
         })
     });
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/components/ChartsAxesGradients/ChartsContinuousGradientObjectBound.mjs
+// node_modules/@mui/x-charts/internals/components/ChartsAxesGradients/ChartsContinuousGradientObjectBound.mjs
 var PX_PRECISION = 10;
 var getDirection = (isReversed) => {
     if (isReversed) return {
@@ -92426,8 +92448,7 @@
         })
     }));
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/components/ChartsAxesGradients/ChartsAxesGradients.mjs
+// node_modules/@mui/x-charts/internals/components/ChartsAxesGradients/ChartsAxesGradients.mjs
 function ChartsAxesGradients() {
     const { top, height, bottom, left, width, right } = useDrawingArea();
     const svgHeight = top + height + bottom;
@@ -92510,8 +92531,7 @@
         })
     ] });
 }
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsSvgLayer/chartsSvgLayerClasses.mjs
+// node_modules/@mui/x-charts/ChartsSvgLayer/chartsSvgLayerClasses.mjs
 function getSvgLayerUtilityClass(slot) {
     return generateUtilityClass("MuiChartsSvgLayer", slot);
 }
@@ -92519,8 +92539,7 @@
     return composeClasses({ root: ["root"] }, getSvgLayerUtilityClass);
 };
 generateUtilityClasses("MuiChartsSvgLayer", ["root"]);
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsSvgLayer/ChartsSvgLayer.mjs
+// node_modules/@mui/x-charts/ChartsSvgLayer/ChartsSvgLayer.mjs
 var _excluded$44 = ["children", "className"];
 var ChartsSvgLayerStyles = styled("svg", {
     name: "MuiChartsSvgLayer",
@@ -92563,8 +92582,7 @@
         children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(ChartsAxesGradients, {}), hasIntrinsicSize && children]
     }));
 });
-//#endregion
-//#region node_modules/@mui/x-charts/internals/plugins/featurePlugins/shared/useRegisterPointerInteractions.mjs
+// node_modules/@mui/x-charts/internals/plugins/featurePlugins/shared/useRegisterPointerInteractions.mjs
 /**
 * Hook that registers pointer interaction handlers on the chart container.
 * It iterates through all series configs' `getItemAtPosition` to find which
@@ -92639,8 +92657,7 @@
         store.state.seriesConfig.config
     ]);
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/components/ChartsAccessibilityProxy/useDescription.mjs
+// node_modules/@mui/x-charts/internals/components/ChartsAccessibilityProxy/useDescription.mjs
 /**
 * Get the message associated to the focused item.
 * @returns {string | null} the accessibility description linked to the focused item
@@ -92677,8 +92694,7 @@
     }
     return descriptionGetter(descriptionParams);
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/components/ChartsAccessibilityProxy/useZoomAnnouncement.mjs
+// node_modules/@mui/x-charts/internals/components/ChartsAccessibilityProxy/useZoomAnnouncement.mjs
 /**
 * Get the message announcing the visible range of the zoomable axes.
 *
@@ -92724,8 +92740,7 @@
     }, [announcement]);
     return message;
 }
-//#endregion
-//#region node_modules/@mui/x-charts/internals/components/ChartsAccessibilityProxy/ChartsAccessibilityProxy.mjs
+// node_modules/@mui/x-charts/internals/components/ChartsAccessibilityProxy/ChartsAccessibilityProxy.mjs
 /**
 * Make the proxy looks like a layer.
 * Having a non-zero size is important for some screen readers to announce the content.
@@ -92821,8 +92836,7 @@
         children: zoomMessage
     })] });
 }
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsLayerContainer/ChartsLayerContainer.mjs
+// node_modules/@mui/x-charts/ChartsLayerContainer/ChartsLayerContainer.mjs
 var _excluded$43 = [
     "children",
     "title",
@@ -92897,8 +92911,7 @@
         ]
     }));
 });
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsSurface/ChartsSurface.mjs
+// node_modules/@mui/x-charts/ChartsSurface/ChartsSurface.mjs
 var _excluded$42 = [
     "children",
     "className",
@@ -92932,11 +92945,9 @@
         children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ChartsSvgLayer, _extends({}, other, { children }))
     });
 });
-//#endregion
-//#region node_modules/@mui/x-charts/Toolbar/chartToolbarClasses.mjs
+// node_modules/@mui/x-charts/Toolbar/chartToolbarClasses.mjs
 var chartsToolbarClasses = generateUtilityClasses("MuiChartsToolbar", ["root"]);
-//#endregion
-//#region node_modules/@mui/x-charts/ChartsWrapper/ChartsWrapper.mjs
+// node_modules/@mui/x-charts/ChartsWrapper/ChartsWrapper.mjs
 var _excluded$41 = [
     "children",
     "sx",
@@ -93040,8 +93051,7 @@
         width: propsWidth
     }, other, { children }));
 });
-//#endregion
-//#region node_modules/@mui/x-charts/LineChart/FocusedLineMark.mjs
+// node_modules/@mui/x-charts/LineChart/FocusedLineMark.mjs
 var RADIUS = 6;
 function FocusedLineMark() {
     const theme = useTheme();
@@ -93067,8 +93077,7 @@
         ry: 3
     });
 }
-//#endregion
-//#region node_modules/@mui/x-charts/LineChart/LineChart.mjs
+// node_modules/@mui/x-charts/LineChart/LineChart.mjs
 /**
 * Demos:
 *
@@ -93115,8 +93124,7 @@
         ]
     })) }));
 });
-//#endregion
-//#region src/pages/SchedulePage/ScheduleChart.tsx
+// src/pages/SchedulePage/ScheduleChart.tsx
 var THRESHOLD_F = 82;
 var THRESHOLD_C = farenheitToCelcius(THRESHOLD_F);
 var AREA_ALPHA = .35;
@@ -93321,8 +93329,7 @@
         })
     });
 }
-//#endregion
-//#region src/pages/SchedulePage/SchedulePage.tsx
+// src/pages/SchedulePage/SchedulePage.tsx
 var getAdjustedDayOfWeek = () => {
     const now = (0, import_moment_timezone.default)();
     if (now.hour() < 12) return now.subtract(1, "day").format("dddd").toLocaleLowerCase();
@@ -93395,8 +93402,7 @@
         ]
     });
 }
-//#endregion
-//#region src/pages/DataPage/Header.tsx
+// src/pages/DataPage/Header.tsx
 function Header({ title, icon }) {
     const navigate = useNavigate();
     return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
@@ -93427,8 +93433,7 @@
         })]
     });
 }
-//#endregion
-//#region src/components/VitalsLineChart.tsx
+// src/components/VitalsLineChart.tsx
 function downsampleData(data, factor) {
     if (!Number.isFinite(factor) || factor <= 1) return [...data];
     return data.filter((_, i) => i % factor === 0);
@@ -93533,13 +93538,11 @@
         ]
     });
 }
-//#endregion
-//#region node_modules/d3-axis/src/identity.js
+// node_modules/d3-axis/src/identity.js
 function identity_default(x) {
     return x;
 }
-//#endregion
-//#region node_modules/d3-axis/src/axis.js
+// node_modules/d3-axis/src/axis.js
 var top = 1;
 var right = 2;
 var bottom = 3;
@@ -93633,8 +93636,7 @@
 function axisLeft(scale) {
     return axis(left, scale);
 }
-//#endregion
-//#region node_modules/d3-dispatch/src/dispatch.js
+// node_modules/d3-dispatch/src/dispatch.js
 var noop$2 = { value: () => {} };
 function dispatch() {
     for (var i = 0, n = arguments.length, _ = {}, t; i < n; ++i) {
@@ -93706,8 +93708,7 @@
     xml: "http://www.w3.org/XML/1998/namespace",
     xmlns: "http://www.w3.org/2000/xmlns/"
 };
-//#endregion
-//#region node_modules/d3-selection/src/namespace.js
+// node_modules/d3-selection/src/namespace.js
 function namespace_default(name) {
     var prefix = name += "", i = prefix.indexOf(":");
     if (i >= 0 && (prefix = name.slice(0, i)) !== "xmlns") name = name.slice(i + 1);
@@ -93716,8 +93717,7 @@
         local: name
     } : name;
 }
-//#endregion
-//#region node_modules/d3-selection/src/creator.js
+// node_modules/d3-selection/src/creator.js
 function creatorInherit(name) {
     return function() {
         var document = this.ownerDocument, uri = this.namespaceURI;
@@ -93733,16 +93733,14 @@
     var fullname = namespace_default(name);
     return (fullname.local ? creatorFixed : creatorInherit)(fullname);
 }
-//#endregion
-//#region node_modules/d3-selection/src/selector.js
+// node_modules/d3-selection/src/selector.js
 function none() {}
 function selector_default(selector) {
     return selector == null ? none : function() {
         return this.querySelector(selector);
     };
 }
-//#endregion
-//#region node_modules/d3-selection/src/selection/select.js
+// node_modules/d3-selection/src/selection/select.js
 function select_default$2(select) {
     if (typeof select !== "function") select = selector_default(select);
     for (var groups = this._groups, m = groups.length, subgroups = new Array(m), j = 0; j < m; ++j) for (var group = groups[j], n = group.length, subgroup = subgroups[j] = new Array(n), node, subnode, i = 0; i < n; ++i) if ((node = group[i]) && (subnode = select.call(node, node.__data__, i, group))) {
@@ -93751,13 +93749,11 @@
     }
     return new Selection$1(subgroups, this._parents);
 }
-//#endregion
-//#region node_modules/d3-selection/src/array.js
+// node_modules/d3-selection/src/array.js
 function array(x) {
     return x == null ? [] : Array.isArray(x) ? x : Array.from(x);
 }
-//#endregion
-//#region node_modules/d3-selection/src/selectorAll.js
+// node_modules/d3-selection/src/selectorAll.js
 function empty() {
     return [];
 }
@@ -93766,8 +93762,7 @@
         return this.querySelectorAll(selector);
     };
 }
-//#endregion
-//#region node_modules/d3-selection/src/selection/selectAll.js
+// node_modules/d3-selection/src/selection/selectAll.js
 function arrayAll(select) {
     return function() {
         return array(select.apply(this, arguments));
@@ -93782,8 +93777,7 @@
     }
     return new Selection$1(subgroups, parents);
 }
-//#endregion
-//#region node_modules/d3-selection/src/matcher.js
+// node_modules/d3-selection/src/matcher.js
 function matcher_default(selector) {
     return function() {
         return this.matches(selector);
@@ -93794,8 +93788,7 @@
         return node.matches(selector);
     };
 }
-//#endregion
-//#region node_modules/d3-selection/src/selection/selectChild.js
+// node_modules/d3-selection/src/selection/selectChild.js
 var find = Array.prototype.find;
 function childFind(match) {
     return function() {
@@ -93808,8 +93801,7 @@
 function selectChild_default(match) {
     return this.select(match == null ? childFirst : childFind(typeof match === "function" ? match : childMatcher(match)));
 }
-//#endregion
-//#region node_modules/d3-selection/src/selection/selectChildren.js
+// node_modules/d3-selection/src/selection/selectChildren.js
 var filter = Array.prototype.filter;
 function children() {
     return Array.from(this.children);
@@ -93822,20 +93814,17 @@
 function selectChildren_default(match) {
     return this.selectAll(match == null ? children : childrenFilter(typeof match === "function" ? match : childMatcher(match)));
 }
-//#endregion
-//#region node_modules/d3-selection/src/selection/filter.js
+// node_modules/d3-selection/src/selection/filter.js
 function filter_default$1(match) {
     if (typeof match !== "function") match = matcher_default(match);
     for (var groups = this._groups, m = groups.length, subgroups = new Array(m), j = 0; j < m; ++j) for (var group = groups[j], n = group.length, subgroup = subgroups[j] = [], node, i = 0; i < n; ++i) if ((node = group[i]) && match.call(node, node.__data__, i, group)) subgroup.push(node);
     return new Selection$1(subgroups, this._parents);
 }
-//#endregion
-//#region node_modules/d3-selection/src/selection/sparse.js
+// node_modules/d3-selection/src/selection/sparse.js
 function sparse_default(update) {
     return new Array(update.length);
 }
-//#endregion
-//#region node_modules/d3-selection/src/selection/enter.js
+// node_modules/d3-selection/src/selection/enter.js
 function enter_default() {
     return new Selection$1(this._enter || this._groups.map(sparse_default), this._parents);
 }
@@ -93861,15 +93850,13 @@
         return this._parent.querySelectorAll(selector);
     }
 };
-//#endregion
-//#region node_modules/d3-selection/src/constant.js
+// node_modules/d3-selection/src/constant.js
 function constant_default(x) {
     return function() {
         return x;
     };
 }
-//#endregion
-//#region node_modules/d3-selection/src/selection/data.js
+// node_modules/d3-selection/src/selection/data.js
 function bindIndex(parent, group, enter, update, exit, data) {
     var i = 0, node, groupLength = group.length, dataLength = data.length;
     for (; i < dataLength; ++i) if (node = group[i]) {
@@ -93919,13 +93906,11 @@
 function arraylike(data) {
     return typeof data === "object" && "length" in data ? data : Array.from(data);
 }
-//#endregion
-//#region node_modules/d3-selection/src/selection/exit.js
+// node_modules/d3-selection/src/selection/exit.js
 function exit_default() {
     return new Selection$1(this._exit || this._groups.map(sparse_default), this._parents);
 }
-//#endregion
-//#region node_modules/d3-selection/src/selection/join.js
+// node_modules/d3-selection/src/selection/join.js
 function join_default(onenter, onupdate, onexit) {
     var enter = this.enter(), update = this, exit = this.exit();
     if (typeof onenter === "function") {
@@ -93940,16 +93925,14 @@
     else onexit(exit);
     return enter && update ? enter.merge(update).order() : update;
 }
-//#endregion
-//#region node_modules/d3-selection/src/selection/merge.js
+// node_modules/d3-selection/src/selection/merge.js
 function merge_default$1(context) {
     var selection = context.selection ? context.selection() : context;
     for (var groups0 = this._groups, groups1 = selection._groups, m0 = groups0.length, m1 = groups1.length, m = Math.min(m0, m1), merges = new Array(m0), j = 0; j < m; ++j) for (var group0 = groups0[j], group1 = groups1[j], n = group0.length, merge = merges[j] = new Array(n), node, i = 0; i < n; ++i) if (node = group0[i] || group1[i]) merge[i] = node;
     for (; j < m0; ++j) merges[j] = groups0[j];
     return new Selection$1(merges, this._parents);
 }
-//#endregion
-//#region node_modules/d3-selection/src/selection/order.js
+// node_modules/d3-selection/src/selection/order.js
 function order_default() {
     for (var groups = this._groups, j = -1, m = groups.length; ++j < m;) for (var group = groups[j], i = group.length - 1, next = group[i], node; --i >= 0;) if (node = group[i]) {
         if (next && node.compareDocumentPosition(next) ^ 4) next.parentNode.insertBefore(node, next);
@@ -93957,8 +93940,7 @@
     }
     return this;
 }
-//#endregion
-//#region node_modules/d3-selection/src/selection/sort.js
+// node_modules/d3-selection/src/selection/sort.js
 function sort_default(compare) {
     if (!compare) compare = ascending;
     function compareNode(a, b) {
@@ -93973,21 +93955,18 @@
 function ascending(a, b) {
     return a < b ? -1 : a > b ? 1 : a >= b ? 0 : NaN;
 }
-//#endregion
-//#region node_modules/d3-selection/src/selection/call.js
+// node_modules/d3-selection/src/selection/call.js
 function call_default() {
     var callback = arguments[0];
     arguments[0] = this;
     callback.apply(null, arguments);
     return this;
 }
-//#endregion
-//#region node_modules/d3-selection/src/selection/nodes.js
+// node_modules/d3-selection/src/selection/nodes.js
 function nodes_default() {
     return Array.from(this);
 }
-//#endregion
-//#region node_modules/d3-selection/src/selection/node.js
+// node_modules/d3-selection/src/selection/node.js
 function node_default() {
     for (var groups = this._groups, j = 0, m = groups.length; j < m; ++j) for (var group = groups[j], i = 0, n = group.length; i < n; ++i) {
         var node = group[i];
@@ -93995,26 +93974,22 @@
     }
     return null;
 }
-//#endregion
-//#region node_modules/d3-selection/src/selection/size.js
+// node_modules/d3-selection/src/selection/size.js
 function size_default() {
     let size = 0;
     for (const node of this) ++size;
     return size;
 }
-//#endregion
-//#region node_modules/d3-selection/src/selection/empty.js
+// node_modules/d3-selection/src/selection/empty.js
 function empty_default() {
     return !this.node();
 }
-//#endregion
-//#region node_modules/d3-selection/src/selection/each.js
+// node_modules/d3-selection/src/selection/each.js
 function each_default(callback) {
     for (var groups = this._groups, j = 0, m = groups.length; j < m; ++j) for (var group = groups[j], i = 0, n = group.length, node; i < n; ++i) if (node = group[i]) callback.call(node, node.__data__, i, group);
     return this;
 }
-//#endregion
-//#region node_modules/d3-selection/src/selection/attr.js
+// node_modules/d3-selection/src/selection/attr.js
 function attrRemove$1(name) {
     return function() {
         this.removeAttribute(name);
@@ -94057,13 +94032,11 @@
     }
     return this.each((value == null ? fullname.local ? attrRemoveNS$1 : attrRemove$1 : typeof value === "function" ? fullname.local ? attrFunctionNS$1 : attrFunction$1 : fullname.local ? attrConstantNS$1 : attrConstant$1)(fullname, value));
 }
-//#endregion
-//#region node_modules/d3-selection/src/window.js
+// node_modules/d3-selection/src/window.js
 function window_default(node) {
     return node.ownerDocument && node.ownerDocument.defaultView || node.document && node || node.defaultView;
 }
-//#endregion
-//#region node_modules/d3-selection/src/selection/style.js
+// node_modules/d3-selection/src/selection/style.js
 function styleRemove$1(name) {
     return function() {
         this.style.removeProperty(name);
@@ -94087,8 +94060,7 @@
 function styleValue(node, name) {
     return node.style.getPropertyValue(name) || window_default(node).getComputedStyle(node, null).getPropertyValue(name);
 }
-//#endregion
-//#region node_modules/d3-selection/src/selection/property.js
+// node_modules/d3-selection/src/selection/property.js
 function propertyRemove(name) {
     return function() {
         delete this[name];
@@ -94109,8 +94081,7 @@
 function property_default(name, value) {
     return arguments.length > 1 ? this.each((value == null ? propertyRemove : typeof value === "function" ? propertyFunction : propertyConstant)(name, value)) : this.node()[name];
 }
-//#endregion
-//#region node_modules/d3-selection/src/selection/classed.js
+// node_modules/d3-selection/src/selection/classed.js
 function classArray(string) {
     return string.trim().split(/^|\s+/);
 }
@@ -94171,8 +94142,7 @@
     }
     return this.each((typeof value === "function" ? classedFunction : value ? classedTrue : classedFalse)(names, value));
 }
-//#endregion
-//#region node_modules/d3-selection/src/selection/text.js
+// node_modules/d3-selection/src/selection/text.js
 function textRemove() {
     this.textContent = "";
 }
@@ -94190,8 +94160,7 @@
 function text_default$1(value) {
     return arguments.length ? this.each(value == null ? textRemove : (typeof value === "function" ? textFunction$1 : textConstant$1)(value)) : this.node().textContent;
 }
-//#endregion
-//#region node_modules/d3-selection/src/selection/html.js
+// node_modules/d3-selection/src/selection/html.js
 function htmlRemove() {
     this.innerHTML = "";
 }
@@ -94209,32 +94178,28 @@
 function html_default(value) {
     return arguments.length ? this.each(value == null ? htmlRemove : (typeof value === "function" ? htmlFunction : htmlConstant)(value)) : this.node().innerHTML;
 }
-//#endregion
-//#region node_modules/d3-selection/src/selection/raise.js
+// node_modules/d3-selection/src/selection/raise.js
 function raise() {
     if (this.nextSibling) this.parentNode.appendChild(this);
 }
 function raise_default() {
     return this.each(raise);
 }
-//#endregion
-//#region node_modules/d3-selection/src/selection/lower.js
+// node_modules/d3-selection/src/selection/lower.js
 function lower() {
     if (this.previousSibling) this.parentNode.insertBefore(this, this.parentNode.firstChild);
 }
 function lower_default() {
     return this.each(lower);
 }
-//#endregion
-//#region node_modules/d3-selection/src/selection/append.js
+// node_modules/d3-selection/src/selection/append.js
 function append_default(name) {
     var create = typeof name === "function" ? name : creator_default(name);
     return this.select(function() {
         return this.appendChild(create.apply(this, arguments));
     });
 }
-//#endregion
-//#region node_modules/d3-selection/src/selection/insert.js
+// node_modules/d3-selection/src/selection/insert.js
 function constantNull() {
     return null;
 }
@@ -94244,8 +94209,7 @@
         return this.insertBefore(create.apply(this, arguments), select.apply(this, arguments) || null);
     });
 }
-//#endregion
-//#region node_modules/d3-selection/src/selection/remove.js
+// node_modules/d3-selection/src/selection/remove.js
 function remove() {
     var parent = this.parentNode;
     if (parent) parent.removeChild(this);
@@ -94253,8 +94217,7 @@
 function remove_default$1() {
     return this.each(remove);
 }
-//#endregion
-//#region node_modules/d3-selection/src/selection/clone.js
+// node_modules/d3-selection/src/selection/clone.js
 function selection_cloneShallow() {
     var clone = this.cloneNode(false), parent = this.parentNode;
     return parent ? parent.insertBefore(clone, this.nextSibling) : clone;
@@ -94266,13 +94229,11 @@
 function clone_default(deep) {
     return this.select(deep ? selection_cloneDeep : selection_cloneShallow);
 }
-//#endregion
-//#region node_modules/d3-selection/src/selection/datum.js
+// node_modules/d3-selection/src/selection/datum.js
 function datum_default(value) {
     return arguments.length ? this.property("__data__", value) : this.node().__data__;
 }
-//#endregion
-//#region node_modules/d3-selection/src/selection/on.js
+// node_modules/d3-selection/src/selection/on.js
 function contextListener(listener) {
     return function(event) {
         listener.call(this, event, this.__data__);
@@ -94334,8 +94295,7 @@
     for (i = 0; i < n; ++i) this.each(on(typenames[i], value, options));
     return this;
 }
-//#endregion
-//#region node_modules/d3-selection/src/selection/dispatch.js
+// node_modules/d3-selection/src/selection/dispatch.js
 function dispatchEvent(node, type, params) {
     var window = window_default(node), event = window.CustomEvent;
     if (typeof event === "function") event = new event(type, params);
@@ -94359,13 +94319,11 @@
 function dispatch_default(type, params) {
     return this.each((typeof params === "function" ? dispatchFunction : dispatchConstant)(type, params));
 }
-//#endregion
-//#region node_modules/d3-selection/src/selection/iterator.js
+// node_modules/d3-selection/src/selection/iterator.js
 function* iterator_default() {
     for (var groups = this._groups, j = 0, m = groups.length; j < m; ++j) for (var group = groups[j], i = 0, n = group.length, node; i < n; ++i) if (node = group[i]) yield node;
 }
-//#endregion
-//#region node_modules/d3-selection/src/selection/index.js
+// node_modules/d3-selection/src/selection/index.js
 var root = [null];
 function Selection$1(groups, parents) {
     this._groups = groups;
@@ -94415,13 +94373,11 @@
     dispatch: dispatch_default,
     [Symbol.iterator]: iterator_default
 };
-//#endregion
-//#region node_modules/d3-selection/src/select.js
+// node_modules/d3-selection/src/select.js
 function select_default$1(selector) {
     return typeof selector === "string" ? new Selection$1([[document.querySelector(selector)]], [document.documentElement]) : new Selection$1([[selector]], root);
 }
-//#endregion
-//#region node_modules/d3-transition/src/transition/schedule.js
+// node_modules/d3-transition/src/transition/schedule.js
 var emptyOn = dispatch("start", "end", "cancel", "interrupt");
 var emptyTween = [];
 function schedule_default(node, name, id, index, group, timing) {
@@ -94516,8 +94472,7 @@
         delete node.__transition;
     }
 }
-//#endregion
-//#region node_modules/d3-transition/src/interrupt.js
+// node_modules/d3-transition/src/interrupt.js
 function interrupt_default$1(node, name) {
     var schedules = node.__transition, schedule, active, empty = true, i;
     if (!schedules) return;
@@ -94535,15 +94490,13 @@
     }
     if (empty) delete node.__transition;
 }
-//#endregion
-//#region node_modules/d3-transition/src/selection/interrupt.js
+// node_modules/d3-transition/src/selection/interrupt.js
 function interrupt_default(name) {
     return this.each(function() {
         interrupt_default$1(this, name);
     });
 }
-//#endregion
-//#region node_modules/d3-transition/src/transition/tween.js
+// node_modules/d3-transition/src/transition/tween.js
 function tweenRemove(id, name) {
     var tween0, tween1;
     return function() {
@@ -94598,14 +94551,12 @@
         return get(node, id).value[name];
     };
 }
-//#endregion
-//#region node_modules/d3-transition/src/transition/interpolate.js
+// node_modules/d3-transition/src/transition/interpolate.js
 function interpolate_default(a, b) {
     var c;
     return (typeof b === "number" ? number_default : b instanceof color ? rgb_default : (c = color(b)) ? (b = c, rgb_default) : string_default)(a, b);
 }
-//#endregion
-//#region node_modules/d3-transition/src/transition/attr.js
+// node_modules/d3-transition/src/transition/attr.js
 function attrRemove(name) {
     return function() {
         this.removeAttribute(name);
@@ -94654,8 +94605,7 @@
     var fullname = namespace_default(name), i = fullname === "transform" ? interpolateTransformSvg : interpolate_default;
     return this.attrTween(name, typeof value === "function" ? (fullname.local ? attrFunctionNS : attrFunction)(fullname, i, tweenValue(this, "attr." + name, value)) : value == null ? (fullname.local ? attrRemoveNS : attrRemove)(fullname) : (fullname.local ? attrConstantNS : attrConstant)(fullname, i, value));
 }
-//#endregion
-//#region node_modules/d3-transition/src/transition/attrTween.js
+// node_modules/d3-transition/src/transition/attrTween.js
 function attrInterpolate(name, i) {
     return function(t) {
         this.setAttribute(name, i.call(this, t));
@@ -94694,8 +94644,7 @@
     var fullname = namespace_default(name);
     return this.tween(key, (fullname.local ? attrTweenNS : attrTween)(fullname, value));
 }
-//#endregion
-//#region node_modules/d3-transition/src/transition/delay.js
+// node_modules/d3-transition/src/transition/delay.js
 function delayFunction(id, value) {
     return function() {
         init(this, id).delay = +value.apply(this, arguments);
@@ -94710,8 +94659,7 @@
     var id = this._id;
     return arguments.length ? this.each((typeof value === "function" ? delayFunction : delayConstant)(id, value)) : get(this.node(), id).delay;
 }
-//#endregion
-//#region node_modules/d3-transition/src/transition/duration.js
+// node_modules/d3-transition/src/transition/duration.js
 function durationFunction(id, value) {
     return function() {
         set(this, id).duration = +value.apply(this, arguments);
@@ -94726,8 +94674,7 @@
     var id = this._id;
     return arguments.length ? this.each((typeof value === "function" ? durationFunction : durationConstant)(id, value)) : get(this.node(), id).duration;
 }
-//#endregion
-//#region node_modules/d3-transition/src/transition/ease.js
+// node_modules/d3-transition/src/transition/ease.js
 function easeConstant(id, value) {
     if (typeof value !== "function") throw new Error();
     return function() {
@@ -94738,8 +94685,7 @@
     var id = this._id;
     return arguments.length ? this.each(easeConstant(id, value)) : get(this.node(), id).ease;
 }
-//#endregion
-//#region node_modules/d3-transition/src/transition/easeVarying.js
+// node_modules/d3-transition/src/transition/easeVarying.js
 function easeVarying(id, value) {
     return function() {
         var v = value.apply(this, arguments);
@@ -94751,23 +94697,20 @@
     if (typeof value !== "function") throw new Error();
     return this.each(easeVarying(this._id, value));
 }
-//#endregion
-//#region node_modules/d3-transition/src/transition/filter.js
+// node_modules/d3-transition/src/transition/filter.js
 function filter_default(match) {
     if (typeof match !== "function") match = matcher_default(match);
     for (var groups = this._groups, m = groups.length, subgroups = new Array(m), j = 0; j < m; ++j) for (var group = groups[j], n = group.length, subgroup = subgroups[j] = [], node, i = 0; i < n; ++i) if ((node = group[i]) && match.call(node, node.__data__, i, group)) subgroup.push(node);
     return new Transition$1(subgroups, this._parents, this._name, this._id);
 }
-//#endregion
-//#region node_modules/d3-transition/src/transition/merge.js
+// node_modules/d3-transition/src/transition/merge.js
 function merge_default(transition) {
     if (transition._id !== this._id) throw new Error();
     for (var groups0 = this._groups, groups1 = transition._groups, m0 = groups0.length, m1 = groups1.length, m = Math.min(m0, m1), merges = new Array(m0), j = 0; j < m; ++j) for (var group0 = groups0[j], group1 = groups1[j], n = group0.length, merge = merges[j] = new Array(n), node, i = 0; i < n; ++i) if (node = group0[i] || group1[i]) merge[i] = node;
     for (; j < m0; ++j) merges[j] = groups0[j];
     return new Transition$1(merges, this._parents, this._name, this._id);
 }
-//#endregion
-//#region node_modules/d3-transition/src/transition/on.js
+// node_modules/d3-transition/src/transition/on.js
 function start(name) {
     return (name + "").trim().split(/^|\s+/).every(function(t) {
         var i = t.indexOf(".");
@@ -94787,8 +94730,7 @@
     var id = this._id;
     return arguments.length < 2 ? get(this.node(), id).on.on(name) : this.each(onFunction(id, name, listener));
 }
-//#endregion
-//#region node_modules/d3-transition/src/transition/remove.js
+// node_modules/d3-transition/src/transition/remove.js
 function removeFunction(id) {
     return function() {
         var parent = this.parentNode;
@@ -94799,8 +94741,7 @@
 function remove_default() {
     return this.on("end.remove", removeFunction(this._id));
 }
-//#endregion
-//#region node_modules/d3-transition/src/transition/select.js
+// node_modules/d3-transition/src/transition/select.js
 function select_default(select) {
     var name = this._name, id = this._id;
     if (typeof select !== "function") select = selector_default(select);
@@ -94811,8 +94752,7 @@
     }
     return new Transition$1(subgroups, this._parents, name, id);
 }
-//#endregion
-//#region node_modules/d3-transition/src/transition/selectAll.js
+// node_modules/d3-transition/src/transition/selectAll.js
 function selectAll_default(select) {
     var name = this._name, id = this._id;
     if (typeof select !== "function") select = selectorAll_default(select);
@@ -94823,14 +94763,12 @@
     }
     return new Transition$1(subgroups, parents, name, id);
 }
-//#endregion
-//#region node_modules/d3-transition/src/transition/selection.js
+// node_modules/d3-transition/src/transition/selection.js
 var Selection = selection.prototype.constructor;
 function selection_default() {
     return new Selection(this._groups, this._parents);
 }
-//#endregion
-//#region node_modules/d3-transition/src/transition/style.js
+// node_modules/d3-transition/src/transition/style.js
 function styleNull(name, interpolate) {
     var string00, string10, interpolate0;
     return function() {
@@ -94870,8 +94808,7 @@
     var i = (name += "") === "transform" ? interpolateTransformCss : interpolate_default;
     return value == null ? this.styleTween(name, styleNull(name, i)).on("end.style." + name, styleRemove(name)) : typeof value === "function" ? this.styleTween(name, styleFunction(name, i, tweenValue(this, "style." + name, value))).each(styleMaybeRemove(this._id, name)) : this.styleTween(name, styleConstant(name, i, value), priority).on("end.style." + name, null);
 }
-//#endregion
-//#region node_modules/d3-transition/src/transition/styleTween.js
+// node_modules/d3-transition/src/transition/styleTween.js
 function styleInterpolate(name, i, priority) {
     return function(t) {
         this.style.setProperty(name, i.call(this, t), priority);
@@ -94894,8 +94831,7 @@
     if (typeof value !== "function") throw new Error();
     return this.tween(key, styleTween(name, value, priority == null ? "" : priority));
 }
-//#endregion
-//#region node_modules/d3-transition/src/transition/text.js
+// node_modules/d3-transition/src/transition/text.js
 function textConstant(value) {
     return function() {
         this.textContent = value;
@@ -94910,8 +94846,7 @@
 function text_default(value) {
     return this.tween("text", typeof value === "function" ? textFunction(tweenValue(this, "text", value)) : textConstant(value == null ? "" : value + ""));
 }
-//#endregion
-//#region node_modules/d3-transition/src/transition/textTween.js
+// node_modules/d3-transition/src/transition/textTween.js
 function textInterpolate(i) {
     return function(t) {
         this.textContent = i.call(this, t);
@@ -94934,8 +94869,7 @@
     if (typeof value !== "function") throw new Error();
     return this.tween(key, textTween(value));
 }
-//#endregion
-//#region node_modules/d3-transition/src/transition/transition.js
+// node_modules/d3-transition/src/transition/transition.js
 function transition_default$1() {
     var name = this._name, id0 = this._id, id1 = newId();
     for (var groups = this._groups, m = groups.length, j = 0; j < m; ++j) for (var group = groups[j], n = group.length, node, i = 0; i < n; ++i) if (node = group[i]) {
@@ -94949,8 +94883,7 @@
     }
     return new Transition$1(groups, this._parents, name, id1);
 }
-//#endregion
-//#region node_modules/d3-transition/src/transition/end.js
+// node_modules/d3-transition/src/transition/end.js
 function end_default() {
     var on0, on1, that = this, id = that._id, size = that.size();
     return new Promise(function(resolve, reject) {
@@ -94970,8 +94903,7 @@
         if (size === 0) resolve();
     });
 }
-//#endregion
-//#region node_modules/d3-transition/src/transition/index.js
+// node_modules/d3-transition/src/transition/index.js
 var id = 0;
 function Transition$1(groups, parents, name, id) {
     this._groups = groups;
@@ -95018,13 +94950,11 @@
     end: end_default,
     [Symbol.iterator]: selection_prototype[Symbol.iterator]
 };
-//#endregion
-//#region node_modules/d3-ease/src/cubic.js
+// node_modules/d3-ease/src/cubic.js
 function cubicInOut(t) {
     return ((t *= 2) <= 1 ? t * t * t : (t -= 2) * t * t + 2) / 2;
 }
-//#endregion
-//#region node_modules/d3-transition/src/selection/transition.js
+// node_modules/d3-transition/src/selection/transition.js
 var defaultTiming = {
     time: null,
     delay: 0,
@@ -95043,12 +94973,10 @@
     for (var groups = this._groups, m = groups.length, j = 0; j < m; ++j) for (var group = groups[j], n = group.length, node, i = 0; i < n; ++i) if (node = group[i]) schedule_default(node, name, id, i, group, timing || inherit(node, id));
     return new Transition$1(groups, this._parents, name, id);
 }
-//#endregion
-//#region node_modules/d3-transition/src/selection/index.js
+// node_modules/d3-transition/src/selection/index.js
 selection.prototype.interrupt = interrupt_default;
 selection.prototype.transition = transition_default;
-//#endregion
-//#region node_modules/d3-brush/src/brush.js
+// node_modules/d3-brush/src/brush.js
 var { abs, max, min } = Math;
 ["w", "e"].map(type);
 ["n", "s"].map(type);
@@ -95065,8 +94993,7 @@
 function type(t) {
     return { type: t };
 }
-//#endregion
-//#region node_modules/d3-zoom/src/transform.js
+// node_modules/d3-zoom/src/transform.js
 function Transform(k, x, y) {
     this.k = k;
     this.x = x;
@@ -95114,8 +95041,7 @@
     while (!node.__zoom) if (!(node = node.parentNode)) return identity;
     return node.__zoom;
 }
-//#endregion
-//#region src/components/SleepBarChart.tsx
+// src/components/SleepBarChart.tsx
 function convertToLocalTime(date) {
     return (0, import_moment_timezone.default)(date).local();
 }
@@ -95250,8 +95176,7 @@
         children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { ref: svgRef })
     });
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/utils/views.mjs
+// node_modules/@mui/x-date-pickers/internals/utils/views.mjs
 var areViewsEqual = (views, expectedViews) => {
     if (views.length !== expectedViews.length) return false;
     return expectedViews.every((expectedView) => views.includes(expectedView));
@@ -95268,8 +95193,7 @@
         openTo: openToWithDefault
     };
 };
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/utils/date-utils.mjs
+// node_modules/@mui/x-date-pickers/internals/utils/date-utils.mjs
 var mergeDateAndTime = (adapter, dateParam, timeParam) => {
     let mergedDate = dateParam;
     mergedDate = adapter.setHours(mergedDate, adapter.getHours(timeParam));
@@ -95357,8 +95281,7 @@
         6
     ].map((diff) => adapter.addDays(start, diff));
 };
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/utils/time-utils.mjs
+// node_modules/@mui/x-date-pickers/internals/utils/time-utils.mjs
 var EXPORTED_TIME_VIEWS = [
     "hours",
     "minutes",
@@ -95407,8 +95330,7 @@
     ])) return ampm ? `${formats.hours12h}:${formats.minutes}:${formats.seconds} ${formats.meridiem}` : `${formats.hours24h}:${formats.minutes}:${formats.seconds}`;
     return ampm ? `${formats.hours12h}:${formats.minutes} ${formats.meridiem}` : `${formats.hours24h}:${formats.minutes}`;
 };
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/utils/getDefaultReferenceDate.mjs
+// node_modules/@mui/x-date-pickers/internals/utils/getDefaultReferenceDate.mjs
 var SECTION_TYPE_GRANULARITY = {
     year: 1,
     month: 2,
@@ -95438,8 +95360,7 @@
     if (props.maxTime != null && isAfter(referenceDate, props.maxTime)) referenceDate = roundDate(adapter, granularity, props.disableIgnoringDatePartForTimeValidation ? props.maxTime : mergeDateAndTime(adapter, referenceDate, props.maxTime));
     return referenceDate;
 };
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/hooks/useField/useField.utils.mjs
+// node_modules/@mui/x-date-pickers/internals/hooks/useField/useField.utils.mjs
 var getDateSectionConfigFromFormatToken = (adapter, formatToken) => {
     const config = adapter.formatTokenMap[formatToken];
     if (config == null) throw new Error(formatErrorMessage$1(157, formatToken));
@@ -95727,8 +95648,7 @@
     }
     return selectedSections;
 };
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/utils/valueManagers.mjs
+// node_modules/@mui/x-date-pickers/internals/utils/valueManagers.mjs
 var _excluded$40 = ["value", "referenceDate"];
 var singleItemValueManager = {
     emptyValue: null,
@@ -95757,8 +95677,7 @@
     updateDateInValue: (value, activeSection, activeDate) => activeDate,
     clearDateSections: (sections) => sections.map((section) => _extends({}, section, { value: "" }))
 };
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/utils/utils.mjs
+// node_modules/@mui/x-date-pickers/internals/utils/utils.mjs
 function arrayIncludes(array, itemOrItems) {
     if (Array.isArray(itemOrItems)) return itemOrItems.every((item) => array.indexOf(item) !== -1);
     return array.indexOf(itemOrItems) !== -1;
@@ -95808,13 +95727,11 @@
         return acc;
     }, []);
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/locales/utils/getPickersLocalization.mjs
+// node_modules/@mui/x-date-pickers/locales/utils/getPickersLocalization.mjs
 var getPickersLocalization = (pickersTranslations) => {
     return { components: { MuiLocalizationProvider: { defaultProps: { localeText: _extends({}, pickersTranslations) } } } };
 };
-//#endregion
-//#region node_modules/@mui/x-date-pickers/locales/enUS.mjs
+// node_modules/@mui/x-date-pickers/locales/enUS.mjs
 var enUSPickers = {
     previousMonth: "Previous month",
     nextMonth: "Next month",
@@ -95872,8 +95789,7 @@
 };
 var DEFAULT_LOCALE = enUSPickers;
 getPickersLocalization(enUSPickers);
-//#endregion
-//#region node_modules/@mui/x-date-pickers/LocalizationProvider/LocalizationProvider.mjs
+// node_modules/@mui/x-date-pickers/LocalizationProvider/LocalizationProvider.mjs
 var _excluded$39 = ["localeText"];
 var PickerAdapterContext = /*#__PURE__*/ import_react.createContext(null);
 /**
@@ -95945,8 +95861,7 @@
         children
     });
 };
-//#endregion
-//#region node_modules/@mui/x-date-pickers/hooks/usePickerAdapter.mjs
+// node_modules/@mui/x-date-pickers/hooks/usePickerAdapter.mjs
 var useLocalizationContext = () => {
     const localization = import_react.useContext(PickerAdapterContext);
     if (localization === null) throw new Error(formatErrorMessage$1(149));
@@ -95955,11 +95870,9 @@
     return import_react.useMemo(() => _extends({}, localization, { localeText }), [localization, localeText]);
 };
 var usePickerAdapter = () => useLocalizationContext().adapter;
-//#endregion
-//#region node_modules/@mui/x-date-pickers/hooks/usePickerTranslations.mjs
+// node_modules/@mui/x-date-pickers/hooks/usePickerTranslations.mjs
 var usePickerTranslations = () => useLocalizationContext().localeText;
-//#endregion
-//#region node_modules/@mui/x-date-pickers/validation/extractValidationProps.mjs
+// node_modules/@mui/x-date-pickers/validation/extractValidationProps.mjs
 var DATE_VALIDATION_PROP_NAMES = [
     "disablePast",
     "disableFuture",
@@ -95993,8 +95906,7 @@
     if (props.hasOwnProperty(propName)) extractedProps[propName] = props[propName];
     return extractedProps;
 }, {});
-//#endregion
-//#region node_modules/@mui/x-date-pickers/hooks/useSplitFieldProps.mjs
+// node_modules/@mui/x-date-pickers/hooks/useSplitFieldProps.mjs
 var SHARED_FIELD_INTERNAL_PROP_NAMES = [
     "value",
     "defaultValue",
@@ -96054,8 +95966,7 @@
 * Extract the internal props from the props received by the field component.
 * This makes sure that the internal props not defined in the props are not present in the result.
 */
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/hooks/useField/buildSectionsFromFormat.mjs
+// node_modules/@mui/x-date-pickers/internals/hooks/useField/buildSectionsFromFormat.mjs
 var expandFormat = ({ adapter, format }) => {
     let formatExpansionOverflow = 10;
     let prevFormat = format;
@@ -96211,35 +96122,30 @@
     }));
     return postProcessSections(_extends({}, parameters, { sections }));
 };
-//#endregion
-//#region node_modules/@mui/x-date-pickers/hooks/usePickerContext.mjs
+// node_modules/@mui/x-date-pickers/hooks/usePickerContext.mjs
 var PickerContext = /*#__PURE__*/ import_react.createContext(null);
 var usePickerContext = () => {
     const value = import_react.useContext(PickerContext);
     if (value == null) throw new Error(formatErrorMessage$1(151));
     return value;
 };
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/hooks/useNullablePickerContext.mjs
+// node_modules/@mui/x-date-pickers/internals/hooks/useNullablePickerContext.mjs
 /**
 * Returns the context passed by the Picker wrapping the current component.
 * If the context is not found, returns `null`.
 */
 var useNullablePickerContext = () => import_react.useContext(PickerContext);
-//#endregion
-//#region node_modules/@mui/x-date-pickers/hooks/useIsValidValue.mjs
+// node_modules/@mui/x-date-pickers/hooks/useIsValidValue.mjs
 var IsValidValueContext = /*#__PURE__*/ import_react.createContext(() => true);
 function useIsValidValue() {
     return import_react.useContext(IsValidValueContext);
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/hooks/useNullableFieldPrivateContext.mjs
+// node_modules/@mui/x-date-pickers/internals/hooks/useNullableFieldPrivateContext.mjs
 var PickerFieldPrivateContext = /*#__PURE__*/ import_react.createContext(null);
 function useNullableFieldPrivateContext() {
     return import_react.useContext(PickerFieldPrivateContext);
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/components/PickerProvider.mjs
+// node_modules/@mui/x-date-pickers/internals/components/PickerProvider.mjs
 var PickerActionsContext = /*#__PURE__*/ import_react.createContext(null);
 var PickerPrivateContext = /*#__PURE__*/ import_react.createContext({
     ownerState: {
@@ -96282,8 +96188,7 @@
         })
     });
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/hooks/usePickerActionsContext.mjs
+// node_modules/@mui/x-date-pickers/hooks/usePickerActionsContext.mjs
 /**
 * Returns a subset of the context passed by the Picker wrapping the current component.
 * It only contains the actions and never causes a re-render of the component using it.
@@ -96293,8 +96198,7 @@
     if (value == null) throw new Error(formatErrorMessage$1(148));
     return value;
 };
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/hooks/useField/useFieldCharacterEditing.mjs
+// node_modules/@mui/x-date-pickers/internals/hooks/useField/useFieldCharacterEditing.mjs
 var isQueryResponseWithoutValue = (response) => response.saveQuery != null;
 /**
 * Update the active section value when the user pressed a key that is not a navigation key (arrow key for example).
@@ -96458,8 +96362,7 @@
 * If it returns `{ saveQuery: false },
 * Then we do nothing.
 */
-//#endregion
-//#region node_modules/@mui/x-date-pickers/validation/validateDate.mjs
+// node_modules/@mui/x-date-pickers/validation/validateDate.mjs
 /**
 * Validation props used by the Date Picker, Date Field and Date Calendar components.
 */
@@ -96486,8 +96389,7 @@
     }
 };
 validateDate.valueManager = singleItemValueManager;
-//#endregion
-//#region node_modules/@mui/x-date-pickers/validation/validateTime.mjs
+// node_modules/@mui/x-date-pickers/validation/validateTime.mjs
 /**
 * Validation props used by the Time Picker, Time Field and Clock components.
 */
@@ -96516,8 +96418,7 @@
     }
 };
 validateTime.valueManager = singleItemValueManager;
-//#endregion
-//#region node_modules/@mui/x-date-pickers/validation/validateDateTime.mjs
+// node_modules/@mui/x-date-pickers/validation/validateDateTime.mjs
 /**
 * Validation props used by the Date Time Picker and Date Time Field components.
 */
@@ -96543,8 +96444,7 @@
     });
 };
 validateDateTime.valueManager = singleItemValueManager;
-//#endregion
-//#region node_modules/@mui/x-date-pickers/validation/useValidation.mjs
+// node_modules/@mui/x-date-pickers/validation/useValidation.mjs
 /**
 * Utility hook to check if a given value is valid based on the provided validation props.
 * @template TValue The value type. It will be the same type as `value` or `null`. It can be in `[start, end]` format in case of range value.
@@ -96589,8 +96489,7 @@
         })
     };
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/hooks/useControlledValue.mjs
+// node_modules/@mui/x-date-pickers/internals/hooks/useControlledValue.mjs
 /**
 * Hooks controlling the value while making sure that:
 * - The value returned by `onChange` always have the timezone of `props.value` or `props.defaultValue` if defined
@@ -96639,8 +96538,7 @@
         timezone: timezoneToRender
     };
 };
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/hooks/useField/useFieldState.mjs
+// node_modules/@mui/x-date-pickers/internals/hooks/useField/useFieldState.mjs
 var QUERY_LIFE_DURATION_MS = 5e3;
 var useFieldState = (parameters) => {
     const adapter = usePickerAdapter();
@@ -96945,8 +96843,7 @@
         getSectionsFromValue
     };
 };
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/hooks/useField/useFieldInternalPropsWithDefaults.mjs
+// node_modules/@mui/x-date-pickers/internals/hooks/useField/useFieldInternalPropsWithDefaults.mjs
 /**
 * Applies the default values to the field internal props.
 * This is a temporary hook that will be removed during a follow up when `useField` will receive the internal props without the defaults.
@@ -96988,8 +96885,7 @@
         handleFieldRef
     ]));
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/hooks/useField/syncSelectionToDOM.mjs
+// node_modules/@mui/x-date-pickers/internals/hooks/useField/syncSelectionToDOM.mjs
 function syncSelectionToDOM(parameters) {
     const { focused, domGetters, stateResponse: { parsedSelectedSections, state } } = parameters;
     if (!domGetters.isReady()) return;
@@ -97011,8 +96907,7 @@
     selection.removeAllRanges();
     selection.addRange(range);
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/hooks/useField/useFieldRootProps.mjs
+// node_modules/@mui/x-date-pickers/internals/hooks/useField/useFieldRootProps.mjs
 /**
 * Generate the props to pass to the root element of the field.
 * @param {UseFieldRootPropsParameters} parameters The parameters of the hook.
@@ -97277,8 +97172,7 @@
     if (section.contentType === "digit" || section.contentType === "digit-with-letter") return adjustDigitSection();
     return adjustLetterSection();
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/hooks/useField/useFieldHiddenInputProps.mjs
+// node_modules/@mui/x-date-pickers/internals/hooks/useField/useFieldHiddenInputProps.mjs
 /**
 * Generate the props to pass to the hidden input element of the field.
 * @param {UseFieldHiddenInputPropsParameters} parameters The parameters of the hook.
@@ -97298,8 +97192,7 @@
         onChange: handleChange
     };
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/hooks/useField/useFieldSectionContainerProps.mjs
+// node_modules/@mui/x-date-pickers/internals/hooks/useField/useFieldSectionContainerProps.mjs
 /**
 * Generate the props to pass to the container element of each section of the field.
 * @param {UseFieldSectionContainerPropsParameters} parameters The parameters of the hook.
@@ -97319,8 +97212,7 @@
         onClick: handleClick
     }), [handleClick]);
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/hooks/useField/useFieldSectionContentProps.mjs
+// node_modules/@mui/x-date-pickers/internals/hooks/useField/useFieldSectionContentProps.mjs
 /**
 * Generate the props to pass to the content element of each section of the field.
 * @param {UseFieldSectionContentPropsParameters} parameters The parameters of the hook.
@@ -97496,8 +97388,7 @@
         default: return section.contentType !== "letter" ? Number(nonLocalizedValue) : void 0;
     }
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/hooks/useField/useField.mjs
+// node_modules/@mui/x-date-pickers/internals/hooks/useField/useField.mjs
 var useField = (parameters) => {
     const { props, manager, skipContextFieldRefAssignment, manager: { valueType, internal_useOpenPickerButtonAriaLabel: useOpenPickerButtonAriaLabel } } = parameters;
     const { internalProps, forwardedProps } = useSplitFieldProps(props, valueType);
@@ -97679,8 +97570,7 @@
     const activeElement = getActiveElement(sectionListRef.current?.getRoot());
     return !!sectionListRef.current && sectionListRef.current.getRoot().contains(activeElement);
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/hooks/useUtils.mjs
+// node_modules/@mui/x-date-pickers/internals/hooks/useUtils.mjs
 var useDefaultDates = () => useLocalizationContext().defaultDates;
 var useNow = (timezone) => {
     const adapter = usePickerAdapter();
@@ -97688,8 +97578,7 @@
     if (now.current === void 0) now.current = adapter.date(void 0, timezone);
     return now.current;
 };
-//#endregion
-//#region node_modules/@mui/x-date-pickers/managers/useDateManager.mjs
+// node_modules/@mui/x-date-pickers/managers/useDateManager.mjs
 function useApplyDefaultValuesToDateValidationProps(props) {
     const adapter = usePickerAdapter();
     const defaultDates = useDefaultDates();
@@ -97707,8 +97596,7 @@
         defaultDates
     ]);
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/managers/useDateTimeManager.mjs
+// node_modules/@mui/x-date-pickers/managers/useDateTimeManager.mjs
 function useDateTimeManager() {
     return import_react.useMemo(() => ({
         valueType: "date-time",
@@ -97766,22 +97654,19 @@
         defaultDates
     ]);
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/DateTimeField/useDateTimeField.mjs
+// node_modules/@mui/x-date-pickers/DateTimeField/useDateTimeField.mjs
 var useDateTimeField = (props) => {
     return useField({
         manager: useDateTimeManager(),
         props
     });
 };
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/hooks/usePickerPrivateContext.mjs
+// node_modules/@mui/x-date-pickers/internals/hooks/usePickerPrivateContext.mjs
 /**
 * Returns the private context passed by the Picker wrapping the current component.
 */
 var usePickerPrivateContext = () => import_react.useContext(PickerPrivateContext);
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/hooks/useFieldOwnerState.mjs
+// node_modules/@mui/x-date-pickers/internals/hooks/useFieldOwnerState.mjs
 function useFieldOwnerState(parameters) {
     const { ownerState: pickerOwnerState } = usePickerPrivateContext();
     const isRtl = useRtl();
@@ -97798,8 +97683,7 @@
         isRtl
     ]);
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/icons/index.mjs
+// node_modules/@mui/x-date-pickers/icons/index.mjs
 /**
 * @ignore - internal component.
 */
@@ -97829,8 +97713,7 @@
 * @ignore - internal component.
 */
 var ClearIcon = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" }), "Clear");
-//#endregion
-//#region node_modules/@mui/x-date-pickers/PickersTextField/pickersTextFieldClasses.mjs
+// node_modules/@mui/x-date-pickers/PickersTextField/pickersTextFieldClasses.mjs
 function getPickersTextFieldUtilityClass(slot) {
     return generateUtilityClass("MuiPickersTextField", slot);
 }
@@ -97841,8 +97724,7 @@
     "error",
     "required"
 ]);
-//#endregion
-//#region node_modules/@mui/x-date-pickers/PickersTextField/PickersInputBase/pickersInputBaseClasses.mjs
+// node_modules/@mui/x-date-pickers/PickersTextField/PickersInputBase/pickersInputBaseClasses.mjs
 function getPickersInputBaseUtilityClass(slot) {
     return generateUtilityClass("MuiPickersInputBase", slot);
 }
@@ -97863,8 +97745,7 @@
     "inputSizeSmall",
     "activeBar"
 ]);
-//#endregion
-//#region node_modules/@mui/x-date-pickers/PickersSectionList/pickersSectionListClasses.mjs
+// node_modules/@mui/x-date-pickers/PickersSectionList/pickersSectionListClasses.mjs
 function getPickersSectionListUtilityClass(slot) {
     return generateUtilityClass("MuiPickersSectionList", slot);
 }
@@ -97873,8 +97754,7 @@
     "section",
     "sectionContent"
 ]);
-//#endregion
-//#region node_modules/@mui/x-date-pickers/PickersSectionList/PickersSectionList.mjs
+// node_modules/@mui/x-date-pickers/PickersSectionList/PickersSectionList.mjs
 var _excluded$38 = [
     "slots",
     "slotProps",
@@ -98022,16 +97902,14 @@
         classes
     }, elementIndex)) }) }));
 });
-//#endregion
-//#region node_modules/@mui/x-date-pickers/PickersTextField/usePickerTextFieldOwnerState.mjs
+// node_modules/@mui/x-date-pickers/PickersTextField/usePickerTextFieldOwnerState.mjs
 var PickerTextFieldOwnerStateContext = /*#__PURE__*/ import_react.createContext(null);
 var usePickerTextFieldOwnerState = () => {
     const value = import_react.useContext(PickerTextFieldOwnerStateContext);
     if (value == null) throw new Error(formatErrorMessage$1(146));
     return value;
 };
-//#endregion
-//#region node_modules/@mui/x-date-pickers/PickersTextField/PickersInputBase/PickersInputBase.mjs
+// node_modules/@mui/x-date-pickers/PickersTextField/PickersInputBase/PickersInputBase.mjs
 var _excluded$37 = [
     "elements",
     "areAllSectionsEmpty",
@@ -98356,8 +98234,7 @@
         })
     ] }));
 });
-//#endregion
-//#region node_modules/@mui/x-date-pickers/PickersTextField/PickersOutlinedInput/pickersOutlinedInputClasses.mjs
+// node_modules/@mui/x-date-pickers/PickersTextField/PickersOutlinedInput/pickersOutlinedInputClasses.mjs
 function getPickersOutlinedInputUtilityClass(slot) {
     return generateUtilityClass("MuiPickersOutlinedInput", slot);
 }
@@ -98366,8 +98243,7 @@
     "notchedOutline",
     "input"
 ]));
-//#endregion
-//#region node_modules/@mui/x-date-pickers/PickersTextField/PickersOutlinedInput/Outline.mjs
+// node_modules/@mui/x-date-pickers/PickersTextField/PickersOutlinedInput/Outline.mjs
 var _excluded$36 = [
     "children",
     "className",
@@ -98484,8 +98360,7 @@
         })
     }));
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/PickersTextField/PickersOutlinedInput/PickersOutlinedInput.mjs
+// node_modules/@mui/x-date-pickers/PickersTextField/PickersOutlinedInput/PickersOutlinedInput.mjs
 var _excluded$35 = [
     "label",
     "autoFocus",
@@ -98571,8 +98446,7 @@
     }));
 });
 PickersOutlinedInput.muiName = "Input";
-//#endregion
-//#region node_modules/@mui/x-date-pickers/PickersTextField/PickersFilledInput/pickersFilledInputClasses.mjs
+// node_modules/@mui/x-date-pickers/PickersTextField/PickersFilledInput/pickersFilledInputClasses.mjs
 function getPickersFilledInputUtilityClass(slot) {
     return generateUtilityClass("MuiPickersFilledInput", slot);
 }
@@ -98581,8 +98455,7 @@
     "underline",
     "input"
 ]));
-//#endregion
-//#region node_modules/@mui/x-date-pickers/PickersTextField/PickersFilledInput/PickersFilledInput.mjs
+// node_modules/@mui/x-date-pickers/PickersTextField/PickersFilledInput/PickersFilledInput.mjs
 var _excluded$34 = [
     "label",
     "autoFocus",
@@ -98747,8 +98620,7 @@
     }));
 });
 PickersFilledInput.muiName = "Input";
-//#endregion
-//#region node_modules/@mui/x-date-pickers/PickersTextField/PickersInput/pickersInputClasses.mjs
+// node_modules/@mui/x-date-pickers/PickersTextField/PickersInput/pickersInputClasses.mjs
 function getPickersInputUtilityClass(slot) {
     return generateUtilityClass("MuiPickersFilledInput", slot);
 }
@@ -98757,8 +98629,7 @@
     "underline",
     "input"
 ]));
-//#endregion
-//#region node_modules/@mui/x-date-pickers/PickersTextField/PickersInput/PickersInput.mjs
+// node_modules/@mui/x-date-pickers/PickersTextField/PickersInput/PickersInput.mjs
 var _excluded$33 = [
     "label",
     "autoFocus",
@@ -98851,8 +98722,7 @@
     }));
 });
 PickersInput.muiName = "Input";
-//#endregion
-//#region node_modules/@mui/x-date-pickers/PickersTextField/PickersTextField.mjs
+// node_modules/@mui/x-date-pickers/PickersTextField/PickersTextField.mjs
 var _excluded$32 = [
     "onFocus",
     "onBlur",
@@ -99021,8 +98891,7 @@
         ] }))
     });
 });
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/components/PickerFieldUI.mjs
+// node_modules/@mui/x-date-pickers/internals/components/PickerFieldUI.mjs
 var _excluded$31 = [
     "readOnly",
     "onClear",
@@ -99241,8 +99110,7 @@
         children
     });
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/DateTimeField/DateTimeField.mjs
+// node_modules/@mui/x-date-pickers/DateTimeField/DateTimeField.mjs
 var _excluded$30 = ["slots", "slotProps"];
 /**
 * Demos:
@@ -99275,14 +99143,12 @@
         })
     });
 });
-//#endregion
-//#region node_modules/@mui/x-date-pickers/DateTimePicker/dateTimePickerTabsClasses.mjs
+// node_modules/@mui/x-date-pickers/DateTimePicker/dateTimePickerTabsClasses.mjs
 function getDateTimePickerTabsUtilityClass(slot) {
     return generateUtilityClass("MuiDateTimePickerTabs", slot);
 }
 generateUtilityClasses("MuiDateTimePickerTabs", ["root"]);
-//#endregion
-//#region node_modules/@mui/x-date-pickers/DateTimePicker/DateTimePickerTabs.mjs
+// node_modules/@mui/x-date-pickers/DateTimePicker/DateTimePickerTabs.mjs
 var _excluded$29 = [
     "dateIcon",
     "timeIcon",
@@ -99357,14 +99223,12 @@
         })]
     }));
 };
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/components/pickersToolbarTextClasses.mjs
+// node_modules/@mui/x-date-pickers/internals/components/pickersToolbarTextClasses.mjs
 function getPickersToolbarTextUtilityClass(slot) {
     return generateUtilityClass("MuiPickersToolbarText", slot);
 }
 var pickersToolbarTextClasses = generateUtilityClasses("MuiPickersToolbarText", ["root"]);
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/components/PickersToolbarText.mjs
+// node_modules/@mui/x-date-pickers/internals/components/PickersToolbarText.mjs
 var _excluded$28 = [
     "className",
     "classes",
@@ -99396,8 +99260,7 @@
         ownerState: props
     }, selected && { "data-selected": true }, other, { children: value }));
 });
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/components/pickersToolbarClasses.mjs
+// node_modules/@mui/x-date-pickers/internals/components/pickersToolbarClasses.mjs
 function getPickersToolbarUtilityClass(slot) {
     return generateUtilityClass("MuiPickersToolbar", slot);
 }
@@ -99406,15 +99269,13 @@
     "title",
     "content"
 ]);
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/hooks/useToolbarOwnerState.mjs
+// node_modules/@mui/x-date-pickers/internals/hooks/useToolbarOwnerState.mjs
 function useToolbarOwnerState() {
     const { ownerState: pickerOwnerState } = usePickerPrivateContext();
     const isRtl = useRtl();
     return import_react.useMemo(() => _extends({}, pickerOwnerState, { toolbarDirection: isRtl ? "rtl" : "ltr" }), [pickerOwnerState, isRtl]);
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/components/PickersToolbar.mjs
+// node_modules/@mui/x-date-pickers/internals/components/PickersToolbar.mjs
 var _excluded$27 = [
     "children",
     "className",
@@ -99505,8 +99366,7 @@
         children
     })] }));
 });
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/components/PickersToolbarButton.mjs
+// node_modules/@mui/x-date-pickers/internals/components/PickersToolbarButton.mjs
 var _excluded$26 = [
     "align",
     "className",
@@ -99548,8 +99408,7 @@
         selected
     }) }));
 });
-//#endregion
-//#region node_modules/@mui/x-date-pickers/DateTimePicker/dateTimePickerToolbarClasses.mjs
+// node_modules/@mui/x-date-pickers/DateTimePicker/dateTimePickerToolbarClasses.mjs
 function getDateTimePickerToolbarUtilityClass(slot) {
     return generateUtilityClass("MuiDateTimePickerToolbar", slot);
 }
@@ -99564,8 +99423,7 @@
     "ampmLandscape",
     "ampmLabel"
 ]);
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/hooks/date-helpers-hooks.mjs
+// node_modules/@mui/x-date-pickers/internals/hooks/date-helpers-hooks.mjs
 function useNextMonthDisabled(month, { disableFuture, maxDate, timezone }) {
     const adapter = usePickerAdapter();
     return import_react.useMemo(() => {
@@ -99610,8 +99468,7 @@
         ])
     };
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/DateTimePicker/DateTimePickerToolbar.mjs
+// node_modules/@mui/x-date-pickers/DateTimePicker/DateTimePickerToolbar.mjs
 var _excluded$25 = [
     "ampm",
     "ampmInClock",
@@ -99905,8 +99762,7 @@
         })]
     }));
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/utils/date-time-utils.mjs
+// node_modules/@mui/x-date-pickers/internals/utils/date-time-utils.mjs
 var _excluded$24 = ["views", "format"];
 var resolveDateTimeFormat = (adapter, _ref, ignoreDateResolving) => {
     let { views, format } = _ref, other = _objectWithoutPropertiesLoose(_ref, _excluded$24);
@@ -99942,8 +99798,7 @@
         views: resolveViews(ampm, views, shouldRenderTimeInASingleColumn)
     };
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/DateTimePicker/shared.mjs
+// node_modules/@mui/x-date-pickers/DateTimePicker/shared.mjs
 function useDateTimePickerDefaultizedProps(props, name) {
     const adapter = usePickerAdapter();
     const themeProps = useThemeProps({
@@ -99991,8 +99846,7 @@
         slotProps: _extends({}, themeProps.slotProps, { toolbar: _extends({ ampm }, themeProps.slotProps?.toolbar) })
     });
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/DateCalendar/useIsDateDisabled.mjs
+// node_modules/@mui/x-date-pickers/DateCalendar/useIsDateDisabled.mjs
 var useIsDateDisabled = ({ shouldDisableDate, shouldDisableMonth, shouldDisableYear, minDate, maxDate, disableFuture, disablePast, timezone }) => {
     const adapter = usePickerAdapter();
     return import_react.useCallback((day) => validateDate({
@@ -100020,8 +99874,7 @@
         timezone
     ]);
 };
-//#endregion
-//#region node_modules/@mui/x-date-pickers/DateCalendar/useCalendarState.mjs
+// node_modules/@mui/x-date-pickers/DateCalendar/useCalendarState.mjs
 var createCalendarStateReducer = (reduceAnimations, adapter) => (state, action) => {
     switch (action.type) {
         case "setVisibleDate": return _extends({}, state, {
@@ -100122,20 +99975,17 @@
         }, [])
     };
 };
-//#endregion
-//#region node_modules/@babel/runtime/helpers/esm/setPrototypeOf.js
+// node_modules/@babel/runtime/helpers/esm/setPrototypeOf.js
 function _setPrototypeOf(t, e) {
     return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t, e) {
         return t.__proto__ = e, t;
     }, _setPrototypeOf(t, e);
 }
-//#endregion
-//#region node_modules/@babel/runtime/helpers/esm/inheritsLoose.js
+// node_modules/@babel/runtime/helpers/esm/inheritsLoose.js
 function _inheritsLoose(t, o) {
     t.prototype = Object.create(o.prototype), t.prototype.constructor = t, _setPrototypeOf(t, o);
 }
-//#endregion
-//#region node_modules/dom-helpers/esm/hasClass.js
+// node_modules/dom-helpers/esm/hasClass.js
 /**
 * Checks if a given element has a CSS class.
 * 
@@ -100146,8 +99996,7 @@
     if (element.classList) return !!className && element.classList.contains(className);
     return (" " + (element.className.baseVal || element.className) + " ").indexOf(" " + className + " ") !== -1;
 }
-//#endregion
-//#region node_modules/dom-helpers/esm/addClass.js
+// node_modules/dom-helpers/esm/addClass.js
 /**
 * Adds a CSS class to a given element.
 * 
@@ -100159,8 +100008,7 @@
     else if (!hasClass(element, className)) if (typeof element.className === "string") element.className = element.className + " " + className;
     else element.setAttribute("class", (element.className && element.className.baseVal || "") + " " + className);
 }
-//#endregion
-//#region node_modules/dom-helpers/esm/removeClass.js
+// node_modules/dom-helpers/esm/removeClass.js
 function replaceClassName(origClass, classToRemove) {
     return origClass.replace(new RegExp("(^|\\s)" + classToRemove + "(?:\\s|$)", "g"), "$1").replace(/\s+/g, " ").replace(/^\s*|\s*$/g, "");
 }
@@ -100175,16 +100023,13 @@
     else if (typeof element.className === "string") element.className = replaceClassName(element.className, className);
     else element.setAttribute("class", replaceClassName(element.className && element.className.baseVal || "", className));
 }
-//#endregion
-//#region node_modules/react-transition-group/esm/config.js
+// node_modules/react-transition-group/esm/config.js
 var config_default = { disabled: false };
-//#endregion
-//#region node_modules/react-transition-group/esm/utils/reflow.js
+// node_modules/react-transition-group/esm/utils/reflow.js
 var forceReflow = function forceReflow(node) {
     return node.scrollTop;
 };
-//#endregion
-//#region node_modules/react-transition-group/esm/Transition.js
+// node_modules/react-transition-group/esm/Transition.js
 var UNMOUNTED = "unmounted";
 var EXITED = "exited";
 var ENTERING = "entering";
@@ -100494,8 +100339,7 @@
 Transition.ENTERING = ENTERING;
 Transition.ENTERED = ENTERED;
 Transition.EXITING = EXITING;
-//#endregion
-//#region node_modules/react-transition-group/esm/CSSTransition.js
+// node_modules/react-transition-group/esm/CSSTransition.js
 var _addClass = function addClass$1(node, classes) {
     return node && classes && classes.split(" ").forEach(function(c) {
         return addClass(node, c);
@@ -100676,14 +100520,12 @@
 }(import_react.Component);
 CSSTransition.defaultProps = { classNames: "" };
 CSSTransition.propTypes = {};
-//#endregion
-//#region node_modules/@babel/runtime/helpers/esm/assertThisInitialized.js
+// node_modules/@babel/runtime/helpers/esm/assertThisInitialized.js
 function _assertThisInitialized(e) {
     if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
     return e;
 }
-//#endregion
-//#region node_modules/react-transition-group/esm/utils/ChildMapping.js
+// node_modules/react-transition-group/esm/utils/ChildMapping.js
 /**
 * Given `this.props.children`, return an object mapping key to child.
 *
@@ -100785,8 +100627,7 @@
     });
     return children;
 }
-//#endregion
-//#region node_modules/react-transition-group/esm/TransitionGroup.js
+// node_modules/react-transition-group/esm/TransitionGroup.js
 var values = Object.values || function(obj) {
     return Object.keys(obj).map(function(k) {
         return obj[k];
@@ -100862,12 +100703,10 @@
 }(import_react.Component);
 TransitionGroup.propTypes = {};
 TransitionGroup.defaultProps = defaultProps;
-//#endregion
-//#region node_modules/@mui/x-date-pickers/DateCalendar/pickersFadeTransitionGroupClasses.mjs
+// node_modules/@mui/x-date-pickers/DateCalendar/pickersFadeTransitionGroupClasses.mjs
 var getPickersFadeTransitionGroupUtilityClass = (slot) => generateUtilityClass("MuiPickersFadeTransitionGroup", slot);
 generateUtilityClasses("MuiPickersFadeTransitionGroup", ["root"]);
-//#endregion
-//#region node_modules/@mui/x-date-pickers/DateCalendar/PickersFadeTransitionGroup.mjs
+// node_modules/@mui/x-date-pickers/DateCalendar/PickersFadeTransitionGroup.mjs
 var _excluded$23 = ["children"];
 var useUtilityClasses$16 = (classes) => {
     return composeClasses({ root: ["root"] }, getPickersFadeTransitionGroupUtilityClass, classes);
@@ -100908,8 +100747,7 @@
         }, transKey)
     });
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/PickerDay/pickerDayClasses.mjs
+// node_modules/@mui/x-date-pickers/PickerDay/pickerDayClasses.mjs
 function getPickerDayUtilityClass(slot) {
     return generateUtilityClass("MuiPickerDay", slot);
 }
@@ -100921,8 +100759,7 @@
     "disabled",
     "fillerCell"
 ]);
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/hooks/usePickerDayOwnerState.mjs
+// node_modules/@mui/x-date-pickers/internals/hooks/usePickerDayOwnerState.mjs
 function usePickerDayOwnerState(parameters) {
     const { disabled, selected, today, outsideCurrentMonth, day, disableHighlightToday, showDaysOutsideCurrentMonth } = parameters;
     const adapter = usePickerAdapter();
@@ -100949,8 +100786,7 @@
         showDaysOutsideCurrentMonth
     ]);
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/PickerDay/PickerDay.mjs
+// node_modules/@mui/x-date-pickers/PickerDay/PickerDay.mjs
 var _excluded$22 = [
     "autoFocus",
     "className",
@@ -101130,8 +100966,7 @@
 * - [PickerDay API](https://mui.com/x/api/date-pickers/picker-day/)
 */
 var PickerDay = /*#__PURE__*/ import_react.memo(PickerDayRaw);
-//#endregion
-//#region node_modules/@mui/x-date-pickers/DateCalendar/pickersSlideTransitionClasses.mjs
+// node_modules/@mui/x-date-pickers/DateCalendar/pickersSlideTransitionClasses.mjs
 var getPickersSlideTransitionUtilityClass = (slot) => generateUtilityClass("MuiPickersSlideTransition", slot);
 var pickersSlideTransitionClasses = generateUtilityClasses("MuiPickersSlideTransition", [
     "root",
@@ -101142,8 +100977,7 @@
     "slideExitActiveLeft-left",
     "slideExitActiveLeft-right"
 ]);
-//#endregion
-//#region node_modules/@mui/x-date-pickers/DateCalendar/PickersSlideTransition.mjs
+// node_modules/@mui/x-date-pickers/DateCalendar/PickersSlideTransition.mjs
 var _excluded$21 = [
     "children",
     "className",
@@ -101258,8 +101092,7 @@
         }, other, { children }), transKey)
     });
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/DateCalendar/dayCalendarClasses.mjs
+// node_modules/@mui/x-date-pickers/DateCalendar/dayCalendarClasses.mjs
 var getDayCalendarUtilityClass = (slot) => generateUtilityClass("MuiDayCalendar", slot);
 generateUtilityClasses("MuiDayCalendar", [
     "root",
@@ -101272,8 +101105,7 @@
     "weekNumberLabel",
     "weekNumber"
 ]);
-//#endregion
-//#region node_modules/@mui/x-date-pickers/DateCalendar/DayCalendar.mjs
+// node_modules/@mui/x-date-pickers/DateCalendar/DayCalendar.mjs
 var _excluded$20 = [
     "parentProps",
     "day",
@@ -101646,8 +101478,7 @@
         }))]
     });
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/MonthCalendar/monthCalendarClasses.mjs
+// node_modules/@mui/x-date-pickers/MonthCalendar/monthCalendarClasses.mjs
 function getMonthCalendarUtilityClass(slot) {
     return generateUtilityClass("MuiMonthCalendar", slot);
 }
@@ -101657,8 +101488,7 @@
     "disabled",
     "selected"
 ]);
-//#endregion
-//#region node_modules/@mui/x-date-pickers/MonthCalendar/MonthCalendarButton.mjs
+// node_modules/@mui/x-date-pickers/MonthCalendar/MonthCalendarButton.mjs
 var _excluded$19 = [
     "autoFocus",
     "classes",
@@ -101746,8 +101576,7 @@
     });
     return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(MonthButton, _extends({}, monthButtonProps));
 });
-//#endregion
-//#region node_modules/@mui/x-date-pickers/MonthCalendar/MonthCalendar.mjs
+// node_modules/@mui/x-date-pickers/MonthCalendar/MonthCalendar.mjs
 var _excluded$18 = [
     "autoFocus",
     "className",
@@ -101953,8 +101782,7 @@
         }, monthText);
     }) }));
 });
-//#endregion
-//#region node_modules/@mui/x-date-pickers/YearCalendar/yearCalendarClasses.mjs
+// node_modules/@mui/x-date-pickers/YearCalendar/yearCalendarClasses.mjs
 function getYearCalendarUtilityClass(slot) {
     return generateUtilityClass("MuiYearCalendar", slot);
 }
@@ -101964,8 +101792,7 @@
     "disabled",
     "selected"
 ]);
-//#endregion
-//#region node_modules/@mui/x-date-pickers/YearCalendar/YearCalendarButton.mjs
+// node_modules/@mui/x-date-pickers/YearCalendar/YearCalendarButton.mjs
 var _excluded$17 = [
     "autoFocus",
     "classes",
@@ -102053,8 +101880,7 @@
     });
     return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(YearButton, _extends({}, yearButtonProps));
 });
-//#endregion
-//#region node_modules/@mui/x-date-pickers/YearCalendar/YearCalendar.mjs
+// node_modules/@mui/x-date-pickers/YearCalendar/YearCalendar.mjs
 var _excluded$16 = [
     "autoFocus",
     "className",
@@ -102290,8 +102116,7 @@
         }, adapter.format(year, "year"));
     }), Array.from({ length: fillerAmount }, (_, index) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(YearCalendarButtonFiller, {}, index))] }));
 });
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/utils/createStepNavigation.mjs
+// node_modules/@mui/x-date-pickers/internals/utils/createStepNavigation.mjs
 var DEFAULT_STEP_NAVIGATION = {
     hasNextStep: false,
     hasSeveralSteps: false,
@@ -102322,8 +102147,7 @@
         };
     };
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/hooks/useViews.mjs
+// node_modules/@mui/x-date-pickers/internals/hooks/useViews.mjs
 function useViews({ onChange, onViewChange, openTo, view: inView, views, autoFocus, focusedView: inFocusedView, onFocusedViewChange, getStepNavigation }) {
     const previousOpenTo = import_react.useRef(openTo);
     const previousViews = import_react.useRef(views);
@@ -102399,8 +102223,7 @@
         setValueAndGoToNextView
     });
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/PickersCalendarHeader/pickersCalendarHeaderClasses.mjs
+// node_modules/@mui/x-date-pickers/PickersCalendarHeader/pickersCalendarHeaderClasses.mjs
 var getPickersCalendarHeaderUtilityClass = (slot) => generateUtilityClass("MuiPickersCalendarHeader", slot);
 var pickersCalendarHeaderClasses = generateUtilityClasses("MuiPickersCalendarHeader", [
     "root",
@@ -102409,8 +102232,7 @@
     "switchViewButton",
     "switchViewIcon"
 ]);
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/components/PickersArrowSwitcher/pickersArrowSwitcherClasses.mjs
+// node_modules/@mui/x-date-pickers/internals/components/PickersArrowSwitcher/pickersArrowSwitcherClasses.mjs
 function getPickersArrowSwitcherUtilityClass(slot) {
     return generateUtilityClass("MuiPickersArrowSwitcher", slot);
 }
@@ -102423,8 +102245,7 @@
     "leftArrowIcon",
     "rightArrowIcon"
 ]);
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/components/PickersArrowSwitcher/PickersArrowSwitcher.mjs
+// node_modules/@mui/x-date-pickers/internals/components/PickersArrowSwitcher/PickersArrowSwitcher.mjs
 var _excluded$15 = [
     "children",
     "className",
@@ -102554,8 +102375,7 @@
         /*#__PURE__*/ (0, import_jsx_runtime.jsx)(NextIconButton, _extends({}, nextIconButtonProps, { children: isRtl ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(LeftArrowIcon, _extends({}, leftArrowIconProps)) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(RightArrowIcon, _extends({}, rightArrowIconProps)) }))
     ] }));
 });
-//#endregion
-//#region node_modules/@mui/x-date-pickers/PickersCalendarHeader/PickersCalendarHeader.mjs
+// node_modules/@mui/x-date-pickers/PickersCalendarHeader/PickersCalendarHeader.mjs
 var _excluded$14 = [
     "slots",
     "slotProps",
@@ -102729,8 +102549,7 @@
         })]
     }));
 });
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/components/PickerViewRoot/PickerViewRoot.mjs
+// node_modules/@mui/x-date-pickers/internals/components/PickerViewRoot/PickerViewRoot.mjs
 var PickerViewRoot = styled("div", {
     slot: "internal",
     shouldForwardProp: void 0
@@ -102742,8 +102561,7 @@
     flexDirection: "column",
     margin: "0 auto"
 });
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/hooks/useReduceAnimations.mjs
+// node_modules/@mui/x-date-pickers/internals/hooks/useReduceAnimations.mjs
 var PREFERS_REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";
 var mobileVersionMatches = typeof navigator !== "undefined" && navigator.userAgent.match(/android\s(\d+)|OS\s(\d+)/i);
 var androidVersion = mobileVersionMatches && mobileVersionMatches[1] ? parseInt(mobileVersionMatches[1], 10) : null;
@@ -102754,12 +102572,10 @@
     if (customReduceAnimations != null) return customReduceAnimations;
     return prefersReduced || slowAnimationDevices;
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/DateCalendar/dateCalendarClasses.mjs
+// node_modules/@mui/x-date-pickers/DateCalendar/dateCalendarClasses.mjs
 var getDateCalendarUtilityClass = (slot) => generateUtilityClass("MuiDateCalendar", slot);
 generateUtilityClasses("MuiDateCalendar", ["root", "viewTransitionContainer"]);
-//#endregion
-//#region node_modules/@mui/x-date-pickers/DateCalendar/DateCalendar.mjs
+// node_modules/@mui/x-date-pickers/DateCalendar/DateCalendar.mjs
 var _excluded$13 = [
     "autoFocus",
     "onViewChange",
@@ -103062,8 +102878,7 @@
         ] })
     })] }));
 });
-//#endregion
-//#region node_modules/@mui/x-date-pickers/dateViewRenderers/dateViewRenderers.mjs
+// node_modules/@mui/x-date-pickers/dateViewRenderers/dateViewRenderers.mjs
 var renderDateViewCalendar = ({ view, onViewChange, views, focusedView, onFocusedViewChange, value, defaultValue, referenceDate, onChange, className, classes, disableFuture, disablePast, minDate, maxDate, shouldDisableDate, shouldDisableMonth, shouldDisableYear, reduceAnimations, onMonthChange, monthsPerRow, onYearChange, yearsOrder, yearsPerRow, slots, slotProps, loading, renderLoading, disableHighlightToday, readOnly, disabled, showDaysOutsideCurrentMonth, dayOfWeekFormatter, sx, autoFocus, fixedWeekNumber, displayWeekNumber, timezone }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(DateCalendar, {
     view,
     onViewChange,
@@ -103104,8 +102919,7 @@
     displayWeekNumber,
     timezone
 });
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/utils/isElementInteractive.mjs
+// node_modules/@mui/x-date-pickers/internals/utils/isElementInteractive.mjs
 /**
 * Taken from https://github.com/matijs/is-interactive-element/
 */
@@ -103129,14 +102943,12 @@
     if (element.hasAttribute("tabindex") && element.tabIndex > -1) return true;
     return false;
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/components/PickerPopper/pickerPopperClasses.mjs
+// node_modules/@mui/x-date-pickers/internals/components/PickerPopper/pickerPopperClasses.mjs
 function getPickerPopperUtilityClass(slot) {
     return generateUtilityClass("MuiPickerPopper", slot);
 }
 generateUtilityClasses("MuiPickerPopper", ["root", "paper"]);
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/components/PickerPopper/PickerPopper.mjs
+// node_modules/@mui/x-date-pickers/internals/components/PickerPopper/PickerPopper.mjs
 var _excluded$12 = [
     "PaperComponent",
     "ownerState",
@@ -103372,8 +103184,7 @@
         })
     })) })) }));
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/hooks/usePicker/hooks/useOrientation.mjs
+// node_modules/@mui/x-date-pickers/internals/hooks/usePicker/hooks/useOrientation.mjs
 function getOrientation() {
     if (typeof window === "undefined") return "portrait";
     if (window.screen && window.screen.orientation && window.screen.orientation.angle) return Math.abs(window.screen.orientation.angle) === 90 ? "landscape" : "portrait";
@@ -103398,8 +103209,7 @@
     ])) return "portrait";
     return customOrientation ?? orientation;
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/hooks/usePicker/hooks/useValueAndOpenStates.mjs
+// node_modules/@mui/x-date-pickers/internals/hooks/usePicker/hooks/useValueAndOpenStates.mjs
 function useValueAndOpenStates(parameters) {
     const { props, valueManager, validator } = parameters;
     const { value: valueProp, defaultValue: defaultValueProp, onChange, referenceDate, timezone: timezoneProp, onAccept, closeOnSelect, open: openProp, onOpen, onClose } = props;
@@ -103510,8 +103320,7 @@
         ])
     };
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/hooks/usePicker/usePicker.mjs
+// node_modules/@mui/x-date-pickers/internals/hooks/usePicker/usePicker.mjs
 var _excluded$11 = ["className", "sx"];
 var usePicker = ({ ref, props, valueManager, valueType, variant, validator, onPopperExited, autoFocusView, rendererInterceptor: RendererInterceptor, localeText, viewContainerRole, getStepNavigation }) => {
     const { views, view: viewProp, openTo, onViewChange, viewRenderers, reduceAnimations: reduceAnimationsProp, orientation: orientationProp, disableOpenPicker, closeOnSelect, disabled, readOnly, formatDensity, selectedSections, onSelectedSectionsChange, format, label, autoFocus, name, keepOpenDuringFieldFocus } = props;
@@ -103777,8 +103586,7 @@
         ownerState
     };
 };
-//#endregion
-//#region node_modules/@mui/x-date-pickers/PickersLayout/pickersLayoutClasses.mjs
+// node_modules/@mui/x-date-pickers/PickersLayout/pickersLayoutClasses.mjs
 function getPickersLayoutUtilityClass(slot) {
     return generateUtilityClass("MuiPickersLayout", slot);
 }
@@ -103791,8 +103599,7 @@
     "tabs",
     "shortcuts"
 ]);
-//#endregion
-//#region node_modules/@mui/x-date-pickers/PickersActionBar/PickersActionBar.mjs
+// node_modules/@mui/x-date-pickers/PickersActionBar/PickersActionBar.mjs
 var _excluded$10 = ["actions"];
 var PickersActionBarRoot = styled(DialogActions, {
     name: "MuiPickersLayout",
@@ -103850,8 +103657,7 @@
     return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(PickersActionBarRoot, _extends({}, other, { children: buttons }));
 }
 var PickersActionBar = /*#__PURE__*/ import_react.memo(PickersActionBarComponent);
-//#endregion
-//#region node_modules/@mui/x-date-pickers/PickersShortcuts/PickersShortcuts.mjs
+// node_modules/@mui/x-date-pickers/PickersShortcuts/PickersShortcuts.mjs
 var _excluded$9 = ["items", "changeImportance"];
 var _excluded2$2 = ["getValue"];
 var PickersShortcutsRoot = styled(List$1, {
@@ -103898,8 +103704,7 @@
         return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ListItem, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Chip, _extends({}, item)) }, item.id ?? item.label);
     }) }));
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/PickersLayout/usePickerLayout.mjs
+// node_modules/@mui/x-date-pickers/PickersLayout/usePickerLayout.mjs
 var _excluded$8 = ["ownerState"];
 function toolbarHasView(toolbarProps) {
     return toolbarProps.view !== null;
@@ -103963,8 +103768,7 @@
         ownerState: _extends({}, ownerState, { hasShortcuts })
     };
 };
-//#endregion
-//#region node_modules/@mui/x-date-pickers/PickersLayout/PickersLayout.mjs
+// node_modules/@mui/x-date-pickers/PickersLayout/PickersLayout.mjs
 var _excluded$7 = [
     "sx",
     "className",
@@ -104084,8 +103888,7 @@
         actionBar
     ] }));
 });
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/utils/createNonRangePickerStepNavigation.mjs
+// node_modules/@mui/x-date-pickers/internals/utils/createNonRangePickerStepNavigation.mjs
 function createNonRangePickerStepNavigation(parameters) {
     const { steps } = parameters;
     return createStepNavigation({
@@ -104099,8 +103902,7 @@
         }
     });
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/hooks/useDesktopPicker/useDesktopPicker.mjs
+// node_modules/@mui/x-date-pickers/internals/hooks/useDesktopPicker/useDesktopPicker.mjs
 /**
 * Hook managing all the single-date desktop pickers:
 * - DesktopDatePicker
@@ -104156,8 +103958,7 @@
     })] }));
     return { renderPicker };
 };
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/hooks/useClockReferenceDate.mjs
+// node_modules/@mui/x-date-pickers/internals/hooks/useClockReferenceDate.mjs
 var useClockReferenceDate = ({ value, referenceDate: referenceDateProp, adapter, props, timezone }) => {
     const referenceDate = import_react.useMemo(() => singleItemValueManager.getInitialReferenceValue({
         value,
@@ -104170,8 +103971,7 @@
     }), [referenceDateProp, timezone]);
     return value ?? referenceDate;
 };
-//#endregion
-//#region node_modules/@mui/x-date-pickers/DigitalClock/digitalClockClasses.mjs
+// node_modules/@mui/x-date-pickers/DigitalClock/digitalClockClasses.mjs
 function getDigitalClockUtilityClass(slot) {
     return generateUtilityClass("MuiDigitalClock", slot);
 }
@@ -104180,8 +103980,7 @@
     "list",
     "item"
 ]);
-//#endregion
-//#region node_modules/@mui/x-date-pickers/DigitalClock/DigitalClock.mjs
+// node_modules/@mui/x-date-pickers/DigitalClock/DigitalClock.mjs
 var _excluded$5 = [
     "ampm",
     "timeStep",
@@ -104414,20 +104213,17 @@
         })
     }) }));
 });
-//#endregion
-//#region node_modules/@mui/x-date-pickers/MultiSectionDigitalClock/multiSectionDigitalClockClasses.mjs
+// node_modules/@mui/x-date-pickers/MultiSectionDigitalClock/multiSectionDigitalClockClasses.mjs
 function getMultiSectionDigitalClockUtilityClass(slot) {
     return generateUtilityClass("MuiMultiSectionDigitalClock", slot);
 }
 var multiSectionDigitalClockClasses = generateUtilityClasses("MuiMultiSectionDigitalClock", ["root"]);
-//#endregion
-//#region node_modules/@mui/x-date-pickers/MultiSectionDigitalClock/multiSectionDigitalClockSectionClasses.mjs
+// node_modules/@mui/x-date-pickers/MultiSectionDigitalClock/multiSectionDigitalClockSectionClasses.mjs
 function getMultiSectionDigitalClockSectionUtilityClass(slot) {
     return generateUtilityClass("MuiMultiSectionDigitalClockSection", slot);
 }
 var multiSectionDigitalClockSectionClasses = generateUtilityClasses("MuiMultiSectionDigitalClockSection", ["root", "item"]);
-//#endregion
-//#region node_modules/@mui/x-date-pickers/MultiSectionDigitalClock/MultiSectionDigitalClockSection.mjs
+// node_modules/@mui/x-date-pickers/MultiSectionDigitalClock/MultiSectionDigitalClockSection.mjs
 var _excluded$4 = [
     "autoFocus",
     "onChange",
@@ -104583,8 +104379,7 @@
         }, slotProps?.digitalClockSectionItem, { children: option.label }), option.label);
     }) }));
 });
-//#endregion
-//#region node_modules/@mui/x-date-pickers/MultiSectionDigitalClock/MultiSectionDigitalClock.utils.mjs
+// node_modules/@mui/x-date-pickers/MultiSectionDigitalClock/MultiSectionDigitalClock.utils.mjs
 var getHourSectionOptions = ({ now, value, adapter, ampm, isDisabled, resolveAriaLabel, timeStep, valueOrReferenceDate }) => {
     const currentHours = value ? adapter.getHours(value) : null;
     const result = [];
@@ -104637,8 +104432,7 @@
         };
     })];
 };
-//#endregion
-//#region node_modules/@mui/x-date-pickers/MultiSectionDigitalClock/MultiSectionDigitalClock.mjs
+// node_modules/@mui/x-date-pickers/MultiSectionDigitalClock/MultiSectionDigitalClock.mjs
 var _excluded$3 = [
     "ampm",
     "timeSteps",
@@ -104916,8 +104710,7 @@
         "aria-label": translations.selectViewText(timeView)
     }, timeView)) }));
 });
-//#endregion
-//#region node_modules/@mui/x-date-pickers/timeViewRenderers/timeViewRenderers.mjs
+// node_modules/@mui/x-date-pickers/timeViewRenderers/timeViewRenderers.mjs
 var renderDigitalClockTimeView = ({ view, onViewChange, focusedView, onFocusedViewChange, views, value, defaultValue, referenceDate, onChange, className, classes, disableFuture, disablePast, minTime, maxTime, shouldDisableTime, minutesStep, ampm, slots, slotProps, readOnly, disabled, sx, autoFocus, disableIgnoringDatePartForTimeValidation, timeSteps, skipDisabled, timezone }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(DigitalClock, {
     view,
     onViewChange,
@@ -104978,8 +104771,7 @@
     skipDisabled,
     timezone
 });
-//#endregion
-//#region node_modules/@mui/x-date-pickers/DesktopDateTimePicker/DesktopDateTimePickerLayout.mjs
+// node_modules/@mui/x-date-pickers/DesktopDateTimePicker/DesktopDateTimePickerLayout.mjs
 /**
 * @ignore - internal component.
 */
@@ -105019,8 +104811,7 @@
         ]
     });
 });
-//#endregion
-//#region node_modules/@mui/x-date-pickers/DesktopDateTimePicker/DesktopDateTimePicker.mjs
+// node_modules/@mui/x-date-pickers/DesktopDateTimePicker/DesktopDateTimePicker.mjs
 var _excluded$2 = [
     "openTo",
     "focusedView",
@@ -105110,8 +104901,7 @@
     });
     return renderPicker();
 });
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/components/PickersModalDialog.mjs
+// node_modules/@mui/x-date-pickers/internals/components/PickersModalDialog.mjs
 var PickersModalDialogRoot = styled(Dialog, { slot: "internal" })({
     [`& .${dialogClasses.container}`]: { outline: 0 },
     [`& .${dialogClasses.paper}`]: {
@@ -105141,8 +104931,7 @@
         children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(PickersModalDialogContent, { children })
     }));
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/internals/hooks/useMobilePicker/useMobilePicker.mjs
+// node_modules/@mui/x-date-pickers/internals/hooks/useMobilePicker/useMobilePicker.mjs
 /**
 * Hook managing all the single-date mobile pickers:
 * - MobileDatePicker
@@ -105198,8 +104987,7 @@
     })] }));
     return { renderPicker };
 };
-//#endregion
-//#region node_modules/@mui/x-date-pickers/MobileDateTimePicker/MobileDateTimePicker.mjs
+// node_modules/@mui/x-date-pickers/MobileDateTimePicker/MobileDateTimePicker.mjs
 var STEPS = [{ views: DATE_VIEWS }, { views: EXPORTED_TIME_VIEWS }];
 /**
 * Demos:
@@ -105264,8 +105052,7 @@
     });
     return renderPicker();
 });
-//#endregion
-//#region node_modules/@mui/x-date-pickers/DateTimePicker/DateTimePicker.mjs
+// node_modules/@mui/x-date-pickers/DateTimePicker/DateTimePicker.mjs
 var _excluded = ["desktopModeMediaQuery"];
 /**
 * Demos:
@@ -105286,8 +105073,7 @@
     if (useMediaQuery(desktopModeMediaQuery, { defaultMatches: true })) return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(DesktopDateTimePicker, _extends({ ref }, other));
     return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(MobileDateTimePicker, _extends({ ref }, other));
 });
-//#endregion
-//#region src/api/sleep.ts
+// src/api/sleep.ts
 var useSleepRecords = (params) => {
     return useQuery({
         queryKey: ["useSleepRecords", params],
@@ -105296,18 +105082,17 @@
             if (params?.startTime) queryParams.append("startTime", params.startTime);
             if (params?.endTime) queryParams.append("endTime", params.endTime);
             if (params?.side) queryParams.append("side", params.side);
-            return (await axiosInstance.get(`/metrics/sleep?${queryParams.toString()}`)).data;
+            return (await getApiClient(getActiveOrigin()).get(`/metrics/sleep?${queryParams.toString()}`)).data;
         }
     });
 };
 var deleteSleepRecord = async (id) => {
-    await axiosInstance.delete(`/metrics/sleep/${id}`);
+    await getApiClient(getActiveOrigin()).delete(`/metrics/sleep/${id}`);
 };
 var updateSleepRecord = async (id, updates) => {
-    return axiosInstance.put(`/metrics/sleep/${id}`, updates);
+    return getApiClient(getActiveOrigin()).put(`/metrics/sleep/${id}`, updates);
 };
-//#endregion
-//#region src/components/SleepRecordCard.tsx
+// src/components/SleepRecordCard.tsx
 var formatTime = (date) => (0, import_moment_timezone.default)(date).local().format("h:mm A");
 var calculateSleepDuration = (start, end) => {
     const startTime = (0, import_moment_timezone.default)(start);
@@ -105482,8 +105267,7 @@
         ]
     });
 }
-//#endregion
-//#region src/api/vitals.ts
+// src/api/vitals.ts
 var useVitalsRecords = (params, enabled = true) => {
     return useQuery({
         queryKey: ["useVitalsRecords", params],
@@ -105492,7 +105276,7 @@
             if (params?.startTime) queryParams.append("startTime", params.startTime);
             if (params?.endTime) queryParams.append("endTime", params.endTime);
             if (params?.side) queryParams.append("side", params.side);
-            return (await axiosInstance.get(`/metrics/vitals?${queryParams.toString()}`)).data;
+            return (await getApiClient(getActiveOrigin()).get(`/metrics/vitals?${queryParams.toString()}`)).data;
         },
         enabled
     });
@@ -105505,12 +105289,11 @@
             if (params?.startTime) queryParams.append("startTime", params.startTime);
             if (params?.endTime) queryParams.append("endTime", params.endTime);
             if (params?.side) queryParams.append("side", params.side);
-            return (await axiosInstance.get(`/metrics/vitals/summary?${queryParams.toString()}`)).data;
+            return (await getApiClient(getActiveOrigin()).get(`/metrics/vitals/summary?${queryParams.toString()}`)).data;
         }
     });
 };
-//#endregion
-//#region src/components/VitalsSummaryCard.tsx
+// src/components/VitalsSummaryCard.tsx
 var Tile = ({ title, value, unit }) => {
     const theme = useTheme();
     return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
@@ -105602,8 +105385,7 @@
         ]
     });
 }
-//#endregion
-//#region src/api/movement.ts
+// src/api/movement.ts
 var useMovementRecords = (params, enabled = true) => {
     return useQuery({
         queryKey: ["useMovementRecords", params],
@@ -105612,13 +105394,12 @@
             if (params?.startTime) queryParams.append("startTime", params.startTime);
             if (params?.endTime) queryParams.append("endTime", params.endTime);
             if (params?.side) queryParams.append("side", params.side);
-            return (await axiosInstance.get(`/metrics/movement?${queryParams.toString()}`)).data;
+            return (await getApiClient(getActiveOrigin()).get(`/metrics/movement?${queryParams.toString()}`)).data;
         },
         enabled
     });
 };
-//#endregion
-//#region src/components/MovementChart.tsx
+// src/components/MovementChart.tsx
 function snapToEnumLevel(v) {
     if (v >= 900) return 3;
     if (v >= 200) return 2;
@@ -105755,8 +105536,7 @@
         })]
     });
 }
-//#endregion
-//#region src/pages/DataPage/SleepPage/SleepPage.tsx
+// src/pages/DataPage/SleepPage/SleepPage.tsx
 var NoData = () => {
     return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
         severity: "info",
@@ -105899,8 +105679,7 @@
         })
     });
 }
-//#endregion
-//#region src/pages/DataPage/DataPage.tsx
+// src/pages/DataPage/DataPage.tsx
 var DATA_PAGES = [{
     title: "Sleep",
     route: "/data/sleep",
@@ -105958,8 +105737,7 @@
         }, route))]
     });
 }
-//#endregion
-//#region src/pages/DataPage/VitalsPage/VitalsPage.tsx
+// src/pages/DataPage/VitalsPage/VitalsPage.tsx
 function VitalsPage() {
     return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageContainer, {
         sx: {
@@ -105972,8 +105750,7 @@
         })
     });
 }
-//#endregion
-//#region node_modules/@mui/x-date-pickers/AdapterMoment/AdapterMoment.mjs
+// node_modules/@mui/x-date-pickers/AdapterMoment/AdapterMoment.mjs
 init_moment();
 var formatTokenMap = {
     Y: "year",
@@ -106383,8 +106160,7 @@
         return years;
     }
 };
-//#endregion
-//#region src/pages/DataPage/LogsPage/LogsPage.tsx
+// src/pages/DataPage/LogsPage/LogsPage.tsx
 function LogsPage() {
     const [logs, setLogs] = (0, import_react.useState)([]);
     const [logFiles, setLogFiles] = (0, import_react.useState)([]);
@@ -106393,10 +106169,11 @@
     const logsEndRef = (0, import_react.useRef)(null);
     const isUserAtBottom = (0, import_react.useRef)(true);
     const theme = useTheme();
+    const target = useServerSelection((state) => state.target);
     (0, import_react.useEffect)(() => {
         const fetchLogFiles = async () => {
             try {
-                const response = await axios.get(`${baseURL}/api/logs`);
+                const response = await axios.get(`${getActiveOrigin()}/api/logs`);
                 if (response.data.logs.length > 0) {
                     setLogFiles(response.data.logs);
                     setSelectedLog(response.data.logs[0]);
@@ -106405,11 +106182,12 @@
                 console.error("Error fetching log files:", error);
             }
         };
+        setLogs([]);
         fetchLogFiles();
-    }, []);
+    }, [target]);
     (0, import_react.useEffect)(() => {
         if (!selectedLog) return;
-        const eventSource = new EventSource(`${baseURL}/api/logs/${selectedLog}`);
+        const eventSource = new EventSource(`${getActiveOrigin()}/api/logs/${selectedLog}`);
         eventSource.onmessage = (event) => {
             const logData = JSON.parse(event.data);
             setLogs((prevLogs) => [...prevLogs.slice(-999), logData.message]);
@@ -106420,7 +106198,7 @@
         return () => {
             eventSource.close();
         };
-    }, [selectedLog]);
+    }, [selectedLog, target]);
     const handleScroll = () => {
         if (!logsContainerRef.current) return;
         const { scrollTop, scrollHeight, clientHeight } = logsContainerRef.current;
@@ -106523,19 +106301,17 @@
         })]
     });
 }
-//#endregion
-//#region src/api/serverStatus.ts
+// src/api/serverStatus.ts
 var useServerStatus = (refetchInterval) => {
     return useQuery({
         queryKey: ["useServerStatus"],
         queryFn: async () => {
-            return (await axiosInstance.get("/serverStatus")).data;
+            return (await getApiClient(getActiveOrigin()).get("/serverStatus")).data;
         },
         refetchInterval
     });
 };
-//#endregion
-//#region src/pages/StatusPage/StatusChip.tsx
+// src/pages/StatusPage/StatusChip.tsx
 var statusMeta = {
     unavailable: {
         color: "default",
@@ -106593,8 +106369,7 @@
         }
     });
 }
-//#endregion
-//#region src/pages/StatusPage/StatusRow.tsx
+// src/pages/StatusPage/StatusRow.tsx
 function StatusRow({ job, statusInfo }) {
     const timestamp = statusInfo.timestamp && (0, import_moment_timezone.default)(statusInfo.timestamp).format("YYYY-MM-DD HH:mm:ss z");
     let isRunnable = false;
@@ -106687,8 +106462,7 @@
         ]
     });
 }
-//#endregion
-//#region src/pages/StatusPage/StatusPage.tsx
+// src/pages/StatusPage/StatusPage.tsx
 function StatusPage() {
     const { data, isLoading, dataUpdatedAt } = useServerStatus(5e3);
     const formatted = (0, import_moment_timezone.default)(dataUpdatedAt).format("YYYY-MM-DD HH:mm:ss z");
@@ -106729,8 +106503,7 @@
         ]
     });
 }
-//#endregion
-//#region src/pages/BaseControlPage/BedVisualization.tsx
+// src/pages/BaseControlPage/BedVisualization.tsx
 var MAX_HEAD_IMAGE = 45;
 var MAX_FEET_IMAGE = 20;
 var MAX_FEET_ANGLE = 30;
@@ -106807,8 +106580,7 @@
         })
     });
 }
-//#endregion
-//#region src/pages/BaseControlPage/AngleControl.tsx
+// src/pages/BaseControlPage/AngleControl.tsx
 function AngleControl({ label, value, max, onChange }) {
     const lowerLabel = label.toLowerCase();
     return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
@@ -106853,8 +106625,7 @@
         })]
     });
 }
-//#endregion
-//#region src/pages/BaseControlPage/BaseControlPage.tsx
+// src/pages/BaseControlPage/BaseControlPage.tsx
 var HEAD_LIMIT = 60;
 var FEET_LIMIT = 45;
 var FEED_RATE = 50;
@@ -107109,8 +106880,7 @@
         ]
     });
 }
-//#endregion
-//#region src/main.tsx
+// src/main.tsx
 var queryClient = new QueryClient({ defaultOptions: { queries: { retry: 3 } } });
 var App = () => {
     return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
@@ -107186,11 +106956,7 @@
         })
     });
 };
-async function enableMocking() {}
-enableMocking().then(() => {
-    (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.StrictMode, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBoundary, {
-        componentName: "App",
-        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(App, {})
-    }) }));
-});
-//#endregion
+(0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.StrictMode, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBoundary, {
+    componentName: "App",
+    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(App, {})
+}) }));
PATCH

# Or alternatively for file-based patching
# Apply
patch -p1 < deploy.diff

# Dry run first (no files changed)
patch -p1 --dry-run < deploy.diff

# Apply
patch -p1 < deploy.diff
```

README.md and deploy.diff files are excluded from the diff.
