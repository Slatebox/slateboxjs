"use strict";function N(e,u=NaN){const r=(n,s)=>{const t=Number(n??s??NaN);return Number.isFinite(t)?t:u};return{x:r(e?.x,e?.xPos),y:r(e?.y,e?.yPos)}}exports.notePos=N;
