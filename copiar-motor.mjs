// Prepara a copia do motor que corre no servidor: as táboas de números van á parte (taboas.js) e o código, comprimido.
import{readFileSync as le,writeFileSync as pon,existsSync}from'fs';import{execFileSync}from'child_process';
const D='supabase/functions/foi/',tab=[];
// corta «NOME=literal» contando chaves ou corchetes
const corta=(s,nome,exp)=>{const m=s.match(new RegExp('(?<![\\w.])'+nome+'=(?=[{\\[])'));if(!m)throw Error('sen '+nome);let i=m.index+m[0].length,d=0,q=i;do{const c=s[q++];if('{['.includes(c))d++;if('}]'.includes(c))d--}while(d);if(!tab.some(t=>t[0]===exp))tab.push([exp,s.slice(i,q)]);return s.slice(0,i)+'TB.'+exp+s.slice(q)};
let m=le('motor.js','utf8').split('\n').filter(l=>!l.startsWith('if(typeof module')).join('\n'),o=le('outros.js','utf8').replace(/\(typeof MOTOR!==.undefined.\?MOTOR:require\(.\.\/motor\.js.\)\)/,'(MOTOR)');
for(const[n,e]of[['COD','COD'],['EQ','EQ'],['NOMES','NOMES']])m=corta(m,n,e);
for(const[n,e]of[['TEMAS','TEMAS'],['NOMES','NOMES'],['DUR','DURO'],['DURA','DURA'],['DZE','DZE'],['DZ','DZ'],['COMES','COMES'],['NIV','NIV'],['PROP','PROP'],['PC','PC']])o=corta(o,n,e);
// as funcións pequenas de outros.js tamén van na táboa
const lin=o.split('\n'),k=lin.findIndex(l=>l.startsWith('const S=1000,rnd=')),axu=lin.splice(k,3,'const{S,rnd,pick,mix,lim,txt,tok}=TB;').map(l=>l.replace(/;(\s*\/\/.*)?$/,';'));o=lin.join('\n');
// e o bloque marcado @servidor (explorar), que só depende do que se lle pasa
const bl=[];o=o.replace(/\/\/ @servidor[^\n]*\n([\s\S]*?)\/\/ @fin\n/g,(m,c)=>{bl.push(c.trim());return'const{'+[...c.matchAll(/^function (\w+)/gm)].map(z=>z[1]).filter(n=>['levanta','visita','soUn','tolea','coida','manA','manB','manV','cad','legarT'].includes(n)).join()+'}=TB;\n'});
pon(D+'motor.js',"import { TB } from './taboas.js';\n"+m+'\nexport { MOTOR };');pon(D+'outros.js',"import { MOTOR } from './motor.js';\nimport { TB } from './taboas.js';\n"+o);
pon(D+'taboas.js',axu.join('\n')+'\n'+bl.join('\n')+'\nexport const TB={levanta,visita,soUn,tolea,coida,manA,manB,manV,cad,legarT,S,rnd,pick,mix,lim,txt,tok,\n'+tab.map(([n,t])=>n+':'+t).join(',\n')+'\n};\n');
const T=process.env.TERSER||'/tmp/w/node_modules/.bin/terser';if(existsSync(T))for(const f of['motor.js','outros.js'])execFileSync(T,[D+f,'--module','-c','passes=3,ecma=2020,pure_getters,unsafe_arrows','-m','--ecma','2020','-o',D+f]);
