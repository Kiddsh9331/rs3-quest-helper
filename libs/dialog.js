(function webpackUniversalModuleDefinition(root, factory) {
	if(typeof exports === 'object' && typeof module === 'object')
		module.exports = factory(require("alt1/base"), require("alt1/ocr"));
	else if(typeof define === 'function' && define.amd)
		define(["alt1/base", "alt1/ocr"], factory);
	else if(typeof exports === 'object')
		exports["dialog"] = factory(require("alt1/base"), require("alt1/ocr"));
	else
		root["Dialog"] = factory(root["A1lib"], root["OCR"]);
})(globalThis, (__WEBPACK_EXTERNAL_MODULE_alt1_base__, __WEBPACK_EXTERNAL_MODULE_alt1_ocr__) => {
return /******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./src/dialog/imgs/boxtl.data.png"
/*!****************************************!*\
  !*** ./src/dialog/imgs/boxtl.data.png ***!
  \****************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports=(__webpack_require__(/*! alt1/base */ "alt1/base").ImageDetect).imageDataFromBase64("iVBORw0KGgoAAAANSUhEUgAAABAAAAAgCAYAAAAbifjMAAAACW5vUEUAAAAAAAAAAAChinLVAAAB9klEQVRIiaWUzW7UQBCEv+qdhQsiT4AECCSOvP+LwAXEgRsoUhA5EK27OMyPx9lkY4QPlseyq6uqu1of3r9xyKBAAsF8Qwg7SRsZ3L8B0qZcvXzBj5/XYFBDiAZgIEI44bQsSEIC2wgwUOzky7fvHfSfr5I2716/chyEbZC4j1ZlAPJ4YxunKVIgCadRPEJEEKqS8PxeFCMUqlVYKzCfDO7VtaJKUISrOdOPlXSTVN0FwM5WWINRydMyfht6O0wIu//sjgOjDESnpIld/7C3a30XiJiYQlTn75nWWHdfnB4gnusLIiIQYoyh1gLdxoguoz6PiUUUNTPqhK0MLNA0t9vpiDYTptTeG4g6tk3SFIcNG8zG9FhOy9oi95bOlna5TQbdj3qO4/HYDiLtIeNsJh8AAYh0Dg+kGt1Vhtg0XyDFGDJJlFwqdUuVfutQHST49PnrxaSW8WQP1J4anws5u2IrU0zypr5eYHCIaG0C5OFuT9uTAGm3OIPTjbgwuYcAJTNR1ExZJjOxfC7nkStgXZBIjGxA366XGWCthSrK5MMOBhGiRNSUt6SNcO4x0b3/EcgmaZtmJ4ti6uaZt08o2OUgbRJLOWxb1rfRnjb+ubvj+bMj7pnvS7j29WmAm1+/YYqpNutiB4OPb692f/wgwPXN7X8B/AXDnvPHX8I0oQAAAABJRU5ErkJggg==")

/***/ },

/***/ "./src/dialog/imgs/boxtl_leg.data.png"
/*!********************************************!*\
  !*** ./src/dialog/imgs/boxtl_leg.data.png ***!
  \********************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports=(__webpack_require__(/*! alt1/base */ "alt1/base").ImageDetect).imageDataFromBase64("iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAACQkWg2AAAAAW5vUEUAYtdMlAAAAARub1BFAAAAAEEgjiIAAAAJbm9QRQAAAAAAAAAAAKGKctUAAAE0SURBVDhPjZFNTsMwEIVtJ45D05YmLVKBJRISsOIILNiw5QosOXpIKcpPHduFl0wINAHEJ+tpPB6/Gcv8+emRHZIX1TQ6QuBLbs37QNnVxQlj/P+L31yuH+7vZrNptt2QhxSy0vXe6SAMlYrQqshzyiPmt9fny2WslMqyrQr4+vQsTV8m0eTtdRNN582IjGmtob4nrNsLiqBJcjxfxKhGXBblIk6cNVL68AKwQDUCUVuHCsJZR8egrCpkdq0SSEIbb89vhoOZ53vNSYv0JeVpHni16fYCYYztsz10hzDWQEXQulI7Aq266BD0hHYdqC+BVl30CXlDUUZv+Bp9DIrIG4pBxE7XdPAb/bTkK0IVjN/6I1QmVquE9mMGo2KLJdI06xIjBOff72CLn/rr0YOfwVZr/QEeBH9rQlJ0YgAAAABJRU5ErkJggg==")

/***/ },

/***/ "./src/dialog/imgs/boxtr.data.png"
/*!****************************************!*\
  !*** ./src/dialog/imgs/boxtr.data.png ***!
  \****************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports=(__webpack_require__(/*! alt1/base */ "alt1/base").ImageDetect).imageDataFromBase64("iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAACW5vUEUAAAAAAAAAAAChinLVAAABMklEQVQ4jV2TXU7EMAyEv7GyBwBuwBvi/mdDoK2HB8dpsqkqVbE1P/ZU31+fFvX0yUzSiSzAGKoqsKtHgrQYvz9/JNXYEOn67mY2gEaLEB/vb4wrEyFsF+zskwQyNre2DdAJdjJCgW0igtejSRlRPUxg42nBDElIp9wDRK2ulUyrBikYRdIgbhfL7xraBtp3RqUAeSIKhZZfC+QkcxrSvQFjhBnFrJPimHygmFKkrRbk82KUzS6sjZeqealJK72wCMbtRiBtQdHyG9IdIntaq5kNoVrvAe6ytTF5m6bmSiKCmMSLTUfk6nXODNA27kyMfTXHlFuBQJj065qNQkR7bWA38RYY94B12rieF7HybVZEbZPpI0yiMiIFzLk9Hg+G5wayeVy/b1RaSpkgFldLFOnkHyghrew8fDp9AAAAAElFTkSuQmCC")

/***/ },

/***/ "./src/dialog/imgs/boxtr_leg.data.png"
/*!********************************************!*\
  !*** ./src/dialog/imgs/boxtr_leg.data.png ***!
  \********************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports=(__webpack_require__(/*! alt1/base */ "alt1/base").ImageDetect).imageDataFromBase64("iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAAW5vUEUAYtdMlAAAAARub1BFAAAAAEEgjiIAAAAJbm9QRQAAAAAAAAAAAKGKctUAAAFgSURBVDhPnZO9TsMwFIWPHZuUpo2g6hswsbMzsbEgMfAKiIUnYOWNWBh4F1CFhFKKojatmx/jY+E2RRWK+KSrm9ycHF//iceHO7tal5hM3tGLDyAkIIVAY+0maxUBjYApDYSwOOgdulqMxXwOAbjKPzk9GUPc315bLTWWZo2mNs69hzhOvIAjKC3A72Q4HOAj+9zUnp5fIG6uzm2WTdFP+si/ZkgGqRcTY4zPKpKo6sbnfjJAsZj79+l0BsmfSbEocHQ8Ql2V0Fq5LmIfNKaYz8x5nvsckEHIKJZLX1z95AC/kTRNN1rpullXNdyab9FKI3JBQvu1EwVCjVBLdgwCwSRQumm1aRsJ6/b5Ly4vzvYKInc23l4n+zv4DTtoj0pUpHzuZMD5hoUMBMNOBmx3Hyt3+DoZhJ3g+Wib8e507oBRltXOto7Ho24GvJVcNHbACGTuXnQy4MhcNGbGdhrAN5b0ly21yuFfAAAAAElFTkSuQmCC")

/***/ },

/***/ "./src/dialog/imgs/chatimg.data.png"
/*!******************************************!*\
  !*** ./src/dialog/imgs/chatimg.data.png ***!
  \******************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports=(__webpack_require__(/*! alt1/base */ "alt1/base").ImageDetect).imageDataFromBase64("iVBORw0KGgoAAAANSUhEUgAAAAUAAAAOCAIAAABoykFxAAAACW5vUEUAAAAAAAAAAAChinLVAAAAyElEQVQImQXBPWqGQBAA0NkZIauoKUSUz0bIFfQKIZDTpUiVI1naiFvaqIvguiCyf+Q99vf7o7We55mIxnGM1nW11i7LMgxDlmXIOd/3fZomY4y1FoUQQoht2xARAAi8PY7DOfc8D2OMXlVJRGVZhhCUUvjxDrmRUsqiKNI0ReccAFhrtdYhBDLsTfuIiK7rcs5FnPPzPLXWiJjnOXZd17ZtCAERvfeolGqapqoqACAivO/be9/3fRzHxhj6/vqUUiZJUtc1Y+wfwO1wX//ZNLEAAAAASUVORK5CYII=")

/***/ },

/***/ "./src/dialog/imgs/chatimg_leg.data.png"
/*!**********************************************!*\
  !*** ./src/dialog/imgs/chatimg_leg.data.png ***!
  \**********************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports=(__webpack_require__(/*! alt1/base */ "alt1/base").ImageDetect).imageDataFromBase64("iVBORw0KGgoAAAANSUhEUgAAAAgAAAAOCAIAAACdNMrBAAAAAW5vUEUAYtdMlAAAAARub1BFAAAAAEEgjiIAAAAJbm9QRQAAAAAAAAAAAKGKctUAAAEOSURBVChTVY+7SgNBFIZnZ3aTWdCYddVcRBIVREEC2gcsFnwMO9/JxsrGzkbQB1AkleArWJjLXhRhJnNbf9ltcviL/3z/nDMzXjI+Hx0PDoadh6dJI6DGOUKIT6kPenZ6eHv/fDTo7vbbRSF5GCCjoDd3j/v9rThel0sLKoWG2DzN97rxdrwhlFHaCqGNdRAF7e1EUhlrHIQl1sAbGjb/N1aFXgqptYEoD3nx/Yu+QvURXI6+tqtFPcpru1os3my5oBX6tgaEaOtcWbKmTywJGF+rMlA8Cgm9vkry+ed0luXLxo9Q+I12JcSGvc7F+ORt8oE5a32pvEositqeI5fJ6OX1/Ws2TbNFUWR5nv4B2LeYEU2WizoAAAAASUVORK5CYII=")

/***/ },

/***/ "./src/dialog/imgs/chatimgactive.data.png"
/*!************************************************!*\
  !*** ./src/dialog/imgs/chatimgactive.data.png ***!
  \************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports=(__webpack_require__(/*! alt1/base */ "alt1/base").ImageDetect).imageDataFromBase64("iVBORw0KGgoAAAANSUhEUgAAAAUAAAAOCAIAAABoykFxAAAACW5vUEUAAAAAAAAAAAChinLVAAAAxElEQVQImTXMMWuEMACG4c9YYpCUg1gQKi6unR1cj8L9thtu6h/q1KWDIAiCc1BQeh7RazSadrB9t3d5nLfLWSlVliWlNM/zh7ZtjTFSyvePT8E9whiTUhZFAWBdV1JVVV3XX+MMAIB7V7e+78fvBcC8/rji8EgpfQ6fjJ60seQlZMJem6YJggAA2bZtl5RSABzB2S7tJOGcL8uyD6cOSdM0SRL8R4ZhiONYcO/vp2nSWmdZxqkDwD29Hruu830/iiJr7S9rql8x5SLRJgAAAABJRU5ErkJggg==")

/***/ },

/***/ "./src/dialog/imgs/chatimgactive_leg.data.png"
/*!****************************************************!*\
  !*** ./src/dialog/imgs/chatimgactive_leg.data.png ***!
  \****************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports=(__webpack_require__(/*! alt1/base */ "alt1/base").ImageDetect).imageDataFromBase64("iVBORw0KGgoAAAANSUhEUgAAAAgAAAAOCAIAAACdNMrBAAAAAW5vUEUAYtdMlAAAAARub1BFAAAAAEEgjiIAAAAJbm9QRQAAAAAAAAAAAKGKctUAAAEESURBVChTPY4xTgMxEEXtmfFmE1hpRSQECqIIVRBCEanpuABnyImo09FzASokjgAVVUQBURpCSMiKHdt8ZwVf1mj8/veM7dXlxbBfnvTad4/vmSMNwRgjRAJ6fno4uX3IssA5k5KV5BHozeQedK9s5bm0dwmVmfh1OisLAa3rEJV8DCFE7wOBFjsO1AbGBAg0jerkDNTQSL6hyRDrfIjN5f8RRPpjmCw6NEhgjakdKknWJGCnhFj8yKDSfK7IQla2/p+46LBRaTkiNlETwvoYDY2vBx/V6m2x2u5IpxH3j4+Gg4Pnl1mluvSi335TBRwuu/vO+NFZ72m6+FxvlnW99v5L9ReDbXkhpJVqYwAAAABJRU5ErkJggg==")

/***/ },

/***/ "./src/dialog/imgs/chatimghover.data.png"
/*!***********************************************!*\
  !*** ./src/dialog/imgs/chatimghover.data.png ***!
  \***********************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports=(__webpack_require__(/*! alt1/base */ "alt1/base").ImageDetect).imageDataFromBase64("iVBORw0KGgoAAAANSUhEUgAAAAUAAAAOCAIAAABoykFxAAAACW5vUEUAAAAAAAAAAAChinLVAAAAzklEQVQImSXMsWqFMBQAUHtvE4SquFW00sXNH3BxEj/brUMReWR0VBQtgjRBHr1poq9Dzwecp9vnh1Kq6zpjTNu2z8MwWGv7vm+aJooiCIJgHEchxHVdiAhd1wkhpmlijJ3niQ/7u67r/X4/joNzju9vMWMsSRKt9bZtkL+6Lz9fy7LEcex5HhhjEJGIpJQAgPRg39rhnCulEBHCMCSieZ4dx4miCKqqyvPcWuu6LhHBvu9ZlqVp+h+BlFJrXdc1IkopoSgKIgKAsix93/8DMSJyuBUYhC4AAAAASUVORK5CYII=")

/***/ },

/***/ "./src/dialog/imgs/chatimghover_leg.data.png"
/*!***************************************************!*\
  !*** ./src/dialog/imgs/chatimghover_leg.data.png ***!
  \***************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports=(__webpack_require__(/*! alt1/base */ "alt1/base").ImageDetect).imageDataFromBase64("iVBORw0KGgoAAAANSUhEUgAAAAgAAAAOCAIAAACdNMrBAAAAAW5vUEUAYtdMlAAAAARub1BFAAAAAEEgjiIAAAAJbm9QRQAAAAAAAAAAAKGKctUAAAEjSURBVChTVc89SwNBEIDh2727fChqFosQLExMY4gIsbOIBLT0B9joX9RKTCOksLESSa1Y5TSa+8rdze7s7jl4lfAUw7sMy7CL8cnx4f5Bt3338FzzubbWcRyPc4/q6Kg/nT7eXA72erurz2xHNCBXnOrt/ex01G2JjSwq6nUeh5Ci67ISR30x7DVXqQVAkmegC+BUOx3xFhilNEmTQgIS3qh79JtWOksKkudQ4TXPWyxCpXWSAQGpK3wZrmmDJqn+4VSryRgkIFXF3doUvldyVtJlf8c5gFbbkh5qa822mz5FUBYRpTJaG359dRYE3/OPKEpgncu0MBJtCMztdtqT8eDl9V0xP0cXFe05BktXiBazzvlkOHuaB8vVVxj/xOkySn4BoaPZbEW+44oAAAAASUVORK5CYII=")

/***/ },

/***/ "./src/dialog/imgs/continueimg.data.png"
/*!**********************************************!*\
  !*** ./src/dialog/imgs/continueimg.data.png ***!
  \**********************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports=(__webpack_require__(/*! alt1/base */ "alt1/base").ImageDetect).imageDataFromBase64("iVBORw0KGgoAAAANSUhEUgAAAEoAAAANCAIAAACB72/yAAAACW5vUEUAAAAAAAAAAAChinLVAAACDklEQVRIib1WPW/TQBh+zzmnB5brtA3FCh2COrF2RQys/IJu/BH+AD+jEkMHVhgqdUKVkJC6MCAxUFVElaUS1U0J9/meGZwcJnaclMY80+vnee957pXurCNXH193tmKgDDwfmoa6mRTtsNkgq8GIdJhQxpjRI9AjJ7WIj5le6FBsc3WL+ADg6hkfIfjN9a8wus/YqOS3OGjGcB7vwBijnHPfen/zfLlcXlVXkgAAfKySy8HBSfDyaRI/2PF9n7bJLYP4cvwEWlpqjDFmrjGltEaeUcvNjkHEJEnefAoA4OAk2N/7Fse9Nc3+OWtJ1UNERJy3rG70klpudoxBbVA6/vB0I0kurkepVMKl3yqrXsUpyPfjVznV8mjN+rsArQEAIcSPy+Hbz5uO39+76nQ2GWMuHa0pbyMnK6XKrLw5/6RJcrGqMeohpBSCA/wZ7/B043nv68O421woFVLC9I+XgxCSZVmxKPI1KgDM68dMC8HPzwYAj13DE+9DEOwKKfP03KHSZOHeiiCEGKum4wkOAC2Czn3lyLIMM3V+Nvhinzly1xz3+n1jZSbbhtgmEgGASp4f07qLuxJwzmFtUvfl0db2trVWcttoNB2Px825O1hroyjaGb4fBC8e/XwXdbuI+B+iJ+NZu+LjUYkwDPv86N76ulJKKdVolud5AEDTNPX95l+bBXC+5KvortBa/wYzM1qsEkaHsgAAAABJRU5ErkJggg==")

/***/ },

/***/ "./src/dialog/imgs/continueimg_leg.data.png"
/*!**************************************************!*\
  !*** ./src/dialog/imgs/continueimg_leg.data.png ***!
  \**************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports=(__webpack_require__(/*! alt1/base */ "alt1/base").ImageDetect).imageDataFromBase64("iVBORw0KGgoAAAANSUhEUgAAAEoAAAANCAIAAACB72/yAAAAAW5vUEUAYtdMlAAAAARub1BFAAAAAEEgjiIAAAAJbm9QRQAAAAAAAAAAAKGKctUAAASPSURBVEhLrVZLaFxVGD7nPubeO5NMZpIQTYfaNn2RREsrbQXbuOnKR4WCiKtCV2JABF24qTvdCK5ciIWudeFCqkuLC6WKQqVmEVsMjUkTyySTec993+t37n/n5CZNShQ/Dof/db7z/efce2f4J+++PDbqsgz0sN2y9a7NYResmIKPgTVgptY26IOpwViz0cnFdur04XFrqJDw64OargZ+ODKQJPaAWr1td5zs1lq+pKpmztBzYaPWYcxvV9cN/v7sa4cr1ulzz6Oitv7As0OqBnzH6ThRr1VPfcbyxfKAqeimWRotwe1126hHGWW3Fft2jwzdyn/42U2ygatvXaAU4iAsl/KwiQTMoqK/deymbNwoY95oBiZvJwGhhAzSk7PUbr1brdZkCkoWVmzR3jOT+1p+Keita/nRRnVpYEDs1+n0YGAWHAkCvVwyXGyw3lbhbstKtBylaEbNFg4wxRc3bn19fSaf97hy5O8H9y6/9+vrLz2naoIE4Lki6skmZJmJTQZB67DCE0XxZFEKcZKdlKdAcHhIm5tfFe1V9o1hJapjrxUG4vZ8P8BsWgZmx3Z1XYMaMihFoDgMpMjFTJVBIMo0TYPxzfd3Pv/giFUq5y02NHKMOnxxZpoKABgAtiMeLKGgNAjZOGbYMGSQXMsySRKaWlmtpu3B6rS7iEpIIkC6j4JIUycDCnp++qjf/PmPj9/cPzRmjIyXZYcXzhxmqo5sTk9vcjdInj0ChNPTRxcWltXzZ6YUzpuNtud5UQZJXwEMWkBBx/U5Z4qiUFDWIEKGBLKbmkJ/ojJ87cbiC5OFKPYVtTf65LFzx/Offjk3MT7EFDWMYjlUNSUHwEDB1N8zsAQaOp2uaM80crWaeIkl3W7DdV0ehX4Y+0GIIYK+F8YctpS1RVPoszhygwjuU+Pl69/+9cYrxcDrdZvL+4+ffPrg4LWvfhcdxhGaTFYLZXJQ5L+hULAcx+XvXLnIrOFWdVlIAZKnZRvQVWrtAsMQbymBig1NdIvGkpjAj7/d/2h2Csbd+bWV9bXbS2a96Zw/dYgqBR7dGpIQ3F3YYzA2NtyoN9WTkwcCp92znfTM+tB4LA4VZ5/5lmSBWwtjRoNF6SqAsqCy/UgW/HRn8erlibxqz99tNZuL9Vb050N29sRBVeG0r6bgoe+/gaGPTUEFBi/ZnYRJSZuVu0M8nVGknjhaCYMgK4UG1KMIvJiznciRxbYURIvlUcC4gvmXuaW3Xy2xwL2/EqG3jY5+a8E4PVXhDI1FIcQmTW4eaHLnJCBLLiUlxyiQLsmcCzEggs+4aO/U5IG2GwoplMCAJiru824BVVJNfxUuD5McUdKVyCMes9W19nihttFouW4Dvf1wL4fekEWK40sV480UTSIC6fKgd4SUhBMRLt180qS48MSliO/hNDi/cmmGVv5fwNnL14nuweT2d7cfwiga4n/Z2elDIpfAiS3MKCBj8z38lyiqvpP5DyjBZy8+qxs5WGEURH76JVB0sY2q7PxbtyOwnAwiIQbp7hFy1Y4QVKrNQnEQBNRnRWrGFsGBG/wD9kSQTvgpZ/YAAAAASUVORK5CYII=")

/***/ },

/***/ "./src/dialog/imgs/continueimgdown.data.png"
/*!**************************************************!*\
  !*** ./src/dialog/imgs/continueimgdown.data.png ***!
  \**************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports=(__webpack_require__(/*! alt1/base */ "alt1/base").ImageDetect).imageDataFromBase64("iVBORw0KGgoAAAANSUhEUgAAAEoAAAANCAIAAACB72/yAAAACW5vUEUAAAAAAAAAAAChinLVAAAB5UlEQVRIibWWsW4TQRCGf+/O3vriwCUdcoEQEgWi5AlMAUmDeA+UhoegoKDxm9C4gydIQUVhCUgKRIOiyLqszzszTrGWOR8OUSTvX5x2Z27nm/90t3u9+uuHvQfPYfrILZ1vTHMTdX71+5QKV6L+CXsIV2SExQXkQmM9n8/7/b5xg7zEuIBcFK6kqzCjGIguTc9lYukyMnMIoWmaj5+ad6+9974s/xARgBzcRGTm3uXpewCJlEkqaBYrbylycmycc957X5TGZiHqkgGk50fMbHq5HOqSNW6YGE/05DimsXMuH9okfD7ACuNE2bx99TcynmiMkZlTA7vFrQvS2dk5AGvNDquLaLugiKpK0zR1XQOP1vHxRN88+7438M4VtzYgop0+O5St95OqAFAVY2y6pnSKJ61TKdgZpCXtCu21KSUiMcYQQjv+8vG08AfWWlVpo281ucbFGNur/u2f2rmOq5tSncHWaacOM9d1/fn86Try4uG3waAiIhGx1t6E/o+2gjpTA0DkbnXvqlQ/fWZJo+G0qirvSgDJWyYuJXZuhwDu3zscDadffj0ZDaf7lXfOGUJu9Orl1B1vXRtSMICe0f3KH5U/XOHTMcvMBtmOBAIAms1mZVlmYnRERJ3/h+Q8h5QRQrgGOS4wWMbbbmQAAAAASUVORK5CYII=")

/***/ },

/***/ "./src/dialog/imgs/continueimgdown_leg.data.png"
/*!******************************************************!*\
  !*** ./src/dialog/imgs/continueimgdown_leg.data.png ***!
  \******************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports=(__webpack_require__(/*! alt1/base */ "alt1/base").ImageDetect).imageDataFromBase64("iVBORw0KGgoAAAANSUhEUgAAAEoAAAANCAIAAACB72/yAAAAAW5vUEUAYtdMlAAAAARub1BFAAAAAEEgjiIAAAAJbm9QRQAAAAAAAAAAAKGKctUAAAQQSURBVEhL1VW9bxxFFN/52NvbO59sEic5GZMIEHFkAiICKaRDAlGAlJKGioqShpqejn+ABiEoqFIhkIJEk44miSCRyIcSJXawfT6f7253dueD39xbz62/Ekei4ae5pzdv3rz3fm9m59jHb780N5tFu1GWttKOgDjmlXY4DgsY9nKRQkppaAqkup3JUTXZh0IViFlP3UgalTZZhexvpezyu6ePH4u73QXMc+15ltZBxpxBscNxVnhXQtpo8JkWlljccGVlJ394QpKzZSl3WaZYmjiSV69PO/j+mymMUGCHZ+eFhOwEBIek1GQJGJUCYUlHJaRQPVCwZdTrBzsq2eiVnt7phZOYb6u8HRuEoOWAEBGlkKLyPGk2SQ+AkchU8x2oTP/xoPj2m8+gt9qdR3/f/PLr395alILzJJXkQ6CYSBcShR7VU0PCk5ZI7yRNFF9f8l1Lmg8e/yOWFmfjNM1LheWssEbrPWM0NI4Jbdh4O4+YhTTaqrzAwJR8yAg3X8KEUlHosjTWOGPt6sBeXErKfOzc+MTi2UvL7e9+vjPfjIyxlY9GHEvRkI4iI2ae+yWEhU4ZyRMKLZG+PRyHJWxEqb4qFuWZ8vSSpgQ31EQeewbKrSuT+iuQPRjrU+f8jYU0pTs1w3+8+vDCa3NWS602uy8vg+H3v9ydSyxzzBgXce8Jqhi4+BTKR5zAx7QWDkcBBcFIW8lokHt60CaHsKv0A4E0lP6ZgJsu8AFV02Mtd+Xa6jtLLYbuqhEx/OHXe2COVbhhcOEj1+MTK1ggyYIrHfSnA46jceHpzXQ6w8GuNyrEreuFMigCzQ79BgGaCjl9waad3uFWWv8ezrejK9fWPnpvCXdyfWXtzLnzyy+qn35fIYYAMUSiEKGyOxdYOc3wRWJa54wLQg2iwSMhJJMxz7LS/zHMd2cHm0NUD9dGIlgZafQpjrwirDRcTep7CrCLFGzZ70z0bq1FX31+yfLW9b/+XF/Zunl/Y6DSN07teskEF/TaoIBIVO1BAZAuppkHshBghE4y1EyeeLe2+8rTQ3HErQ7KhD349ivT84OIAeD2xScXoNy7/2R9q9/rjWE5dwJ/A1N6CRfTth6UN5QEWad0GEBKnDk+I7kIBx0Ai8HvaBf9MDSUKSy73Ys+/fDVXJnV1R644Q27sWLOzk3uEm4a27nYjKNuYyOc2oE9nZbEOPbS4Yb+gC3zD6cfkYiaPFZai1dOdmod/C+Bo5PGlYxt5FFHqs3+AO83/Q2CGwF/JYEe1Q3lmfeFh45gl/W3GJRwkuCFgTVM8YXjr51dfr0rW3v/o+sXnUB3GvJ5QZ/ijSdeaq2llPXvDRey0nYQsoQaKHXQgf3l4awqrYZBlrMPzi+00IH/P/Yf0iAr/gXJh0N13Pe/YwAAAABJRU5ErkJggg==")

/***/ },

/***/ "./src/dialog/index.ts"
/*!*****************************!*\
  !*** ./src/dialog/index.ts ***!
  \*****************************/
(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", ({ value: true }));
const a1lib = __importStar(__webpack_require__(/*! alt1/base */ "alt1/base"));
const OCR = __importStar(__webpack_require__(/*! alt1/ocr */ "alt1/ocr"));
const base_1 = __webpack_require__(/*! alt1/base */ "alt1/base");
var imgs_rs3 = (0, base_1.webpackImages)({
    chatimg: __webpack_require__(/*! ./imgs/chatimg.data.png */ "./src/dialog/imgs/chatimg.data.png"),
    chatimghover: __webpack_require__(/*! ./imgs/chatimghover.data.png */ "./src/dialog/imgs/chatimghover.data.png"),
    chatimgactive: __webpack_require__(/*! ./imgs/chatimgactive.data.png */ "./src/dialog/imgs/chatimgactive.data.png"),
    continueimg: __webpack_require__(/*! ./imgs/continueimg.data.png */ "./src/dialog/imgs/continueimg.data.png"),
    continueimgdown: __webpack_require__(/*! ./imgs/continueimgdown.data.png */ "./src/dialog/imgs/continueimgdown.data.png"),
    boxtl: __webpack_require__(/*! ./imgs/boxtl.data.png */ "./src/dialog/imgs/boxtl.data.png"),
    boxtr: __webpack_require__(/*! ./imgs/boxtr.data.png */ "./src/dialog/imgs/boxtr.data.png")
});
var imgs_leg = (0, base_1.webpackImages)({
    chatimg: __webpack_require__(/*! ./imgs/chatimg_leg.data.png */ "./src/dialog/imgs/chatimg_leg.data.png"),
    chatimghover: __webpack_require__(/*! ./imgs/chatimghover_leg.data.png */ "./src/dialog/imgs/chatimghover_leg.data.png"),
    chatimgactive: __webpack_require__(/*! ./imgs/chatimgactive_leg.data.png */ "./src/dialog/imgs/chatimgactive_leg.data.png"),
    continueimg: __webpack_require__(/*! ./imgs/continueimg_leg.data.png */ "./src/dialog/imgs/continueimg_leg.data.png"),
    continueimgdown: __webpack_require__(/*! ./imgs/continueimgdown_leg.data.png */ "./src/dialog/imgs/continueimgdown_leg.data.png"),
    boxtl: __webpack_require__(/*! ./imgs/boxtl_leg.data.png */ "./src/dialog/imgs/boxtl_leg.data.png"),
    boxtr: __webpack_require__(/*! ./imgs/boxtr_leg.data.png */ "./src/dialog/imgs/boxtr_leg.data.png")
});
var fontmono = __webpack_require__(/*! ../fonts/aa_8px_mono.fontmeta.json */ "./src/fonts/aa_8px_mono.fontmeta.json");
var fontmono2 = __webpack_require__(/*! ./imgs/12pt.fontmeta.json */ "./src/dialog/imgs/12pt.fontmeta.json");
var fontheavy = __webpack_require__(/*! ../fonts/aa_8px_mono_allcaps.fontmeta.json */ "./src/fonts/aa_8px_mono_allcaps.fontmeta.json");
// ---- Updated RS3 dialogue box (late-2026 client, rs3-quest-helper GitHub #6) ----
// A gold-framed box (552x160 outside at 100% scaling), option buttons with a
// silver left cap, a gold "continue" bar and TrueType-rendered option text.
// The templates and the option font were cut from captures of that client.
var imgs_v2 = (0, base_1.webpackImages)({
    boxtl: base_1.ImageDetect.imageDataFromBase64("iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAhklEQVR4nGNgQAPKCjL/ScEomkNctP/nRZr/L4m1JBrDNRdEWfxf2JPxf/P88v+rJ6X9X9Aa/n9RZ/T/JV34MdzmhT3p/xdPKv6fGmT8PznAiGgM9jPI2Vvml4M1Bzlq/ve1VSMagw0A+WXVxFSwiWBBUgDMgHlNwZQZMKvOb9SAUQPINgAA7hrvJKV0wkwAAAAASUVORK5CYII="),
    boxtr: base_1.ImageDetect.imageDataFromBase64("iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAhklEQVR4nGNQVpD5TwpmQAclsZb/icV5keb/Q1y0UQ1Z0hX9Hx9e1Bn9f0Fr+P/Vk9L+b55f/n9hT8b/gigLhCHJAUb/icWpQcb/F08q/r+wJx3hEl9btf/E4iBHTbAhW+aXg72DNUzwAZAhIJesmpgKDhOyDZjXFEyZAbPq/EYNGDUAxQAA09zvJHZsbekAAAAASUVORK5CYII="),
    optcap: base_1.ImageDetect.imageDataFromBase64("iVBORw0KGgoAAAANSUhEUgAAABAAAAASCAYAAABSO15qAAABvUlEQVR4nJVT+StEURidJEmTELI31sbam7HMyBBh7BojIsvYmyJJEorIkj2yRJZESX7wgyQ/+N+Ozlf3RYbe3Pr6Xu+9c+75zrnXZApiTQz1Y3SgF51tTWipr0FfVweCwZtuL04xOT6MHm+7gJPjoo0TXJ0d43B7A/6RQSGpcpbAmpFmjODp/hbry4tYWZgT6fFRZmSmJkr9C/S2uPH28oyHm0vsba7J7gRFRYQhLSFW6heIP3++v8qOLDUvDaytLIc5LAQx5vDABJzz/GhffiwuzIWWlyNdFWemfJKw/zDx8e5apBKcn50uvUwrkFIEJHTai2BJitdJBEzJnJUZE6yAgXyhByRLiIkUL+Tlx+uL7M5ZSUCpOZaUgAScm9+4O73QPxztbmFhdlryVRFRqnr+Xgr8w0SrJRGzU37Mz0wJiVLCXmTNkk7TIsND/49xY2URJwc7WF2aF0Kee0bp6+1CRalNj5Fkfx5lV6kGp70AtS4Hpv1jaG+sg6fZjW5Pq4yg5Bu6C5VlmihxV7t0NQQyBcOXqcphEyXqCpOIMf+V1K/l626AQ8uTc8JxSMTiYTNEwNXnrdPBBNJQ1hcOjSnlRWx4FwAAAABJRU5ErkJggg=="),
    continueimg: base_1.ImageDetect.imageDataFromBase64("iVBORw0KGgoAAAANSUhEUgAAABoAAAAPCAYAAAD6Ud/mAAABLklEQVR4nGOwNDX+r6Oh9l9TVfm/npbGf0NdbTBG5ivKSv9XUZD7D1MLwyBxZPUweZBaZP0gMQaQAEiDjIQYGIsI8P0XExIAY0lRYTgNwyB5GA1TB8Iw/djUCvHx/GcA2Q7ivD/R+f//7YX//99f+f//w3VUx2AfgWz+fmHi/9/XJmPgf9dnYBXHh9H1gPgMJgZ6YK+9O97x//O5LpphcNCBfPTqcAtRGOQgctQxgFIFyEfPDzSCMbEWkorBcQSy6PHeGjh+tr+B6hhsESjVnV6aRFPMAMpkoHxweF40GB+bn4CCjy9IxMpGFyOkDh50u6cFgfG+6RH/98+IpDpmAJUK/Nyc/7f0+tEUM6gpKYB9tLLJmaYYHnTzyi3AeE6pGU0w3KK+dI3/k3N0aYYBVx3rG8OLmhYAAAAASUVORK5CYII=")
});
// Sampled from real option text plus Legacy chat text (the client draws both with
// the same glyphs), which covers A-Z, a-z, 0-9 and common punctuation. readLine
// stops at an unknown character and keeps what it read.
var fontopt_v2 = {"chars":[{"width":4,"bonus":140,"chr":"[","pixels":[1,0,121,1,1,152,1,2,152,1,3,152,1,4,152,1,5,153,1,6,152,1,7,152,1,8,153,1,9,152,1,10,152,1,11,158,1,12,152,2,0,208,2,1,121,2,2,105,2,3,105,2,4,105,2,5,107,2,6,106,2,7,105,2,8,107,2,9,106,2,10,105,2,11,115,2,12,218,3,0,190,3,12,173],"secondary":false},{"width":8,"bonus":140,"chr":"A","pixels":[0,9,105,0,10,206,1,7,164,1,8,245,1,9,192,1,10,88,2,4,119,2,5,219,2,6,225,2,7,248,3,2,176,3,3,235,3,4,163,3,7,230,4,2,240,4,3,169,4,7,232,5,3,75,5,4,191,5,5,238,5,6,151,5,7,241,6,6,128,6,7,232,6,8,221,6,9,127,7,9,175,7,10,251],"secondary":false},{"width":6,"bonus":90,"chr":"s","pixels":[1,4,155,1,5,216,1,6,240,1,10,236,2,4,233,2,6,103,2,7,168,2,10,217,3,4,225,3,7,241,3,10,224,4,4,235,4,7,141,4,8,200,4,9,154,4,10,198,5,8,115,5,9,129],"secondary":false},{"width":6,"bonus":115,"chr":"k","pixels":[1,1,199,1,2,228,1,3,228,1,4,228,1,5,228,1,6,228,1,7,228,1,8,228,1,9,228,1,10,228,2,6,74,2,7,225,2,8,71,3,6,225,3,7,242,3,8,89,4,5,228,4,6,75,4,8,219,4,9,168,5,4,224,5,9,171,5,10,217],"secondary":false},{"width":7,"bonus":115,"chr":"a","pixels":[0,9,83,1,4,84,1,7,133,1,8,235,1,9,225,1,10,192,2,4,225,2,7,224,2,10,228,3,4,227,3,7,180,3,10,218,4,4,239,4,7,158,4,9,93,4,10,153,5,4,131,5,5,249,5,6,231,5,7,244,5,8,239,5,9,255,5,10,179],"secondary":false},{"width":8,"bonus":145,"chr":"b","pixels":[1,1,199,1,2,228,1,3,228,1,4,228,1,5,228,1,6,228,1,7,228,1,8,228,1,9,228,1,10,225,2,4,126,2,5,184,2,6,78,2,8,72,2,9,183,2,10,92,3,4,227,3,10,221,4,4,235,4,10,224,5,4,209,5,5,110,5,9,115,5,10,221,6,5,209,6,6,252,6,7,238,6,8,252,6,9,217],"secondary":false},{"width":7,"bonus":110,"chr":"o","pixels":[1,5,202,1,6,252,1,7,233,1,8,252,1,9,206,2,4,190,2,5,132,2,9,113,2,10,195,3,4,235,3,10,228,4,4,238,4,10,232,5,4,169,5,5,158,5,9,161,5,10,181,6,5,156,6,6,252,6,7,255,6,8,252,6,9,169],"secondary":false},{"width":8,"bonus":105,"chr":"u","pixels":[1,4,239,1,5,248,1,6,248,1,7,248,1,8,245,1,9,211,1,10,76,2,9,98,2,10,235,3,10,217,4,10,226,5,8,80,5,9,182,5,10,117,6,4,232,6,5,239,6,6,239,6,7,239,6,8,239,6,9,239,6,10,238],"secondary":false},{"width":4,"bonus":95,"chr":"t","pixels":[0,4,146,1,3,172,1,4,252,1,5,205,1,6,208,1,7,208,1,8,207,1,9,188,1,10,78,2,3,82,2,4,236,2,5,70,2,6,72,2,7,70,2,8,72,2,9,109,2,10,241,3,4,227,3,10,211],"secondary":false},{"width":9,"bonus":190,"chr":"G","pixels":[1,3,98,1,4,222,1,5,255,1,6,255,1,7,255,1,8,215,1,9,81,2,2,112,2,3,238,2,4,104,2,8,123,2,9,246,2,10,75,3,2,241,3,9,103,3,10,209,4,1,71,4,2,191,4,10,254,5,1,96,5,2,159,5,6,163,5,10,233,6,1,82,6,2,182,6,6,232,6,10,252,7,2,245,7,6,232,7,7,175,7,8,171,7,9,178,7,10,229,8,6,116,8,7,113,8,8,119,8,9,116,8,10,76],"secondary":false},{"width":5,"bonus":55,"chr":"r","pixels":[1,4,219,1,5,228,1,6,228,1,7,228,1,8,228,1,9,228,1,10,228,2,5,214,2,6,78,3,4,220,4,4,249],"secondary":false},{"width":8,"bonus":100,"chr":"n","pixels":[1,4,219,1,5,228,1,6,228,1,7,228,1,8,228,1,9,228,1,10,228,2,4,105,2,5,188,2,6,72,3,4,225,4,4,231,5,4,231,5,5,101,6,5,206,6,6,247,6,7,252,6,8,252,6,9,252,6,10,252],"secondary":false},{"width":6,"bonus":135,"chr":"y","pixels":[0,4,195,0,5,102,0,13,186,1,4,101,1,5,198,1,6,243,1,7,153,1,13,237,2,7,129,2,8,229,2,9,204,2,10,103,2,11,94,2,12,212,2,13,157,3,9,181,3,10,255,3,11,204,3,12,86,4,6,123,4,7,215,4,8,234,4,9,140,5,4,193,5,5,250,5,6,175,5,7,70],"secondary":false},{"width":3,"bonus":15,"chr":".","pixels":[1,9,123,1,10,248,2,10,113],"secondary":true},{"width":4,"bonus":75,"chr":"]","pixels":[1,0,208,1,12,192,2,0,207,2,1,212,2,2,211,2,3,212,2,4,212,2,5,212,2,6,212,2,7,212,2,8,212,2,9,212,2,10,211,2,11,215,2,12,245],"secondary":false},{"width":8,"bonus":115,"chr":"h","pixels":[1,1,199,1,2,228,1,3,228,1,4,228,1,5,228,1,6,228,1,7,228,1,8,228,1,9,228,1,10,228,2,4,102,2,5,188,2,6,72,3,4,223,4,4,231,5,4,226,5,5,103,6,5,207,6,6,247,6,7,252,6,8,252,6,9,252,6,10,252],"secondary":false},{"width":7,"bonus":120,"chr":"e","pixels":[1,5,196,1,6,252,1,7,249,1,8,252,1,9,201,2,4,193,2,5,119,2,7,179,2,9,127,2,10,185,3,4,228,3,7,186,3,10,238,4,4,236,4,7,186,4,10,225,5,4,130,5,5,222,5,6,168,5,7,186,5,10,234,6,5,72,6,6,139,6,7,115],"secondary":false},{"width":4,"bonus":110,"chr":"f","pixels":[0,4,134,1,2,100,1,3,142,1,4,241,1,5,142,1,6,148,1,7,148,1,8,148,1,9,148,1,10,148,2,1,164,2,2,204,2,3,141,2,4,242,2,5,132,2,6,136,2,7,135,2,8,136,2,9,136,2,10,136,3,1,232,3,4,226],"secondary":false},{"width":12,"bonus":170,"chr":"m","pixels":[1,4,219,1,5,228,1,6,228,1,7,228,1,8,228,1,9,228,1,10,228,2,4,96,2,5,173,3,4,227,4,4,237,5,4,212,5,5,173,5,6,124,5,7,120,5,8,120,5,9,120,5,10,120,6,5,246,6,6,185,6,7,166,6,8,167,6,9,167,6,10,166,7,4,196,8,4,231,9,4,243,10,4,98,10,5,241,10,6,255,10,7,255,10,8,255,10,9,255,10,10,255],"secondary":false},{"width":3,"bonus":45,"chr":"i","pixels":[1,1,109,1,2,182,1,4,219,1,5,228,1,6,228,1,7,228,1,8,228,1,9,228,1,10,228],"secondary":true},{"width":3,"bonus":50,"chr":"l","pixels":[1,1,199,1,2,228,1,3,228,1,4,228,1,5,228,1,6,228,1,7,228,1,8,228,1,9,228,1,10,228],"secondary":false},{"width":8,"bonus":145,"chr":"d","pixels":[1,5,214,1,6,252,1,7,233,1,8,251,1,9,218,2,4,214,2,5,126,2,9,98,2,10,219,3,4,233,3,10,222,4,4,226,4,10,223,5,4,136,5,5,192,5,6,92,5,8,85,5,9,183,5,10,117,6,1,199,6,2,227,6,3,227,6,4,227,6,5,227,6,6,226,6,7,227,6,8,228,6,9,227,6,10,226],"secondary":false},{"width":3,"bonus":25,"chr":",","pixels":[0,11,88,0,12,88,1,9,129,1,10,255,1,11,196],"secondary":true},{"width":7,"bonus":105,"chr":"1","pixels":[1,3,146,2,2,115,2,3,191,3,2,249,3,3,156,3,4,143,3,5,157,3,6,157,3,7,156,3,8,157,3,9,156,3,10,156,4,2,129,4,3,112,4,4,118,4,5,120,4,6,120,4,7,118,4,8,120,4,9,121,4,10,120],"secondary":false},{"width":7,"bonus":120,"chr":"2","pixels":[0,10,93,1,2,219,1,9,215,1,10,255,2,1,71,2,2,198,2,8,224,2,9,112,2,10,255,3,1,94,3,2,152,3,7,231,3,8,87,3,10,255,4,2,234,4,5,137,4,6,234,4,10,255,5,2,111,5,3,234,5,4,242,5,5,165,5,10,255,6,10,103],"secondary":false},{"width":7,"bonus":130,"chr":"3","pixels":[0,10,81,1,2,237,1,10,236,2,1,78,2,2,181,2,5,75,2,6,176,2,10,229,3,1,94,3,2,150,3,5,103,3,6,192,3,10,233,4,2,230,4,5,207,4,6,188,4,9,77,4,10,223,5,2,137,5,3,251,5,4,245,5,5,90,5,7,244,5,8,217,5,9,246,5,10,73],"secondary":false},{"width":7,"bonus":150,"chr":"4","pixels":[0,7,148,0,8,200,1,6,217,1,7,160,1,8,235,2,4,142,2,5,214,2,8,234,3,3,213,3,4,139,3,8,236,4,2,249,4,3,174,4,4,127,4,5,136,4,6,144,4,7,159,4,8,247,4,9,127,4,10,144,5,2,136,5,3,122,5,4,127,5,5,131,5,6,130,5,7,146,5,8,245,5,9,122,5,10,128,6,8,209],"secondary":false},{"width":7,"bonus":135,"chr":"5","pixels":[1,2,176,1,3,196,1,4,216,1,5,237,1,6,83,1,10,227,2,1,70,2,2,216,2,5,165,2,10,234,3,1,72,3,2,193,3,5,167,3,6,70,3,10,231,4,1,72,4,2,193,4,5,131,4,6,170,4,9,75,4,10,224,5,2,142,5,6,222,5,7,223,5,8,209,5,9,244,5,10,70],"secondary":false},{"width":4,"bonus":115,"chr":"I","pixels":[0,10,90,1,1,71,1,2,190,1,3,95,1,4,97,1,5,100,1,6,100,1,7,100,1,8,100,1,9,100,1,10,232,2,1,71,2,2,235,2,3,194,2,4,196,2,5,198,2,6,197,2,7,197,2,8,197,2,9,196,2,10,249,3,2,105,3,10,162],"secondary":false},{"width":4,"bonus":30,"chr":"'","pixels":[1,2,107,1,3,82,2,1,113,2,2,212,2,3,186,2,4,141],"secondary":true},{"width":6,"bonus":75,"chr":"c","pixels":[1,5,201,1,6,252,1,7,235,1,8,252,1,9,211,2,4,190,2,5,140,2,9,116,2,10,201,3,4,244,3,10,237,4,4,247,4,10,238,5,4,150,5,10,153],"secondary":false},{"width":8,"bonus":145,"chr":"p","pixels":[1,4,219,1,5,228,1,6,228,1,7,228,1,8,228,1,9,228,1,10,228,1,11,229,1,12,228,1,13,227,2,4,108,2,5,185,2,6,70,2,8,74,2,9,183,2,10,124,3,4,221,3,10,219,4,4,237,4,10,226,5,4,215,5,5,122,5,9,128,5,10,221,6,5,212,6,6,254,6,7,239,6,8,254,6,9,214],"secondary":false},{"width":7,"bonus":160,"chr":"P","pixels":[1,2,188,1,3,187,1,4,187,1,5,189,1,6,189,1,7,188,1,8,188,1,9,187,1,10,187,2,2,213,2,3,96,2,4,94,2,5,97,2,6,192,2,7,157,2,8,98,2,9,94,2,10,94,3,2,183,3,6,154,3,7,76,4,2,210,4,6,191,5,2,238,5,3,74,5,5,81,5,6,237,6,2,90,6,3,247,6,4,255,6,5,243,6,6,73],"secondary":false},{"width":9,"bonus":230,"chr":"N","pixels":[1,2,188,1,3,188,1,4,187,1,5,189,1,6,188,1,7,188,1,8,188,1,9,188,1,10,188,2,2,247,2,3,205,2,4,70,2,5,75,2,6,71,2,7,71,2,8,71,3,3,185,3,4,224,3,5,76,4,4,87,4,5,241,4,6,163,5,6,170,5,7,234,5,8,93,6,7,72,6,8,230,6,9,179,7,2,120,7,3,119,7,4,118,7,5,120,7,6,118,7,7,117,7,8,121,7,9,234,7,10,241,8,2,158,8,3,154,8,4,152,8,5,157,8,6,154,8,7,154,8,8,155,8,9,153,8,10,146],"secondary":false},{"width":8,"bonus":170,"chr":"g","pixels":[1,5,211,1,6,252,1,7,233,1,8,249,1,9,218,1,13,147,2,4,210,2,5,130,2,9,94,2,10,218,2,13,240,3,4,236,3,10,222,3,13,220,4,4,228,4,10,224,4,13,239,5,4,105,5,5,192,5,6,91,5,8,82,5,9,179,5,10,148,5,12,177,5,13,186,6,4,219,6,5,227,6,6,226,6,7,227,6,8,227,6,9,227,6,10,226,6,11,212,6,12,152],"secondary":false},{"width":6,"bonus":115,"chr":"x","pixels":[0,4,80,0,10,106,1,4,225,1,5,158,1,9,179,1,10,215,2,5,169,2,6,220,2,7,108,2,8,231,2,9,143,3,6,181,3,7,255,3,8,149,4,5,196,4,6,195,4,7,70,4,8,212,4,9,173,5,4,233,5,5,123,5,9,146,5,10,232],"secondary":false},{"width":6,"bonus":105,"chr":"L","pixels":[1,2,188,1,3,189,1,4,188,1,5,189,1,6,189,1,7,188,1,8,189,1,9,188,1,10,188,2,2,107,2,3,96,2,4,94,2,5,100,2,6,97,2,7,95,2,8,97,2,9,102,2,10,255,3,10,255,4,10,255,5,10,255],"secondary":false},{"width":6,"bonus":140,"chr":"F","pixels":[1,2,188,1,3,187,1,4,188,1,5,188,1,6,188,1,7,188,1,8,188,1,9,188,1,10,187,2,1,72,2,2,219,2,3,97,2,4,94,2,5,100,2,6,250,2,7,107,2,8,100,2,9,95,2,10,95,3,1,71,3,2,190,3,6,247,4,1,73,4,2,190,4,6,248,5,1,72,5,2,189,5,6,248],"secondary":false},{"width":13,"bonus":250,"chr":"W","pixels":[1,2,163,1,3,98,2,2,142,2,3,206,2,4,254,2,5,216,2,6,150,2,7,83,3,6,137,3,7,209,3,8,250,3,9,202,3,10,134,4,8,127,4,9,233,4,10,234,5,4,107,5,5,184,5,6,245,5,7,207,5,8,131,6,2,214,6,3,233,6,4,169,6,5,92,7,2,214,7,3,229,7,4,153,7,5,81,8,4,93,8,5,186,8,6,247,8,7,197,8,8,124,9,8,140,9,9,237,9,10,224,10,6,131,10,7,195,10,8,248,10,9,214,10,10,134,11,2,127,11,3,191,11,4,248,11,5,233,11,6,163,11,7,87,12,2,181,12,3,104],"secondary":false},{"width":7,"bonus":105,"chr":"?","pixels":[1,2,217,2,1,74,2,2,191,2,7,117,2,9,89,2,10,194,3,1,91,3,2,169,3,6,225,3,7,139,3,9,82,3,10,182,4,2,241,4,3,106,4,4,100,4,5,223,4,6,100,5,2,76,5,3,184,5,4,184,5,5,78],"secondary":false},{"width":8,"bonus":180,"chr":"O","pixels":[0,3,140,0,4,241,0,5,255,0,6,255,0,7,255,0,8,219,0,9,87,1,2,168,1,3,219,1,4,74,1,8,105,1,9,241,1,10,83,2,2,241,2,9,73,2,10,217,3,1,95,3,2,182,3,10,246,4,1,98,4,2,171,4,10,242,5,2,229,5,10,231,6,2,186,6,3,180,6,8,83,6,9,227,6,10,110,7,3,162,7,4,254,7,5,247,7,6,232,7,7,253,7,8,243,7,9,113],"secondary":false},{"width":9,"bonus":215,"chr":"H","pixels":[1,2,188,1,3,188,1,4,188,1,5,188,1,6,188,1,7,189,1,8,188,1,9,188,1,10,188,2,2,109,2,3,97,2,4,95,2,5,154,2,6,203,2,7,97,2,8,97,2,9,95,2,10,95,3,5,81,3,6,164,4,5,94,4,6,168,5,5,92,5,6,168,6,5,92,6,6,168,7,2,208,7,3,209,7,4,207,7,5,225,7,6,239,7,7,204,7,8,209,7,9,208,7,10,208,8,2,86,8,3,73,8,4,70,8,5,73,8,6,71,8,8,73,8,9,70,8,10,70],"secondary":false},{"width":10,"bonus":195,"chr":"w","pixels":[0,4,179,0,5,117,1,4,109,1,5,174,1,6,240,1,7,229,1,8,162,1,9,90,2,8,99,2,9,205,2,10,254,3,6,73,3,7,151,3,8,227,3,9,210,3,10,113,4,4,161,4,5,235,4,6,197,4,7,117,5,4,220,5,5,213,5,6,120,6,6,103,6,7,199,6,8,238,6,9,168,6,10,91,7,8,73,7,9,203,7,10,255,8,5,126,8,6,192,8,7,248,8,8,214,8,9,135,9,4,231,9,5,170,9,6,87],"secondary":false},{"width":6,"bonus":100,"chr":"v","pixels":[0,4,201,0,5,116,1,4,97,1,5,186,1,6,248,1,7,175,1,8,81,2,7,102,2,8,207,2,9,232,2,10,140,3,9,166,3,10,255,4,6,131,4,7,223,4,8,228,4,9,130,5,4,194,5,5,248,5,6,169],"secondary":false},{"width":3,"bonus":35,"chr":":","pixels":[1,4,209,1,5,105,1,9,99,1,10,209,2,4,164,2,9,72,2,10,161],"secondary":true},{"width":7,"bonus":120,"chr":"7","pixels":[0,2,81,1,1,73,1,2,195,2,1,72,2,2,193,2,9,145,2,10,241,3,1,71,3,2,194,3,7,179,3,8,247,3,9,163,4,1,73,4,2,193,4,4,100,4,5,211,4,6,228,4,7,120,5,1,72,5,2,236,5,3,234,5,4,192,5,5,72,6,2,121],"secondary":false},{"width":8,"bonus":130,"chr":"C","pixels":[1,3,113,1,4,229,1,5,255,1,6,255,1,7,255,1,8,219,1,9,90,2,2,137,2,3,232,2,4,94,2,8,116,2,9,246,2,10,84,3,2,243,3,9,92,3,10,218,4,1,82,4,2,179,4,10,252,5,1,95,5,2,162,5,10,235,6,2,209,6,10,245,7,2,151,7,10,93],"secondary":false},{"width":6,"bonus":90,"chr":"z","pixels":[0,10,114,1,4,228,1,9,226,1,10,250,2,4,228,2,7,143,2,8,229,2,10,219,3,4,228,3,6,211,3,7,173,3,10,223,4,4,242,4,5,234,4,6,97,4,10,224,5,4,126,5,10,136],"secondary":false},{"width":7,"bonus":145,"chr":"6","pixels":[1,3,149,1,4,244,1,5,246,1,6,249,1,7,239,1,8,246,1,9,184,2,2,183,2,3,171,2,6,136,2,9,105,2,10,193,3,2,212,3,5,188,3,10,231,4,1,92,4,2,143,4,5,182,4,10,239,5,1,80,5,2,125,5,5,80,5,6,238,5,7,155,5,8,157,5,9,232,5,10,118,6,7,102,6,8,113],"secondary":false},{"width":4,"bonus":70,"chr":"j","pixels":[0,13,164,1,13,231,2,1,109,2,2,182,2,4,219,2,5,228,2,6,228,2,7,228,2,8,229,2,9,228,2,10,228,2,11,230,2,12,243,2,13,185],"secondary":false},{"width":7,"bonus":155,"chr":"0","pixels":[0,6,84,1,2,107,1,3,241,1,4,240,1,5,213,1,6,205,1,7,218,1,8,248,1,9,209,2,2,234,2,9,92,2,10,220,3,1,100,3,2,159,3,10,237,4,2,222,4,9,75,4,10,240,5,2,131,5,3,247,5,4,198,5,5,170,5,6,160,5,7,175,5,8,216,5,9,245,5,10,78,6,5,102,6,6,121,6,7,102,6,8,70],"secondary":false},{"width":10,"bonus":130,"chr":"U","pixels":[1,2,212,1,3,211,1,4,211,1,5,212,1,6,213,1,7,211,1,8,180,1,9,91,2,2,80,2,8,105,2,9,227,2,10,111,3,10,235,4,10,235,5,10,244,6,9,141,6,10,183,7,2,216,7,3,215,7,4,215,7,5,216,7,6,216,7,7,216,7,8,245,7,9,209,8,2,76],"secondary":false},{"width":9,"bonus":205,"chr":"&","pixels":[0,8,75,1,3,97,1,6,73,1,7,246,1,8,237,1,9,252,1,10,99,2,2,236,2,3,184,2,4,235,2,5,158,2,6,230,2,10,237,3,1,90,3,2,154,3,5,219,3,6,198,3,10,233,4,1,88,4,2,178,4,4,81,4,5,219,4,6,195,4,7,157,4,10,250,5,2,211,5,3,246,5,4,230,5,7,202,5,8,153,5,9,116,5,10,189,6,8,218,6,9,252,7,7,164,7,8,235,7,9,218,7,10,134,8,6,132,8,7,133,8,10,215],"secondary":false},{"width":11,"bonus":300,"chr":"M","pixels":[1,2,188,1,3,188,1,4,188,1,5,190,1,6,189,1,7,188,1,8,189,1,9,189,1,10,188,2,1,71,2,2,253,2,3,187,2,4,95,2,5,73,2,6,72,2,7,72,2,8,75,2,9,72,2,10,72,3,3,155,3,4,243,3,5,179,3,6,79,4,5,89,4,6,197,4,7,236,4,8,151,5,8,126,5,9,240,5,10,210,6,7,102,6,8,198,6,9,221,6,10,112,7,5,164,7,6,236,7,7,163,8,2,125,8,3,221,8,4,200,8,5,101,9,1,72,9,2,253,9,3,183,9,4,143,9,5,150,9,6,155,9,7,158,9,8,162,9,9,160,9,10,160,10,2,132,10,3,120,10,4,125,10,5,129,10,6,127,10,7,127,10,8,128,10,9,127,10,10,126],"secondary":false},{"width":4,"bonus":120,"chr":"J","pixels":[0,12,157,0,13,97,1,12,186,1,13,80,2,2,207,2,3,207,2,4,207,2,5,208,2,6,209,2,7,207,2,8,208,2,9,207,2,10,207,2,11,232,2,12,219,3,2,89,3,3,77,3,4,74,3,5,77,3,6,77,3,7,75,3,8,77,3,9,75,3,10,74],"secondary":false},{"width":7,"bonus":150,"chr":"8","pixels":[1,2,130,1,3,242,1,4,225,1,5,80,1,7,239,1,8,217,1,9,245,1,10,107,2,2,220,2,5,229,2,6,218,2,10,233,3,1,98,3,2,140,3,5,126,3,6,173,3,10,219,4,2,199,4,5,216,4,6,223,4,10,238,5,2,173,5,3,248,5,4,248,5,5,94,5,7,235,5,8,169,5,9,226,5,10,128,6,8,91],"secondary":false},{"width":7,"bonus":105,"chr":"Y","pixels":[0,2,149,1,2,173,1,3,241,1,4,125,2,4,181,2,5,232,2,6,108,3,6,244,3,7,239,3,8,232,3,9,232,3,10,232,4,4,96,4,5,224,4,6,191,5,2,81,5,3,213,5,4,212,5,5,70,6,2,229,6,3,93],"secondary":false},{"width":4,"bonus":55,"chr":"!","pixels":[2,1,71,2,2,246,2,3,234,2,4,221,2,5,208,2,6,196,2,7,183,2,9,126,2,10,250,3,2,92,3,10,104],"secondary":true},{"width":7,"bonus":90,"chr":"T","pixels":[0,2,168,1,1,72,1,2,188,2,2,188,3,2,254,3,3,247,3,4,248,3,5,248,3,6,248,3,7,248,3,8,248,3,9,248,3,10,248,4,1,72,4,2,202,5,2,188,6,1,73,6,2,189],"secondary":false},{"width":8,"bonus":145,"chr":"q","pixels":[1,5,213,1,6,252,1,7,234,1,8,249,1,9,219,2,4,211,2,5,126,2,9,90,2,10,219,3,4,233,3,10,222,4,4,226,4,10,222,5,4,101,5,5,191,5,6,93,5,8,92,5,9,182,5,10,139,6,4,219,6,5,227,6,6,225,6,7,227,6,8,227,6,9,227,6,10,225,6,11,228,6,12,227,6,13,227],"secondary":false},{"width":7,"bonus":150,"chr":"9","pixels":[1,2,133,1,3,245,1,4,212,1,5,233,1,6,193,1,10,141,2,2,221,2,6,167,2,7,74,2,10,212,3,1,91,3,2,153,3,6,105,3,7,109,3,10,235,4,2,226,4,6,175,4,9,179,4,10,151,5,2,129,5,3,239,5,4,174,5,5,204,5,6,224,5,7,193,5,8,247,5,9,166,6,4,84,6,5,116,6,6,106],"secondary":false},{"width":9,"bonus":210,"chr":"B","pixels":[1,2,188,1,3,188,1,4,188,1,5,188,1,6,188,1,7,189,1,8,190,1,9,188,1,10,187,2,2,213,2,3,97,2,4,94,2,5,149,2,6,198,2,7,95,2,8,97,2,9,95,2,10,253,3,2,181,3,5,74,3,6,157,3,10,252,4,2,192,4,5,97,4,6,168,4,10,251,5,2,242,5,5,156,5,6,204,5,10,223,6,2,183,6,3,232,6,4,214,6,5,188,6,6,136,6,7,183,6,8,143,6,9,229,6,10,127,7,7,130,7,8,171,7,9,102],"secondary":false},{"width":10,"bonus":205,"chr":"D","pixels":[1,2,188,1,3,188,1,4,188,1,5,189,1,6,189,1,7,189,1,8,189,1,9,188,1,10,187,2,2,213,2,3,97,2,4,94,2,5,98,2,6,97,2,7,95,2,8,96,2,9,94,2,10,255,3,1,73,3,2,180,3,10,255,4,2,202,4,10,244,5,2,242,5,9,89,5,10,201,6,2,193,6,3,146,6,9,224,6,10,96,7,3,222,7,4,221,7,5,167,7,6,147,7,7,180,7,8,248,7,9,164,8,4,86,8,5,151,8,6,165,8,7,136],"secondary":false},{"width":8,"bonus":170,"chr":"K","pixels":[1,2,187,1,3,190,1,4,188,1,5,190,1,6,188,1,7,192,1,8,189,1,9,189,1,10,189,2,2,106,2,3,97,2,4,94,2,5,110,2,6,243,2,7,122,2,8,97,2,9,95,2,10,95,3,5,201,3,6,209,4,4,220,4,5,131,4,6,185,4,7,218,5,3,231,5,4,94,5,7,113,5,8,245,5,9,111,6,2,235,6,3,75,6,9,222,6,10,172,7,10,161],"secondary":false},{"width":7,"bonus":115,"chr":"X","pixels":[1,10,162,2,2,238,2,3,148,2,8,95,2,9,232,2,10,150,3,3,158,3,4,223,3,5,74,3,7,185,3,8,209,4,5,232,4,6,247,4,7,123,5,4,161,5,5,216,5,6,171,5,7,216,6,2,98,6,3,233,6,4,136,6,8,227,6,9,171],"secondary":false},{"width":7,"bonus":140,"chr":"V","pixels":[0,1,71,0,2,184,0,3,98,1,2,120,1,3,211,1,4,245,1,5,167,1,6,80,2,5,123,2,6,225,2,7,234,2,8,152,3,8,123,3,9,220,3,10,220,4,7,120,4,8,198,4,9,242,4,10,156,5,4,107,5,5,196,5,6,251,5,7,188,5,8,87,6,2,182,6,3,251,6,4,206,6,5,106],"secondary":false},{"width":7,"bonus":170,"chr":"E","pixels":[1,2,187,1,3,189,1,4,188,1,5,188,1,6,189,1,7,188,1,8,188,1,9,189,1,10,188,2,2,220,2,3,96,2,4,93,2,5,154,2,6,200,2,7,97,2,8,97,2,9,100,2,10,255,3,1,73,3,2,188,3,5,81,3,6,160,3,10,255,4,1,73,4,2,190,4,5,94,4,6,164,4,10,255,5,2,188,5,5,92,5,6,164,5,10,255,6,2,77,6,10,117],"secondary":false},{"width":8,"bonus":140,"chr":"Z","pixels":[1,2,70,1,10,128,2,2,196,2,8,110,2,9,242,2,10,255,3,2,193,3,7,191,3,8,215,3,10,255,4,1,74,4,2,193,4,5,114,4,6,241,4,7,136,4,10,255,5,1,73,5,2,194,5,4,193,5,5,214,5,10,255,6,1,73,6,2,236,6,3,240,6,4,133,6,10,255,7,2,187,7,10,240],"secondary":false},{"width":10,"bonus":200,"chr":"Q","pixels":[1,3,138,1,4,241,1,5,255,1,6,255,1,7,255,1,8,219,1,9,92,2,2,167,2,3,220,2,4,74,2,8,105,2,9,241,2,10,83,3,2,241,3,9,74,3,10,217,4,1,98,4,2,181,4,10,246,5,1,96,5,2,171,5,10,242,5,11,71,6,2,230,6,10,238,6,11,244,6,12,96,7,2,186,7,3,181,7,8,88,7,9,227,7,10,102,7,12,243,8,3,162,8,4,254,8,5,248,8,6,232,8,7,253,8,8,238,8,9,108],"secondary":false},{"width":7,"bonus":185,"chr":"R","pixels":[1,2,189,1,3,187,1,4,187,1,5,188,1,6,188,1,7,187,1,8,189,1,9,189,1,10,187,2,1,74,2,2,215,2,3,97,2,4,94,2,5,96,2,6,229,2,7,124,2,8,97,2,9,95,2,10,94,3,2,185,3,6,210,4,2,206,4,6,232,4,7,133,5,2,242,5,5,107,5,6,205,5,7,180,5,8,226,5,9,89,6,2,102,6,3,250,6,4,255,6,5,230,6,8,73,6,9,229,6,10,190],"secondary":false},{"width":7,"bonus":125,"chr":"S","pixels":[1,2,150,1,3,255,1,4,255,1,5,173,1,10,237,2,2,229,2,5,213,2,6,83,2,10,244,3,1,96,3,2,162,3,5,86,3,6,206,3,10,232,4,1,88,4,2,176,4,6,234,4,10,237,5,2,239,5,6,103,5,7,242,5,8,177,5,9,231,5,10,120,6,8,103],"secondary":false},{"width":4,"bonus":30,"chr":"-","pixels":[1,6,100,1,7,171,2,6,102,2,7,168,3,6,78,3,7,127],"secondary":true}],"width":13,"spacewidth":3,"shadow":false,"height":14,"basey":10,"subpixel":true};
// Same font as rendered inside the older RS3 box (mid-2026 captures).
var fontopt_v2old = {"chars":[{"width":12,"bonus":240,"chr":"W","pixels":[1,3,181,1,4,119,2,3,101,2,4,160,2,5,218,2,6,236,2,7,176,2,8,113,3,7,93,3,8,153,3,9,198,3,10,225,3,11,173,4,8,138,4,9,192,4,10,219,4,11,163,5,4,106,5,5,175,5,6,232,5,7,185,5,8,119,6,3,247,6,4,229,6,5,126,7,4,136,7,5,204,7,6,225,7,7,156,7,8,85,8,7,102,8,8,168,8,9,219,8,10,194,8,11,126,9,8,112,9,9,171,9,10,235,9,11,213,10,4,120,10,5,179,10,6,234,10,7,213,10,8,151,10,9,92,11,3,218,11,4,155,11,5,93],"secondary":false},{"width":7,"bonus":105,"chr":"h","pixels":[1,2,236,1,3,236,1,4,236,1,5,228,1,6,244,1,7,246,1,8,237,1,9,236,1,10,235,1,11,236,2,5,124,2,6,122,3,5,233,4,5,221,4,6,106,5,6,200,5,7,232,5,8,236,5,9,236,5,10,236,5,11,236],"secondary":false},{"width":7,"bonus":115,"chr":"a","pixels":[1,8,75,1,9,239,1,10,243,1,11,125,2,5,190,2,8,197,2,9,79,2,11,237,3,5,238,3,8,235,3,11,219,4,5,221,4,6,105,4,8,242,4,10,136,4,11,93,5,5,75,5,6,207,5,7,234,5,8,244,5,9,237,5,10,240,5,11,226],"secondary":false},{"width":4,"bonus":70,"chr":"t","pixels":[0,5,202,1,3,84,1,4,224,1,5,254,1,6,235,1,7,235,1,8,236,1,9,235,1,10,243,1,11,127,2,5,240,2,11,235,3,5,195,3,11,194],"secondary":false},{"width":4,"bonus":30,"chr":"'","pixels":[1,3,143,1,4,116,1,5,90,2,3,166,2,4,139,2,5,115],"secondary":true},{"width":7,"bonus":95,"chr":"s","pixels":[1,5,94,1,6,242,1,7,213,1,11,186,2,5,213,2,7,139,2,8,129,2,11,238,3,5,237,3,8,225,3,11,237,4,5,229,4,8,179,4,9,126,4,10,90,4,11,199,5,5,122,5,9,199,5,10,210],"secondary":false},{"width":8,"bonus":140,"chr":"p","pixels":[1,5,205,1,6,247,1,7,247,1,8,240,1,9,247,1,10,247,1,11,227,1,12,235,1,13,236,1,14,237,2,5,119,2,6,139,2,10,150,2,11,118,3,5,215,3,11,218,4,5,234,4,11,233,5,5,152,5,6,188,5,9,72,5,10,191,5,11,154,6,6,128,6,7,205,6,8,228,6,9,204,6,10,127],"secondary":false},{"width":7,"bonus":105,"chr":"e","pixels":[1,6,165,1,7,242,1,8,246,1,9,241,1,10,166,2,5,176,2,6,126,2,8,240,2,10,131,2,11,167,3,5,234,3,8,240,3,11,233,4,5,181,4,6,137,4,8,241,4,11,232,5,6,147,5,7,212,5,8,235,5,11,117],"secondary":false},{"width":7,"bonus":90,"chr":"n","pixels":[1,5,200,1,6,244,1,7,246,1,8,236,1,9,235,1,10,235,1,11,235,2,5,119,2,6,122,3,5,232,4,5,222,4,6,107,5,6,200,5,7,231,5,8,236,5,9,236,5,10,235,5,11,235],"secondary":false},{"width":3,"bonus":40,"chr":"i","pixels":[1,2,175,1,5,236,1,6,235,1,7,235,1,8,235,1,9,235,1,10,235,1,11,235],"secondary":true},{"width":8,"bonus":160,"chr":"g","pixels":[1,6,165,1,7,243,1,8,241,1,9,243,1,10,171,1,14,103,2,5,167,2,6,156,2,10,151,2,11,173,2,14,218,3,5,234,3,11,236,3,14,241,4,5,221,4,11,223,4,14,232,5,5,91,5,6,179,5,10,169,5,11,118,5,13,167,5,14,170,6,5,233,6,6,241,6,7,237,6,8,236,6,9,237,6,10,242,6,11,239,6,12,218,6,13,161],"secondary":false},{"width":5,"bonus":55,"chr":"r","pixels":[1,5,198,1,6,236,1,7,246,1,8,235,1,9,235,1,10,235,1,11,235,2,5,102,2,6,170,3,5,225,4,5,146],"secondary":false},{"width":7,"bonus":80,"chr":"?","pixels":[1,3,73,2,3,204,3,3,238,3,7,168,3,8,184,3,10,172,3,11,210,4,3,208,4,4,99,4,6,168,4,7,147,4,10,78,4,11,97,5,4,202,5,5,224,5,6,133],"secondary":false},{"width":8,"bonus":105,"chr":"C","pixels":[1,5,191,1,6,246,1,7,243,1,8,244,1,9,199,1,10,75,2,4,229,2,5,106,2,9,102,2,10,230,2,11,93,3,3,188,3,4,84,3,10,80,3,11,208,4,3,237,4,11,244,5,3,237,5,11,240,6,3,191,6,11,172],"secondary":false},{"width":4,"bonus":65,"chr":"I","pixels":[1,3,206,1,11,203,2,3,252,2,4,237,2,5,237,2,6,237,2,7,237,2,8,237,2,9,237,2,10,237,2,11,252,3,3,195,3,11,193],"secondary":false},{"width":6,"bonus":75,"chr":"c","pixels":[1,6,167,1,7,243,1,8,242,1,9,245,1,10,172,2,5,164,2,6,141,2,10,143,2,11,175,3,5,231,3,11,235,4,5,231,4,11,231,5,5,72,5,11,74],"secondary":false},{"width":8,"bonus":110,"chr":"o","pixels":[1,6,160,1,7,242,1,8,240,1,9,240,1,10,157,2,5,156,2,6,150,2,10,153,2,11,159,3,5,228,3,11,236,4,5,225,4,11,226,5,5,134,5,6,185,5,10,187,5,11,138,6,6,114,6,7,202,6,8,226,6,9,200,6,10,116],"secondary":false},{"width":11,"bonus":155,"chr":"m","pixels":[1,5,200,1,6,245,1,7,247,1,8,237,1,9,236,1,10,236,1,11,236,2,5,122,2,6,123,3,5,234,4,5,226,4,6,105,5,5,76,5,6,244,5,7,247,5,8,236,5,9,236,5,10,236,5,11,236,6,5,142,6,6,122,7,5,234,8,5,223,8,6,106,9,5,72,9,6,200,9,7,231,9,8,236,9,9,236,9,10,236,9,11,236],"secondary":false},{"width":9,"bonus":180,"chr":"w","pixels":[0,5,180,0,6,116,1,5,89,1,6,143,1,7,199,1,8,231,1,9,177,1,10,114,2,9,102,2,10,208,2,11,247,3,7,137,3,8,209,3,9,206,3,10,137,4,5,235,4,6,205,4,7,107,5,5,120,5,6,185,5,7,229,5,8,172,5,9,103,6,8,75,6,9,139,6,10,208,6,11,211,7,7,97,7,8,156,7,9,217,7,10,228,7,11,167,8,5,222,8,6,225,8,7,166,8,8,106],"secondary":false},{"width":8,"bonus":70,"chr":"T","pixels":[1,3,232,2,3,240,3,3,242,4,3,255,4,4,238,4,5,237,4,6,238,4,7,238,4,8,238,4,9,238,4,10,237,4,11,238,5,3,240,6,3,240],"secondary":false},{"width":4,"bonus":75,"chr":"f","pixels":[0,5,206,1,2,97,1,3,236,1,4,238,1,5,254,1,6,236,1,7,236,1,8,236,1,9,236,1,10,236,1,11,236,2,2,227,2,5,240,3,2,228,3,5,141],"secondary":false},{"width":6,"bonus":135,"chr":"y","pixels":[0,5,196,0,6,105,0,14,193,1,5,85,1,6,167,1,7,232,1,8,167,1,9,71,1,14,230,2,8,97,2,9,178,2,10,216,2,11,136,2,12,150,2,13,229,2,14,95,3,9,133,3,10,210,3,11,207,3,12,121,4,6,126,4,7,210,4,8,219,4,9,136,5,5,229,5,6,150,5,7,70],"secondary":false},{"width":8,"bonus":135,"chr":"b","pixels":[1,2,236,1,3,236,1,4,234,1,5,225,1,6,247,1,7,247,1,8,241,1,9,247,1,10,247,1,11,187,2,5,125,2,6,140,2,10,145,2,11,120,3,5,226,3,11,219,4,5,233,4,11,233,5,5,154,5,6,181,5,10,183,5,11,155,6,6,128,6,7,205,6,8,227,6,9,204,6,10,128],"secondary":false},{"width":7,"bonus":90,"chr":"u","pixels":[1,5,235,1,6,236,1,7,236,1,8,236,1,9,240,1,10,238,1,11,101,2,11,229,3,11,231,4,10,157,4,11,101,5,5,235,5,6,235,5,7,235,5,8,236,5,9,236,5,10,241,5,11,234],"secondary":false},{"width":7,"bonus":5,"chr":".","pixels":[1,11,188],"secondary":true},{"width":7,"bonus":105,"chr":"2","pixels":[1,1,156,1,2,133,1,3,146,1,4,96,1,11,89,1,12,77,1,14,107,2,0,168,2,1,143,2,2,124,2,3,100,2,12,84,2,13,73,3,0,107,3,1,91,3,13,80,3,14,84,4,0,81,4,1,94,4,14,73,5,0,84],"secondary":false},{"width":7,"bonus":105,"chr":"3","pixels":[1,1,156,1,2,133,1,3,146,1,4,96,1,11,89,1,12,72,1,14,107,2,0,168,2,1,143,2,2,124,2,3,100,2,12,80,2,13,73,3,0,107,3,1,91,3,13,80,3,14,84,4,0,81,4,1,94,4,14,73,5,0,84],"secondary":false}],"width":12,"spacewidth":3,"shadow":false,"height":15,"basey":11,"subpixel":true};
var V2_TEXTCOL = [227, 215, 207];
class DialogReader {
    constructor() {
        this.pos = null;
    }
    find(imgref) {
        if (!imgref) {
            imgref = a1lib.captureHoldFullRs();
        }
        if (!imgref) {
            return null;
        }
        var boxes = [];
        for (let imgs of [imgs_rs3, imgs_leg]) {
            var pos = imgref.findSubimage(imgs.boxtl);
            for (var a in pos) {
                var p = pos[a];
                if (imgref.findSubimage(imgs.boxtr, p.x + 492, p.y, 16, 16).length != 0) {
                    boxes.push(Object.assign(Object.assign({}, p), { legacy: imgs == imgs_leg }));
                }
            }
        }
        if (boxes.length == 0) {
            let v2 = this.findV2(imgref);
            if (v2) {
                this.pos = v2;
                return v2;
            }
            return false;
        }
        var box = boxes[0];
        if (boxes.length > 1) {
            console.log("More than one dialog box found");
        }
        this.pos = { x: box.x + 1, y: box.y + 1, width: 506, height: 130, legacy: box.legacy };
        return this.pos;
    }
    // Updated dialogue box: gold corner top-left, its mirror on the same row.
    findV2(imgref) {
        var tls = imgref.findSubimage(imgs_v2.boxtl);
        for (let p of tls) {
            let sx = p.x + 300;
            if (sx + 16 > imgref.width) {
                continue;
            }
            let tr = imgref.findSubimage(imgs_v2.boxtr, sx, p.y, Math.min(500, imgref.width - sx), 16);
            if (tr.length == 0) {
                continue;
            }
            let outerw = tr[0].x + 16 - p.x;
            // the band under the title: (77,61,38) over (59,46,27) over (35,32,28)
            if (!this.checkV2Separator(imgref, p.x + 20, p.y + 37)) {
                continue;
            }
            // inner area: inside the 5px frame and the 1px dark line
            return { x: p.x + 6, y: p.y + 5, width: outerw - 12, height: this.measureV2Height(imgref, p.x, p.y, outerw), legacy: false, v2: true };
        }
        return null;
    }
    checkV2Separator(imgref, x, y) {
        if (x + 1 > imgref.x + imgref.width || y + 3 > imgref.y + imgref.height) {
            return false;
        }
        let d = imgref.toData(x, y, 1, 3).data;
        let near = (i, r, g, b) => Math.abs(d[i] - r) <= 12 && Math.abs(d[i + 1] - g) <= 12 && Math.abs(d[i + 2] - b) <= 12;
        return near(0, 77, 61, 38) && near(4, 59, 46, 27) && near(8, 35, 32, 28);
    }
    measureV2Height(imgref, ox, oy, outerw) {
        // Walk down the parchment near the right edge to the frame's bottom
        // band: the dark inner line (35,32,28) directly above (77,61,38).
        let x = ox + outerw - 9;
        let h = Math.min(imgref.height - oy, 300);
        if (x < 0 || x >= imgref.width || h < 70) {
            return 150;
        }
        let col = imgref.toData(x, oy, 1, h);
        let near = (i, r, g, b) => Math.abs(col.data[i] - r) <= 12 && Math.abs(col.data[i + 1] - g) <= 12 && Math.abs(col.data[i + 2] - b) <= 12;
        for (let y = 60; y + 1 < h; y++) {
            if (near(y * 4, 35, 32, 28) && near((y + 1) * 4, 77, 61, 38)) {
                return y - 5;
            }
        }
        return 150;
    }
    // Option buttons by their left cap. The template is the normal state; a
    // hovered button may look different, so fill gaps at the button pitch and
    // probe a pitch above/below for a dark button bar.
    findOptionsV2(imgref) {
        var p = this.pos;
        var top = p.y + (p.v2 ? 35 : 30);
        var caps = imgref.findSubimage(imgs_v2.optcap, p.x - imgref.x, p.y - imgref.y, p.width, p.height);
        if (caps.length == 0) {
            return [];
        }
        caps.sort((a, b) => a.y - b.y);
        var x = caps[0].x + imgref.x;
        var ys = caps.filter(c => Math.abs(c.x + imgref.x - x) <= 1).map(c => c.y + imgref.y);
        var pitch = 0;
        for (let i = 1; i < ys.length; i++) {
            if (!pitch || ys[i] - ys[i - 1] < pitch) {
                pitch = ys[i] - ys[i - 1];
            }
        }
        var out = ys.slice();
        if (pitch) {
            for (let i = 1; i < ys.length; i++) {
                for (let y = ys[i - 1] + pitch; y < ys[i] - pitch / 2; y += pitch) {
                    out.push(y);
                }
            }
        }
        for (let pt of (pitch ? [pitch] : [21, 28])) {
            let n = out.length;
            for (let y = ys[0] - pt; y >= top && this.barAtV2(imgref, x, y); y -= pt) {
                out.push(y);
            }
            for (let y = ys[ys.length - 1] + pt; y + 18 <= p.y + p.height && this.barAtV2(imgref, x, y); y += pt) {
                out.push(y);
            }
            if (out.length > n) {
                break;
            }
        }
        out.sort((a, b) => a - b);
        return out.map(y => ({ x: x, y: y, hover: ys.indexOf(y) == -1, active: false, v2cap: true }));
    }
    barAtV2(imgref, x, y) {
        let w = Math.min(140, imgref.x + imgref.width - (x + 20));
        if (w < 40 || y + 8 < imgref.y || y + 8 >= imgref.y + imgref.height) {
            return false;
        }
        let row = imgref.toData(x + 20, y + 8, w, 1);
        let dark = 0;
        for (let i = 0; i < w; i++) {
            if (row.data[i * 4] + row.data[i * 4 + 1] + row.data[i * 4 + 2] < 330) {
                dark++;
            }
        }
        return dark > w * 0.5;
    }
    readOptionsV2(imgref, locs) {
        var p = this.pos;
        var buf = imgref.toData(p.x, p.y, p.width, p.height);
        var col = V2_TEXTCOL;
        var font = (p.v2 ? fontopt_v2 : fontopt_v2old);
        var r = [];
        for (let loc of locs) {
            let bx = loc.x - p.x;
            let base = loc.y - p.y + 12;
            // light text columns right of the number and the divider
            let first = -1, last = -1;
            for (let x = Math.max(0, bx + 33); x < buf.width - 2; x++) {
                let lit = false;
                for (let y = Math.max(0, base - 9); y <= base && y < buf.height; y++) {
                    let i = (x + y * buf.width) * 4;
                    if (coldiff(buf.data[i], buf.data[i + 1], buf.data[i + 2], col[0], col[1], col[2]) < 150) {
                        lit = true;
                        break;
                    }
                }
                if (lit) {
                    if (first < 0) {
                        first = x;
                    }
                    last = x;
                }
                else if (first >= 0 && x - last > 12) {
                    break;
                }
            }
            let text = "";
            let tx = (first >= 0 ? first : bx + 40);
            if (first >= 0) {
                let w = Math.min(40, last - first + 3, buf.width - font.width - Math.max(0, first - 2) - 1);
                let chr = (w > 0 ? OCR.findChar(buf, font, col, Math.max(0, first - 2), base - 1, w, 3) : null);
                if (chr) {
                    let read = OCR.readLine(buf, font, col, chr.x, chr.y, true, true);
                    text = read.text.trim();
                    if (read.fragments.length != 0) {
                        tx = read.fragments[0].xstart;
                        last = read.fragments[read.fragments.length - 1].xend - 1;
                    }
                }
            }
            r.push({ text: text, x: p.x + tx, y: loc.y + 8, width: (last >= 0 ? last - tx + 1 : 200), buttonx: loc.x, hover: !!loc.hover, active: !!loc.active });
        }
        r.sort((a, b) => a.y - b.y);
        return r;
    }
    ensureimg(imgref) {
        if (!this.pos) {
            return null;
        }
        if (imgref && a1lib.Rect.fromArgs(imgref).contains(this.pos)) {
            return imgref;
        }
        return a1lib.captureHold(this.pos.x, this.pos.y, this.pos.width, this.pos.height);
    }
    read(imgref) {
        imgref = this.ensureimg(imgref);
        if (!imgref) {
            return false;
        }
        let title = this.readTitle(imgref);
        var r = {
            text: null,
            opts: null,
            title
        };
        if (this.checkDialog(imgref)) {
            r.text = this.readDialog(imgref, true);
            return r;
        }
        else {
            var opts = this.findOptions(imgref);
            if (opts.length != 0) {
                r.opts = this.readOptions(imgref, opts);
                return r;
            }
            else {
                return null;
            }
        }
    }
    readTitle(imgref) {
        if (!this.pos) {
            throw new Error("position not found yet");
        }
        if (this.pos.v2) {
            return ""; //no font for the updated title yet
        }
        var buf = imgref.toData(this.pos.x, this.pos.y, this.pos.width, 32);
        //somehow y coord can change, 15 for "choose and option:" 18 for npc names
        var pos = OCR.findChar(buf, fontheavy, [240, 190, 121], Math.round(this.pos.width / 2) - 10, 12, 20, 8);
        if (!pos) {
            return "";
        }
        var read = OCR.readSmallCapsBackwards(buf, fontheavy, [[240, 190, 121]], Math.round(this.pos.width / 2) - 10, pos.y, 150, 1);
        return read.text.toLowerCase(); //normalize case since we don't actually know the original
    }
    checkDialog(imgref) {
        if (!this.pos) {
            throw new Error("position not found yet");
        }
        var locs = [];
        if (this.pos.v2) {
            return imgref.findSubimage(imgs_v2.continueimg, this.pos.x - imgref.x, this.pos.y - imgref.y, this.pos.width, this.pos.height).length != 0;
        }
        let imgs = (this.pos.legacy ? imgs_leg : imgs_rs3);
        locs = locs.concat(imgref.findSubimage(imgs.continueimg, this.pos.x - imgref.x, this.pos.y - imgref.y, this.pos.width, this.pos.height));
        locs = locs.concat(imgref.findSubimage(imgs.continueimgdown, this.pos.x - imgref.x, this.pos.y - imgref.y, this.pos.width, this.pos.height));
        return locs.length != 0;
    }
    readDialog(imgref, checked) {
        if (!this.pos) {
            throw new Error("position not found yet");
        }
        imgref = this.ensureimg(imgref);
        if (!imgref) {
            return null;
        }
        if (!checked) {
            checked = this.checkDialog(imgref);
        }
        if (!checked) {
            return null;
        }
        if (this.pos.v2) {
            // The updated dialogue text uses a larger font with no table yet;
            // an empty list still marks this as a "continue" screen.
            return [];
        }
        var lines = [];
        var buf = imgref.toData(this.pos.x, this.pos.y + 33, this.pos.width, 80);
        for (var y = 0; y < buf.height; y++) {
            var hastext = false;
            for (var x = 200; x < 300; x++) {
                var i = x * 4 + y * 4 * buf.width;
                if (buf.data[i] + buf.data[i + 1] + buf.data[i + 2] < 50) {
                    hastext = true;
                    break;
                }
            }
            if (hastext) {
                var chr = null;
                chr = chr || OCR.findChar(buf, fontmono2, [0, 0, 0], 192, y + 5, 12, 3);
                chr = chr || OCR.findChar(buf, fontmono2, [0, 0, 0], 246, y + 5, 12, 3);
                chr = chr || OCR.findChar(buf, fontmono2, [0, 0, 0], 310, y + 5, 12, 3);
                if (chr) {
                    var read = OCR.readLine(buf, fontmono2, [0, 0, 0], chr.x, chr.y, true, true);
                    if (read.text.length >= 3) {
                        lines.push(read.text);
                    }
                    y = chr.y + 5;
                }
            }
        }
        return lines;
    }
    findOptions(imgref) {
        var locs = [];
        if (!this.pos) {
            throw new Error("position not found yet");
        }
        // Updated option buttons (also seen inside the older RS3 box)
        if (!this.pos.legacy) {
            let v2locs = this.findOptionsV2(imgref);
            if (v2locs.length != 0 || this.pos.v2) {
                return v2locs;
            }
        }
        let imgs = (this.pos.legacy ? imgs_leg : imgs_rs3);
        var a = imgref.findSubimage(imgs.chatimg);
        for (var b in a) {
            locs.push({ x: a[b].x, y: a[b].y, hover: false, active: false });
        }
        var a = imgref.findSubimage(imgs.chatimghover);
        for (var b in a) {
            locs.push({ x: a[b].x, y: a[b].y, hover: true, active: false });
        }
        var a = imgref.findSubimage(imgs.chatimgactive);
        for (var b in a) {
            locs.push({ x: a[b].x, y: a[b].y, hover: false, active: true });
        }
        return locs;
    }
    readOptions(imgref, locs) {
        imgref = this.ensureimg(imgref);
        if (!imgref) {
            return null;
        }
        if (!this.pos) {
            throw new Error("interface not found");
        }
        var buf = imgref.toData();
        if (!locs) {
            locs = this.findOptions(imgref);
        }
        if (locs.length != 0 && locs[0].v2cap) {
            return this.readOptionsV2(imgref, locs);
        }
        var bgcol = [150, 135, 105];
        var fontcol = this.pos.legacy ? [255, 255, 255] : [227, 215, 207];
        var r = [];
        for (var a = 0; a < locs.length; a++) {
            var dx = locs[a].x + 30;
            var dy = locs[a].y + 7;
            var checkline = imgref.toData(dx, dy, Math.min(500, imgref.width - a), 1);
            var row = null;
            for (var x = 0; x < checkline.width; x++) {
                var i = x * 4;
                if (row) {
                    if (coldiff(checkline.data[i], checkline.data[i + 1], checkline.data[i + 2], bgcol[0], bgcol[1], bgcol[2]) < 75) {
                        row.width = x + 20;
                        break;
                    }
                }
                else if (coldiff(checkline.data[i], checkline.data[i + 1], checkline.data[i + 2], fontcol[0], fontcol[1], fontcol[2]) < 380) {
                    var text = "";
                    var chr = OCR.findChar(buf, fontmono2, fontcol, dx + x - 5 - imgref.x, dy + 3 - imgref.y, 30, 1);
                    if (chr) {
                        var read = OCR.readLine(buf, fontmono2, fontcol, chr.x, chr.y, true, true);
                        var text = read.text;
                    }
                    row = { text: text, x: dx + x, y: dy, width: 200, buttonx: dx - 31, hover: !!locs[a].hover, active: locs[a].active };
                }
            }
            if (row) {
                r.push(row);
            }
        }
        r.sort((a, b) => a.y - b.y);
        return r;
    }
}
exports["default"] = DialogReader;
//TODO get rid of this or make it standard
function coldiff(r1, g1, b1, r2, g2, b2) {
    return Math.abs(r1 - r2) + Math.abs(g1 - g2) + Math.abs(b1 - b2);
}


/***/ },

/***/ "alt1/base"
/*!**************************************************************************************************!*\
  !*** external {"root":"A1lib","commonjs2":"alt1/base","commonjs":"alt1/base","amd":"alt1/base"} ***!
  \**************************************************************************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_alt1_base__;

/***/ },

/***/ "alt1/ocr"
/*!*********************************************************************************************!*\
  !*** external {"root":"OCR","commonjs2":"alt1/ocr","commonjs":"alt1/ocr","amd":"alt1/ocr"} ***!
  \*********************************************************************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_alt1_ocr__;

/***/ },

/***/ "./src/dialog/imgs/12pt.fontmeta.json"
/*!********************************************!*\
  !*** ./src/dialog/imgs/12pt.fontmeta.json ***!
  \********************************************/
(module) {

"use strict";
module.exports = /*#__PURE__*/JSON.parse('{"chars":[{"width":7,"bonus":105,"chr":"a","pixels":[1,6,80,1,7,249,1,8,252,1,9,130,2,3,196,2,6,203,2,9,241,3,3,239,3,6,237,3,9,218,4,3,222,4,4,111,4,6,242,4,8,142,4,9,88,5,4,212,5,5,242,5,6,244,5,7,244,5,8,244,5,9,231],"secondary":false},{"width":8,"bonus":135,"chr":"b","pixels":[1,0,244,1,1,244,1,2,242,1,3,233,1,4,255,1,5,255,1,6,249,1,7,255,1,8,255,1,9,193,2,3,124,2,4,137,2,8,141,2,9,116,3,3,231,3,9,223,4,3,233,4,9,233,5,3,151,5,4,188,5,8,189,5,9,151,6,4,127,6,5,211,6,6,235,6,7,210,6,8,126],"secondary":false},{"width":6,"bonus":65,"chr":"c","pixels":[1,4,173,1,5,252,1,6,250,1,7,254,1,8,180,2,3,171,2,4,141,2,8,142,2,9,179,3,3,234,3,9,237,4,3,231,4,9,230],"secondary":false},{"width":8,"bonus":135,"chr":"d","pixels":[1,4,174,1,5,253,1,6,250,1,7,253,1,8,178,2,3,175,2,4,159,2,8,152,2,9,179,3,3,237,3,9,238,4,3,223,4,9,222,5,3,114,5,4,187,5,8,174,5,9,90,6,0,244,6,1,244,6,2,244,6,3,244,6,4,244,6,5,244,6,6,244,6,7,244,6,8,244,6,9,239],"secondary":false},{"width":7,"bonus":105,"chr":"e","pixels":[1,4,173,1,5,252,1,6,255,1,7,251,1,8,174,2,3,184,2,4,126,2,6,240,2,8,131,2,9,175,3,3,237,3,6,240,3,9,236,4,3,180,4,4,144,4,6,241,4,9,232,5,4,149,5,5,219,5,6,235,5,9,115],"secondary":false},{"width":4,"bonus":75,"chr":"f","pixels":[0,3,214,1,0,101,1,1,245,1,2,246,1,3,255,1,4,244,1,5,244,1,6,244,1,7,244,1,8,244,1,9,244,2,0,232,2,3,240,3,0,228,3,3,138],"secondary":false},{"width":8,"bonus":160,"chr":"g","pixels":[1,4,173,1,5,253,1,6,250,1,7,253,1,8,178,1,12,105,2,3,175,2,4,156,2,8,150,2,9,179,2,12,222,3,3,237,3,9,238,3,12,242,4,3,221,4,9,222,4,12,232,5,3,88,5,4,186,5,8,176,5,9,114,5,11,174,5,12,166,6,3,240,6,4,244,6,5,244,6,6,244,6,7,244,6,8,244,6,9,244,6,10,225,6,11,161],"secondary":false},{"width":7,"bonus":105,"chr":"h","pixels":[1,0,244,1,1,244,1,2,244,1,3,236,1,4,254,1,5,255,1,6,246,1,7,244,1,8,244,1,9,244,2,3,123,2,4,120,3,3,238,4,3,222,4,4,113,5,4,205,5,5,240,5,6,244,5,7,244,5,8,244,5,9,244],"secondary":false},{"width":3,"bonus":40,"chr":"i","pixels":[1,0,182,1,3,244,1,4,244,1,5,244,1,6,244,1,7,244,1,8,244,1,9,244],"secondary":true},{"width":3,"bonus":60,"chr":"j","pixels":[0,12,236,1,0,182,1,3,244,1,4,244,1,5,244,1,6,244,1,7,244,1,8,244,1,9,244,1,10,243,1,11,223,1,12,98],"secondary":false},{"width":6,"bonus":115,"chr":"k","pixels":[1,0,244,1,1,244,1,2,244,1,3,244,1,4,244,1,5,244,1,6,251,1,7,248,1,8,244,1,9,244,2,5,87,2,6,226,3,4,128,3,5,201,3,6,192,3,7,198,4,3,165,4,4,177,4,7,116,4,8,238,4,9,108,5,3,148,5,9,208],"secondary":false},{"width":3,"bonus":50,"chr":"l","pixels":[1,0,244,1,1,244,1,2,244,1,3,244,1,4,244,1,5,244,1,6,244,1,7,244,1,8,244,1,9,244],"secondary":false},{"width":11,"bonus":145,"chr":"m","pixels":[1,3,208,1,4,254,1,5,255,1,6,245,1,7,244,1,8,244,1,9,244,2,3,121,2,4,120,3,3,238,4,3,227,4,4,111,5,4,250,5,5,255,5,6,244,5,7,244,5,8,244,5,9,244,6,3,147,6,4,118,7,3,238,8,3,223,8,4,112,9,4,205,9,5,239,9,6,244,9,7,244,9,8,244,9,9,244],"secondary":false},{"width":7,"bonus":90,"chr":"n","pixels":[1,3,208,1,4,254,1,5,255,1,6,245,1,7,244,1,8,244,1,9,244,2,3,119,2,4,120,3,3,237,4,3,223,4,4,113,5,4,205,5,5,239,5,6,244,5,7,244,5,8,244,5,9,244],"secondary":false},{"width":8,"bonus":110,"chr":"o","pixels":[1,4,168,1,5,252,1,6,250,1,7,250,1,8,165,2,3,163,2,4,152,2,8,155,2,9,165,3,3,231,3,9,239,4,3,226,4,9,226,5,3,133,5,4,193,5,8,195,5,9,134,6,4,114,6,5,208,6,6,234,6,7,207,6,8,116],"secondary":false},{"width":8,"bonus":135,"chr":"p","pixels":[1,3,212,1,4,255,1,5,255,1,6,248,1,7,255,1,8,255,1,9,234,1,10,243,1,11,244,1,12,244,2,3,117,2,4,137,2,8,146,2,9,114,3,3,219,3,9,222,4,3,234,4,9,233,5,3,151,5,4,195,5,8,199,5,9,151,6,4,127,6,5,211,6,6,235,6,7,210,6,8,126],"secondary":false},{"width":8,"bonus":135,"chr":"q","pixels":[1,4,174,1,5,253,1,6,250,1,7,253,1,8,179,2,3,175,2,4,155,2,8,152,2,9,179,3,3,237,3,9,239,4,3,223,4,9,222,5,3,88,5,4,186,5,8,174,5,9,114,6,3,238,6,4,244,6,5,244,6,6,244,6,7,244,6,8,244,6,9,244,6,10,244,6,11,244,6,12,244],"secondary":false},{"width":5,"bonus":55,"chr":"r","pixels":[1,3,206,1,4,246,1,5,255,1,6,245,1,7,244,1,8,244,1,9,244,2,3,100,2,4,168,3,3,231,4,3,144],"secondary":false},{"width":7,"bonus":95,"chr":"s","pixels":[1,3,101,1,4,252,1,5,223,1,9,195,2,3,219,2,5,138,2,6,137,2,9,240,3,3,239,3,6,230,3,9,237,4,3,229,4,6,177,4,7,133,4,8,96,4,9,198,5,3,121,5,7,203,5,8,215],"secondary":false},{"width":4,"bonus":70,"chr":"t","pixels":[0,3,211,1,1,91,1,2,233,1,3,255,1,4,244,1,5,244,1,6,244,1,7,244,1,8,253,1,9,133,2,3,240,2,9,239,3,3,195,3,9,193],"secondary":false},{"width":7,"bonus":90,"chr":"u","pixels":[1,3,244,1,4,244,1,5,244,1,6,244,1,7,248,1,8,247,1,9,106,2,9,235,3,9,231,4,8,165,4,9,97,5,3,244,5,4,244,5,5,244,5,6,244,5,7,244,5,8,244,5,9,240],"secondary":false},{"width":6,"bonus":90,"chr":"v","pixels":[0,3,211,0,4,122,1,4,159,1,5,238,1,6,200,1,7,111,2,7,157,2,8,227,2,9,189,3,7,133,3,8,209,3,9,212,4,4,136,4,5,220,4,6,223,4,7,134,5,3,231,5,4,145],"secondary":false},{"width":9,"bonus":175,"chr":"w","pixels":[0,3,188,0,4,123,1,3,85,1,4,146,1,5,206,1,6,241,1,7,186,1,8,121,2,7,101,2,8,213,2,9,255,3,5,145,3,6,218,3,7,211,3,8,136,4,3,245,4,4,211,4,5,106,5,3,111,5,4,183,5,5,234,5,6,179,5,7,108,6,7,139,6,8,216,6,9,220,7,5,99,7,6,160,7,7,220,7,8,228,7,9,164,8,3,231,8,4,233,8,5,168,8,6,103],"secondary":false},{"width":6,"bonus":110,"chr":"x","pixels":[0,3,90,0,9,117,1,3,210,1,4,179,1,8,202,1,9,185,2,4,120,2,5,232,2,6,159,2,7,229,2,8,92,3,5,200,3,6,239,3,7,174,4,3,124,4,4,231,4,5,101,4,7,128,4,8,230,4,9,96,5,3,177,5,9,203],"secondary":false},{"width":6,"bonus":130,"chr":"y","pixels":[0,3,205,0,4,109,0,12,201,1,3,80,1,4,171,1,5,241,1,6,173,1,7,77,1,12,231,2,6,97,2,7,182,2,8,224,2,9,141,2,10,156,2,11,237,2,12,87,3,7,130,3,8,211,3,9,210,3,10,119,4,4,133,4,5,218,4,6,225,4,7,136,5,3,236,5,4,151],"secondary":false},{"width":6,"bonus":85,"chr":"z","pixels":[1,3,191,1,8,141,1,9,252,2,3,240,2,7,218,2,8,140,2,9,243,3,3,240,3,5,161,3,6,208,3,9,240,4,3,250,4,4,225,4,5,121,4,9,240,5,3,127,5,9,138],"secondary":false},{"width":8,"bonus":140,"chr":"A","pixels":[0,8,113,0,9,208,1,5,84,1,6,179,1,7,235,1,8,157,2,3,150,2,4,232,2,5,175,2,6,243,3,1,215,3,2,202,3,3,107,3,6,232,4,1,127,4,2,218,4,3,193,4,4,101,4,6,232,5,4,156,5,5,233,5,6,251,5,7,99,6,6,90,6,7,185,6,8,240,6,9,161,7,9,120],"secondary":false},{"width":8,"bonus":155,"chr":"B","pixels":[1,1,255,1,2,244,1,3,244,1,4,244,1,5,255,1,6,244,1,7,244,1,8,244,1,9,255,2,1,240,2,5,240,2,9,240,3,1,241,3,5,242,3,9,240,4,1,238,4,5,255,4,9,236,5,1,182,5,2,145,5,4,148,5,5,198,5,6,152,5,8,149,5,9,173,6,2,194,6,3,232,6,4,154,6,6,177,6,7,233,6,8,182],"secondary":false},{"width":8,"bonus":100,"chr":"C","pixels":[1,3,199,1,4,254,1,5,251,1,6,252,1,7,206,1,8,78,2,2,235,2,3,104,2,7,98,2,8,235,2,9,93,3,1,192,3,2,82,3,9,212,4,1,238,4,9,245,5,1,237,5,9,240,6,1,189,6,9,170],"secondary":false},{"width":9,"bonus":140,"chr":"D","pixels":[1,1,255,1,2,244,1,3,244,1,4,244,1,5,244,1,6,244,1,7,244,1,8,244,1,9,255,2,1,240,2,9,240,3,1,243,3,9,245,4,1,233,4,9,227,5,1,165,5,2,132,5,8,149,5,9,154,6,2,235,6,3,156,6,7,168,6,8,229,7,3,158,7,4,222,7,5,238,7,6,216,7,7,147],"secondary":false},{"width":6,"bonus":105,"chr":"E","pixels":[1,1,255,1,2,244,1,3,244,1,4,244,1,5,255,1,6,244,1,7,244,1,8,244,1,9,255,2,1,240,2,5,240,2,9,240,3,1,240,3,5,240,3,9,240,4,1,240,4,5,240,4,9,240,5,1,157,5,5,105,5,9,157],"secondary":false},{"width":6,"bonus":85,"chr":"F","pixels":[1,1,255,1,2,244,1,3,244,1,4,244,1,5,255,1,6,244,1,7,244,1,8,244,1,9,244,2,1,240,2,5,240,3,1,240,3,5,240,4,1,240,4,5,240,5,1,157,5,5,101],"secondary":false},{"width":9,"bonus":135,"chr":"G","pixels":[1,3,190,1,4,254,1,5,251,1,6,255,1,7,208,2,2,236,2,3,118,2,7,106,2,8,239,3,1,171,3,2,107,3,8,95,3,9,198,4,1,233,4,9,245,5,1,241,5,5,240,5,9,240,6,1,221,6,5,241,6,9,225,7,1,118,7,5,236,7,6,244,7,7,244,7,8,244,7,9,165],"secondary":false},{"width":8,"bonus":110,"chr":"H","pixels":[1,1,244,1,2,244,1,3,244,1,4,244,1,5,255,1,6,244,1,7,244,1,8,244,1,9,244,2,5,240,3,5,240,4,5,240,5,5,242,6,1,244,6,2,244,6,3,244,6,4,244,6,5,244,6,6,244,6,7,244,6,8,244,6,9,244],"secondary":false},{"width":4,"bonus":65,"chr":"I","pixels":[1,1,212,1,9,209,2,1,254,2,2,244,2,3,244,2,4,244,2,5,244,2,6,244,2,7,244,2,8,244,2,9,254,3,1,192,3,9,190],"secondary":false},{"width":3,"bonus":65,"chr":"J","pixels":[0,11,110,0,12,205,1,1,244,1,2,244,1,3,244,1,4,244,1,5,244,1,6,244,1,7,244,1,8,244,1,9,244,1,10,236,1,11,188],"secondary":false},{"width":7,"bonus":125,"chr":"K","pixels":[1,1,244,1,2,244,1,3,244,1,4,244,1,5,251,1,6,249,1,7,244,1,8,244,1,9,244,2,5,220,3,3,100,3,4,221,3,5,234,3,6,156,4,2,139,4,3,203,4,6,179,4,7,219,5,1,175,5,2,177,5,7,102,5,8,240,5,9,126,6,1,144,6,9,198],"secondary":false},{"width":6,"bonus":65,"chr":"L","pixels":[1,1,244,1,2,244,1,3,244,1,4,244,1,5,244,1,6,244,1,7,244,1,8,244,1,9,255,2,9,255,3,9,255,4,9,255,5,9,176],"secondary":false},{"width":10,"bonus":205,"chr":"M","pixels":[1,1,255,1,2,246,1,3,244,1,4,244,1,5,244,1,6,244,1,7,244,1,8,244,1,9,244,2,1,176,2,2,224,2,3,153,3,3,85,3,4,168,3,5,225,3,6,161,3,7,79,4,6,77,4,7,159,4,8,229,4,9,169,5,6,112,5,7,193,5,8,192,5,9,113,6,3,117,6,4,196,6,5,184,6,6,103,7,1,206,7,2,213,7,3,130,8,1,244,8,2,244,8,3,244,8,4,244,8,5,244,8,6,244,8,7,244,8,8,244,8,9,244],"secondary":false},{"width":9,"bonus":160,"chr":"N","pixels":[1,1,255,1,2,250,1,3,244,1,4,244,1,5,244,1,6,244,1,7,244,1,8,244,1,9,244,2,1,141,2,2,239,2,3,115,3,3,193,3,4,208,4,4,93,4,5,230,4,6,151,5,6,146,5,7,229,5,8,90,6,7,84,6,8,224,6,9,187,7,1,244,7,2,244,7,3,244,7,4,244,7,5,244,7,6,244,7,7,244,7,8,244,7,9,244],"secondary":false},{"width":10,"bonus":165,"chr":"O","pixels":[1,2,82,1,3,211,1,4,255,1,5,251,1,6,255,1,7,210,1,8,81,2,1,78,2,2,233,2,3,94,2,7,96,2,8,233,2,9,79,3,1,200,3,2,77,3,9,202,4,1,243,4,9,244,5,1,240,5,9,241,6,1,182,6,2,101,6,8,101,6,9,182,7,2,234,7,3,141,7,7,142,7,8,234,8,3,158,8,4,221,8,5,239,8,6,221,8,7,157],"secondary":false},{"width":7,"bonus":100,"chr":"P","pixels":[1,1,255,1,2,244,1,3,244,1,4,244,1,5,255,1,6,244,1,7,244,1,8,244,1,9,244,2,1,240,2,5,240,3,1,236,3,5,227,4,1,185,4,2,136,4,4,150,4,5,161,5,2,194,5,3,231,5,4,173],"secondary":false},{"width":10,"bonus":185,"chr":"Q","pixels":[1,2,82,1,3,211,1,4,255,1,5,251,1,6,255,1,7,210,1,8,81,2,1,78,2,2,233,2,3,94,2,7,96,2,8,233,2,9,79,3,1,200,3,2,77,3,9,202,4,1,243,4,9,244,5,1,240,5,9,254,5,10,87,6,1,182,6,2,101,6,8,101,6,9,209,6,10,236,6,11,119,7,2,234,7,3,141,7,7,142,7,8,232,7,11,232,8,3,158,8,4,221,8,5,238,8,6,216,8,7,152],"secondary":false},{"width":7,"bonus":135,"chr":"R","pixels":[1,1,255,1,2,244,1,3,244,1,4,244,1,5,255,1,6,244,1,7,244,1,8,244,1,9,244,2,1,240,2,5,240,3,1,236,3,5,250,3,6,77,4,1,189,4,2,128,4,4,138,4,5,176,4,6,195,4,7,211,4,8,93,5,2,195,5,3,234,5,4,173,5,8,203,5,9,223,6,9,81],"secondary":false},{"width":7,"bonus":100,"chr":"S","pixels":[1,2,241,1,3,253,1,4,206,1,9,210,2,1,210,2,4,171,2,5,158,2,9,241,3,1,240,3,5,246,3,9,235,4,1,226,4,5,162,4,6,188,4,8,134,4,9,176,5,1,111,5,6,171,5,7,230,5,8,183],"secondary":false},{"width":8,"bonus":70,"chr":"T","pixels":[1,1,240,2,1,240,3,1,242,4,1,255,4,2,244,4,3,244,4,4,244,4,5,244,4,6,244,4,7,244,4,8,244,4,9,244,5,1,240,6,1,240],"secondary":false},{"width":9,"bonus":115,"chr":"U","pixels":[1,1,244,1,2,244,1,3,244,1,4,244,1,5,244,1,6,244,1,7,251,1,8,162,2,8,171,2,9,140,3,9,223,4,9,239,5,9,212,6,8,205,6,9,106,7,1,244,7,2,244,7,3,244,7,4,244,7,5,244,7,6,242,7,7,209,7,8,110],"secondary":false},{"width":7,"bonus":135,"chr":"V","pixels":[0,1,212,0,2,125,1,2,161,1,3,240,1,4,207,1,5,120,2,4,77,2,5,163,2,6,240,2,7,202,2,8,115,3,7,90,3,8,220,3,9,254,4,5,114,4,6,199,4,7,242,4,8,166,4,9,79,5,2,113,5,3,199,5,4,245,5,5,171,5,6,84,6,1,247,6,2,176,6,3,89],"secondary":false},{"width":11,"bonus":240,"chr":"W","pixels":[0,1,188,0,2,123,1,1,98,1,2,161,1,3,224,1,4,244,1,5,184,1,6,119,2,5,93,2,6,154,2,7,204,2,8,233,2,9,180,3,6,138,3,7,193,3,8,219,3,9,163,4,2,112,4,3,183,4,4,240,4,5,190,4,6,119,5,1,255,5,2,233,5,3,124,6,2,134,6,3,208,6,4,233,6,5,163,6,6,90,7,5,100,7,6,171,7,7,226,7,8,201,7,9,128,8,6,112,8,7,169,8,8,236,8,9,216,9,2,124,9,3,185,9,4,242,9,5,219,9,6,154,9,7,89,10,1,223,10,2,158,10,3,93],"secondary":false},{"width":7,"bonus":135,"chr":"X","pixels":[0,1,118,0,9,166,1,1,187,1,2,211,1,7,112,1,8,231,1,9,123,2,2,83,2,3,223,2,4,156,2,6,208,2,7,170,3,4,212,3,5,255,3,6,133,4,3,211,4,4,155,4,5,78,4,6,214,4,7,175,5,1,169,5,2,212,5,7,119,5,8,237,5,9,134,6,1,120,6,9,174],"secondary":false},{"width":7,"bonus":95,"chr":"Y","pixels":[0,1,190,1,1,107,1,2,227,1,3,183,2,3,107,2,4,227,2,5,176,3,5,224,3,6,249,3,7,244,3,8,244,3,9,244,4,3,152,4,4,232,4,5,122,5,1,156,5,2,237,5,3,131,6,1,141],"secondary":false},{"width":8,"bonus":120,"chr":"Z","pixels":[1,1,240,1,8,141,1,9,252,2,1,240,2,7,222,2,8,180,2,9,245,3,1,240,3,5,161,3,6,233,3,7,88,3,9,240,4,1,240,4,3,89,4,4,233,4,5,160,4,9,240,5,1,245,5,2,180,5,3,222,5,9,240,6,1,252,6,2,140,6,9,240],"secondary":false},{"width":7,"bonus":130,"chr":"0","pixels":[1,2,174,1,3,245,1,4,254,1,5,247,1,6,254,1,7,237,1,8,157,2,1,204,2,2,136,2,8,134,2,9,199,3,1,244,3,9,245,4,1,169,4,2,182,4,3,85,4,7,84,4,8,181,4,9,178,5,2,115,5,3,194,5,4,222,5,5,238,5,6,224,5,7,194,5,8,115],"secondary":false},{"width":7,"bonus":65,"chr":"1","pixels":[1,2,192,1,3,81,2,1,150,2,2,164,3,1,244,3,2,244,3,3,244,3,4,244,3,5,244,3,6,244,3,7,244,3,8,244,3,9,244],"secondary":false},{"width":7,"bonus":105,"chr":"2","pixels":[1,2,116,1,8,114,1,9,253,2,1,203,2,7,148,2,8,192,2,9,244,3,1,241,3,6,181,3,7,169,3,9,240,4,1,201,4,2,120,4,4,94,4,5,220,4,6,134,4,9,240,5,2,192,5,3,233,5,4,188,5,9,240],"secondary":false},{"width":7,"bonus":110,"chr":"3","pixels":[1,1,122,1,2,116,1,9,193,2,1,221,2,5,206,2,9,239,3,1,240,3,5,255,3,9,235,4,1,199,4,2,122,4,4,169,4,5,182,4,6,148,4,8,146,4,9,175,5,2,200,5,3,230,5,4,136,5,6,178,5,7,232,5,8,179],"secondary":false},{"width":7,"bonus":115,"chr":"4","pixels":[1,6,157,1,7,254,2,4,96,2,5,212,2,6,93,2,7,236,3,3,189,3,4,148,3,7,236,4,1,132,4,2,203,4,3,86,4,7,238,5,1,244,5,2,244,5,3,244,5,4,244,5,5,244,5,6,244,5,7,255,5,8,245,5,9,244,6,7,236],"secondary":false},{"width":7,"bonus":105,"chr":"5","pixels":[1,1,176,1,2,198,1,3,220,1,4,232,1,9,200,2,1,244,2,4,231,2,9,240,3,1,240,3,4,234,3,9,229,4,1,240,4,4,164,4,5,180,4,8,174,4,9,149,5,1,78,5,5,159,5,6,227,5,7,217,5,8,139],"secondary":false},{"width":7,"bonus":125,"chr":"6","pixels":[1,2,91,1,3,206,1,4,252,1,5,255,1,6,251,1,7,249,1,8,164,2,1,107,2,2,202,2,4,120,2,5,119,2,8,137,2,9,181,3,1,218,3,4,233,3,9,238,4,1,242,4,4,196,4,5,146,4,8,152,4,9,183,5,5,176,5,6,231,5,7,222,5,8,157],"secondary":false},{"width":7,"bonus":95,"chr":"7","pixels":[1,1,240,2,1,240,2,9,143,3,1,240,3,7,171,3,8,248,3,9,171,4,1,240,4,4,85,4,5,199,4,6,237,4,7,136,5,1,243,5,2,113,5,3,223,5,4,212,5,5,102,6,1,254,6,2,179],"secondary":false},{"width":7,"bonus":145,"chr":"8","pixels":[1,1,77,1,2,246,1,3,251,1,4,152,1,6,217,1,7,251,1,8,241,2,1,216,2,4,184,2,5,235,2,6,89,2,9,217,3,1,239,3,4,80,3,5,227,3,9,239,4,1,201,4,2,109,4,4,209,4,5,189,4,6,171,4,8,120,4,9,195,5,2,206,5,3,224,5,4,91,5,6,159,5,7,231,5,8,189],"secondary":false},{"width":7,"bonus":120,"chr":"9","pixels":[1,2,229,1,3,251,1,4,242,1,5,82,1,9,109,2,1,211,2,2,79,2,5,220,2,9,241,3,1,233,3,5,228,3,9,209,4,1,148,4,2,155,4,4,133,4,5,129,4,7,141,4,8,242,5,2,112,5,3,208,5,4,238,5,5,235,5,6,211,5,7,155],"secondary":false},{"width":11,"bonus":195,"chr":"%","pixels":[1,2,125,1,3,252,1,4,253,1,5,122,2,2,230,2,5,232,3,2,220,3,3,77,3,4,77,3,5,224,3,8,126,3,9,218,4,2,80,4,3,222,4,4,222,4,5,85,4,6,91,4,7,217,4,8,130,5,5,199,5,6,172,6,3,166,6,4,198,6,5,146,6,6,244,6,7,248,6,8,245,6,9,104,7,2,210,7,3,89,7,5,205,7,9,234,8,5,196,8,6,89,8,8,94,8,9,226,9,6,199,9,7,235,9,8,205],"secondary":false},{"width":5,"bonus":85,"chr":"/","pixels":[0,11,97,1,7,105,1,8,167,1,9,228,1,10,220,1,11,158,2,3,112,2,4,174,2,5,233,2,6,212,2,7,150,2,8,88,3,0,182,3,1,237,3,2,203,3,3,141,3,4,79],"secondary":false},{"width":7,"bonus":55,"chr":"+","pixels":[0,6,97,1,6,240,2,6,242,3,3,244,3,4,244,3,5,244,3,6,255,3,7,244,3,8,244,4,6,240,5,6,240],"secondary":false},{"width":6,"bonus":70,"chr":"?","pixels":[1,1,209,2,1,239,2,5,177,2,6,192,2,8,180,2,9,219,3,1,207,3,2,106,3,4,176,3,5,147,3,9,92,4,2,206,4,3,232,4,4,134],"secondary":false},{"width":5,"bonus":40,"chr":"!","pixels":[2,1,244,2,2,244,2,3,244,2,4,244,2,5,244,2,6,244,2,8,199,2,9,239],"secondary":true},{"width":11,"bonus":255,"chr":"@","pixels":[1,3,119,1,4,219,1,5,255,1,6,251,1,7,252,1,8,189,2,2,188,2,3,186,2,8,136,2,9,238,3,1,114,3,2,174,3,4,179,3,5,253,3,6,251,3,7,230,3,9,134,3,10,161,4,1,209,4,3,172,4,4,152,4,7,87,4,8,215,4,10,225,5,1,238,5,3,239,5,8,231,5,10,239,6,1,230,6,3,238,6,7,155,6,8,114,6,10,220,7,1,154,7,2,135,7,3,184,7,4,244,7,5,244,7,6,244,7,7,234,7,8,109,7,10,157,8,2,218,8,3,169,8,7,102,8,8,224,9,3,127,9,4,207,9,5,235,9,6,216,9,7,169],"secondary":false},{"width":8,"bonus":145,"chr":"#","pixels":[0,7,142,1,4,208,1,7,240,1,9,99,2,3,84,2,4,232,2,5,174,2,6,211,2,7,252,2,8,164,2,9,113,3,2,179,3,3,132,3,4,224,3,7,240,4,4,210,4,6,86,4,7,248,4,8,175,4,9,213,5,2,153,5,3,200,5,4,246,5,5,171,5,6,129,5,7,245,6,4,208,6,7,240,7,4,87],"secondary":false},{"width":7,"bonus":140,"chr":"$","pixels":[1,2,245,1,3,253,1,4,147,1,8,200,2,1,206,2,2,102,2,4,235,2,5,81,2,8,239,3,0,244,3,1,254,3,2,244,3,3,244,3,4,248,3,5,252,3,6,244,3,7,244,3,8,254,3,9,244,3,10,122,4,1,210,4,5,234,4,7,117,4,8,194,5,1,105,5,5,104,5,6,225,5,7,205],"secondary":false},{"width":7,"bonus":70,"chr":"^","pixels":[0,6,107,1,4,134,1,5,214,1,6,130,2,2,160,2,3,197,2,4,94,3,1,217,3,2,192,4,3,185,4,4,184,4,5,79,5,5,155,5,6,216],"secondary":false},{"width":7,"bonus":40,"chr":"~","pixels":[1,5,150,1,6,109,2,5,235,3,5,147,3,6,137,4,6,235,5,5,113,5,6,144],"secondary":true},{"width":9,"bonus":185,"chr":"&","pixels":[1,5,78,1,6,238,1,7,252,1,8,229,2,1,129,2,2,253,2,3,225,2,4,84,2,5,218,2,8,105,2,9,205,3,1,236,3,4,245,3,5,117,3,9,242,4,1,234,4,3,119,4,4,171,4,5,221,4,6,112,4,9,228,5,1,100,5,2,230,5,3,173,5,6,211,5,7,158,5,8,175,5,9,139,6,7,245,6,8,249,7,5,188,7,6,239,7,7,136,7,8,171,7,9,211,8,5,81,8,9,143],"secondary":false},{"width":7,"bonus":70,"chr":"*","pixels":[1,2,253,2,2,204,2,4,213,2,5,140,3,0,219,3,1,193,3,2,223,3,3,231,4,2,181,4,3,162,4,4,224,4,5,91,5,2,243,6,2,114],"secondary":false},{"width":4,"bonus":75,"chr":"(","pixels":[1,1,135,1,2,206,1,3,249,1,4,255,1,5,247,1,6,255,1,7,247,1,8,202,1,9,131,2,0,226,2,1,143,2,9,145,2,10,227,2,11,156,3,11,103],"secondary":false},{"width":5,"bonus":95,"chr":")","pixels":[1,11,145,2,0,234,2,1,194,2,2,124,2,3,77,2,7,77,2,8,123,2,9,191,2,10,237,2,11,113,3,1,86,3,2,156,3,3,201,3,4,227,3,5,239,3,6,229,3,7,206,3,8,160,3,9,92],"secondary":false},{"width":5,"bonus":25,"chr":"_","pixels":[0,11,240,1,11,240,2,11,240,3,11,240,4,11,228],"secondary":false},{"width":4,"bonus":15,"chr":"-","pixels":[1,6,240,2,6,240,3,6,217],"secondary":true},{"width":7,"bonus":60,"chr":"=","pixels":[0,4,97,0,7,97,1,4,240,1,7,240,2,4,240,2,7,240,3,4,240,3,7,240,4,4,240,4,7,240,5,4,240,5,7,240],"secondary":false},{"width":4,"bonus":65,"chr":"[","pixels":[1,0,244,1,1,244,1,2,244,1,3,244,1,4,244,1,5,244,1,6,244,1,7,244,1,8,244,1,9,244,1,10,244,1,11,247,2,11,240],"secondary":false},{"width":4,"bonus":70,"chr":"]","pixels":[0,11,120,1,11,241,2,0,244,2,1,244,2,2,244,2,3,244,2,4,244,2,5,244,2,6,244,2,7,244,2,8,244,2,9,244,2,10,244,2,11,236],"secondary":false},{"width":5,"bonus":80,"chr":"{","pixels":[0,5,153,1,4,102,1,5,233,1,6,102,2,0,253,2,1,244,2,2,244,2,3,243,2,4,207,2,6,207,2,7,243,2,8,244,2,9,244,2,10,253,2,11,118,3,11,229],"secondary":false},{"width":5,"bonus":75,"chr":"}","pixels":[1,11,218,2,0,225,2,1,244,2,2,244,2,3,244,2,4,243,2,5,88,2,6,243,2,7,244,2,8,244,2,9,244,2,10,223,2,11,80,3,5,247,4,5,105],"secondary":false},{"width":4,"bonus":40,"chr":":","pixels":[1,3,216,1,4,176,1,8,176,1,9,214,2,3,99,2,4,77,2,8,78,2,9,97],"secondary":true},{"width":4,"bonus":40,"chr":";","pixels":[0,11,91,1,3,216,1,4,176,1,9,243,1,10,234,1,11,139,2,3,99,2,4,77],"secondary":true},{"width":6,"bonus":55,"chr":"\\"","pixels":[1,1,148,1,2,122,1,3,97,2,1,166,2,2,141,2,3,116,3,1,116,3,2,90,4,1,194,4,2,169,4,3,144],"secondary":true},{"width":4,"bonus":30,"chr":"\'","pixels":[1,1,148,1,2,122,1,3,97,2,1,166,2,2,141,2,3,116],"secondary":true},{"width":7,"bonus":70,"chr":"<","pixels":[1,5,142,1,6,154,2,5,195,2,6,207,3,4,166,3,6,97,3,7,145,4,4,190,4,7,219,5,3,191,5,7,117,5,8,137,6,3,106,6,8,114],"secondary":false},{"width":7,"bonus":65,"chr":">","pixels":[1,3,219,1,8,198,2,3,121,2,4,124,2,7,176,3,4,211,3,7,204,4,4,96,4,5,135,4,6,156,4,7,84,5,5,198,5,6,206],"secondary":false},{"width":5,"bonus":85,"chr":"\\\\","pixels":[1,0,217,1,1,228,1,2,167,1,3,105,2,2,85,2,3,147,2,4,209,2,5,233,2,6,174,2,7,112,3,6,78,3,7,140,3,8,202,3,9,236,3,10,182,3,11,119,4,11,132],"secondary":false},{"width":3,"bonus":10,"chr":".","pixels":[1,8,197,1,9,236],"secondary":true},{"width":3,"bonus":25,"chr":",","pixels":[0,10,79,0,11,133,1,9,255,1,10,198,1,11,97],"secondary":true},{"width":7,"bonus":60,"chr":"|","pixels":[3,0,244,3,1,244,3,2,244,3,3,244,3,4,244,3,5,244,3,6,244,3,7,244,3,8,244,3,9,244,3,10,244,3,11,244],"secondary":true}],"width":11,"spacewidth":3,"shadow":false,"height":13,"basey":9}');

/***/ },

/***/ "./src/fonts/aa_8px_mono.fontmeta.json"
/*!*********************************************!*\
  !*** ./src/fonts/aa_8px_mono.fontmeta.json ***!
  \*********************************************/
(module) {

"use strict";
module.exports = /*#__PURE__*/JSON.parse('{"chars":[{"width":7,"bonus":75,"chr":"a","pixels":[0,7,187,1,3,221,1,6,170,1,8,255,2,3,255,2,5,187,2,8,255,3,3,255,3,5,255,3,8,221,4,4,238,4,5,255,4,6,204,4,7,255,4,8,238],"secondary":false},{"width":7,"bonus":105,"chr":"b","pixels":[0,1,204,0,2,221,0,3,221,0,4,221,0,5,221,0,6,221,0,7,221,0,8,204,1,3,204,1,4,170,1,7,170,1,8,187,2,3,255,2,8,255,3,3,255,3,8,255,4,3,170,4,4,170,4,7,170,5,5,187,5,6,187],"secondary":false},{"width":7,"bonus":50,"chr":"c","pixels":[0,5,170,0,6,187,1,4,187,1,7,187,2,3,255,2,8,255,3,3,255,3,8,255,4,3,221,4,8,221],"secondary":false},{"width":7,"bonus":105,"chr":"d","pixels":[0,5,187,0,6,187,1,4,170,1,7,170,1,8,170,2,3,255,2,8,255,3,3,255,3,8,255,4,3,204,4,4,170,4,7,170,4,8,187,5,1,204,5,2,221,5,3,221,5,4,221,5,5,221,5,6,221,5,7,221,5,8,204],"secondary":false},{"width":7,"bonus":75,"chr":"e","pixels":[0,5,187,0,6,170,1,4,187,1,5,255,1,7,204,2,3,255,2,5,255,2,8,255,3,3,255,3,5,255,3,8,255,4,3,187,4,5,255,4,8,221,5,5,204],"secondary":false},{"width":4,"bonus":50,"chr":"f","pixels":[0,3,204,1,2,221,1,3,255,1,4,221,1,5,221,1,6,221,1,7,221,1,8,204,2,1,255,2,3,255],"secondary":false},{"width":7,"bonus":115,"chr":"g","pixels":[0,5,187,0,6,187,1,3,170,1,4,153,1,7,170,1,11,153,2,3,255,2,8,255,2,11,238,3,3,255,3,8,255,3,11,221,4,3,221,4,7,153,4,8,221,4,10,204,5,3,204,5,4,221,5,5,221,5,6,221,5,7,221,5,8,221,5,9,170],"secondary":false},{"width":7,"bonus":90,"chr":"h","pixels":[0,1,204,0,2,221,0,3,221,0,4,221,0,5,221,0,6,221,0,7,221,0,8,204,1,3,170,1,4,204,2,3,255,3,3,255,4,3,170,4,4,221,4,5,221,4,6,221,4,7,221,4,8,204],"secondary":false},{"width":3,"bonus":35,"chr":"i","pixels":[0,1,238,0,3,204,0,4,221,0,5,221,0,6,221,0,7,221,0,8,204],"secondary":false},{"width":4,"bonus":50,"chr":"j","pixels":[0,11,153,1,11,170,2,1,204,2,3,204,2,4,221,2,5,221,2,6,221,2,7,221,2,8,221,2,9,221],"secondary":false},{"width":6,"bonus":70,"chr":"k","pixels":[0,1,204,0,2,221,0,3,221,0,4,221,0,5,221,0,6,221,0,7,221,0,8,204,1,5,255,2,4,153,2,5,255,2,6,221,3,3,204,3,7,221],"secondary":false},{"width":3,"bonus":40,"chr":"l","pixels":[0,1,204,0,2,221,0,3,221,0,4,221,0,5,221,0,6,221,0,7,221,1,8,255],"secondary":false},{"width":10,"bonus":115,"chr":"m","pixels":[0,3,204,0,4,221,0,5,221,0,6,221,0,7,221,0,8,204,1,4,221,2,3,238,3,3,255,4,3,153,4,4,255,4,5,221,4,6,221,4,7,221,4,8,204,5,4,187,6,3,255,7,3,238,8,4,170,8,5,221,8,6,221,8,7,221,8,8,204],"secondary":false},{"width":7,"bonus":75,"chr":"n","pixels":[0,3,204,0,4,221,0,5,221,0,6,221,0,7,221,0,8,204,1,4,221,2,3,238,3,3,255,4,3,238,5,4,170,5,5,221,5,6,221,5,7,221,5,8,204],"secondary":false},{"width":8,"bonus":70,"chr":"o","pixels":[0,5,187,0,6,170,1,4,204,1,7,221,2,3,238,2,8,238,3,3,255,3,8,255,4,3,238,4,8,255,5,4,204,5,7,221,6,5,170,6,6,170],"secondary":false},{"width":6,"bonus":90,"chr":"p","pixels":[0,3,238,0,4,255,0,5,187,0,6,204,0,7,255,0,8,221,0,9,221,0,10,221,1,3,255,1,8,238,2,3,255,2,8,255,3,3,238,3,8,238,4,4,238,4,5,255,4,6,255,4,7,238],"secondary":false},{"width":7,"bonus":90,"chr":"q","pixels":[0,5,187,0,6,187,1,3,170,1,4,153,1,7,153,1,8,170,2,3,255,2,8,255,3,3,238,3,8,238,4,3,255,4,4,255,4,5,187,4,6,187,4,7,255,4,8,238,4,9,221,4,10,221],"secondary":false},{"width":4,"bonus":45,"chr":"r","pixels":[0,3,204,0,4,221,0,5,221,0,6,221,0,7,221,0,8,204,1,3,187,1,4,204,2,3,255],"secondary":false},{"width":6,"bonus":50,"chr":"s","pixels":[0,4,187,1,3,255,1,5,238,1,8,255,2,3,255,2,8,255,3,3,255,3,6,238,3,8,255,4,7,187],"secondary":false},{"width":5,"bonus":45,"chr":"t","pixels":[1,2,221,1,3,255,1,4,221,1,5,221,1,6,221,1,7,170,2,3,255,2,8,238,3,8,153],"secondary":false},{"width":6,"bonus":70,"chr":"u","pixels":[0,3,204,0,4,221,0,5,221,0,6,221,0,7,170,1,8,238,2,8,255,3,8,204,4,3,204,4,4,221,4,5,221,4,6,204,4,7,255,4,8,221],"secondary":false},{"width":6,"bonus":50,"chr":"v","pixels":[0,3,238,1,5,238,1,6,204,2,7,255,2,8,255,3,5,153,3,6,255,3,7,153,4,3,238,4,4,204],"secondary":false},{"width":10,"bonus":95,"chr":"w","pixels":[1,3,153,1,4,238,1,5,187,2,6,153,2,7,238,2,8,187,3,6,204,3,7,238,3,8,153,4,3,170,4,4,255,5,4,221,5,5,221,6,7,255,6,8,221,7,6,238,7,7,204,8,3,238,8,4,204],"secondary":false},{"width":6,"bonus":55,"chr":"x","pixels":[0,8,170,1,3,170,1,4,204,1,7,221,2,5,255,2,6,238,3,4,255,3,6,187,3,7,187,4,3,221,4,8,255],"secondary":false},{"width":6,"bonus":65,"chr":"y","pixels":[0,3,255,0,4,153,0,11,221,1,5,204,1,6,221,1,11,187,2,7,187,2,8,255,2,9,238,3,6,238,3,7,187,4,3,204,4,4,221],"secondary":false},{"width":6,"bonus":70,"chr":"z","pixels":[0,3,153,0,8,204,1,3,255,1,7,221,1,8,255,2,3,255,2,6,255,2,8,255,3,3,255,3,4,170,3,5,170,3,8,255,4,3,255,4,8,255],"secondary":false},{"width":8,"bonus":85,"chr":"A","pixels":[0,8,153,1,6,221,1,7,238,2,3,170,2,4,255,2,5,187,2,6,255,3,1,255,3,2,255,3,6,255,4,2,255,4,3,238,4,6,255,5,5,255,5,6,255,6,7,187,6,8,255],"secondary":false},{"width":7,"bonus":125,"chr":"B","pixels":[0,1,204,0,2,221,0,3,221,0,4,221,0,5,221,0,6,221,0,7,221,0,8,204,1,1,255,1,4,255,1,8,255,2,1,255,2,4,255,2,8,255,3,1,255,3,4,255,3,8,255,4,1,221,4,4,255,4,5,170,4,8,204,5,2,170,5,3,170,5,6,187,5,7,153],"secondary":false},{"width":9,"bonus":80,"chr":"C","pixels":[0,4,187,0,5,187,1,2,221,1,3,153,1,6,153,1,7,204,2,1,170,2,8,170,3,1,255,3,8,255,4,1,255,4,8,255,5,1,255,5,8,255,6,1,170,6,8,170],"secondary":false},{"width":8,"bonus":100,"chr":"D","pixels":[0,1,204,0,2,221,0,3,221,0,4,221,0,5,221,0,6,221,0,7,221,0,8,204,1,1,255,1,8,255,2,1,255,2,8,255,3,1,255,3,8,255,4,1,204,4,8,204,5,2,221,5,7,221,6,4,187,6,5,187],"secondary":false},{"width":6,"bonus":95,"chr":"E","pixels":[0,1,204,0,2,221,0,3,221,0,4,221,0,5,221,0,6,221,0,7,221,0,8,204,1,1,255,1,5,255,1,8,255,2,1,255,2,5,255,2,8,255,3,1,255,3,5,255,3,8,255,4,1,153,4,8,221],"secondary":false},{"width":6,"bonus":70,"chr":"F","pixels":[0,1,204,0,2,221,0,3,221,0,4,221,0,5,221,0,6,221,0,7,221,0,8,204,1,1,255,1,5,255,2,1,255,2,5,255,3,1,255,3,5,255],"secondary":false},{"width":9,"bonus":105,"chr":"G","pixels":[0,4,170,0,5,187,1,2,204,1,3,153,1,7,221,2,1,170,2,8,187,3,1,255,3,8,255,4,1,255,4,8,255,5,1,255,5,8,238,6,1,170,6,5,255,6,7,153,6,8,170,7,5,153,7,6,221,7,7,221,7,8,204],"secondary":false},{"width":8,"bonus":105,"chr":"H","pixels":[0,1,204,0,2,221,0,3,221,0,4,221,0,5,221,0,6,221,0,7,221,0,8,204,1,5,255,2,5,255,3,5,255,4,5,255,5,5,255,6,1,204,6,2,221,6,3,221,6,4,221,6,5,221,6,6,221,6,7,221,6,8,204],"secondary":false},{"width":4,"bonus":60,"chr":"I","pixels":[0,1,192,0,8,191,1,1,255,1,2,255,1,3,255,1,4,255,1,5,255,1,6,255,1,7,255,1,8,255,2,1,192,2,8,191],"secondary":false},{"width":6,"bonus":70,"chr":"J","pixels":[0,6,153,0,7,153,1,8,204,2,1,221,2,8,255,3,1,255,3,8,204,4,1,204,4,2,221,4,3,221,4,4,221,4,5,221,4,6,221,4,7,153],"secondary":false},{"width":7,"bonus":85,"chr":"K","pixels":[0,1,204,0,2,221,0,3,221,0,4,221,0,5,221,0,6,221,0,7,221,0,8,204,1,4,255,2,4,255,3,3,221,3,5,170,3,6,204,4,1,204,4,2,153,4,7,238,4,8,153],"secondary":false},{"width":6,"bonus":60,"chr":"L","pixels":[0,1,204,0,2,221,0,3,221,0,4,221,0,5,221,0,6,221,0,7,221,0,8,204,1,8,255,2,8,255,3,8,255,4,8,255],"secondary":false},{"width":9,"bonus":130,"chr":"M","pixels":[0,1,245,0,2,255,0,3,255,0,4,255,0,5,255,0,6,255,0,7,255,0,8,255,1,2,170,1,3,225,2,4,207,2,5,190,3,6,232,4,6,232,5,4,207,5,5,190,6,2,170,6,3,224,7,1,245,7,2,255,7,3,255,7,4,255,7,5,255,7,6,255,7,7,255,7,8,255],"secondary":false},{"width":8,"bonus":110,"chr":"N","pixels":[0,1,204,0,2,221,0,3,221,0,4,221,0,5,221,0,6,221,0,7,221,0,8,204,1,2,255,2,3,221,3,4,187,3,5,187,4,6,221,5,7,255,6,1,204,6,2,221,6,3,221,6,4,221,6,5,221,6,6,221,6,7,221,6,8,204],"secondary":false},{"width":10,"bonus":110,"chr":"O","pixels":[0,4,187,0,5,170,1,2,204,1,3,153,1,6,170,1,7,204,2,1,153,2,8,153,3,1,255,3,8,255,4,1,255,4,8,255,5,1,255,5,8,255,6,1,153,6,8,153,7,2,204,7,3,153,7,6,170,7,7,204,8,4,187,8,5,170],"secondary":false},{"width":7,"bonus":85,"chr":"P","pixels":[0,1,204,0,2,221,0,3,221,0,4,221,0,5,221,0,6,221,0,7,221,0,8,204,1,1,255,1,5,255,2,1,255,2,5,255,3,1,255,3,5,255,4,1,187,4,5,187,5,3,221],"secondary":false},{"width":9,"bonus":100,"chr":"Q","pixels":[0,4,187,0,5,187,1,2,221,1,6,153,1,7,221,2,1,187,2,8,170,3,1,255,3,8,255,4,1,255,4,8,255,5,1,238,5,8,238,6,2,204,6,7,255,7,3,255,7,4,204,7,5,221,7,6,255,7,8,204],"secondary":false},{"width":7,"bonus":100,"chr":"R","pixels":[0,1,204,0,2,221,0,3,221,0,4,221,0,5,221,0,6,221,0,7,221,0,8,204,1,1,255,1,5,255,2,1,255,2,5,255,3,1,255,3,5,255,3,6,187,4,2,238,4,3,204,4,4,255,4,7,238,4,8,170],"secondary":false},{"width":6,"bonus":70,"chr":"S","pixels":[0,2,153,0,3,170,1,1,204,1,4,221,1,8,238,2,1,255,2,4,170,2,8,255,3,1,255,3,5,255,3,8,255,4,1,170,4,6,221,4,7,238],"secondary":false},{"width":8,"bonus":65,"chr":"T","pixels":[0,1,255,1,1,255,2,1,255,3,1,255,3,2,221,3,3,221,3,4,221,3,5,221,3,6,221,3,7,221,3,8,204,4,1,255,5,1,255],"secondary":false},{"width":8,"bonus":85,"chr":"U","pixels":[0,1,204,0,2,221,0,3,221,0,4,221,0,5,221,0,6,187,1,7,170,2,8,255,3,8,255,4,8,221,5,1,204,5,2,221,5,3,221,5,4,221,5,5,221,5,6,255,5,7,238],"secondary":false},{"width":7,"bonus":70,"chr":"V","pixels":[0,1,255,0,2,187,1,3,153,1,4,255,1,5,153,2,6,187,2,7,238,3,7,255,3,8,204,4,4,204,4,5,238,5,1,170,5,2,255,5,3,153],"secondary":false},{"width":10,"bonus":125,"chr":"W","pixels":[0,1,255,0,2,221,1,4,187,1,5,255,1,6,204,2,7,255,2,8,255,3,3,153,3,4,238,3,5,221,4,1,255,4,2,255,4,3,153,5,3,170,5,4,238,5,5,204,6,7,255,6,8,255,7,4,153,7,5,238,7,6,238,7,7,153,8,1,238,8,2,238,8,3,153],"secondary":false},{"width":7,"bonus":75,"chr":"X","pixels":[0,8,170,1,1,187,1,2,204,1,7,238,2,3,221,2,4,153,2,5,255,2,6,153,3,4,255,3,5,238,4,2,238,4,6,204,4,7,170,5,1,204,5,8,255],"secondary":false},{"width":7,"bonus":55,"chr":"Y","pixels":[0,1,170,1,2,238,2,3,153,2,4,255,3,4,221,3,5,204,3,6,221,3,7,221,3,8,204,4,3,255,5,1,238],"secondary":false},{"width":7,"bonus":75,"chr":"Z","pixels":[0,8,187,1,1,255,1,7,221,1,8,255,2,1,255,2,5,204,2,8,255,3,1,255,3,4,204,3,8,255,4,1,255,4,2,221,4,8,255,5,1,187,5,8,153],"secondary":false},{"width":7,"bonus":90,"chr":"0","pixels":[0,2,153,0,3,221,0,4,255,0,5,255,0,6,238,0,7,170,1,1,187,1,8,204,2,1,187,2,8,187,3,1,221,3,8,204,4,2,170,4,3,255,4,4,187,4,5,187,4,6,238,4,7,170],"secondary":false},{"width":7,"bonus":50,"chr":"1","pixels":[1,8,187,2,1,204,2,2,204,2,3,187,2,4,187,2,5,187,2,6,187,2,7,187,2,8,238,3,8,204],"secondary":false},{"width":7,"bonus":55,"chr":"2","pixels":[1,8,255,2,1,187,2,6,153,2,8,187,3,1,204,3,5,153,3,8,187,4,1,187,4,2,153,4,4,204,4,8,187],"secondary":false},{"width":7,"bonus":50,"chr":"3","pixels":[0,8,204,1,1,187,1,8,187,2,1,187,2,4,187,2,8,204,3,2,221,3,3,204,3,5,204,3,7,170],"secondary":false},{"width":7,"bonus":80,"chr":"4","pixels":[0,6,238,1,4,187,1,6,187,2,3,170,2,6,187,3,1,187,3,2,153,3,6,204,4,1,187,4,2,187,4,3,187,4,4,187,4,5,187,4,6,238,4,7,187,4,8,187],"secondary":false},{"width":7,"bonus":70,"chr":"5","pixels":[1,1,238,1,2,187,1,3,187,1,4,187,1,8,204,2,1,187,2,4,187,2,8,187,3,1,187,3,4,204,3,8,204,4,5,238,4,6,187,4,7,221],"secondary":false},{"width":7,"bonus":80,"chr":"6","pixels":[0,3,170,0,4,255,0,5,255,0,6,238,0,7,153,1,2,187,1,8,187,2,1,204,2,4,187,2,8,187,3,1,187,3,4,204,3,8,187,4,5,221,4,6,255,4,7,187],"secondary":false},{"width":7,"bonus":55,"chr":"7","pixels":[0,1,187,1,1,187,1,8,204,2,1,187,2,6,238,2,7,153,3,1,187,3,3,153,3,4,221,4,1,255,4,2,187],"secondary":false},{"width":7,"bonus":95,"chr":"8","pixels":[1,2,238,1,3,221,1,6,204,1,7,221,2,1,204,2,4,204,2,5,170,2,8,221,3,1,187,3,4,170,3,8,187,4,1,221,4,4,170,4,5,204,4,8,187,5,2,170,5,3,153,5,6,238,5,7,238],"secondary":false},{"width":7,"bonus":85,"chr":"9","pixels":[1,2,221,1,3,187,1,4,238,1,8,153,2,1,204,2,5,221,2,8,187,3,1,187,3,5,187,3,8,204,4,1,187,4,7,170,5,2,153,5,3,238,5,4,255,5,5,255,5,6,187],"secondary":false},{"width":8,"bonus":75,"chr":"%","pixels":[0,3,255,0,8,255,1,2,255,1,4,255,1,7,255,2,3,255,2,6,255,3,5,255,4,4,255,4,7,255,5,3,255,5,6,255,5,8,255,6,2,255,6,7,255],"secondary":false},{"width":4,"bonus":40,"chr":"/","pixels":[0,7,153,0,8,238,0,9,221,1,4,187,1,5,238,1,6,170,2,1,221,2,2,221],"secondary":false},{"width":7,"bonus":60,"chr":"+","pixels":[0,5,221,1,5,255,2,5,255,3,2,153,3,3,221,3,4,221,3,5,255,3,6,221,3,7,221,3,8,204,4,5,255,5,5,255],"secondary":false},{"width":5,"bonus":40,"chr":"?","pixels":[0,1,170,1,1,255,1,6,221,1,8,255,2,1,255,2,5,170,3,2,255,3,3,221],"secondary":false},{"width":2,"bonus":35,"chr":"!","pixels":[0,1,170,0,2,187,0,3,187,0,4,187,0,5,187,0,6,170,0,8,255],"secondary":false},{"width":8,"bonus":130,"chr":"@","pixels":[0,4,255,0,5,255,0,6,221,0,7,255,0,8,187,1,3,221,1,9,238,2,2,221,2,5,255,2,6,238,2,7,255,2,10,153,3,2,255,3,4,255,3,8,204,3,10,187,4,2,238,4,4,255,4,8,255,5,3,238,5,4,255,5,5,221,5,6,221,5,7,221,5,8,238,6,8,221],"secondary":false},{"width":8,"bonus":120,"chr":"#","pixels":[0,6,255,1,3,255,1,6,255,1,7,170,1,8,238,2,1,170,2,2,238,2,3,255,2,4,221,2,5,170,2,6,255,3,3,255,3,6,255,4,3,255,4,4,153,4,5,204,4,6,255,4,7,238,4,8,187,5,1,255,5,2,187,5,3,255,5,6,255,6,3,255],"secondary":false},{"width":6,"bonus":70,"chr":"$","pixels":[0,2,153,0,3,170,1,1,204,1,4,221,1,8,238,2,0,204,2,1,238,2,8,238,2,9,204,3,1,238,3,5,238,3,8,255,4,6,170,4,7,170],"secondary":false},{"width":6,"bonus":40,"chr":"^","pixels":[0,4,153,0,5,238,1,2,204,1,3,221,2,1,221,2,2,221,3,3,187,3,4,221],"secondary":false},{"width":6,"bonus":20,"chr":"~","pixels":[1,5,255,2,5,221,3,6,221,4,5,204],"secondary":false},{"width":7,"bonus":95,"chr":"&","pixels":[0,6,187,1,2,238,1,3,255,1,4,187,1,5,187,1,8,187,2,1,255,2,4,255,2,8,255,3,1,255,3,4,255,3,8,255,4,4,255,4,8,187,5,3,204,5,4,255,5,5,221,5,6,187,6,4,153],"secondary":false},{"width":6,"bonus":45,"chr":"*","pixels":[0,2,170,1,2,170,1,3,204,1,4,255,2,1,204,2,2,238,2,3,255,3,2,170,3,4,153],"secondary":false},{"width":4,"bonus":55,"chr":"(","pixels":[0,3,173,0,4,239,0,5,253,0,6,230,0,7,171,1,1,194,1,2,204,1,8,204,1,9,191,2,0,210,2,10,216],"secondary":false},{"width":4,"bonus":55,"chr":")","pixels":[1,0,211,1,10,216,2,1,194,2,2,203,2,8,203,2,9,191,3,3,174,3,4,240,3,5,253,3,6,229,3,7,171],"secondary":false},{"width":7,"bonus":30,"chr":"_","pixels":[0,9,153,1,9,255,2,9,255,3,9,255,4,9,255,5,9,255],"secondary":false},{"width":4,"bonus":15,"chr":"-","pixels":[0,5,255,1,5,255,2,5,255],"secondary":true},{"width":8,"bonus":50,"chr":"=","pixels":[0,4,255,0,6,255,1,4,255,1,6,255,2,4,255,2,6,255,3,4,255,3,6,255,4,4,255,4,6,255],"secondary":false},{"width":3,"bonus":55,"chr":"[","pixels":[0,0,204,0,1,221,0,2,221,0,3,221,0,4,221,0,5,221,0,6,221,0,7,221,0,8,204,1,0,238,1,8,238],"secondary":false},{"width":3,"bonus":55,"chr":"]","pixels":[0,0,238,0,8,238,1,0,204,1,1,221,1,2,221,1,3,221,1,4,221,1,5,221,1,6,221,1,7,221,1,8,204],"secondary":false},{"width":5,"bonus":50,"chr":"{","pixels":[0,5,153,1,2,170,1,3,221,1,4,221,1,5,204,1,6,255,1,7,221,1,8,170,2,1,238,2,9,238],"secondary":false},{"width":5,"bonus":50,"chr":"}","pixels":[1,1,238,1,9,238,2,2,170,2,3,221,2,4,221,2,5,204,2,6,255,2,7,221,2,8,170,3,5,153],"secondary":false},{"width":3,"bonus":10,"chr":":","pixels":[1,3,255,1,7,255],"secondary":true},{"width":3,"bonus":20,"chr":";","pixels":[0,9,201,1,3,255,1,7,241,1,8,255],"secondary":true},{"width":3,"bonus":20,"chr":"\\"","pixels":[0,1,255,0,2,255,2,1,255,2,2,255],"secondary":true},{"width":2,"bonus":10,"chr":"\'","pixels":[0,1,255,0,2,177],"secondary":true},{"width":7,"bonus":40,"chr":"<","pixels":[0,5,204,1,5,255,2,4,238,2,6,238,3,4,170,3,6,170,4,3,221,4,7,221],"secondary":false},{"width":7,"bonus":45,"chr":">","pixels":[0,3,204,0,7,204,1,7,187,2,4,238,2,6,255,3,4,170,3,5,153,3,6,204,4,5,255],"secondary":false},{"width":5,"bonus":35,"chr":"\\\\","pixels":[1,1,153,1,2,255,1,3,204,2,5,255,2,6,204,3,8,255,3,9,204],"secondary":false},{"width":2,"bonus":5,"chr":".","pixels":[0,8,255],"secondary":true},{"width":3,"bonus":15,"chr":",","pixels":[0,9,205,1,7,205,1,8,255],"secondary":true},{"width":3,"bonus":50,"chr":"|","pixels":[0,1,221,0,2,221,0,3,221,0,4,221,0,5,221,0,6,221,0,7,221,0,8,221,0,9,221,0,10,204],"secondary":false}],"width":10,"spacewidth":3,"shadow":false,"height":12,"basey":8}');

/***/ },

/***/ "./src/fonts/aa_8px_mono_allcaps.fontmeta.json"
/*!*****************************************************!*\
  !*** ./src/fonts/aa_8px_mono_allcaps.fontmeta.json ***!
  \*****************************************************/
(module) {

"use strict";
module.exports = /*#__PURE__*/JSON.parse('{"chars":[{"width":3,"bonus":35,"chr":"!","pixels":[0,2,170,1,1,221,1,2,255,1,3,221,1,4,187,1,5,170,1,9,204],"secondary":false},{"width":6,"bonus":20,"chr":"\\"","pixels":[1,2,221,1,3,255,3,2,221,3,3,255],"secondary":true},{"width":8,"bonus":125,"chr":"#","pixels":[0,7,187,1,4,255,1,7,255,1,10,170,2,3,170,2,4,255,2,5,255,2,6,221,2,7,255,2,8,170,3,4,255,3,7,255,4,4,255,4,5,153,4,7,255,4,8,238,4,9,255,4,10,204,5,2,238,5,3,204,5,4,255,5,5,153,5,7,255,6,4,255,6,7,153],"secondary":false},{"width":7,"bonus":115,"chr":"$","pixels":[0,8,187,1,2,255,1,3,255,1,4,221,1,9,238,2,1,187,2,4,255,2,5,204,2,8,170,2,9,255,2,10,221,3,0,187,3,1,238,3,2,187,3,3,170,3,4,153,3,5,255,3,6,221,3,9,221,4,1,221,4,6,255,4,7,255,4,8,255],"secondary":false},{"width":12,"bonus":135,"chr":"%","pixels":[1,2,255,1,3,255,1,4,221,2,5,153,3,1,153,3,9,187,4,1,170,4,2,255,4,3,255,4,4,221,4,7,238,4,8,204,5,4,153,5,5,238,5,6,153,6,1,153,6,2,187,6,3,204,6,6,221,6,7,255,6,8,255,7,1,153,7,9,187,8,9,187,9,6,221,9,7,255,9,8,255],"secondary":false},{"width":11,"bonus":190,"chr":"&","pixels":[0,6,187,0,7,255,0,8,170,1,2,204,1,3,255,1,4,153,1,5,238,1,6,170,1,7,187,1,8,255,1,9,153,2,1,170,2,2,153,2,3,153,2,4,255,2,5,187,2,9,238,3,1,221,3,5,238,3,6,170,3,9,255,4,1,238,4,6,238,4,7,153,4,9,204,5,1,187,5,2,187,5,7,255,5,8,204,6,7,170,6,8,255,7,5,238,7,6,255,7,7,170,7,8,170,7,9,221,8,9,238,9,9,153],"secondary":false},{"width":4,"bonus":10,"chr":"\'","pixels":[1,2,204,1,3,255],"secondary":true},{"width":4,"bonus":50,"chr":"(","pixels":[0,3,170,0,4,238,0,5,255,0,6,221,0,7,153,1,1,153,1,2,221,1,3,153,1,7,170,1,8,238],"secondary":false},{"width":4,"bonus":40,"chr":")","pixels":[1,1,170,1,2,221,1,7,170,1,8,238,2,3,187,2,4,238,2,5,255,2,6,204],"secondary":false},{"width":5,"bonus":25,"chr":"*","pixels":[1,1,170,1,2,221,1,3,153,2,2,255,2,3,204],"secondary":false},{"width":8,"bonus":45,"chr":"+","pixels":[1,6,255,2,6,255,3,4,255,3,5,255,3,6,255,3,7,255,3,8,255,4,6,255,5,6,255],"secondary":false},{"width":3,"bonus":10,"chr":",","pixels":[1,8,187,1,9,221],"secondary":true},{"width":5,"bonus":20,"chr":"-","pixels":[0,7,204,1,7,255,2,7,238,3,7,187],"secondary":true},{"width":3,"bonus":5,"chr":".","pixels":[0,9,204],"secondary":true},{"width":7,"bonus":40,"chr":"/","pixels":[0,9,221,1,7,187,1,8,187,2,6,221,3,4,221,4,2,170,4,3,187,5,1,187],"secondary":false},{"width":8,"bonus":105,"chr":"0","pixels":[0,6,153,1,3,221,1,4,255,1,5,255,1,6,255,1,7,255,1,8,238,2,2,187,2,8,153,2,9,204,3,2,187,3,9,204,4,2,221,4,9,187,5,3,238,5,4,255,5,5,255,5,6,255,5,7,255,5,8,221,6,5,153],"secondary":false},{"width":6,"bonus":85,"chr":"1","pixels":[1,3,170,1,9,153,2,3,255,2,4,255,2,5,255,2,6,255,2,7,255,2,8,255,2,9,255,3,2,153,3,3,153,3,4,153,3,5,153,3,6,153,3,7,153,3,8,153,3,9,221],"secondary":false},{"width":8,"bonus":100,"chr":"2","pixels":[1,2,187,1,3,153,1,9,255,2,2,187,2,8,221,2,9,255,3,2,221,3,7,221,3,9,255,4,2,187,4,3,238,4,4,187,4,5,238,4,6,238,4,9,255,5,3,221,5,4,255,5,5,170,5,8,153,5,9,238],"secondary":false},{"width":7,"bonus":100,"chr":"3","pixels":[0,2,170,0,8,170,0,9,204,1,2,221,1,9,238,2,2,238,2,5,221,2,9,221,3,2,221,3,3,187,3,4,204,3,5,255,3,6,153,3,9,187,4,3,238,4,4,153,4,6,255,4,7,255,4,8,255,5,7,153],"secondary":false},{"width":8,"bonus":85,"chr":"4","pixels":[0,7,153,1,6,187,1,7,255,2,5,187,2,7,255,3,4,187,3,7,255,4,3,255,4,4,255,4,5,255,4,6,255,4,7,255,4,8,255,4,9,255,5,7,255,5,9,204,6,7,221],"secondary":false},{"width":7,"bonus":95,"chr":"5","pixels":[0,8,153,0,9,221,1,2,255,1,3,187,1,4,238,1,9,221,2,2,255,2,4,187,2,5,170,2,9,204,3,2,255,3,5,255,3,9,170,4,2,255,4,5,204,4,6,255,4,7,255,4,8,238,5,7,153],"secondary":false},{"width":8,"bonus":105,"chr":"6","pixels":[0,7,153,1,4,153,1,5,255,1,6,255,1,7,255,1,8,255,2,4,204,2,9,221,3,3,170,3,5,153,3,9,204,4,2,153,4,5,187,4,9,204,5,6,238,5,7,170,5,8,187,5,9,153,6,6,187,6,7,255,6,8,170],"secondary":false},{"width":7,"bonus":75,"chr":"7","pixels":[0,2,204,0,3,187,1,2,255,1,9,187,2,2,255,2,7,238,2,8,255,2,9,170,3,2,255,3,5,221,3,6,204,4,2,255,4,3,204,4,4,170,5,2,204],"secondary":false},{"width":8,"bonus":120,"chr":"8","pixels":[1,3,221,1,4,204,1,6,187,1,7,255,1,8,255,2,2,187,2,4,204,2,5,221,2,6,153,2,9,221,3,2,153,3,5,255,3,9,187,4,2,187,4,5,238,4,6,204,4,9,204,5,2,170,5,3,255,5,4,238,5,6,238,5,7,255,5,8,255,6,7,153],"secondary":false},{"width":8,"bonus":95,"chr":"9","pixels":[0,4,153,1,3,255,1,4,255,1,5,255,2,2,187,2,6,153,3,2,204,3,6,153,3,9,153,4,2,221,4,7,153,4,8,204,5,3,255,5,4,255,5,5,255,5,6,255,5,7,187,6,4,153,6,5,153],"secondary":false},{"width":3,"bonus":10,"chr":":","pixels":[0,3,204,0,7,204],"secondary":true},{"width":3,"bonus":20,"chr":";","pixels":[0,2,204,0,6,153,0,7,187,0,8,153],"secondary":true},{"width":7,"bonus":55,"chr":"<","pixels":[0,6,187,0,7,153,1,6,221,1,7,238,2,5,153,3,5,238,3,8,238,4,5,153,4,8,187,5,4,187,5,9,153],"secondary":false},{"width":7,"bonus":60,"chr":"=","pixels":[0,5,255,0,8,255,1,5,255,1,8,255,2,5,255,2,8,255,3,5,255,3,8,255,4,5,255,4,8,255,5,5,221,5,8,221],"secondary":false},{"width":7,"bonus":50,"chr":">","pixels":[0,4,204,0,9,170,1,5,170,1,8,187,2,5,238,2,8,221,3,7,153,4,6,238,4,7,238,5,6,153],"secondary":false},{"width":6,"bonus":65,"chr":"?","pixels":[0,2,153,0,3,187,1,2,221,1,7,221,2,2,238,2,6,238,2,10,204,3,2,204,3,3,221,3,4,204,3,5,255,4,3,238,4,4,221],"secondary":false},{"width":11,"bonus":180,"chr":"@","pixels":[0,4,187,0,5,255,0,6,255,0,7,238,1,3,170,1,8,204,2,5,187,2,6,238,2,7,187,2,9,204,3,4,204,3,5,153,3,6,153,3,7,204,3,9,204,4,3,153,4,6,153,4,9,187,5,0,153,5,3,221,5,4,170,5,5,238,5,6,255,5,7,187,5,9,170,6,3,221,6,4,153,6,7,238,7,1,153,7,7,170,8,1,170,8,2,153,8,6,170,9,3,187,9,4,221,9,5,170],"secondary":false},{"width":9,"bonus":110,"chr":"A","pixels":[1,9,238,2,6,153,2,7,255,2,8,170,2,9,170,3,4,187,3,5,238,3,7,221,4,2,187,4,3,255,4,4,238,4,7,221,5,4,221,5,5,255,5,6,238,5,7,238,6,6,187,6,7,255,6,8,255,6,9,187,7,8,170,7,9,255],"secondary":false},{"width":7,"bonus":150,"chr":"B","pixels":[1,2,255,1,3,255,1,4,255,1,5,255,1,6,255,1,7,255,1,8,255,1,9,255,2,2,238,2,3,153,2,4,153,2,5,238,2,6,153,2,7,153,2,8,153,2,9,255,3,2,221,3,5,221,3,9,204,4,2,187,4,3,255,4,4,255,4,5,170,4,6,255,4,7,170,4,8,187,4,9,187,5,6,153,5,7,255,5,8,204],"secondary":false},{"width":8,"bonus":120,"chr":"C","pixels":[0,4,170,0,5,238,0,6,238,0,7,170,1,3,238,1,4,255,1,5,221,1,6,238,1,7,255,1,8,238,2,2,153,2,3,153,2,8,221,2,9,153,3,2,221,3,9,221,4,2,221,4,9,221,5,2,221,5,9,221,6,2,187,6,3,187,6,8,153,6,9,170],"secondary":false},{"width":10,"bonus":165,"chr":"D","pixels":[1,2,255,1,3,255,1,4,255,1,5,255,1,6,255,1,7,255,1,8,255,1,9,255,2,2,238,2,3,153,2,4,153,2,5,153,2,6,153,2,7,153,2,8,170,2,9,255,3,2,221,3,9,221,4,2,238,4,9,221,5,2,221,5,9,204,6,2,153,6,3,238,6,8,187,7,3,221,7,4,255,7,5,255,7,6,255,7,7,255,7,8,170,8,5,187,8,6,170],"secondary":false},{"width":7,"bonus":110,"chr":"E","pixels":[1,2,255,1,3,255,1,4,255,1,5,255,1,6,255,1,7,255,1,8,255,1,9,255,2,2,238,2,3,153,2,4,153,2,5,238,2,6,153,2,7,153,2,8,170,2,9,239,3,2,214,3,5,221,3,9,212,4,2,212,4,5,226,4,9,238],"secondary":false},{"width":7,"bonus":100,"chr":"F","pixels":[1,2,255,1,3,255,1,4,255,1,5,255,1,6,255,1,7,255,1,8,255,1,9,255,2,2,238,2,3,153,2,4,153,2,5,238,2,6,153,2,7,153,2,8,153,2,9,221,3,2,221,3,5,221,4,2,238,4,5,238],"secondary":false},{"width":9,"bonus":135,"chr":"G","pixels":[0,4,170,0,5,238,0,6,255,0,7,187,1,3,238,1,4,238,1,5,187,1,6,204,1,7,255,1,8,238,2,2,153,2,8,221,2,9,153,3,2,221,3,9,221,4,2,221,4,9,238,5,2,238,5,9,221,6,2,204,6,6,255,6,7,255,6,8,255,6,9,204,7,6,204,7,7,153,7,8,153],"secondary":false},{"width":10,"bonus":175,"chr":"H","pixels":[1,2,255,1,3,255,1,4,255,1,5,255,1,6,255,1,7,255,1,8,255,1,9,255,2,2,204,2,3,153,2,4,153,2,5,238,2,6,153,2,7,153,2,8,153,2,9,221,3,5,221,4,5,221,5,5,221,6,2,204,6,3,153,6,4,153,6,5,238,6,6,153,6,7,153,6,8,153,6,9,221,7,2,255,7,3,255,7,4,255,7,5,255,7,6,255,7,7,255,7,8,255,7,9,255],"secondary":false},{"width":5,"bonus":80,"chr":"I","pixels":[1,2,255,1,3,255,1,4,255,1,5,255,1,6,255,1,7,255,1,8,255,1,9,255,2,2,204,2,3,153,2,4,153,2,5,153,2,6,153,2,7,153,2,8,153,2,9,221],"secondary":false},{"width":6,"bonus":90,"chr":"J","pixels":[2,2,255,2,3,255,2,4,255,2,5,255,2,6,255,2,7,255,2,8,255,2,9,255,2,10,255,2,11,187,3,2,204,3,3,153,3,4,153,3,5,153,3,6,153,3,7,153,3,8,153,3,9,153],"secondary":false},{"width":10,"bonus":140,"chr":"K","pixels":[1,2,255,1,3,255,1,4,255,1,5,255,1,6,255,1,7,255,1,8,255,1,9,255,2,2,204,2,3,153,2,4,153,2,5,238,2,6,187,2,7,153,2,8,153,2,9,204,3,5,238,3,6,238,4,6,170,4,7,255,5,2,238,5,3,153,5,7,170,5,8,255,6,2,204,6,8,170,6,9,238,7,9,204],"secondary":false},{"width":7,"bonus":95,"chr":"L","pixels":[1,2,255,1,3,255,1,4,255,1,5,255,1,6,255,1,7,255,1,8,255,1,9,255,2,2,204,2,3,153,2,4,153,2,5,153,2,6,153,2,7,153,2,8,170,2,9,255,3,9,221,4,9,221,5,9,204],"secondary":false},{"width":12,"bonus":150,"chr":"M","pixels":[1,6,170,1,7,221,1,8,255,1,9,255,2,2,170,2,3,255,2,4,255,2,5,221,3,4,204,3,5,255,3,6,238,4,6,204,4,7,255,4,8,221,5,7,187,5,8,255,6,6,221,7,4,238,7,5,204,8,2,187,8,3,255,8,4,255,8,5,255,8,6,255,8,7,238,8,8,204,8,9,187,9,7,170,9,8,204,9,9,255],"secondary":false},{"width":10,"bonus":130,"chr":"N","pixels":[1,2,204,1,3,255,1,4,255,1,5,255,1,6,255,1,7,255,1,8,255,1,9,255,2,3,221,2,4,238,3,4,221,3,5,238,4,5,238,4,6,238,5,6,238,5,7,238,6,7,238,6,8,238,7,2,255,7,3,255,7,4,255,7,5,255,7,6,255,7,7,255,7,8,255,7,9,204],"secondary":false},{"width":10,"bonus":155,"chr":"O","pixels":[0,4,170,0,5,238,0,6,238,0,7,170,1,3,238,1,4,238,1,5,187,1,6,204,1,7,255,1,8,238,2,2,170,2,8,204,2,9,170,3,2,221,3,9,238,4,2,221,4,9,221,5,2,238,5,9,204,6,2,153,6,3,238,6,8,170,7,3,238,7,4,255,7,5,255,7,6,255,7,7,255,7,8,187,8,4,153,8,5,221,8,6,204],"secondary":false},{"width":8,"bonus":130,"chr":"P","pixels":[1,1,255,1,2,255,1,3,255,1,4,255,1,5,255,1,6,255,1,7,255,1,8,255,1,9,255,2,1,238,2,2,153,2,3,153,2,4,153,2,5,170,2,6,153,2,7,153,2,8,153,2,9,221,3,1,204,4,1,238,4,5,187,5,1,153,5,2,255,5,3,255,5,4,255,6,3,153],"secondary":false},{"width":10,"bonus":180,"chr":"Q","pixels":[0,4,153,0,5,238,0,6,238,0,7,170,1,3,221,1,4,255,1,5,221,1,6,238,1,7,255,1,8,238,2,2,153,2,8,221,2,9,170,3,2,221,3,9,238,4,2,221,4,9,221,5,2,238,5,9,204,6,2,153,6,3,221,6,8,153,6,9,238,7,3,221,7,4,255,7,5,255,7,6,255,7,7,255,7,8,170,7,9,187,7,10,153,8,4,153,8,5,204,8,6,204,8,10,255,9,10,204],"secondary":false},{"width":7,"bonus":140,"chr":"R","pixels":[1,2,255,1,3,255,1,4,255,1,5,255,1,6,255,1,7,255,1,8,255,1,9,255,2,2,238,2,3,153,2,4,153,2,5,153,2,6,238,2,7,153,2,8,153,2,9,221,3,2,238,3,6,238,4,2,204,4,3,204,4,4,153,4,5,204,4,6,204,4,7,255,5,3,221,5,4,221,5,8,255,6,9,238],"secondary":false},{"width":6,"bonus":115,"chr":"S","pixels":[0,3,221,0,4,238,0,8,187,0,9,187,1,2,187,1,4,204,1,5,255,1,9,238,2,2,187,2,5,255,2,6,187,2,9,221,3,2,204,3,5,153,3,6,255,3,7,170,3,8,153,3,9,170,4,2,204,4,3,153,4,6,170,4,7,255,4,8,187],"secondary":false},{"width":9,"bonus":105,"chr":"T","pixels":[1,2,238,2,2,221,3,2,238,3,3,153,3,4,153,3,5,153,3,6,153,3,7,153,3,8,153,3,9,221,4,2,255,4,3,255,4,4,255,4,5,255,4,6,255,4,7,255,4,8,255,4,9,255,5,2,221,6,2,221,7,2,255],"secondary":false},{"width":10,"bonus":120,"chr":"U","pixels":[1,2,204,1,3,153,1,4,153,1,5,153,1,6,153,2,2,255,2,3,255,2,4,255,2,5,255,2,6,255,2,7,255,2,8,255,3,9,221,4,9,238,5,9,221,6,9,170,7,2,255,7,3,255,7,4,255,7,5,255,7,6,255,7,7,255,7,8,204,8,2,153],"secondary":false},{"width":10,"bonus":90,"chr":"V","pixels":[1,2,255,1,3,153,2,2,238,2,3,255,2,4,255,2,5,187,3,5,238,3,6,255,3,7,221,4,7,221,4,8,255,4,9,187,5,6,187,5,7,204,6,4,221,6,5,187,7,2,255,7,3,170],"secondary":false},{"width":13,"bonus":165,"chr":"W","pixels":[1,2,255,1,3,221,2,2,204,2,3,221,2,4,255,2,5,255,2,6,221,3,6,187,3,7,255,3,8,255,3,9,187,4,6,153,4,7,221,5,4,221,5,5,187,6,2,187,6,3,255,6,4,255,6,5,153,7,4,170,7,5,255,7,6,255,7,7,187,8,7,255,8,8,255,8,9,187,9,5,153,9,6,221,9,7,170,10,2,221,10,3,238,10,4,187,11,2,187],"secondary":false},{"width":9,"bonus":115,"chr":"X","pixels":[1,2,221,1,9,238,2,2,255,2,3,255,2,7,153,2,8,221,2,9,153,3,3,153,3,4,255,3,5,221,3,6,204,4,5,255,4,6,255,4,7,170,5,3,187,5,4,170,5,7,255,5,8,255,5,9,153,6,2,255,6,8,204,6,9,255,7,9,170],"secondary":false},{"width":8,"bonus":95,"chr":"Y","pixels":[0,2,187,1,2,255,1,3,221,2,3,221,2,4,255,2,5,153,3,5,238,3,6,255,3,7,255,3,8,255,3,9,255,4,5,204,4,6,170,4,7,153,4,8,153,4,9,204,5,3,187,5,4,187,6,2,238],"secondary":false},{"width":8,"bonus":105,"chr":"Z","pixels":[0,9,204,1,2,238,1,7,153,1,8,255,1,9,255,2,2,221,2,6,221,2,7,255,2,9,221,3,2,221,3,4,153,3,5,255,3,6,221,3,9,221,4,2,238,4,3,221,4,4,255,4,9,221,5,2,255,5,3,204,5,9,255],"secondary":false},{"width":4,"bonus":65,"chr":"[","pixels":[0,0,255,0,1,255,0,2,255,0,3,255,0,4,255,0,5,255,0,6,255,0,7,255,0,8,255,0,9,255,0,10,187,1,0,187,1,10,170],"secondary":false},{"width":8,"bonus":40,"chr":"\\\\","pixels":[1,1,170,1,2,187,2,3,221,3,5,221,4,6,187,4,7,187,5,8,221,6,9,153],"secondary":false},{"width":5,"bonus":65,"chr":"]","pixels":[1,0,153,1,10,153,2,0,255,2,1,255,2,2,255,2,3,255,2,4,255,2,5,255,2,6,255,2,7,255,2,8,255,2,9,255,2,10,187],"secondary":false},{"width":7,"bonus":40,"chr":"^","pixels":[0,5,204,1,3,238,1,4,170,2,1,238,3,1,221,3,2,204,4,3,187,4,4,238],"secondary":false},{"width":7,"bonus":30,"chr":"_","pixels":[0,10,221,1,10,221,2,10,221,3,10,221,4,10,221,5,10,221],"secondary":false},{"width":9,"bonus":110,"chr":"a","pixels":[1,9,238,2,6,153,2,7,255,2,8,170,2,9,170,3,4,187,3,5,238,3,7,221,4,2,187,4,3,255,4,4,238,4,7,221,5,4,221,5,5,255,5,6,238,5,7,238,6,6,187,6,7,255,6,8,255,6,9,187,7,8,170,7,9,255],"secondary":false},{"width":7,"bonus":150,"chr":"b","pixels":[1,2,255,1,3,255,1,4,255,1,5,255,1,6,255,1,7,255,1,8,255,1,9,255,2,2,238,2,3,153,2,4,153,2,5,238,2,6,153,2,7,153,2,8,153,2,9,255,3,2,221,3,5,221,3,9,204,4,2,187,4,3,255,4,4,255,4,5,170,4,6,255,4,7,170,4,8,187,4,9,187,5,6,153,5,7,255,5,8,204],"secondary":false},{"width":8,"bonus":120,"chr":"c","pixels":[0,4,170,0,5,238,0,6,238,0,7,170,1,3,238,1,4,255,1,5,221,1,6,238,1,7,255,1,8,238,2,2,153,2,3,153,2,8,221,2,9,153,3,2,221,3,9,221,4,2,221,4,9,221,5,2,221,5,9,221,6,2,187,6,3,187,6,8,153,6,9,170],"secondary":false},{"width":10,"bonus":165,"chr":"d","pixels":[1,2,255,1,3,255,1,4,255,1,5,255,1,6,255,1,7,255,1,8,255,1,9,255,2,2,238,2,3,153,2,4,153,2,5,153,2,6,153,2,7,153,2,8,170,2,9,255,3,2,221,3,9,221,4,2,238,4,9,221,5,2,221,5,9,204,6,2,153,6,3,238,6,8,187,7,3,221,7,4,255,7,5,255,7,6,255,7,7,255,7,8,170,8,5,187,8,6,170],"secondary":false},{"width":7,"bonus":110,"chr":"e","pixels":[1,2,255,1,3,255,1,4,255,1,5,255,1,6,255,1,7,255,1,8,255,1,9,255,2,2,238,2,3,153,2,4,153,2,5,238,2,6,153,2,7,153,2,8,170,2,9,255,3,2,221,3,5,221,3,9,221,4,2,238,4,5,238,4,9,238],"secondary":false},{"width":7,"bonus":100,"chr":"f","pixels":[1,2,255,1,3,255,1,4,255,1,5,255,1,6,255,1,7,255,1,8,255,1,9,255,2,2,238,2,3,153,2,4,153,2,5,238,2,6,153,2,7,153,2,8,153,2,9,221,3,2,221,3,5,221,4,2,238,4,5,238],"secondary":false},{"width":10,"bonus":135,"chr":"g","pixels":[0,4,170,0,5,238,0,6,255,0,7,187,1,3,238,1,4,238,1,5,187,1,6,204,1,7,255,1,8,238,2,2,153,2,8,221,2,9,153,3,2,221,3,9,221,4,2,221,4,9,238,5,2,238,5,9,221,6,2,204,6,6,255,6,7,255,6,8,255,6,9,204,7,6,204,7,7,153,7,8,153],"secondary":false},{"width":10,"bonus":175,"chr":"h","pixels":[1,2,255,1,3,255,1,4,255,1,5,255,1,6,255,1,7,255,1,8,255,1,9,255,2,2,204,2,3,153,2,4,153,2,5,238,2,6,153,2,7,153,2,8,153,2,9,221,3,5,221,4,5,221,5,5,221,6,2,204,6,3,153,6,4,153,6,5,238,6,6,153,6,7,153,6,8,153,6,9,221,7,2,255,7,3,255,7,4,255,7,5,255,7,6,255,7,7,255,7,8,255,7,9,255],"secondary":false},{"width":5,"bonus":80,"chr":"i","pixels":[1,2,255,1,3,255,1,4,255,1,5,255,1,6,255,1,7,255,1,8,255,1,9,255,2,2,204,2,3,153,2,4,153,2,5,153,2,6,153,2,7,153,2,8,153,2,9,221],"secondary":false},{"width":5,"bonus":90,"chr":"j","pixels":[2,2,255,2,3,255,2,4,255,2,5,255,2,6,255,2,7,255,2,8,255,2,9,255,2,10,255,2,11,187,3,2,204,3,3,153,3,4,153,3,5,153,3,6,153,3,7,153,3,8,153,3,9,153],"secondary":false},{"width":9,"bonus":140,"chr":"k","pixels":[1,2,255,1,3,255,1,4,255,1,5,255,1,6,255,1,7,255,1,8,255,1,9,255,2,2,204,2,3,153,2,4,153,2,5,238,2,6,187,2,7,153,2,8,153,2,9,204,3,5,238,3,6,238,4,6,170,4,7,255,5,2,238,5,3,153,5,7,170,5,8,255,6,2,204,6,8,170,6,9,238,7,9,204],"secondary":false},{"width":7,"bonus":95,"chr":"l","pixels":[1,2,255,1,3,255,1,4,255,1,5,255,1,6,255,1,7,255,1,8,255,1,9,255,2,2,204,2,3,153,2,4,153,2,5,153,2,6,153,2,7,153,2,8,170,2,9,255,3,9,221,4,9,221,5,9,204],"secondary":false},{"width":12,"bonus":150,"chr":"m","pixels":[1,6,170,1,7,221,1,8,255,1,9,255,2,2,170,2,3,255,2,4,255,2,5,221,3,4,204,3,5,255,3,6,238,4,6,204,4,7,255,4,8,221,5,7,187,5,8,255,6,6,221,7,4,238,7,5,204,8,2,187,8,3,255,8,4,255,8,5,255,8,6,255,8,7,238,8,8,204,8,9,187,9,7,170,9,8,204,9,9,255],"secondary":false},{"width":10,"bonus":130,"chr":"n","pixels":[1,2,204,1,3,255,1,4,255,1,5,255,1,6,255,1,7,255,1,8,255,1,9,255,2,3,221,2,4,238,3,4,221,3,5,238,4,5,238,4,6,238,5,6,238,5,7,238,6,7,238,6,8,238,7,2,255,7,3,255,7,4,255,7,5,255,7,6,255,7,7,255,7,8,255,7,9,204],"secondary":false},{"width":10,"bonus":155,"chr":"o","pixels":[0,4,170,0,5,238,0,6,238,0,7,170,1,3,238,1,4,238,1,5,187,1,6,204,1,7,255,1,8,238,2,2,170,2,8,204,2,9,170,3,2,221,3,9,238,4,2,221,4,9,221,5,2,238,5,9,204,6,2,153,6,3,238,6,8,170,7,3,238,7,4,255,7,5,255,7,6,255,7,7,255,7,8,187,8,4,153,8,5,221,8,6,204],"secondary":false},{"width":7,"bonus":115,"chr":"p","pixels":[1,2,255,1,3,255,1,4,255,1,5,255,1,6,255,1,7,255,1,8,255,1,9,255,2,2,238,2,3,153,2,4,153,2,5,153,2,6,170,2,7,153,2,8,153,2,9,221,3,2,221,4,2,221,4,3,204,4,4,153,4,5,221,5,3,221,5,4,221],"secondary":false},{"width":10,"bonus":180,"chr":"q","pixels":[0,4,153,0,5,238,0,6,238,0,7,170,1,3,221,1,4,255,1,5,221,1,6,238,1,7,255,1,8,238,2,2,153,2,8,221,2,9,170,3,2,221,3,9,238,4,2,221,4,9,221,5,2,238,5,9,204,6,2,153,6,3,221,6,8,153,6,9,238,7,3,221,7,4,255,7,5,255,7,6,255,7,7,255,7,8,170,7,9,187,7,10,153,8,4,153,8,5,204,8,6,204,8,10,255,9,10,204],"secondary":false},{"width":9,"bonus":145,"chr":"r","pixels":[1,2,255,1,3,255,1,4,255,1,5,255,1,6,255,1,7,255,1,8,255,1,9,255,2,2,238,2,3,153,2,4,153,2,5,153,2,6,238,2,7,153,2,8,153,2,9,221,3,2,238,3,6,238,4,2,204,4,3,204,4,4,153,4,5,204,4,6,204,4,7,255,5,3,221,5,4,221,5,8,255,6,9,238,7,9,153],"secondary":false},{"width":6,"bonus":115,"chr":"s","pixels":[0,3,221,0,4,238,0,8,187,0,9,187,1,2,187,1,4,204,1,5,255,1,9,238,2,2,187,2,5,255,2,6,187,2,9,221,3,2,204,3,5,153,3,6,255,3,7,170,3,8,153,3,9,170,4,2,204,4,3,153,4,6,170,4,7,255,4,8,187],"secondary":false},{"width":9,"bonus":105,"chr":"t","pixels":[1,2,238,2,2,221,3,2,238,3,3,153,3,4,153,3,5,153,3,6,153,3,7,153,3,8,153,3,9,221,4,2,255,4,3,255,4,4,255,4,5,255,4,6,255,4,7,255,4,8,255,4,9,255,5,2,221,6,2,221,7,2,255],"secondary":false},{"width":10,"bonus":120,"chr":"u","pixels":[1,2,204,1,3,153,1,4,153,1,5,153,1,6,153,2,2,255,2,3,255,2,4,255,2,5,255,2,6,255,2,7,255,2,8,255,3,9,221,4,9,238,5,9,221,6,9,170,7,2,255,7,3,255,7,4,255,7,5,255,7,6,255,7,7,255,7,8,204,8,2,153],"secondary":false},{"width":10,"bonus":90,"chr":"v","pixels":[1,2,255,1,3,153,2,2,238,2,3,255,2,4,255,2,5,187,3,5,238,3,6,255,3,7,221,4,7,221,4,8,255,4,9,187,5,6,187,5,7,204,6,4,221,6,5,187,7,2,255,7,3,170],"secondary":false},{"width":13,"bonus":165,"chr":"w","pixels":[1,2,255,1,3,221,2,2,204,2,3,221,2,4,255,2,5,255,2,6,221,3,6,187,3,7,255,3,8,255,3,9,187,4,6,153,4,7,221,5,4,221,5,5,187,6,2,187,6,3,255,6,4,255,6,5,153,7,4,170,7,5,255,7,6,255,7,7,187,8,7,255,8,8,255,8,9,187,9,5,153,9,6,221,9,7,170,10,2,221,10,3,238,10,4,187,11,2,187],"secondary":false},{"width":9,"bonus":115,"chr":"x","pixels":[1,2,221,1,9,238,2,2,255,2,3,255,2,7,153,2,8,221,2,9,153,3,3,153,3,4,255,3,5,221,3,6,204,4,5,255,4,6,255,4,7,170,5,3,187,5,4,170,5,7,255,5,8,255,5,9,153,6,2,255,6,8,204,6,9,255,7,9,170],"secondary":false},{"width":8,"bonus":95,"chr":"y","pixels":[0,2,187,1,2,255,1,3,221,2,3,221,2,4,255,2,5,153,3,5,238,3,6,255,3,7,255,3,8,255,3,9,255,4,5,204,4,6,170,4,7,153,4,8,153,4,9,204,5,3,187,5,4,187,6,2,238],"secondary":false},{"width":8,"bonus":105,"chr":"z","pixels":[0,9,204,1,2,238,1,7,153,1,8,255,1,9,255,2,2,221,2,6,221,2,7,255,2,9,221,3,2,221,3,4,153,3,5,255,3,6,221,3,9,221,4,2,238,4,3,221,4,4,255,4,9,221,5,2,255,5,3,204,5,9,255],"secondary":false},{"width":4,"bonus":45,"chr":"{","pixels":[1,1,255,1,2,255,1,3,255,1,5,187,1,6,255,1,7,255,1,8,255,1,9,221,2,0,153],"secondary":false},{"width":2,"bonus":60,"chr":"|","pixels":[0,0,255,0,1,255,0,2,255,0,3,255,0,4,255,0,5,255,0,6,255,0,7,255,0,8,255,0,9,255,0,10,255,0,11,255],"secondary":true},{"width":4,"bonus":45,"chr":"}","pixels":[0,0,153,1,1,255,1,2,255,1,3,255,1,5,187,1,6,255,1,7,255,1,8,255,1,9,221],"secondary":false},{"width":7,"bonus":30,"chr":"~","pixels":[0,5,221,1,4,255,2,4,187,3,5,187,4,5,255,5,4,204],"secondary":false}],"width":13,"spacewidth":3,"shadow":false,"height":12,"basey":9}');

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module is referenced by other modules so it can't be inlined
/******/ 	var __webpack_exports__ = __webpack_require__("./src/dialog/index.ts");
/******/ 	
/******/ 	return __webpack_exports__;
/******/ })()
;
});