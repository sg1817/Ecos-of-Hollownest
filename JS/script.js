// ===== DADOS DO SISTEMA: edite aqui para mudar opções =====
const ATR=['FOR','AGI','VIG','INS','INT','ESP'];
const NOME={FOR:'Força',AGI:'Agilidade',VIG:'Vigor',INS:'Instinto',INT:'Intelecto',ESP:'Espírito'};
const MASCARAS=['../img/msk1.png','../img/msk2.png'];
const PERICIAS={Atletismo:'FOR',Acrobacia:'AGI',Furtividade:'AGI',Precisão:'AGI',Sobrevivência:'INS',Percepção:'INS',Investigação:'INT',Conhecimento:'INT',Manipulação:'ESP','Controle de Alma':'ESP',Intimidação:'ESP',Persuasão:'ESP'};
const ESPECIES={
 'Besouro':{p:'Carapaça robusta: +1 máscara máxima.',h:'Investida de casco: empurra o alvo 2 m ao acertar (1x por combate).'},
 'Louva-a-deus':{p:'Reflexos de lâmina: vantagem em Acrobacia.',h:'Salto preciso: +3 m de deslocamento em um turno (1x por combate).',adv:'Acrobacia'},
 'Mariposa':{p:'Sentido espiritual: percebe com facilidade fenômenos espirituais.',h:'Voo curto: ignora terreno difícil por 1 turno (1x por descanso).'},
 'Cervídeo':{p:'Passo longo: +2 m de movimento.',h:'Corrida de viajante: dobra o deslocamento por 1 turno (1x por descanso).'},
 'Aracnídeo':{p:'Pés de teia: sobe paredes ásperas sem teste.',h:'Fio rápido: deixa um alvo adjacente Imobilizado até o fim do próximo turno dele (1x por descanso).'},
 'Vespa':{p:'Aguilhão da Colmeia: vantagem em Intimidação.',h:'Picada: 1x por combate, um ataque causa +1d4 de dano e deixa o alvo Envenenado.',adv:'Intimidação'},
 'Mosca':{p:'Olhos compostos: vantagem em Percepção.',h:'Voo errático: 1x por combate, +2 na Defesa até o próximo turno.',adv:'Percepção'},
 'Libélula':{p:'Asas ágeis: atravessa água e abismos curtos sem teste.',h:'Rasante: 1x por combate, move-se 4 m sem sofrer reações.'},
 'Pirilampo':{p:'Luz própria: ilumina 4 m no escuro.',h:'Clarão: 1x por descanso, deixa criaturas a 3 m Cegas por 1 rodada.'},
 'Outra':{p:'Combine com o mestre.',h:'Combine com o mestre.'}};
const ARQ={
 'Guerreiro':{h:'Domínio de armas: proficiência com ferrões e ataques físicos normais.',per:'Atletismo',arma:'Ferrão pesado'},
 'Xamã':{h:'Controle de Alma: feitiços com Espírito + proficiência.',per:'Controle de Alma',arma:'Ferrão simples'},
 'Caçador':{h:'Mobilidade aprimorada: desloca-se antes e depois de atacar (1x por combate).',per:'Precisão',arma:'Lâminas duplas'},
 'Errante':{h:'Adaptação: 1x por descanso, vantagem em um teste de perícia.',per:'Sobrevivência',arma:'Ferrão longo'},
 'Guardião':{h:'Proteção: usa a reação para receber o ataque dirigido a um aliado adjacente.',per:'Percepção',arma:'Ferrão simples'}};
const ORIGENS={
 'Habitante de Dirtmouth':{per:['Persuasão','Conhecimento'],b:'Conhece a superfície e os viajantes: contatos e rumores.'},
 'Guerreiro de Hallownest':{per:['Atletismo','Intimidação'],b:'Treino militar: reconhece armas e táticas antigas.'},
 'Exilado da Colmeia':{per:['Furtividade','Conhecimento'],b:'Conhece estruturas e costumes da Colmeia.'},
 'Estudioso':{per:['Investigação','Conhecimento'],b:'Conhece história e mecanismos antigos.'},
 'Sobrevivente':{per:['Sobrevivência','Percepção'],b:'Experiência em ambientes hostis.'},
 'Discípulo dos Xamãs':{per:['Controle de Alma','Conhecimento'],b:'Conhece Alma e feitiços.'},
 'Mineiro de Cristal':{per:['Atletismo','Percepção'],b:'Conhece túneis, cristais e perigos do subsolo.'},
 'Caçador de Relíquias':{per:['Investigação','Furtividade'],b:'Sabe avaliar tesouros e achar passagens escondidas.'},
 'Mercador Itinerante':{per:['Persuasão','Manipulação'],b:'Conhece preços, rotas e comerciantes do reino.'},
 'Sentinela da Cidade das Lágrimas':{per:['Percepção','Intimidação'],b:'Conhece a Cidade das Lágrimas e sua guarda.'},
 'Eremita do Abismo':{per:['Sobrevivência','Controle de Alma'],b:'Viveu perto do Vazio: reconhece sinais do Abismo.'},
 'Artífice':{per:['Investigação','Conhecimento'],b:'Entende mecanismos, ferramentas e estruturas.'}};
const ARMAS={
 'Ferrão simples':{d:'1d6',ag:false,n:'Equilibrado'},
 'Ferrão longo':{d:'1d8',ag:false,n:'Maior alcance'},
 'Ferrão pesado':{d:'1d10',ag:false,n:'Menor mobilidade'},
 'Lâminas duplas':{d:'1d4',ag:true,n:'Ágil, ataques rápidos'},
 'Agulha de Tecelã':{d:'1d6',ag:true,n:'Ágil, precisa'},
 'Foice da Colmeia':{d:'1d8',ag:true,n:'Ágil, curva'},
 'Lança de Cristal':{d:'1d8',ag:false,n:'Alcance, perfura'},
 'Martelo de Mineiro':{d:'1d12',ag:false,n:'Muito pesado'},
 'Besta curta':{d:'1d6',ag:true,n:'Distância (12 m)'}};
const AMULETOS={
 'Coração Frágil':{c:2,e:'+2 máscaras máximas'},
 'Coração Inquebrável':{c:3,e:'+3 máscaras máximas'},
 'Força Frágil':{c:2,e:'+2 de dano físico'},
 'Pedra do Xamã':{c:2,e:'+1 dado de dano mágico'},
 'Torcedor de Magia':{c:2,e:'Feitiços custam 1 Alma a menos (mínimo 1)'},
 'Coletor de Alma':{c:2,e:'+1 Alma extra ao acertar um ataque'},
 'Mestre das Esquivas':{c:2,e:'+2 em testes de esquiva'},
 'Casca Robusta':{c:2,e:'Reduz em 1 o dano recebido (mínimo 1)'},
 'Corpo Firme':{c:1,e:'Não recua ao receber golpes'},
 'Longa Unha':{c:2,e:'Aumenta o alcance dos ataques'},
 'Golpe Pesado':{c:2,e:'Ataques que acertam empurram o alvo 1 m'},
 'Foco Rápido':{c:3,e:'Foco mais rápido (mestre define)'},
 'Mestre da Corrida':{c:1,e:'+3 m de movimento'},
 'Enxame de Coletores':{c:1,e:'Recupera pequenas quantidades de Geo'},
 'Bússola Errante':{c:1,e:'Mostra sua posição no mapa'}};
const ESPACOS=3;
const FEITICOS=[['Espírito Vingativo',2,'2d6'],['Mergulho Desolador',3,'2d8'],['Espectros Uivantes',3,'2d6']];
// XP total necessário para ALCANÇAR cada nível (índice 0 = nível 1). Edite à vontade.
const XP_NIVEL=[0,100,300,600,1000,1500,2100,2800,3600,4500];
const GANHOS={2:'Nova técnica',3:'Especialização',4:'Melhoria de atributo (+1 ponto)',5:'Evolução de arquétipo',6:'Nova técnica',7:'Melhoria de atributo (+1 ponto) ou especialização',8:'Habilidade avançada',9:'Evolução especial',10:'Auge do personagem'};
const NIVEIS_COM_PONTO=[4,7];

// ===== REGRAS: funções =====
const $=id=>document.getElementById(id);
const mod=v=>v<=4?-3:v<=6?-2:v<=8?-1:v<=12?0:v<=14?1:v<=16?2:v<=18?3:4;
const sg=n=>n>=0?'+'+n:''+n;
const d=n=>1+Math.floor(Math.random()*n);
const dados=(x,mais=0)=>{const[q,l]=x.split('d').map(Number);let t=0;for(let i=0;i<q+mais;i++)t+=d(l);return t};
function d20(m){const a=d(20),b=d(20);return m==='v'?{r:Math.max(a,b),all:[a,b]}:m==='d'?{r:Math.min(a,b),all:[a,b]}:{r:a,all:[a]}}
// Soma de 5 d20 (média ~52) vira um valor de atributo de 3 a 20. Troque aqui se quiser outra regra.
const converter=soma=>Math.min(20,Math.max(3,Math.round(soma/5)));
const tem=(c,n)=>c.amu.includes(n);
const modA=(c,k)=>mod(c.a[k]);
const prof=c=>c.nivel>=8?4:c.nivel>=5?3:2;
const vidaMax=c=>Math.max(1,5+modA(c,'VIG')+2*(c.nivel-1)+(c.esp==='Besouro'?1:0)+(tem(c,'Coração Frágil')?2:0)+(tem(c,'Coração Inquebrável')?3:0));
const defesa=c=>10+modA(c,'AGI');
const esqBonus=c=>modA(c,'AGI')+prof(c)+(tem(c,'Mestre das Esquivas')?2:0);
const treinadas=c=>new Set([ARQ[c.arq].per,...ORIGENS[c.origem].per]);
const nomeEsp=c=>c.esp==='Outra'?(c.outra||'Outra'):c.esp;
const custoFeitico=(c,n)=>Math.max(1,n-(tem(c,'Torcedor de Magia')?1:0));
function xpInfo(c){const ini=XP_NIVEL[c.nivel-1],fim=XP_NIVEL[c.nivel];return fim==null?{pct:100,txt:`${c.xp} XP (nível máximo)`}:{pct:Math.round((c.xp-ini)/(fim-ini)*100),txt:`${c.xp} / ${fim} XP`}}
const barra=c=>{const x=xpInfo(c);return `<div class="xp"><i style="width:${x.pct}%"></i></div><small class="sub">Nível ${c.nivel} · ${x.txt}</small>`};

// ===== CONTA E SALVAMENTO (servidor) =====
let chars=[];
async function API(metodo,url,corpo){
 const t=localStorage.getItem('hkd20.token');
 const r=await fetch(url,{method:metodo,headers:{'Content-Type':'application/json',...(t?{Authorization:'Bearer '+t}:{})},body:corpo?JSON.stringify(corpo):undefined});
 const j=await r.json().catch(()=>({}));
 if(!r.ok)throw Object.assign(new Error(j.erro||'Erro'),{status:r.status});
 return j;
}
let timer;
function gravar(){clearTimeout(timer);timer=setTimeout(()=>API('PUT','/api/personagens',{personagens:chars}).then(()=>$('aviso').textContent='').catch(()=>$('aviso').textContent='Falha ao salvar'),300)}
async function autenticar(tipo){
 try{const j=await API('POST','/api/'+tipo,{usuario:$('au').value.trim(),senha:$('as').value});
  localStorage.setItem('hkd20.token',j.token);localStorage.setItem('hkd20.user',j.usuario);$('as').value='';iniciar()}
 catch(e){$('aerro').textContent=e.message}
}
async function iniciar(){
 if(location.protocol==='file:'){$('aerro').textContent='Abra pelo servidor: rode "node server.js" e acesse http://localhost:3000';return}
 if(!localStorage.getItem('hkd20.token')){$('auth').style.display='flex';return}
 try{const j=await API('GET','/api/personagens');chars=j.personagens;
  $('auth').style.display='none';
  $('conta').innerHTML=`Conta: <b>${localStorage.getItem('hkd20.user')}</b> <button class="btn" id="sair" type="button">Sair</button> <span id="aviso" class="fail"></span>`;
  $('sair').onclick=()=>{localStorage.removeItem('hkd20.token');localStorage.removeItem('hkd20.user');location.reload()};
  renderFichas();
 }catch(e){
  $('auth').style.display='flex';
  if(e.status===401)localStorage.removeItem('hkd20.token');else $('aerro').textContent='Servidor offline. Rode: node server.js';
 }
}
$('ent').onclick=()=>autenticar('entrar');
$('reg').onclick=()=>autenticar('registrar');
$('as').addEventListener('keydown',e=>{if(e.key==='Enter')autenticar('entrar')});

// ===== FORMULÁRIO DE CRIAÇÃO =====
const opt=o=>Object.keys(o).map(k=>`<option>${k}</option>`).join('');
$('esp').innerHTML=opt(ESPECIES);$('arq').innerHTML=opt(ARQ);$('origem').innerHTML=opt(ORIGENS);$('arma').innerHTML=opt(ARMAS);
$('masksel').innerHTML=MASCARAS.map((s,i)=>`<button type="button" class="mk" data-i="${i}" aria-label="Máscara ${i+1}"><img src="${s}" alt=""></button>`).join('');
$('amus').innerHTML=Object.entries(AMULETOS).map(([n,a])=>`<label class="amu"><input type="checkbox" value="${n}"> <b>${n}</b> <span>custo ${a.c} · ${a.e}</span></label>`).join('');
let mascara=-1;
document.querySelectorAll('.mk').forEach(b=>b.onclick=()=>{mascara=+b.dataset.i;document.querySelectorAll('.mk').forEach(x=>x.classList.toggle('on',x===b));prev()});

// Atributos: 6d20 por atributo, o último dado é descartado, soma dos 5 restantes.
let rol={};
function rolarAtributo(k){if(rol[k])return;const ds=Array.from({length:6},()=>d(20));const soma=ds.slice(0,5).reduce((s,x)=>s+x,0);rol[k]={ds,soma,valor:converter(soma)}}
$('agrid').addEventListener('click',e=>{const k=e.target.dataset.r;if(k){rolarAtributo(k);prev()}});
$('rolaTudo').onclick=()=>{ATR.forEach(rolarAtributo);prev()};
$('limpaA').onclick=()=>{rol={};prev()};

function ler(){
 const a={};ATR.forEach(k=>a[k]=rol[k]?rol[k].valor:0);
 return{nome:$('nome').value.trim(),esp:$('esp').value,outra:$('outra').value.trim(),arq:$('arq').value,origem:$('origem').value,arma:$('arma').value,a,
  amu:[...document.querySelectorAll('#amus input:checked')].map(x=>x.value),mask:mascara,lore:$('lore').value,nivel:1,xp:0,pontos:0};
}
function cardHTML(c,acoes){
 const ok=ATR.every(k=>c.a[k]>0);
 const v=ok?vidaMax(c):'—',df=ok?defesa(c):'—',ar=ARMAS[c.arma];
 return `<div class="av">${c.mask>=0?`<img src="${MASCARAS[c.mask]}" alt="">`:(c.nome[0]||'?')}</div>
 <h2>${c.nome||'Sem nome'}</h2><div class="sub">${nomeEsp(c)} · ${c.arq} · ${c.origem}</div>
 <div style="clear:both">${barra(c)}</div>
 <div class="attrs">${ATR.map(k=>`<div class="at"><small>${k}</small><b>${c.a[k]?sg(modA(c,k)):'—'}</b><small>${c.a[k]||''}</small></div>`).join('')}</div>
 <div class="stats"><span class="pill">Máscaras ${v}</span><span class="pill">Alma 5</span><span class="pill">Defesa ${df}</span><span class="pill">Prof. +${prof(c)}</span></div>
 <p class="lore">${c.lore.replace(/</g,'&lt;')}</p>
 <p class="sub"><b>Arma:</b> ${c.arma} (${ar.d}${ar.ag?', Ágil':''})<br><b>Perícias treinadas:</b> ${[...treinadas(c)].join(', ')}<br><b>Espécie:</b> ${ESPECIES[c.esp].p} ${ESPECIES[c.esp].h}<br><b>Arquétipo:</b> ${ARQ[c.arq].h}<br><b>Origem:</b> ${ORIGENS[c.origem].b}<br><b>Amuletos:</b> ${c.amu.length?c.amu.join(', '):'nenhum'}</p>${acoes||''}`;
}
const custoAmu=()=>[...document.querySelectorAll('#amus input:checked')].reduce((s,x)=>s+AMULETOS[x.value].c,0);
function prev(){
 $('agrid').innerHTML=ATR.map(k=>{const r=rol[k];return `<div class="at2"><b>${NOME[k]}</b>`+(r
  ?`<div class="dados">${r.ds.map((x,i)=>i===5?`<s>${x}</s>`:x).join(' · ')}</div><div>soma ${r.soma} → <b>${r.valor}</b> (mod ${sg(mod(r.valor))})</div>`
  :`<button class="btn" type="button" data-r="${k}">Rolar 6d20</button>`)+`</div>`}).join('');
 const gasto=custoAmu();$('slots').textContent=`${gasto}/${ESPACOS} espaços`;
 document.querySelectorAll('#amus input').forEach(x=>x.disabled=!x.checked&&gasto+AMULETOS[x.value].c>ESPACOS);
 const e=$('esp').value;$('outra').style.display=e==='Outra'?'block':'none';
 $('hEsp').textContent=ESPECIES[e].p+' · '+ESPECIES[e].h;
 $('hArq').textContent=ARQ[$('arq').value].h+' Perícia: '+ARQ[$('arq').value].per+'.';
 const o=ORIGENS[$('origem').value];$('hOri').textContent=o.per.join(' e ')+' treinadas. '+o.b;
 const w=ARMAS[$('arma').value];$('hArma').textContent=`Dano ${w.d} · ${w.n}`+(w.ag?' · usa Agilidade no ataque':' · usa Força no ataque');
 $('prev').innerHTML=cardHTML(ler());
}
document.querySelector('#criar').addEventListener('input',prev);
$('arq').addEventListener('change',()=>{$('arma').value=ARQ[$('arq').value].arma;prev()});
$('salvar').onclick=()=>{
 const c=ler();let er='';
 if(!c.nome)er='Dê um nome ao personagem.';
 else if(c.mask<0)er='Escolha uma máscara.';
 else if(c.esp==='Outra'&&!c.outra)er='Dê um nome à sua espécie.';
 else if(!ATR.every(k=>c.a[k]>0))er='Role os seis atributos.';
 $('erro').textContent=er;if(er)return;
 c.id=Date.now().toString(36);chars.push(c);gravar();
 $('nome').value='';$('lore').value='';rol={};
 document.querySelectorAll('#amus input').forEach(x=>x.checked=false);
 prev();aba('fichas');renderFichas();
};

// ===== FICHAS SALVAS =====
function renderFichas(){
 $('cards').innerHTML=chars.map(c=>`<article class="card">${cardHTML(c,`<div class="row"><button class="btn" data-j="${c.id}">Jogar</button><button class="btn r" data-x="${c.id}">Excluir</button></div>`)}</article>`).join('');
 $('vazio').textContent=chars.length?'':'Nenhum personagem ainda. Crie o primeiro na aba "Criar personagem".';
 document.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{aba('mesa');$('sel').value=b.dataset.j;trocar()});
 document.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{if(b.dataset.ok){chars=chars.filter(c=>c.id!==b.dataset.x);gravar();renderFichas();montaMesa()}else{b.dataset.ok=1;b.textContent='Confirmar?'}});
}

// ===== MESA =====
const st={};let atual=null;
function montaMesa(){
 $('semChar').style.display=chars.length?'none':'block';$('mesaBox').style.display=chars.length?'block':'none';
 const antes=$('sel').value;
 $('sel').innerHTML=chars.map(c=>`<option value="${c.id}">${c.nome} — ${nomeEsp(c)} ${c.arq}</option>`).join('');
 if(chars.some(c=>c.id===antes))$('sel').value=antes;
 trocar();
}
function trocar(){
 atual=chars.find(c=>c.id===$('sel').value)||null;if(!atual)return;
 if(!st[atual.id])st[atual.id]={m:vidaMax(atual),a:5,r:false};
 const per=treinadas(atual);
 $('tPer').innerHTML=[...ATR.map(k=>`<option value="A:${k}">${NOME[k]}</option>`),...Object.keys(PERICIAS).map(p=>`<option value="P:${p}">${p}${per.has(p)?' ★':''}</option>`)].join('');
 $('spells').innerHTML=FEITICOS.map(f=>`<button class="btn" data-s="${f[0]}|${custoFeitico(atual,f[1])}|${f[2]}">${f[0]} (${custoFeitico(atual,f[1])})</button>`).join('');
 document.querySelectorAll('[data-s]').forEach(b=>b.onclick=feitico(b));
 desenha();
}
function desenha(){
 const c=atual,s=st[c.id],max=vidaMax(c);s.m=Math.min(s.m,max);
 $('mNome').textContent=c.nome;
 $('masks').innerHTML=Array.from({length:max},(_,i)=>`<svg class="mask ${i<s.m?'':'off'}" data-i="${i}" viewBox="0 0 24 28"><use href="#m"/></svg>`).join('');
 $('orbs').innerHTML=Array.from({length:5},(_,i)=>`<div class="orb ${i<s.a?'':'off'}"></div>`).join('');
 $('def').textContent=defesa(c);$('esqb').textContent=sg(esqBonus(c));
 $('reacao').textContent=s.r?'Reação gasta':'Reação disponível';
 $('foco').disabled=s.a<3||s.m>=max;
 document.querySelectorAll('.mask').forEach(el=>el.onclick=()=>{const i=+el.dataset.i;s.m=s.m===i+1?i:i+1;desenha()});
 document.querySelectorAll('[data-s]').forEach(b=>b.disabled=s.a<+b.dataset.s.split('|')[1]);
 xpUI(c);
}
function xpUI(c){
 let h=barra(c)+`<div class="row"><input type="number" id="xpN" value="50" style="width:90px"><button class="btn" id="xpB" type="button">Dar XP</button></div>`;
 if(c.pontos>0)h+=`<div class="row"><span class="pill">${c.pontos} ponto(s) de atributo</span><select id="ptA" style="width:auto">${ATR.map(k=>`<option value="${k}">${NOME[k]} (${c.a[k]})</option>`).join('')}</select><button class="btn" id="ptB" type="button">+1</button></div>`;
 $('xpbox').innerHTML=h;
 $('xpB').onclick=()=>darXP(+$('xpN').value||0);
 if(c.pontos>0)$('ptB').onclick=()=>{const k=$('ptA').value;if(c.a[k]<20){c.a[k]++;c.pontos--;log(`${c.nome} aumenta ${NOME[k]} para ${c.a[k]}.`);gravar();desenha()}};
}
function darXP(n){
 const c=atual;c.xp=Math.max(0,c.xp+n);
 while(c.nivel<10&&c.xp>=XP_NIVEL[c.nivel]){
  c.nivel++;if(NIVEIS_COM_PONTO.includes(c.nivel))c.pontos=(c.pontos||0)+1;st[c.id].m+=2;
  log(`<span class="crit">${c.nome} subiu para o nível ${c.nivel}!</span> Ganho: ${GANHOS[c.nivel]}. Proficiência +${prof(c)}.`);
 }
 gravar();desenha();
}
const log=t=>{const e=document.createElement('div');e.innerHTML=t;$('log').prepend(e)};
const mostra=t=>$('out').textContent=t;
$('sel').onchange=trocar;
$('dano').onclick=()=>{const s=st[atual.id];let n=Math.max(1,+$('dmg').value||1);if(tem(atual,'Casca Robusta'))n=Math.max(1,n-1);s.m=Math.max(0,s.m-n);log(`${atual.nome} sofre ${n} de dano.`+(s.m===0?' <span class="fail">Caiu! Deixa uma Sombra no local.</span>':''));desenha()};
$('foco').onclick=()=>{const s=st[atual.id];s.a-=3;s.m=Math.min(vidaMax(atual),s.m+2);log(`${atual.nome} usa Foco: −3 Alma, +2 máscaras.`);desenha()};
$('acerto').onclick=()=>{const s=st[atual.id],g=1+(tem(atual,'Coletor de Alma')?1:0);s.a=Math.min(5,s.a+g);log(`${atual.nome} acertou um ataque: +${g} Alma.`);desenha()};
$('rodada').onclick=()=>{Object.values(st).forEach(s=>s.r=false);log('Nova rodada: reações restauradas.');desenha()};
$('banco').onclick=()=>{const s=st[atual.id];s.m=vidaMax(atual);s.a=5;s.r=false;log(`${atual.nome} descansa no banco: máscaras e Alma restauradas.`);desenha()};

// Sem alvo definido: o site mostra o total e o dano, e o mestre decide se acertou.
$('atk').onclick=()=>{
 const c=atual,s=st[c.id],w=ARMAS[c.arma],R=d20($('mode').value);
 const k=w.ag?'AGI':'FOR',bonus=modA(c,k)+prof(c),total=R.r+bonus,crit=R.r===20;
 let m=`<b>${c.nome}</b> ataca com ${c.arma}: [${R.all}] ${sg(bonus)} = <b>${total}</b>. `;
 if(R.r===1){m+='<span class="fail">Falha crítica!</span>';mostra('Falha crítica')}
 else{const dm=Math.max(1,dados(w.d,crit?1:0)+modA(c,k)+(tem(c,'Força Frágil')?2:0));
  if(crit){const g=2+(tem(c,'Coletor de Alma')?1:0);s.a=Math.min(5,s.a+g);m+=`<span class="crit">CRÍTICO! Dano ${dm}.</span> +${g} Alma.`}
  else m+=`Se acertar: dano ${dm}.`;
  mostra(total)}
 log(m);desenha();
};
$('esq').onclick=()=>{
 const c=atual,s=st[c.id];if(s.r){log(`${c.nome} já gastou a reação nesta rodada.`);return}
 const R=d20($('mode').value),b=esqBonus(c),total=R.r+b;s.r=true;
 log(`<b>${c.nome}</b> esquiva: [${R.all}] ${sg(b)} = <b>${total}</b>. <span class="${R.r===20?'crit':R.r===1?'fail':''}">${R.r===20?'Crítico!':R.r===1?'Falha crítica!':'Se superar o ataque, evita o dano.'}</span>`);
 mostra(total);desenha();
};
function feitico(b){return()=>{
 const[n,custo,dano]=b.dataset.s.split('|'),c=atual,s=st[c.id];if(s.a<+custo)return;s.a-=+custo;
 const R=d20($('mode').value),bonus=modA(c,'ESP')+prof(c),total=R.r+bonus,crit=R.r===20,extra=tem(c,'Pedra do Xamã')?1:0;
 let m=`<b>${c.nome}</b> conjura ${n} (−${custo} Alma): [${R.all}] ${sg(bonus)} = <b>${total}</b>. `;
 if(R.r===1){m+='<span class="fail">Falha crítica!</span>';mostra('Falha crítica')}
 else{const dm=dados(dano,extra+(crit?+dano[0]+extra:0));m+=crit?`<span class="crit">CRÍTICO! Dano ${dm}.</span>`:`Se acertar: dano ${dm}.`;mostra(total)}
 log(m);desenha()}}
$('teste').onclick=()=>{
 const c=atual,[t,n]=$('tPer').value.split(':'),k=t==='A'?n:PERICIAS[n],trein=t==='P'&&treinadas(c).has(n);
 let modo=$('mode').value;if(t==='P'&&ESPECIES[c.esp].adv===n&&modo==='n')modo='v';
 const R=d20(modo),b=modA(c,k)+(trein?prof(c):0),total=R.r+b;
 log(`<b>${c.nome}</b> testa ${NOME[k]}${t==='P'?' ('+n+')':''}${modo==='v'&&$('mode').value==='n'?' com vantagem':''}: [${R.all}] ${sg(b)} = <b>${total}</b>. <span class="${R.r===20?'crit':R.r===1?'fail':''}">${R.r===20?'Sucesso crítico!':R.r===1?'Falha crítica!':''}</span>`);
 mostra(total);
};

// ===== NAVEGAÇÃO =====
function aba(t){document.querySelectorAll('.tab').forEach(e=>e.classList.toggle('on',e.id===t));document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));if(t==='mesa')montaMesa()}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>aba(b.dataset.t));
prev();iniciar();
