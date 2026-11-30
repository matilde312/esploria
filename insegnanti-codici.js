'use strict';
// Interfaccia riservata all'amministratrice. Anche il server controlla i permessi.
async function loadTeacherCodes(access) {
  if (teacherAccess.ruolo !== 'admin') return null;
  try { return {rows:await request('/rest/v1/rpc/esploria_codici_docente',{},access)}; }
  catch (_) { return {rows:[],unavailable:true}; }
}
function appendTeacherCode(li,profile,data) {
  if (teacherAccess.ruolo !== 'admin' || !data) return;
  const saved=data.rows.find(r=>r.profilo_id===profile.id);
  const details=document.createElement('details');details.className='profileManagement';
  const summary=document.createElement('summary');summary.textContent='Codice di accesso · solo per te';details.append(summary);
  const body=document.createElement('div');body.className='profileActions';
  const value=document.createElement(saved?'code':'p');
  value.textContent=saved?saved.codice:(data.unavailable?'Esegui prima l’aggiornamento SQL dei codici.':'Codice non ancora registrato. Puoi inserirlo se il bambino lo ricorda oppure assegnarne uno nuovo.');
  if(saved){value.style.cssText='font-size:22px;letter-spacing:1px;user-select:all;overflow-wrap:anywhere;padding:10px;background:#eef3f6;border-radius:8px;';}
  details.append(value);
  for(const [action,label] of [['registra','Registra il codice esistente'],['cambia','Cambia codice']]){
    const button=document.createElement('button');button.type='button';button.className='secondary';button.textContent=label;
    button.disabled=!!data.unavailable;
    button.addEventListener('click',()=>openTeacherCode(profile,action));body.append(button);
  }
  details.append(body);li.append(details);
}
let teacherCodeTarget=null,teacherCodeAction=null,teacherCodeBusy=false;
const teacherCodeDialog=document.createElement('dialog');teacherCodeDialog.id='teacherCodeDialog';teacherCodeDialog.setAttribute('aria-labelledby','teacherCodeTitle');
teacherCodeDialog.innerHTML=`<form id="teacherCodeForm">
<h2 id="teacherCodeTitle"></h2><p id="teacherCodeChild"></p><p id="teacherCodeHelp"></p>
<label for="teacherCodeInput">Codice</label><input id="teacherCodeInput" maxlength="80" autocomplete="off" autocapitalize="characters" spellcheck="false" required aria-describedby="teacherCodeHelp">
<div id="teacherCodeConfirmRow"><label><input id="teacherCodeConfirm" type="checkbox"> Ho verificato il bambino e voglio sostituire il suo codice.</label></div>
<p id="teacherCodeMessage" role="status" aria-live="polite"></p>
<div class="profileActions"><button type="submit" id="teacherCodeSave">Salva</button><button type="button" class="secondary" id="teacherCodeCancel">Annulla</button></div></form>`;
document.body.append(teacherCodeDialog);
function closeTeacherCode(force=false){if(teacherCodeBusy&&!force)return;teacherCodeDialog.close();el('teacherCodeInput').value='';el('teacherCodeMessage').textContent='';teacherCodeTarget=null;teacherCodeAction=null;}
function openTeacherCode(profile,action){
 if(!token||teacherAccess.ruolo!=='admin'||teacherCodeBusy)return;
 teacherCodeTarget=profile;teacherCodeAction=action;
 el('teacherCodeTitle').textContent=action==='registra'?'Registra il codice esistente':'Cambia codice';
 el('teacherCodeChild').textContent=profile.nome_riservato||profile.nome_personaggio||'Profilo '+profile.id.slice(0,8);
 el('teacherCodeHelp').textContent=action==='registra'?'Inserisci il codice che il bambino ricorda. Verificheremo che appartenga a questo profilo, senza cambiarlo.':'Scegli da 10 a 32 lettere e numeri, con almeno una lettera e un numero. Il vecchio codice smetterà di funzionare. Progressi, statistiche e distintivi restano sullo stesso profilo; sarà necessario accedere con il nuovo codice.';
 el('teacherCodeConfirmRow').hidden=action!=='cambia';el('teacherCodeConfirm').checked=false;
 el('teacherCodeInput').value='';el('teacherCodeMessage').textContent='';teacherCodeDialog.showModal();el('teacherCodeInput').focus();
}
el('teacherCodeCancel').addEventListener('click',()=>closeTeacherCode());
teacherCodeDialog.addEventListener('cancel',e=>{if(teacherCodeBusy)e.preventDefault();else closeTeacherCode();});
el('teacherCodeForm').addEventListener('submit',async e=>{
 e.preventDefault();if(!token||teacherAccess.ruolo!=='admin'||!teacherCodeTarget||teacherCodeBusy)return;
 const action=teacherCodeAction,profile=teacherCodeTarget,access=token;
 const code=el('teacherCodeInput').value.toUpperCase().replace(/[\s-]/g,'');
 if(!/^[A-Z0-9]{10,32}$/.test(code)||!/[A-Z]/.test(code)||!/[0-9]/.test(code)){el('teacherCodeMessage').textContent='Usa da 10 a 32 lettere e numeri, con almeno una lettera e un numero.';return;}
 if(action==='cambia'&&!el('teacherCodeConfirm').checked){el('teacherCodeMessage').textContent='Conferma di voler sostituire il codice di questo bambino.';return;}
 teacherCodeBusy=true;el('teacherCodeSave').disabled=true;el('teacherCodeCancel').disabled=true;el('teacherCodeInput').disabled=true;el('teacherCodeMessage').textContent='Salvo…';
 try{
  await request('/rest/v1/rpc/esploria_codice_docente_salva',{p_profilo_id:profile.id,p_codice:code,p_azione:action},access);
  if(access!==token)return;
  closeTeacherCode(true);await loadProfiles();
  if(access===token)tell(action==='registra'?'Codice verificato e conservato.':'Nuovo codice salvato. Statistiche, progressi e distintivi sono conservati.');
 }catch(error){if(access===token)el('teacherCodeMessage').textContent=error.message;}
 finally{teacherCodeBusy=false;el('teacherCodeSave').disabled=false;el('teacherCodeCancel').disabled=false;el('teacherCodeInput').disabled=false;}
});
