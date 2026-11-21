/* Primo episodio. I nove successivi non sono ancora giocabili. */
const EsploriaRegni=(()=>{'use strict';const level='sentiero_gelato';
const bank=[];for(let i=0;i<30;i++){const unit=2+i%3,count=3+Math.floor(i/3)%8,rows=2+i%5,cols=4+Math.floor(i/5)%6,w=5+i%6,h=2+Math.floor(i/6)%5;
 for(const q of [{id:'ponte-'+i,kind:'ponte',unit,count,span:unit*count},{id:'scudo-'+i,kind:'schieramento',rows,cols},{id:'campo-'+i,kind:'perimetro',w,h}])bank.push({...q,attempts:0,errors:0,hinted:false,solved:false,firstCorrect:null,firstSupport:null});}
const answer=q=>q.kind==='ponte'?q.count:q.kind==='schieramento'?q.rows*q.cols:2*(q.w+q.h);
const support=q=>q.hinted?'regni_indizio':q.kind==='ponte'?'regni_costruzione':'regni_figura';
function create(id,random=Math.random){return{version:1,id,level,position:0,escaped:false,questions:['ponte','schieramento','perimetro'].map(kind=>({...bank.filter(q=>q.kind===kind)[Math.floor(random()*30)]}))};}
function apply(run,action,index,data={}){if(run.escaped)throw Error('PARTITA_TERMINATA');if(action==='esci'){if(run.position!==3)throw Error('PROVE_DA_COMPLETARE');run.escaped=true;return;}if(index!==run.position||index<0||index>2)throw Error('TAPPA_CAMBIATA');const q=run.questions[index];if(action==='aiuto'){q.hinted=true;return;}if(action!=='scegli')throw Error('AZIONE_NON_VALIDA');if(!Number.isInteger(data.answer)||data.answer<0||data.answer>400)throw Error('RISPOSTA_NON_VALIDA');const ok=data.answer===answer(q);if(q.attempts===0){q.firstCorrect=ok;q.firstSupport=support(q);}q.attempts++;q.errors+=ok?0:1;q.solved=ok;q.lastAnswer=data.answer;if(ok)run.position++;}
const checkpoints=[100,1150,1770,2780],gates=[740,1640,2560],triggers=[690,1580,2500],ground=430,width=3380;
function floorAt(x,solved){if(x<0||x>width)return null;if(x>=790&&x<=1100)return solved>=1?ground:null;if(x>1900&&x<1990)return null;return ground;}
function physics(p,input,dt,solved){dt=Math.min(.025,Math.max(0,dt));const wasGround=p.grounded;p.vx=(input.right?1:0)-(input.left?1:0);p.vx*=245;if(input.jump&&wasGround){p.vy=-620;p.grounded=false;}p.vy+=1250*dt;p.x=Math.max(24,Math.min(width-30,p.x+p.vx*dt));if(solved<3)p.x=Math.min(p.x,gates[solved]-24);const oldY=p.y;p.y+=p.vy*dt;const floor=floorAt(p.x,solved);p.grounded=false;if(floor!==null&&p.vy>=0&&oldY<=floor&&p.y>=floor){p.y=floor;p.vy=0;p.grounded=true;}return p;}
const badges=n=>[{n:1,key:'regni-1',icon:'❄',it:'ROMPIGHIACCIO'},{n:5,key:'regni-5',icon:'🛡',it:'CUSTODE DEL SENTIERO'},{n:10,key:'regni-10',icon:'✦',it:'ALLEATO DI ROBERT E TURCHINO'}].filter(b=>n>=b.n);
return{level,bank,answer,support,create,apply,checkpoints,gates,triggers,ground,width,floorAt,physics,badges};})();
if(typeof module!=='undefined')module.exports=EsploriaRegni;
