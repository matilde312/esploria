/* Regole condivise dal gioco e dal collaudo. Ogni divisore compare una volta. */
const EsploriaScriviMultipli=(()=>{'use strict';
const levels={scintille:{name:'SCINTILLE',divisors:[2,3,5,10],max:199},ingranaggi:{name:'LUCCIOLE',divisors:[4,6,9],max:999},cristalli:{name:'CRISTALLI',divisors:[8,12,15,25],max:1999}};
const rules={2:'UN NUMERO È MULTIPLO DI 2 SE FINISCE CON 0, 2, 4, 6 O 8.',3:'SOMMA LE CIFRE: SE LA SOMMA È MULTIPLA DI 3, LO È ANCHE IL NUMERO.',5:'I MULTIPLI DI 5 FINISCONO CON 0 O 5.',10:'I MULTIPLI DI 10 FINISCONO CON 0.',4:'GUARDA LE ULTIME DUE CIFRE: DEVONO FORMARE UN MULTIPLO DI 4.',6:'IL NUMERO DEVE ESSERE MULTIPLO SIA DI 2 SIA DI 3.',9:'SOMMA LE CIFRE: LA SOMMA DEVE ESSERE MULTIPLA DI 9.',8:'GUARDA LE ULTIME TRE CIFRE: DEVONO FORMARE UN MULTIPLO DI 8.',12:'IL NUMERO DEVE ESSERE MULTIPLO SIA DI 3 SIA DI 4.',15:'IL NUMERO DEVE ESSERE MULTIPLO SIA DI 3 SIA DI 5.',25:'LE ULTIME DUE CIFRE DEVONO ESSERE 00, 25, 50 O 75.'};
const seconds=60,gap=3;
function create(level,random=Math.random){const l=levels[level];if(!l)throw Error('LIVELLO_NON_VALIDO');const targets=[...l.divisors];for(let i=targets.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[targets[i],targets[j]]=[targets[j],targets[i]];}return{level,board_version:3,targets,seconds,gap};}
const badges=n=>[{n:1,key:'scrivimultipli-1',icon:'✦',it:'SEMINATORE DI MULTIPLI'},{n:5,key:'scrivimultipli-5',icon:'⚙',it:'CUSTODE DELLE SEQUENZE'},{n:10,key:'scrivimultipli-10',icon:'💎',it:'MAESTRO DEI MULTIPLI'}].filter(b=>n>=b.n);
return{levels,rules,seconds,gap,create,badges};})();
if(typeof module!=='undefined')module.exports=EsploriaScriviMultipli;
