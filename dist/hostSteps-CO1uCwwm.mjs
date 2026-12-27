async function p(a,s,n){const t=s[2];let e;try{e=await t[n.action]()}catch(r){console.warn("UNDO: not carried out",r),e={ok:!1}}const o=e===void 0||e===!0||typeof e=="object"&&e?.ok!==!1&&e!==null,l=e?.message,i=n.action==="undo";return o?a.refused.delete(t):e?.keep?a.keepStep(s,n.action):d(t,a.lists(i?"redo":"undo"),i),{...n,done:o||n.done,message:typeof l=="string"?l:o||n.skipped?n.message:null}}function d(a,s,n){const t=s[2].lastIndexOf(a);t<(n?0:1)||t!==s[0].length-1||s.forEach(e=>e.pop())}
export {p as askHost};
//# sourceMappingURL=hostSteps-CO1uCwwm.mjs.map
