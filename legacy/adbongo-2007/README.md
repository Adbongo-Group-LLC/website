# AdBongo 2007 Flash archive

The recovered source footer reads “AdBoNGo © 2007”. The private original was a 370,623-byte SWF v7; this public-review derivative removes all embedded sound definitions, button sounds, stream headers/blocks and playback tags while leaving the visual timelines and other content intact. It contains no added music. The original is not included in the repository. External SWF networking, URL launches and script access are disabled, and the viewer is served under a restrictive same-origin CSP.

Ruffle 0.8.0 is the pinned unmodified self-hosted npm distribution (@ruffle-rs/ruffle@0.8.0). The two original Wasm binary files are gzip-compressed as .pack files solely for transfer and hosting efficiency; wasm-loader.js reconstructs bytes in-browser using the standard DecompressionStream API and supplies the correct Wasm response MIME. The runtime's Apache and MIT licenses are included.

Runtime hashes (SHA-256):
- JS: 3abfdeee9373e3ad654973d31cbb255d75dfdcbf44124d5d9882f026d99bc8b7
- Standard Wasm (uncompressed): ab23c8d226603425f4f4b620aa035c64df46dba9e8149e7e33ef54e0a25547cb
- MVP Wasm (uncompressed): 070f9859d2ebe421388cc437ccf950fe98c344850ba91faf340730a00e14df44
- Standard package: a394fe97db9961a8ea46ffad5f65edc32ced4771820e808a35da9e862c98d094
- MVP package: ea7d9f2d899cd400c416d3fd55d1d34f927b090838455ab304acc5f8323100f9
- Silent SWF: 637bb98926e543e850dcace3d801b2cf3d8819f44e232c133871749cf70dab36

No new server, subscription, legacy plugin or container runtime is required. Serve this folder from the existing static site using HTTPS. Current WebAssembly-capable browsers with DecompressionStream support are required; unavailable capabilities fail gracefully. The links to archived webpages are external navigational references, not mirrored or loaded automatically.
