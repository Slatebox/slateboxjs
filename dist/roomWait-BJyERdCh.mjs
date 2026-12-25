const u=5e3;function d(t){const{provider:n,doc:e}=t;if(!n||!e)return;let o=!1,a=!1,s=!1;const i=()=>t.provider===n&&!t.synced,c=()=>{a||!i()||!t.canWriteRoom()||(a=!0,e.getMap("here").set(String(e.clientID),1))},f=()=>{s||!i()||(s=!0,setTimeout(c),setTimeout(()=>{s=!1,!o&&i()&&t.roomSynced(!0)},5e3))};n.on("status",({status:r})=>{o=r!=="connected"}),e.on("afterTransaction",({local:r})=>r||f()),e.store.clients.size>+e.store.clients.has(e.clientID)&&f(),setTimeout(c,5e3)}
export {u as WAIT_MS,d as awaitRoom};
//# sourceMappingURL=roomWait-BJyERdCh.mjs.map
