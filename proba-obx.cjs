// Comproba os obxectos: 14 e 14 por historia, debuxo para cada un, e códigos iguais aos do motor e sen repetir.
const fs=require('fs'),r=f=>fs.readFileSync(__dirname+'/'+f,'utf8');
const {HISTORIAS,DESC,MAIS,OB}=new Function(r('datos.js')+';'+r('probas.js')+';'+r('debuxos.js')+';'+r('obxectos.js')+';return{HISTORIAS,DESC,MAIS,OB}')();
const COD=new Function(r('motor.js').match(/const COD=\{[\s\S]*?\n b:.*?\};/)[0]+';return COD')();let mal=0;const e=(...a)=>{mal++;console.log('MAL',...a)};
HISTORIAS.forEach((h,i)=>{for(const k of['a','b']){const l=k==='a'?h.armas:h.roubo.botin,c=COD[k][i];if(l.length!==14||c.length!==14||OB[h.id+'_'+k].length!==14)e(h.id,k,l.length,c.length,OB[h.id+'_'+k].length);
  if(new Set(c).size!==c.length)e('código repetido',h.id,k,c.filter((x,j)=>c.indexOf(x)!==j));MAIS[h.id][k].forEach((m,j)=>{if(m[2]!==c[8+j])e(h.id,k,m[1],m[2],c[8+j])})}if(DESC[h.id].length!==14)e('desc',h.id)});
const us=new Set();for(const k in OB)OB[k].forEach((d,i)=>{if(us.has(d))e('debuxo repetido',k,i);us.add(d);for(const z of d.replace(/^\^-?\d+\|/,'').split('|'))if(!/^[A-Za-z]:(M|[oe]-?[\d.])/.test(z)||/undefined|NaN/.test(z))e('capa',k,i,z)});
console.log('debuxos',us.size,'mal',mal);
