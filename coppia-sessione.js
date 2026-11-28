/* Contesto cooperativo interno: il profilo si apre dall'icona già presente sulla mappa. */
(()=>{'use strict';let pair,code;try{code=sessionStorage.getItem('esploria-accesso-codice-v1');pair=JSON.parse(sessionStorage.getItem('esploria-coppia-v1')||'null');}catch(_){return;}if(new URLSearchParams(location.search).get('modalita')==='ospite'||!pair||pair.codice!==code)return;
if(location.pathname.endsWith('/profilo.html'))location.replace('coppia.html?riepilogo=1');
})();
