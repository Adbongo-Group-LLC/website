'use strict';
// The pinned Ruffle Wasm assets are distributed in losslessly gzip-compressed
// form. Restore them in the browser before passing to the unmodified runtime.
// Only these two same-origin, exact URLs are intercepted.
const rawFetch=window.fetch.bind(window);
const allowedWasm=new Set([
 new URL('./vendor/ruffle_web_bg.QDRSAAAZ.wasm',location.href).href,
 new URL('./vendor/ruffle_web-wasm_mvp_bg.UMWKJ7EM.wasm',location.href).href
]);
window.fetch=async function(input,init){
 const url=new URL(input instanceof Request ? input.url : input,location.href).href;
 if(!allowedWasm.has(url))return rawFetch(input,init);
 if(typeof DecompressionStream!=='function')throw Error('This browser cannot decompress the archived emulator');
 const compressed=await rawFetch(url+'.pack',init);
 if(!compressed.ok || !compressed.body)throw Error('Unable to load archived emulator');
 // The .pack extension is served as a static file; do not set Content-Encoding
 // on the returned response because this stream is already decompressed.
 return new Response(compressed.body.pipeThrough(new DecompressionStream('gzip')),{status:200,headers:{'Content-Type':'application/wasm'}});
};
