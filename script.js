/* 7LibCalendar · Funcionamento

   ÍNDICE (procure pelo nome da parte com Ctrl+F)
    1. DADOS
    2. REGRAS
    3. ESCALA
    4. AÇÕES
    5. PLANEJAMENTO
    6. BANCO
    7. NOTIFICAÇÕES
    8. MENUS
    9. BALÃO DO DIA
   10. ADMINISTRAÇÃO
   11. LOGIN
   12. INÍCIO

   A ordem das partes importa. */

{
/* ==========================================================
   1. DADOS
   MES, SEM, TEMA, FER, MOPA (dias) e MOPA_P (vários dias).
   É aqui que se atualiza o calendário de cada ano.
   ========================================================== */
const $=i=>document.getElementById(i),ANO=2027;
const MES=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'],SEM=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'],CL={0:'dom',3:'qua',6:'sab'},TEMA=["Capacitações", "Fortalecimento espiritual", "Semana Santa", "Evangelistas em ação", "Classes bíblicas", "Família e ancionato", "Calebes evangelistas", "Frentes missionárias", "Colheita · Jesus faz tudo novo", "Fidelidade", "Nomeações e integração", "Celebrações e Mutirão de Natal"];
const FER={'01-01':'Confraternização Universal','02-09':'Carnaval','02-10':'Quarta-feira de Cinzas','03-26':'Sexta-feira Santa','03-28':'Páscoa','04-21':'Tiradentes','05-01':'Dia do Trabalho','05-27':'Corpus Christi','09-07':'Independência do Brasil','10-12':'Nossa Senhora Aparecida','11-02':'Finados','11-15':'Proclamação da República','11-20':'Consciência Negra','12-25':'Natal'};
const p2=n=>String(n).padStart(2,'0'),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const DIAS=[];
MES.forEach((_,m)=>{const n=new Date(ANO,m+1,0).getDate();for(let d=1;d<=n;d++){const w=new Date(ANO,m,d).getDay();DIAS.push({m,d,w,id:`${ANO}-${p2(m+1)}-${p2(d)}`})}});
const FONTE='https://sonoplastia-escala-default-rtdb.firebaseio.com/escala.json';
const FONTE_REG=FONTE.replace('/escala.json','/regencia/escala.json'); // regência = Equipe de Louvor
// Calendário Eclesiástico MOPa 2027
const MOPA={
"2027-01-01":"Ano Novo – confraternização universal",
"2027-01-02":"Sábado Missionário / Início do NFC",
"2027-01-03":"Culto Evangelístico",
"2027-01-06":"Quarta feira",
"2027-01-09":"Sábado de fidelidade / EDMC \\ Equipe Local",
"2027-01-10":"Culto Evangelístico",
"2027-01-13":"Quarta feira",
"2027-01-16":"Sábado",
"2027-01-17":"Culto Evangelístico",
"2027-01-20":"Quarta feira",
"2027-01-23":"Sábado- Congresso de fidelidade (EDMC) Santarém",
"2027-01-24":"Congresso de fidelidade (EDMC) Altamira / Culto Evangelístico",
"2027-01-27":"Quarta-feira de Poder MM",
"2027-01-30":"Sábado / Integração- Santarém",
"2027-01-31":"Integração- Rurópolis / Culto Evangelístico",
"2027-02-02":"Live lançamento “A Busca” (Estudo de O Desejado de Todas Nações)",
"2027-02-03":"Quarta feira",
"2027-02-06":"Sábado",
"2027-02-07":"Culto Evangelístico",
"2027-02-10":"Quarta feira",
"2027-02-12":"Live Meu primeiro Estudo Bíblico / Experiência do Sábado",
"2027-02-13":"Sábado- Dia D do Estudo Bíblico / Estudo Bíblico Digital (comunicação)",
"2027-02-14":"Culto Evangelístico",
"2027-02-17":"Quarta feira KIDS",
"2027-02-20":"Itaituba e Trairão/Novo Progresso e Moraes de Almeida",
"2027-02-21":"Adorai / Integração- Castelo de Sonhos",
"2027-02-24":"Quarta- Adorai",
"2027-02-27":"Sábado- Encerramento do Adorai e dos 10 Dias de clamor",
"2027-02-28":"Congresso de fidelidade online / Culto Evangelístico",
"2027-03-03":"Quarta feira",
"2027-03-06":"Sábado Missionário e dia da Igreja Acolhedora / Aula Inaugural do Maranata Academy/Fábrica de Líderes / Convenção MJ- Itaituba / Treinamento Tesouraria de Igrejas em Altamira",
"2027-03-07":"Capacitação Evangelismo Master (online) / Culto Evangelístico",
"2027-03-10":"Quarta feira",
"2027-03-11":"Live Tudo começa em Casa (Lançamento)",
"2027-03-13":"Sábado- Projeto Tudo Começa em Casa / Sábado de Fidelidade- EDMC\\Equipe Local / Treinamento Tesouraria de Igrejas em Itaituba / Curso de Noivos",
"2027-03-14":"Trimestral MCA / Culto Evangelístico - Evangelismo Escola Bíblica NT",
"2027-03-17":"Quarta Teen",
"2027-03-20":"Dia Mundial do J. Adventista / FlashMob Megafone7",
"2027-03-27":"Colheita Semana Santa",
"2027-03-28":"Culto Evangelístico",
"2027-03-31":"Quarta feira de Poder MM",
"2027-04-03":"Sábado Missionário- Incentivo ao Evangelismo Digital / Treinamento Tesouraria - Santarém",
"2027-04-04":"Culto Evangelístico",
"2027-04-07":"Quarta feira",
"2027-04-10":"Sábado - Treinamento Escola Bíblica Novo Tempo e Comunicação - Santarém",
"2027-04-11":"Culto Evangelístico",
"2027-04-14":"Quarta feira",
"2027-04-17":"Sábado de fidelidade - EDMC \\ Equipe Local",
"2027-04-18":"Culto Evangelístico",
"2027-04-21":"Quarta feira Kids",
"2027-04-24":"Sábado- Dia B- Batismos do Estudo Bíblico",
"2027-04-25":"Culto Evangelístico",
"2027-04-28":"Quarta feira de Poder MM",
"2027-05-01":"Sábado Missionário/Lançamento das Classes Bíblicas da Primavera / Classes Bíblicas Novo Tempo / Convenção MJ- Santarém",
"2027-05-02":"Culto Evangelístico",
"2027-05-05":"Quarta feira",
"2027-05-08":"Sábado de fidelidade- EDMC\\Equipe Local / Encontro para Novos Discípulos / Encontro de ancionato- Altamira",
"2027-05-09":"Culto Evangelístico- Dia das Mães",
"2027-05-12":"Quarta feira",
"2027-05-15":"Sábado da Criança e Dia Mundial do Aventureiro",
"2027-05-16":"Culto Evangelístico",
"2027-05-19":"Quarta feira Teen",
"2027-05-22":"Sábado do Voluntariado SVA / Encontro de ancionato- Itaituba",
"2027-05-23":"Culto Evangelístico / Formatura da Universidade da Esc. Sabatina- Itaituba",
"2027-05-26":"Quarta feira de Poder MM",
"2027-05-29":"Sábado da Liberdade Religiosa",
"2027-05-30":"Congresso de Liberdade Religiosa / Culto Evangelística",
"2027-06-02":"Quarta feira",
"2027-06-05":"Sábado Missionário da Mulher Adventista",
"2027-06-06":"Culto Evangelístico",
"2027-06-09":"Quarta feira",
"2027-06-12":"Sábado / Encontro de ancionato em Santarém",
"2027-06-13":"Formatura da universidade da Escola Sabatina em Santarém / Culto Evangelístico",
"2027-06-19":"Sábado de fidelidade- EDMC\\Equipe Local",
"2027-06-20":"Trimestral MCA",
"2027-06-26":"Sábado- Dia do Ancionato",
"2027-06-27":"Reencontro",
"2027-06-30":"Quarta feira de Poder MM",
"2027-07-03":"Sábado Missionário",
"2027-07-04":"Culto Evangelístico",
"2027-07-10":"Sábado- Dia do Colportor / Missão para toda vida",
"2027-07-11":"Culto Evangelístico - Missão Calebe",
"2027-07-14":"Quarta feira Teen",
"2027-07-17":"Sábado de fidelidade EDMC\\Equipe Local",
"2027-07-18":"Culto Evangelístico - Missão Calebe",
"2027-07-24":"Sábado",
"2027-07-25":"Culto Evangelístico - Missão Calebe",
"2027-07-28":"Quarta feira de Poder MM",
"2027-07-31":"Sábado",
"2027-08-01":"Culto Evangelístico",
"2027-08-04":"Quarta feira- Adoração em Família",
"2027-08-07":"Sábado Missionário da ASA",
"2027-08-08":"Culto Evangelístico- Dia dos Pais",
"2027-08-11":"Quarta feira- Adoração em Família",
"2027-08-14":"Sábado / Encontro Para Novos Conversos",
"2027-08-15":"Culto Evangelístico",
"2027-08-18":"Quarta feira Kids",
"2027-08-21":"Sábado- Projeto “Quebrando o Silêncio”",
"2027-08-22":"Culto Evangelístico",
"2027-08-25":"Quarta feira de Poder",
"2027-08-28":"Sábado de fidelidade EDMC\\Equipe Local / Programa para EDMCs 2.0",
"2027-08-29":"Projeto Maná / Culto Evangelístico",
"2027-09-01":"Quarta feira- Adoração em Família",
"2027-09-04":"Sábado- Projeto Tudo Começa em casa / Sábado Missionário",
"2027-09-05":"Culto Evangelístico",
"2027-09-08":"Quarta feira- Adoração em Família",
"2027-09-11":"Sábado- Impacto Esperança",
"2027-09-12":"Culto Evangelístico",
"2027-09-15":"Quarta Feira Teen",
"2027-09-18":"Sábado- Dia Mundial do Desbravador",
"2027-09-25":"Sábado- Batismo da Primavera / Pais de Esperança / Sábado do OneVoice27 / Batismo Evangelismo Digital / Sábado de fidelidade- EDMC\\Equipe Local",
"2027-09-26":"Trimestral MCA / Culto Evangelístico",
"2027-09-29":"Quarta feira de Poder MM",
"2027-10-02":"Sábado da Educação Adventista",
"2027-10-03":"Culto Evangelístico",
"2027-10-06":"Quarta feira- Adoração em Família",
"2027-10-09":"Sábado- Aniversário da Escola Sabatina / Formatura da Universidade da Escola Sabatina- Altamira",
"2027-10-13":"Quarta Feira- Adoração em Família",
"2027-10-16":"Sábado de fidelidade \\ EDMC \\ Equipe Local",
"2027-10-17":"Encontro de coordenadores e agentes NT em Novo Repartimento",
"2027-10-23":"Sábado da Criação",
"2027-10-24":"Culto Evangelístico",
"2027-10-27":"Quarta feira de Poder MM",
"2027-10-30":"Sábado- Dia do Pastor e das Vocações Ministeriais",
"2027-10-31":"Culto Evangelístico",
"2027-11-03":"Quarta feira- Adoração em Família",
"2027-11-06":"Sábado- Dia do Espírito de Profecia / Final da jornada “A Busca”",
"2027-11-07":"Culto Evangelístico",
"2027-11-10":"Quarta feira- Adoração em Família",
"2027-11-13":"Sábado de fidelidade \\ EDMC\\Equipe Local \\ Celebra Teen",
"2027-11-14":"Culto Evangelístico",
"2027-11-17":"Quarta feira Teen",
"2027-11-20":"Sábado \\ Formatura de Escola Bíblica NT – Altamira",
"2027-11-21":"Culto Evangelístico",
"2027-11-24":"Quarta feira de Poder MM",
"2027-11-27":"Sábado \\ Formatura da Escola Bíblica NT – Itaituba / Final Beep Teen",
"2027-11-28":"Culto Evangelístico",
"2027-12-01":"Quarta feira",
"2027-12-04":"Sábado- MAP \\ Projeto Tudo Começa em Casa / Formatura de Escola Bíblica NT – Santarém",
"2027-12-05":"Culto Evangelístico",
"2027-12-08":"Quarta feira",
"2027-12-11":"Sábado de Celebração SVA / Formatura de Escola Bíblica NT - Novo Repartimento \\ Concílio Distrital de Líderes",
"2027-12-12":"Culto Evangelístico \\ Trimestral MCA",
"2027-12-15":"Férias pastorais / Quarta feira",
"2027-12-18":"Sábado- Programa “Mutirão de Natal”",
"2027-12-19":"Culto Evangelístico",
"2027-12-25":"Sábado- Dia de Natal",
"2027-12-26":"Culto Evangelístico",
"2027-12-30":"Quarta feira de Poder MM"};
const MOPA_P=[
{"id":"mopa-0","ini":"2027-01-01","fim":"2027-01-30","nome":"Colportagem Estudantil","fixo":1},
{"id":"mopa-1","ini":"2027-01-05","fim":"2027-01-10","nome":"VI Campori Sul-Americano de DBV (edição Alfa) em Barretos, SP","fixo":1},
{"id":"mopa-2","ini":"2027-01-15","fim":"2027-01-18","nome":"Concílio Pastoral","fixo":1},
{"id":"mopa-3","ini":"2027-02-05","fim":"2027-02-09","nome":"Retiro Espiritual","fixo":1},
{"id":"mopa-4","ini":"2027-02-18","fim":"2027-02-27","nome":"10 Dias de Clamor","fixo":1},
{"id":"mopa-5","ini":"2027-02-20","fim":"2027-02-27","nome":"Programa Adorai","fixo":1},
{"id":"mopa-6","ini":"2027-03-01","fim":"2027-03-10","nome":"Lançamento do Sonhado Alto","fixo":1},
{"id":"mopa-7","ini":"2027-03-07","fim":"2027-03-10","nome":"Lançamento Sonhando Alto","fixo":1},
{"id":"mopa-8","ini":"2027-03-17","fim":"2027-03-20","nome":"Evangelibras","fixo":1},
{"id":"mopa-9","ini":"2027-03-20","fim":"2027-03-27","nome":"Evangelismo de Semana Santa","fixo":1},
{"id":"mopa-10","ini":"2027-04-03","fim":"2027-04-30","nome":"Evangelismo Master e Evangelismo Kids","fixo":1},
{"id":"mopa-11","ini":"2027-05-02","fim":"2027-05-08","nome":"S. de Oração Virtual para Diret. de Mordomia da I. local","fixo":1},
{"id":"mopa-12","ini":"2027-05-03","fim":"2027-05-15","nome":"Identidade Digital / Evangelismo nas Redes Sociais","fixo":1},
{"id":"mopa-13","ini":"2027-05-28","fim":"2027-05-30","nome":"RCC de Altamira","fixo":1},
{"id":"mopa-14","ini":"2027-06-01","fim":"2027-06-03","nome":"Concílio Pastoral MOPa","fixo":1},
{"id":"mopa-15","ini":"2027-06-11","fim":"2027-06-13","nome":"Fim de semana da família / Projeto tudo começa em casa","fixo":1},
{"id":"mopa-16","ini":"2027-06-20","fim":"2027-06-26","nome":"Semana de Decisão Jovem \\ Reencontro \\ Evangelismo Digital de Resgate","fixo":1},
{"id":"mopa-17","ini":"2027-07-03","fim":"2027-07-31","nome":"Missão Calebe / Evangelismo Digital com Robô Esperança e Classes Bíblicas NT / Escola Cristã de férias","fixo":1},
{"id":"mopa-18","ini":"2027-07-24","fim":"2027-07-31","nome":"Colheita do Calebe","fixo":1},
{"id":"mopa-19","ini":"2027-08-06","fim":"2027-08-07","nome":"Campais: Novo Repartimento, Monte Alegre, Porto de Moz, Rurópolis, Brasil Novo","fixo":1},
{"id":"mopa-20","ini":"2027-09-03","fim":"2027-09-04","nome":"Campais: Altamira, Novo Progresso, Jacareacanga, Assurini, Medicilândia, Pacajá","fixo":1},
{"id":"mopa-21","ini":"2027-09-05","fim":"2027-09-30","nome":"Evangelismo pastoral","fixo":1},
{"id":"mopa-22","ini":"2027-09-18","fim":"2027-09-25","nome":"Semana da Esperança","fixo":1},
{"id":"mopa-23","ini":"2027-10-01","fim":"2027-10-02","nome":"Campais: Itaituba, Anapu, Gurupá, IATAI","fixo":1},
{"id":"mopa-24","ini":"2027-10-15","fim":"2027-10-17","nome":"RCC de Santarém","fixo":1},
{"id":"mopa-25","ini":"2027-10-16","fim":"2027-10-23","nome":"Semana de Mordomia Cristã","fixo":1},
{"id":"mopa-26","ini":"2027-10-29","fim":"2027-11-01","nome":"Congresso do MM – Belém","fixo":1},
{"id":"mopa-27","ini":"2027-11-04","fim":"2027-11-07","nome":"Integração Polo das águas","fixo":1},
{"id":"mopa-28","ini":"2027-11-12","fim":"2027-11-14","nome":"EJC em Altamira","fixo":1},
{"id":"mopa-29","ini":"2027-11-18","fim":"2027-11-21","nome":"Integração- Anapu, Pacajá, Novo Repartimento 1, 2 e 3","fixo":1},
{"id":"mopa-30","ini":"2027-11-26","fim":"2027-11-28","nome":"Integração- Medicilândia, Altamira, Uruará\\IATAI e Placas","fixo":1},
{"id":"mopa-31","ini":"2027-12-03","fim":"2027-12-05","nome":"Integração- Itaituba\\Trairão, Novo Progresso\\Moraes de Almeida, Castelo dos Sonhos","fixo":1}];

/* ==========================================================
   2. REGRAS
   Estado do app, FUN e CAMPOS (funções da escala), dias de culto,
   mescla() e leSonoplastia() (só leitura da outra escala).
   ========================================================== */
let meus={},inicio=false,umMes=null,raw={},ext={},reg={},extErro=false,ras={},vis={},plan=false;
// junta o que está no seu banco com as escalas da sonoplastia e da regência (só leitura, nada é gravado lá)
// fora(): nomes que vêm de fora para um campo; quando existem, o campo fica travado
const fora=(id,k)=>k=='som'?ext[id]:k=='equipe'?reg[id]:undefined,ORIGEM={som:'sonoplastia',equipe:'regência'};
const ocultos=id=>String(vis[id]?.ocultar||'').split(',').filter(Boolean);
const linhasMopa=id=>MOPA[id]?MOPA[id].split('\n'):[];
function mescla(){vis=plan?{...raw,...ras}:raw;if(plan&&soSetor()){vis={...vis};for(const id in meus)vis[id]={...vis[id],...meus[id]}}dados={...vis};for(const id in dados)dados[id]={...dados[id],mopa:''};for(const [id,t] of Object.entries(MOPA))dados[id]={...vis[id],mopa:t.split('\n').filter((_,i)=>!ocultos(id).includes('d'+i)).join('\n')};for(const [id,x] of Object.entries(ext))dados[id]={...dados[id],som:dados[id]?.som||x.nomes};for(const [id,x] of Object.entries(reg))dados[id]={...dados[id],equipe:dados[id]?.equipe||x.nomes}}
let bancoAs='',somAs='';
// retrato do que está na tela: nas consultas automáticas só redesenha se algo mudou (evita a tela piscar)
const ordena=(k,v)=>v&&typeof v=='object'&&!Array.isArray(v)?Object.fromEntries(Object.entries(v).sort()):v;
const foto=()=>JSON.stringify([hojeId(),live,acesso,raw,ras,meus,deps,per,ext,reg],ordena);
const agora=()=>new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
const situacao=(id,tipo,texto)=>{$(id).className='st '+tipo;$(id).querySelector('span').textContent=texto};
async function leEscala(url){
  const r=await fetch(url,{cache:'no-store',signal:AbortSignal.timeout(10000)});if(!r.ok)throw 0;
  const novo={};
  for(const e of Object.values(await r.json()||{})){
    if(typeof e?.data!='string'||!/^\d{4}-\d{2}-\d{2}$/.test(e.data)||!e.sonoplasta)continue;
    (novo[e.data]??=new Set()).add(String(e.sonoplasta))}
  return Object.fromEntries(Object.entries(novo).map(([k,n])=>[k,{nomes:[...n].join(', ')}]));
}
async function leSonoplastia(quieto){
  const antes=quieto===true?foto():null;
  try{[ext,reg]=await Promise.all([leEscala(FONTE),leEscala(FONTE_REG)]);extErro=false}
  catch{extErro=true}
  if(!extErro){somAs=agora();situacao('stsom','ok','Atualizada · consultada às '+somAs)}
  else situacao('stsom','falha','Não atualizada · não consegui consultar'+(somAs?'. Nomes lidos às '+somAs:''));
  if(!extErro)guardaCopia();
  mescla();if(antes!==foto())draw();
}
let acesso={nivel:'ler',setores:[]},tri=null,aba=null,base=0,pbase=0,dados={},per=[...MOPA_P],pcol=null,pid=null,filtro='todos',col=null,live=false,aberto=null,desf=null,tt;
const FUN=[['preg','Pregador(a)'],['equipe','Equipe de Louvor'],['som','Sonoplastia'],['rec','Recepção'],['diac','Diáconos'],['diaca','Diaconisas'],['es','Escola Sabatina']],CAMPOS=['mopa','prog','obs','min','minr','preg','equipe','som','esp','rec','diac','diaca','es'];
// funções que só existem aos sábados
const SO_SABADO=['diac','diaca','es'],funDia=x=>FUN.filter(([k])=>x.w==6||!SO_SABADO.includes(k));
// ícones das funções
const IFUN={preg:'<path d="M12 7c-2-1.6-5-2-8-1.5v13c3-.5 6-.1 8 1.5 2-1.6 5-2 8-1.5v-13c-3-.5-6-.1-8 1.5zm0 0v13"/>',equipe:'<path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',som:'<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',rec:'<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.5 2.7-5.5 6-5.5s6 2 6 5.5M19 8v6M16 11h6"/>',diac:'<circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-4 3-6 7-6s7 2 7 6"/>',diaca:'<circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-4 3-6 7-6s7 2 7 6"/>',es:'<path d="M5 4h13v16H6a2 2 0 0 1 0-4h12M9 8h5"/>'};
const vazio=k=>plan?(k=='som'||k=='equipe'?'(Aguardando a informação)':'Definir'):k=='som'?'Não há informação':'A definir';
const tem=x=>!!(x&&CAMPOS.some(k=>x[k])),completa=x=>!!(x&&FUN.slice(0,3).every(([k])=>x[k]));
const parcial=x=>{const n=FUN.slice(0,3).filter(([k])=>x?.[k]).length;return n&&n<3?` data-parcial="${n}/3"`:''};
const gente=t=>String(t||'').split(/[,;\n]+/).map(n=>n.trim()).filter(Boolean),junta=t=>[...new Set(gente(t))].join(', ');
const quadroFun=(F,v)=>`<dl class="pv-esc">${F.map(([k,n])=>`<div class="${v[k]?'ok':'n'}"><dt><svg viewBox="0 0 24 24" aria-hidden="true">${IFUN[k]}</svg>${n}</dt>${v[k]?gente(v[k]).map(p=>`<dd>${esc(p)}</dd>`).join(''):`<dd>${esc(vazio(k))}</dd>`}</div>`).join('')}</dl>`;
const hojeId=()=>{const t=new Date();return `${t.getFullYear()}-${p2(t.getMonth()+1)}-${p2(t.getDate())}`};
const mopaDia=id=>(plan?!!MOPA[id]:!!dados[id]?.mopa)||per.some(p=>p.fixo&&p.ini<=id&&p.fim>=id&&(plan||!ocultos(id).includes(p.id)));
// culto oficial: quarta, sábado e domingo, salvo o que o administrador definir
const culto=x=>{const c=vis[x.id]?.culto;return c=='sim'||c!='nao'&&!!CL[x.w]};
const ehAdmin=()=>!$('acessos').hidden;
// fora do planejamento só aparece o dia que teve lançamento publicado
const lancado=id=>TUDO.some(k=>k!='mopa'&&raw[id]?.[k]);
const perVisivel=p=>plan||filtro=='mopa'||!p.fixo||DIAS.some(x=>x.id>=p.ini&&x.id<=p.fim&&lancado(x.id));
let pubf=''; // '' todos, 'pub' publicada, 'falta' falta publicar
// departamento: conta só os campos da própria área (rascunho do administrador em outro campo não muda a situação dela)
const publicado=id=>lancado(id)&&!meus[id]&&!(soSetor()?!!ras[id]&&TUDO.some(k=>pode(k)&&(ras[id][k]||'')!=(raw[id]?.[k]||'')):mudou(id));
const temDado=id=>mudou(id)||lancado(id)||!!meus[id];
const noPlano=x=>soSetor()?meusCampos(x).length>0&&!!(culto(x)||temDado(x.id)):true; // o administrador vê o mês inteiro no Planejamento
const passa=x=>plan&&pubf=='pub'?publicado(x.id)&&(!soSetor()||meusCampos(x).length>0):plan&&pubf=='falta'?!publicado(x.id)&&(noPlano(x)||culto(x)&&(!soSetor()||meusCampos(x).length>0)):plan?noPlano(x):!lancado(x.id)&&filtro!='mopa'?false:filtro=='todos'?!!(culto(x)||tem(dados[x.id])||mopaDia(x.id)):filtro=='culto'?culto(x):filtro=='min'?!!dados[x.id]?.min:filtro=='mopa'?mopaDia(x.id):CL[x.w]==filtro;
const faixa=p=>p.ini.slice(5,7)==p.fim.slice(5,7)?`${+p.ini.slice(8)} a ${+p.fim.slice(8)}`:`${+p.ini.slice(8)}/${p.ini.slice(5,7)} a ${+p.fim.slice(8)}/${p.fim.slice(5,7)}`;
const dura=p=>(Date.parse(p.fim)-Date.parse(p.ini))/864e5+1;
const doMes=m=>per.filter(p=>perVisivel(p)&&+p.ini.slice(5,7)<=m+1&&+p.fim.slice(5,7)>=m+1);
const noDia=id=>per.filter(p=>p.ini<=id&&p.fim>=id&&(p.fixo||dura(p)<=10));

/* ==========================================================
   3. ESCALA
   poeProxima(): cartão da próxima data. listaPdf(): eventos MOPa.
   draw(): redesenha a tela sempre que algo muda.
   ========================================================== */
// cartão da próxima data: dá para passar para as datas seguintes (setas ou deslizando)
let pos=0;
// diaAberto: painel do Planejamento
let trimestreInteiro=false,diaAberto=null,semana=null,soFalta=false,forcaDia=false;
function poeProxima(){
  const h=hojeId(),fila=DIAS.filter(x=>x.id>=h&&lancado(x.id));
  pos=0;
  const x=fila[pos];
  if(!x){$('prox').innerHTML='<p class="pv-nada">Ainda não há lançamentos publicados.</p>';return}
  const d=dados[x.id]||{},falta=Math.round((Date.parse(x.id)-Date.parse(h))/864e5),quando=falta==0?'Hoje':falta==1?'Amanhã':`Em ${falta} dias`;
  $('prox').innerHTML=`<div class="pv-topo"><span class="pv-rot">Próxima data</span><span class="pv-quando">${quando}</span></div>
  <div class="pv-cab"><div class="pv-data"><b>${x.d}</b><span>${MES[x.m].slice(0,3)}</span></div><div class="pv-txt"><strong>${esc(d.prog||SEM[x.w])}</strong><small>${d.prog?SEM[x.w]+', ':''}${x.d} de ${MES[x.m].toLowerCase()}</small><span class="pv-dep${d.min?'':' n'}">Departamento: ${esc(d.min||'A definir')}</span></div></div>
  ${d.mopa?`<p class="pv-mopa">Evento MOPa - ${esc(d.mopa)}</p>`:''}
  ${quadroFun(funDia(x),d)}`;
}

const nome=x=>`${SEM[x.w].toLowerCase()}, ${x.d} de ${MES[x.m].toLowerCase()}`;

const corM=()=>'';
const filtroPub=m=>`<div class="pubf" role="group" aria-label="Filtrar por publicação">${[['','Todos'],['pub','Escala publicada'],['falta','Falta publicar']].map(([v,t])=>`<button type="button" data-pf="${v}" data-k="pf${m}${v}" aria-pressed="${pubf==v}">${t}</button>`).join('')}</div>`;
// filtro "Eventos MOPa": o mês em lista, como no PDF (sem nomes da escala)
function listaPdf(m,M){
  const itens=[];
  for(const [id,t] of Object.entries(MOPA)){if(+id.slice(5,7)!=m+1)continue;
    const linhas=t.split('\n').filter((_,i)=>!ocultos(id).includes('d'+i));
    if(linhas.length)itens.push({ini:id,fim:id,dias:id.slice(8),linhas})}
  for(const p of per){if(!p.fixo||+p.ini.slice(5,7)!=m+1||DIAS.filter(x=>x.id>=p.ini&&x.id<=p.fim).every(x=>ocultos(x.id).includes(p.id)))continue;
    const dias=p.ini.slice(5,7)==p.fim.slice(5,7)?`${p.ini.slice(8)}-${p.fim.slice(8)}`:`${p.ini.slice(8)}/${p.ini.slice(5,7)}-${p.fim.slice(8)}/${p.fim.slice(5,7)}`;
    itens.push({ini:p.ini,fim:p.fim,dias,linhas:[p.nome]})}
  itens.sort((a,b)=>a.ini.localeCompare(b.ini)||a.fim.localeCompare(b.fim));
  return `<section class="mes pdf${aba==m?' ativo':''}" id="${M.toLowerCase().normalize('NFD').replace(/[^a-z]/g,'')}"><div class="quadro"><h2>${M} <small>${TEMA[m]||''}</small></h2><dl>${itens.map(i=>`<div><dt>${i.dias}</dt><dd>${i.linhas.map(esc).join('<br>')}</dd></div>`).join('')||'<p>Nenhum evento neste mês.</p>'}</dl></div></section>`;
}
let diaSel=null,diaTocado=false,verTudo=false;
const diaMes={}; // no trimestre, o dia tocado em cada calendário
// programação do dia escolhido no calendário
// o que foi publicado no site: campos lançados e eventos criados pelo administrador
const evAdm=id=>noDia(id).filter(p=>!p.fixo&&!ocultos(id).includes(p.id));
// dia publicado aparece com o card, mesmo sem nenhum campo preenchido
const temPost=id=>{const x=DIAS.find(y=>y.id==id);return CAMPOS.some(k=>k!='mopa'&&raw[id]?.[k])||evAdm(id).length>0||lancado(id)&&(culto(x)||raw[id]?.lancado=='sim')};
function painelDia(id){
  const x=DIAS.find(y=>y.id==id);if(!x||!temPost(id))return '';
  const pub=true,v=dados[id]||{},f=id.endsWith('01-01')&&v.mopa?'':FER[id.slice(5)];
  const ev=[v.mopa&&['MOPa',v.mopa.replace(/\n/g,' · ')],...noDia(id).filter(p=>!ocultos(id).includes(p.id)&&!String(v.mopa||'').includes(p.nome)).map(p=>[p.fixo?'MOPa':'Evento',`${p.nome} (${faixa(p)})`]),pub&&v.obs&&['Obs.',v.obs],f&&['Feriado',f]].filter(Boolean);
  const F=lancado(id)&&(culto(x)||FUN.some(([k])=>v[k]))?funDia(x):[];
  return `<div class="ds-cab"><span class="ds-data${pub?' pub':''}"><b>${x.d}</b><small>${MES[x.m].slice(0,3)}</small></span><div><h2>${esc(pub&&v.prog||SEM[x.w])}</h2><p>${SEM[x.w]}, ${x.d} de ${MES[x.m].toLowerCase()}</p></div><span class="ds-sit${pub?' pub':''}">${pub?'Publicado':'Não publicado'}</span></div>
  ${pub&&v.min?`<p class="ds-dep">Departamento: <b>${esc(v.min)}</b></p>`:''}${ev.map(([r,s])=>`<p class="ds-ev"><em>${r}</em> ${esc(s)}</p>`).join('')}
  ${F.length?quadroFun(F,v):`<p class="ds-nada">${culto(x)?'A escala deste dia ainda não foi publicada.':ev.length?'Não há escala de culto neste dia.':'Sem programação neste dia.'}</p>`}`;
}
function irParaData(id){
  if(!temPost(id))return;
  const linha=()=>document.querySelector(`#meses .lin[data-linha="${id}"]`);
  if(!linha()&&filtro!='todos'){filtro='todos';draw()}
  document.querySelectorAll('#meses .ds-mes').forEach(e=>e.remove());
  let alvo=linha();
  if(!alvo){ // dia sem linha na lista (só evento do administrador): mostra o quadro dele no topo do mês
    const lista=document.querySelector(`#meses .grade button[data-id="${id}"]`)?.closest('.mes').querySelector('.lista');if(!lista)return;
    alvo=document.createElement('section');alvo.className='ds-mes';alvo.innerHTML=painelDia(id);lista.prepend(alvo)}
  document.querySelectorAll('#meses .lin.sel,#meses .grade button.sel').forEach(e=>e.classList.remove('sel'));
  alvo.classList.add('sel');document.querySelector(`#meses .grade button[data-id="${id}"]`)?.classList.add('sel');
  alvo.tabIndex=-1;alvo.focus({preventScroll:true});alvo.scrollIntoView({behavior:'smooth',block:'start'});
}
function marcaDia(){
  if(!document.body.classList.contains('um')){
    const p=$('diasel');if(p)p.hidden=true;
    document.querySelectorAll('#meses .mes').forEach(mes=>{
      const botoes=[...mes.querySelectorAll('.grade button')];if(!botoes.length)return;
      const id=diaMes[botoes[0].dataset.id.slice(0,7)];
      botoes.forEach(b=>{const s=b.dataset.id==id;b.classList.toggle('sel',s);b.setAttribute('aria-pressed',s)});
      let q=mes.querySelector('.ds-mes');if(!id){q?.remove();return}
      if(!q){q=document.createElement('section');q.className='ds-mes';q.setAttribute('aria-live','polite');mes.querySelector('.quadro').after(q)}
      q.innerHTML=painelDia(id);
    });
    return;
  }
  if($('diasel'))$('diasel').hidden=false;
  document.querySelectorAll('#meses .grade button').forEach(b=>{const s=b.dataset.id==diaSel;b.classList.toggle('sel',s);b.setAttribute('aria-pressed',s)});
  const p=$('diasel');if(p)p.innerHTML=painelDia(diaSel)||'<p class="ds-nada">Nada publicado neste mês ainda.</p>';
}
function montaCal(){
  const m=$('meses'),botao=`<div class="vt"><button type="button" data-vt="">${verTudo?'← Voltar ao calendário':'Ver escala completa'}</button></div>`;
  if(verTudo){m.insertAdjacentHTML('afterbegin',botao);
    m.querySelectorAll('.grade button:not(.pub)').forEach(b=>{b.setAttribute('aria-disabled','true');b.tabIndex=-1});return}
  const dias=[...m.querySelectorAll('.grade button')].map(b=>b.dataset.id);
  if(!diaTocado||!dias.includes(diaSel)){diaTocado=false;const h=hojeId();diaSel=dias.find(i=>i>=h&&temPost(i))||dias.find(i=>temPost(i))||null}
  m.querySelectorAll('.grade button:not(.pub)').forEach(b=>{b.setAttribute('aria-disabled','true');b.tabIndex=-1});
  m.insertAdjacentHTML('beforeend','<section id="diasel" aria-live="polite"></section>'+botao);
  marcaDia();
}
function draw(){
  if(plan&&!edita()){plan=false;mescla()}
  if($('ac').open&&!$('pre').hidden)listaPre();
  document.body.classList.toggle('plan',plan);
  if(!plan&&!verTudo)filtro='todos';
  document.body.classList.toggle('soc',!plan&&!verTudo);document.body.classList.toggle('tudo',!plan&&verTudo);
  const foco=document.activeElement?.dataset?.k,h=hojeId();
  $('filtro').innerHTML=[['todos','Todos'],['qua','Quartas'],['sab','Sábados'],['dom','Domingos'],['min','Departamento'],['mopa','Eventos MOPa']].map(([k,t])=>`<button data-f="${k}" data-k="f${k}" aria-pressed="${filtro==k}">${t}</button>`).join('');
  if(tri===null){const p=DIAS.find(x=>x.id>=h&&lancado(x.id))||DIAS.find(x=>x.id>=h&&culto(x));tri=p?Math.floor(p.m/3):0}
  const cheios=[0,1,2,3].filter(t=>filtro=='mopa'||DIAS.some(x=>Math.floor(x.m/3)==t&&lancado(x.id))||per.some(p=>!p.fixo&&Math.floor((+p.ini.slice(5,7)-1)/3)<=t&&Math.floor((+p.fim.slice(5,7)-1)/3)>=t));
  const filtra=!plan;
  if(filtra&&cheios.length&&!cheios.includes(tri)){tri=cheios.find(t=>t>tri)??cheios[cheios.length-1];aba=tri*3;umMes=null}
  const nada=filtra&&!cheios.length;
  const cul=DIAS.filter(x=>culto(x)&&lancado(x.id)&&Math.floor(x.m/3)==tri),px=DIAS.find(x=>x.id>=h&&lancado(x.id)),cr=cul.filter(x=>completa(dados[x.id])).length,pd=px&&dados[px.id];
  $('resumo').textContent=`${cr} de ${cul.length} escalas completas`;
  poeProxima();
  if(aba===null)aba=px&&Math.floor(px.m/3)==tri?px.m:tri*3;
  $('titulo').textContent=nada?`Escala de ${ANO}`:`${plan?soSetor()?'Preenchimento':'Planejamento':'Escala'} do ${tri+1}º trimestre de ${ANO}`;
  $('tris').innerHTML=(filtra?cheios:[0,1,2,3]).map(t=>`<button type="button" data-t="${t}" data-k="t${t}" aria-pressed="${tri==t}">${t+1}º tri</button>`).join('');
  // na Escala dá para ver o trimestre inteiro ou um mês só
  const um=plan||trimestreInteiro?null:umMes!==null&&Math.floor(umMes/3)==tri?umMes:Math.floor(aba/3)==tri?aba:tri*3;
  const pdf=!plan&&filtro=='mopa';
  document.body.classList.toggle('um',um!==null&&!pdf);document.body.classList.toggle('pdf',pdf);
  if(pdf)$('titulo').textContent=`Eventos MOPa do ${tri+1}º trimestre de ${ANO}`;$('mesf').hidden=plan;
  $('mesf').innerHTML=[['','Trimestre'],...[0,1,2].map(i=>[tri*3+i,MES[tri*3+i]])].map(([v,t])=>`<button type="button" data-mf="${v}" data-k="mf${v}" aria-pressed="${um===(v===''?null:v)}">${t}</button>`).join('');
  $('abas').innerHTML=MES.map((M,m)=>Math.floor(m/3)!=tri?'':`<button type="button" class="b" data-m="${m}" data-k="m${m}" aria-pressed="${aba==m}">${M}</button>`).join('');
  if(plan){nomesUsados();desenhaPlano()}else{
  diaAberto=null;$('dia').hidden=true;
  $('meses').innerHTML=MES.map((M,m)=>{
    if(Math.floor(m/3)!=tri||um!==null&&m!=um)return '';
    if(pdf)return listaPdf(m,M);
    const n=new Date(ANO,m+1,0).getDate(),ini=new Date(ANO,m,1).getDay();
    let g=SEM.map(s=>`<span aria-hidden="true">${s.slice(0,3)}</span>`).join('')+'<span></span>'.repeat(ini);
    for(let d=1;d<=n;d++){
      const x=DIAS.find(y=>y.m==m&&y.d==d),id=`${ANO}-${p2(m+1)}-${p2(d)}`,f=FER[id.slice(5)],t=id==h?' hoje':'';
      const sai=plan||lancado(id),cl=sai&&culto(x)?CL[x.w]||'dom':'';
      // na Escala: marca os dias com programação e os feriados, com o motivo
      const ev=plan?[]:[dados[id]?.mopa&&'Evento MOPa: '+dados[id].mopa,lancado(id)&&dados[id]?.prog,...noDia(id).filter(p=>dura(p)<=10&&!ocultos(id).includes(p.id)&&!String(dados[id]?.mopa||'').includes(p.nome)).map(p=>`${p.nome} (${faixa(p)})`)].filter(Boolean);
      const dep=!plan&&lancado(id)&&dados[id]?.min;
      const info=plan?[]:[f&&'Feriado: '+f,dep&&'Departamento responsável: '+dep,...ev].filter(Boolean);
      g+=`<button type="button" class="${!plan&&temPost(id)?'pub ':''}${ev.length||dep?'evento ':''}${f&&!plan?'feriado ':''}${cl||'liv'}${sai&&(cl?completa(dados[id]):tem(dados[id])||mopaDia(id))?' ok':''} ${corM(dados[id]?.min)}${(plan?pubf:sai)&&!passa(x)?' off':''}${f?' fer':''}${t}${plan&&mudou(id)?' novo':''}" data-id="${id}" data-k="g${id}"${sai?parcial(dados[id]):''}${info.length?` data-info="${esc(info.join('\n'))}"`:''} aria-label="${nome(x)}${info.length?', '+esc(info.join(', ')):''}, ${!sai?'sem lançamento':cl?(completa(dados[id])?'escala completa':'escala incompleta')+(dados[id]?.min?', '+esc(dados[id].min):''):mopaDia(id)?'evento da MOPa':tem(dados[id])?'com programação':'sem programação'}">${d}</button>`;
    }
    g+='<span class="d fim"></span>'.repeat(42-ini-n);
    const L=DIAS.filter(x=>x.m==m&&passa(x));
    const fe=Object.entries(FER).filter(([k])=>+k.slice(0,2)==m+1).map(([k,v])=>`${+k.slice(3)}: ${v}`).join(' · ');
    return `<section class="mes${aba==m?' ativo':''}" id="${M.toLowerCase().normalize('NFD').replace(/[^a-z]/g,'')}"><div class="quadro"><h2>${M}</h2><p class="tema">Tema da MOPa: ${TEMA[m]||'a definir'}</p><div class="grade" style="--n:${Math.floor((ini+n)/7)}">${g}</div><ul class="leg">${DIAS.filter(x=>x.m==m&&(plan||lancado(x.id))&&dados[x.id]?.min).map(x=>`<li class="${corM(dados[x.id].min)}">${x.d}: ${esc(dados[x.id].min)}</li>`).join('')}</ul><p class="fers">${fe}</p>${plan?'':'<p class="chave"><span class="c1">Publicado</span></p>'}</div>
    <div class="lista"><div class="per"><h3>Eventos de vários dias</h3>${doMes(m).map(p=>plan&&!p.fixo&&geral()?`<button data-p="${esc(p.id)}" data-k="p${m}${esc(p.id)}"><b>${esc(faixa(p))}</b><span>${esc(p.nome)}</span></button>`:`<div class="fixo"><b>${esc(faixa(p))}</b><span>${esc(p.nome)}</span></div>`).join('')||'<p class="dica">Nenhum neste mês.</p>'}${plan&&geral()?`<button class="mais" data-n="${m}" data-k="n${m}">Adicionar evento</button>`:''}</div>${plan?filtroPub(m):''}<div class="topo"><p>${L.length} ${L.length==1?'data':'datas'}</p>${plan&&soSetor()?'':`<button class="b" data-c="${m}" data-k="c${m}" ${L.length?'':'disabled'} aria-label="Copiar escala de ${M}">Copiar escala</button>`}</div>${L.map(x=>{
      const v=dados[x.id],o=tem(v),f=x.id.endsWith('01-01')&&v?.mopa?'':FER[x.id.slice(5)],mi=`<span class="mi${v?.min?'':' sem'}">Departamento: ${esc(v?.min||'A definir')}</span>`,t=v?.prog||SEM[x.w],pp=noDia(x.id).filter(p=>!MOPA[x.id]?.includes(p.nome)&&(plan||!ocultos(x.id).includes(p.id))).map(p=>`${p.fixo?'Evento MOPa - ':''}${p.nome} (${faixa(p)})`);
      const sub=[v?.mopa&&'Evento MOPa - '+v.mopa,v?.obs];
      const serve=lancado(x.id)&&(culto(x)||FUN.some(([k])=>v?.[k])),F=serve?funDia(x):[];
      const avisos=[v?.mopa&&['MOPa',v.mopa.replace(/\n/g,' · ')],...pp.map(s=>s.startsWith('Evento MOPa - ')?['MOPa',s.slice(14)]:['Evento',s]),v?.obs&&['Obs.',v.obs],f&&['Feriado',f]].filter(Boolean);
      return `<article class="lin cd${o?'':' vazio'}" data-linha="${x.id}"><span class="cd-data"><b>${x.d}</b><small>${SEM[x.w].slice(0,3)}</small></span><div class="cd-info"><h3>${esc(t)}</h3>${lancado(x.id)&&v?.min?`<span class="cd-dep">${esc(v.min)}</span>`:''}${avisos.map(([r,s])=>`<p><em>${r}</em> ${esc(s)}</p>`).join('')}</div><div class="cd-serve">${F.length?quadroFun(F,v||{}):''}</div></article>`}).join('')||(plan||filtro=='mopa'||DIAS.some(x=>x.m==m&&lancado(x.id))?(plan&&soSetor()&&!pubf?'<p>Nada para preencher neste mês.</p>':'<p>Nenhuma data neste filtro.</p>'):'<p>Nada publicado neste mês ainda.</p>')}</div></section>`}).join('')+(pdf?'':LEGENDA);
  montaCal();
  }
  const menu=edita()||ehAdmin();$('planejar').querySelector('b').textContent=soSetor()?'Preencher':'Planejamento';$('planejar').querySelector('small').textContent=soSetor()?'Minha parte da escala':'Preencher e publicar';if(!menu)inicio=false;document.body.classList.toggle('inicio',inicio);$('vinicio').hidden=!menu;$('planejar').hidden=!edita();$('tadm').hidden=!ehAdmin();$('vnotif').hidden=!geral()&&!soSetor();
  marcaMenu();
  barraPlano();
  painelAdm();
  $('dlista').innerHTML=deps.map(d=>`<li><span>${esc(d.nome)}</span><button type="button" data-dx="${esc(d.id)}" data-k="x${esc(d.id)}" aria-label="Excluir ${esc(d.nome)}">Excluir</button></li>`).join('')||'<li class="dica">Nenhum departamento cadastrado.</li>';
  for(const i of['prox','filtro','resumo'])$(i).hidden=plan;
  if(nada||pdf)$('resumo').hidden=true;if(pdf)$('prox').hidden=true;
  $('tris').hidden=nada;if(nada)$('mesf').hidden=true;$('meses').hidden=$('abas').hidden=nada;
  if(foco)document.querySelector(`[data-k="${foco}"]`)?.focus({preventScroll:true});
}

/* ==========================================================
   4. AÇÕES
   Quem pode editar, toast(), texto() do "Copiar escala", cliques e janela de evento.
   ========================================================== */
const geral=()=>acesso.nivel=='geral';
const soSetor=()=>acesso.nivel=='departamento';
const meusCampos=x=>funDia(x).filter(([k])=>pode(k));
const pode=k=>geral()||acesso.nivel=='departamento'&&acesso.setores.includes(k=='equipe'||k=='esp'?'louv':k);
const edita=()=>geral()||acesso.nivel=='departamento'&&acesso.setores.length>0;
const lib=()=>{for(const k of['psalvar','papagar'])$(k).disabled=!live};
function toast(s,u){clearTimeout(tt);desf=u||null;$('toast').firstElementChild.textContent=s;$('toast').lastElementChild.hidden=!u;$('toast').hidden=false;tt=setTimeout(()=>$('toast').hidden=true,7000)}
const texto=m=>{const L=DIAS.filter(x=>x.m==m&&passa(x)&&(culto(x)||tem(dados[x.id])));const P=doMes(m);return `*${MES[m]} de ${ANO}${TEMA[m]?': '+TEMA[m]:''}*\n\n`+(P.length?P.map(p=>`*${faixa(p)}:* ${p.nome}`).join('\n')+'\n\n':'')+L.map(x=>{const v=dados[x.id];return `*${p2(x.d)}/${p2(m+1)}, ${SEM[x.w].toLowerCase()}:* `+((['Departamento: '+(v?.min||'a definir'),v?.prog?.replace(/\n/g,' / ')||SEM[x.w],v?.mopa&&'Evento MOPa - '+v.mopa.replace(/\n/g,' / '),v?.obs].filter(Boolean).join(' | ')))+(culto(x)||FUN.some(([k])=>v?.[k])?funDia(x).map(([k,n])=>`\n${n}: ${v?.[k]||(k=='som'?'não há informação':'a definir')}`).join(''):'')}).join('\n\n')};
document.addEventListener('click',async e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.t){tri=+b.dataset.t;aba=tri*3;umMes=null;draw()}
  else if(b.dataset.pm!==undefined){aba=+b.dataset.pm;diaAberto=null;draw()}
  else if(b.dataset.ps!==undefined){semana=b.dataset.ps===''?null:+b.dataset.ps;draw()}
  else if(b.dataset.dia){if(!plan)return;const id=b.dataset.dia;
    if((e.ctrlKey||e.metaKey)&&geral()){marc.has(id)?marc.delete(id):marc.add(id);draw()}else abreDia(id)}
  else if(b.dataset.fecha!==undefined){diaAberto=null;draw()}
  else if(b.dataset.todos!==undefined){const L=visiveis().map(x=>x.id),todos=L.every(i=>marc.has(i));L.forEach(i=>todos?marc.delete(i):marc.add(i));draw()}
  else if(b.dataset.limpa!==undefined){marc.clear();draw()}
  else if(b.dataset.revisar!==undefined){await revisa()}
  else if(b.dataset.concluir){if(geral()){marc.add(b.dataset.concluir);diaAberto=null;draw();await revisa()}else{diaAberto=null;draw()}}
  else if(b.dataset.voltar){const id=b.closest('[data-linha]').dataset.linha,k=b.dataset.voltar;
    fila=fila.then(()=>gravaDia(id,{[k]:''})).then(()=>{forcaDia=true;draw()})}
  else if(b.dataset.retirar)await retirar([b.dataset.retirar]);
  else if(b.dataset.retirarSel!==undefined)await retirar(noArEscolhidos());
  else if(b.dataset.falta){const L=DIAS.filter(x=>Math.floor(x.m/3)==tri&&falta(x)),x=L.find(y=>y.id>b.dataset.falta)||L[0];if(x){aba=x.m;abreDia(x.id)}else toast('Não há mais dias faltando neste trimestre.')}
  else if(b.dataset.novo)abreP('',{ini:b.dataset.novo,fim:b.dataset.novo});
  else if(b.dataset.pf!==undefined){pubf=b.dataset.pf;draw()}
  else if(b.dataset.mf!==undefined){trimestreInteiro=b.dataset.mf==='';umMes=trimestreInteiro?null:+b.dataset.mf;if(umMes!==null)aba=umMes;draw()}
  else if(b.dataset.m){aba=+b.dataset.m;draw()}
  else if(b.dataset.f){filtro=b.dataset.f;try{localStorage.setItem('filtro',filtro)}catch{}draw()}
  else if(b.dataset.p)abreP(b.dataset.p);
  else if(b.dataset.n!==undefined)abreP('',{ini:`${ANO}-${p2(+b.dataset.n+1)}-01`,fim:`${ANO}-${p2(+b.dataset.n+1)}-01`});
  else if(b.dataset.dx){const d=deps.find(x=>x.id==b.dataset.dx);if(!d||!live||!confirm(`Excluir o departamento "${d.nome}" da lista?`))return;
    try{await dcol.grava(d.id,null,dcol.versao(d.id));toast('Departamento excluído.')}catch{toast('Não foi possível excluir.')}}
  else if(b.dataset.cl){if(!plan||!live||!ehAdmin())return;const x=DIAS.find(y=>y.id==b.dataset.cl);
    fila=fila.then(async()=>{const marca=!cultoP(x);if(!await gravaDia(x.id,{culto:marca==!!CL[x.w]?'':marca?'sim':'nao'}))toast('Não foi possível salvar.')})}
  else if(b.dataset.vt!==undefined){verTudo=!verTudo;filtro='todos';draw();scrollTo({top:0,behavior:'smooth'})}
  else if(b.dataset.id&&!plan&&!verTudo){if(!temPost(b.dataset.id))return;diaSel=b.dataset.id;diaTocado=true;diaMes[diaSel.slice(0,7)]=diaSel;marcaDia();if(!document.body.classList.contains('um'))document.querySelector(`#meses .grade button[data-id="${diaSel}"]`)?.closest('.mes').querySelector('.ds-mes')?.scrollIntoView({behavior:'smooth',block:'nearest'});
    else if(matchMedia('(max-width:899px)').matches)$('diasel').scrollIntoView({behavior:'smooth',block:'nearest'})}
  else if(b.dataset.id&&!plan){irParaData(b.dataset.id)}
  else if(b.dataset.id){if(!plan&&b.dataset.info&&matchMedia('(hover:none)').matches)return;document.querySelector(`[data-linha="${b.dataset.id}"]`)?.scrollIntoView({block:'center'})}
  else if(b.dataset.c){const t=texto(+b.dataset.c);try{await navigator.clipboard.writeText(t);toast(`Escala de ${MES[b.dataset.c].toLowerCase()} copiada.`)}catch{$('manual').value=t;$('cp').showModal();$('manual').select()}}
});
function abreP(id,r){
  const p=r||per.find(x=>x.id==id);if(!p)return;
  pid=id;pbase=pcol?.versao(id)||0;$('pdt').textContent=id?'Editar evento':'Novo evento';
  $('pnome').value=p.nome||'';$('pini').value=p.ini||'';$('pfim').value=p.fim||'';
  $('papagar').hidden=!id;for(const k of['pnome','pini','pfim'])$(k).readOnly=!geral();$('perro').textContent=live?'':'Carregando os dados salvos…';lib();
  if(!$('pd').open)$('pd').showModal();
}
async function salvaP(v){
  const id=pid||crypto.randomUUID(),a=per.find(x=>x.id==id),ant=a&&{nome:a.nome,ini:a.ini,fim:a.fim};
  $('psalvar').disabled=$('papagar').disabled=true;$('perro').textContent='';
  try{const nova=await pcol.grava(id,v,pbase);$('pd').close();toast(v?'Evento salvo.':'Evento excluído.',async()=>{try{await pcol.grava(id,ant||null,nova);toast('Desfeito.')}catch{toast('Não foi possível desfazer.')}})}
  catch(e){$('perro').textContent=e?.code=='42501'?'Seu nível de acesso não permite esta alteração.':e?.message=='mudou'?'Outra pessoa alterou este item enquanto você editava. Copie o que digitou, feche e abra de novo.':'Não foi possível salvar. Verifique a conexão e se seu acesso continua ativo.'}
  lib();
}
$('pform').onsubmit=e=>{e.preventDefault();if(!live)return;const v={nome:$('pnome').value.trim(),ini:$('pini').value,fim:$('pfim').value};
  if(!v.nome||v.fim<v.ini){$('perro').textContent=v.nome?'O fim precisa ser igual ou posterior ao início.':'Informe o nome do evento.';return}salvaP(v)};
$('papagar').onclick=()=>{if(confirm('Excluir este evento?'))salvaP(null)};$('pfechar').onclick=()=>$('pd').close();$('pd').addEventListener('close',()=>pid=null);
$('cpf').onclick=()=>$('cp').close();
$('toast').lastElementChild.onclick=()=>{const u=desf;$('toast').hidden=true;u?.()};
try{const f=localStorage.getItem('filtro');if(['todos','culto','qua','sab','dom','min','vazias','mopa'].includes(f))filtro=f}catch{}

/* ==========================================================
   5. PLANEJAMENTO
   linhaPlano() e linhaSetor(): os cards. gravaDia(): salva no rascunho.
   publica(): publica, fecha os cards e mostra o aviso de sucesso.
   ========================================================== */
// ---------- Planejamento (rascunho até publicar) ----------
let colr=null,psel=null,fila=Promise.resolve();
let deps=[],dcol=null;
const LEGENDA=`<ul class="legenda" id="leg" aria-label="Legenda"><li><i></i>Sábado e domingo</li><li><i style="border-color:#6fa3d8"></i>Quarta</li><li><i style="background:#036"></i>Escala completa</li><li>2/3: faltam funções</li><li><i style="border-color:#e1ebf5;background:#e1ebf5"></i>Outro dia com evento MOPa</li><li><u>9</u>: feriado</li></ul>`;
const marc=new Set(),extra=new Set(),abertos=new Set(); // dias marcados para publicar; dias sem evento abertos pela grade
const TUDO=[...CAMPOS,'culto','ocultar','lancado'];
const salvo=id=>ras[id]||raw[id]||{};
const plano=id=>soSetor()?{...salvo(id),...meus[id]}:salvo(id);
const cultoP=x=>{const c=plano(x.id).culto;return c=='sim'||c!='nao'&&!!CL[x.w]};
const mudou=id=>!!ras[id]&&TUDO.some(k=>(ras[id][k]||'')!=(raw[id]?.[k]||''));
const pendentes=m=>DIAS.filter(x=>x.m==m&&mudou(x.id)).length;
const ROTULO={min:'Departamento',prog:'Igreja local',minr:'Descrição do ministério',obs:'Observação',...Object.fromEntries(FUN)};
const doTri=()=>DIAS.filter(x=>Math.floor(x.m/3)==tri);
const escolhidos=()=>doTri().filter(x=>marc.has(x.id)).map(x=>x.id);
const pendentesTri=()=>doTri().filter(x=>mudou(x.id)).map(x=>x.id);
const novidade=id=>mudou(id)||marc.has(id)&&!lancado(id);
// o que vai para a revisão: os dias marcados; sem marcação, tudo o que mudou no trimestre
const alvo=()=>(escolhidos().length?escolhidos():pendentesTri()).filter(novidade);
function barraPlano(){
  $('barra').hidden=!plan;$('selbar').hidden=!plan||!geral()||!escolhidos().length;if(!plan)return;
  const tira=$('selbar').querySelector('[data-retirar-sel]'),fora=noArEscolhidos().length;tira.hidden=!fora;tira.disabled=!live;tira.lastElementChild.innerHTML=`Retirar<i> da escala</i> (${fora})`;
  $('barra').classList.toggle('so',soSetor());
  if(soSetor()){
    const n=Object.keys(meus).length;
    $('pstatus').textContent=n?`${quantos(n)} para enviar`:'Preencha e toque em Enviar publicação.';
    $('publicar').textContent='Enviar publicação';$('publicar').hidden=false;$('publicar').disabled=!live||!n;$('descartar').hidden=true;return}
  const n=alvo().length,p=pendentesTri().length,s=escolhidos().length;
  $('publicar').textContent=n?`Revisar e publicar (${n})`:'Revisar e publicar';
  $('pstatus').textContent=p?`${quantos(p)} com mudança não publicada`:'Tudo publicado';
  $('seltxt').textContent=`${quantos(s)} selecionado${s==1?'':'s'}`;
  $('selbar').querySelector('[data-revisar]').hidden=!n;
  // com datas marcadas e nada pendente, a barra de seleção ocupa o lugar da barra de publicar
  $('barra').hidden=geral()&&s>0&&!p;$('selbar').classList.toggle('sozinha',$('barra').hidden);
  requestAnimationFrame(()=>document.documentElement.style.setProperty('--barra-alt',$('barra').offsetHeight+'px'));
  $('publicar').hidden=$('descartar').hidden=!geral();$('publicar').disabled=!live||!n;$('descartar').disabled=!live||!p;
}
async function revisa(){
  await fila;const L=alvo();
  if(!L.length){toast('Não há nada novo para publicar.');return}
  $('rvlista').innerHTML=DIAS.filter(x=>L.includes(x.id)).map(x=>{const v=dados[x.id]||{},F=funDia(x),sem=F.filter(([k])=>!v[k]).map(f=>f[1]);
    return `<article><div><b>${x.d} de ${MES[x.m].toLowerCase()} · ${esc(v.prog||SEM[x.w])}</b><button type="button" class="link" data-rved="${x.id}">Editar</button></div>${v.min?`<p>Departamento: ${esc(v.min)}</p>`:''}<p>${F.filter(([k])=>v[k]).map(([k,n])=>`${n}: ${esc(v[k])}`).join(' · ')||'Sem nomes'}</p>${v.obs?`<p>Observação: ${esc(v.obs)}</p>`:''}${sem.length&&culto(x)?`<p class="sem">Sem nome: ${sem.join(', ')}</p>`:''}</article>`}).join('');
  $('rvn').textContent=`Os membros verão ${quantos(L.length)}.`;$('rv').showModal();
}
function nomesUsados(){
  $('listas').innerHTML=['min',...FUN.map(f=>f[0])].map(k=>{const n=new Set();[...Object.values(dados),...Object.values(ras)].forEach(v=>k=='min'?v.min&&n.add(v.min):gente(v[k]).forEach(x=>n.add(x)));
    return `<datalist id="lista-${k}">${[...n].sort().map(x=>`<option value="${esc(x)}">`).join('')}</datalist>`}).join('');
}
const autoria=id=>colr?.autor(id)?'Rascunho. '+colr.autor(id):col?.autor(id)?col.autor(id).replace('Última alteração:','Publicado por'):'';
// balões com os nomes de um campo da escala
// Louvor e Sonoplastia vêm do departamento; o administrador pode alterar
function campoEscala(x,v,k,n){
  const veio=fora(x.id,k),manda=!!veio&&geral(),fixo=!!veio&&!manda,livre=!fixo&&pode(k),obriga=false,nomes=gente(fixo?veio.nomes:v[k]),rot=`, ${x.d} de ${MES[x.m].toLowerCase()}`;
  const alterado=manda&&!!salvo(x.id)[k]&&salvo(x.id)[k]!=veio.nomes;
  const origem=(k=='som'||k=='equipe')?(alterado?'Alterado pelo administrador':veio?'Lançado pelo departamento':''):'';
  return `<div class="pessoas${nomes.length?' cheio':''}"><span class="rot">${n}${obriga?' (obrigatório)':''}</span>${origem?`<span class="origem">${origem}${alterado?`<button type="button" class="link" data-voltar="${k}">Voltar ao do departamento</button>`:''}</span>`:''}<div class="caixa">${nomes.map(p=>balao(p,livre)).join('')}${fixo?'':`<input class="campo" data-add="${k}" data-k="e${x.id}${k}" aria-label="${n}${rot}" autocomplete="off" maxlength="80" placeholder="${nomes.length?'Adicionar outro + Enter':vazio(k)}"${obriga&&!nomes.length?' required aria-required="true"':''}${obriga?' data-obriga="1"':''}${livre?'':' disabled'}>`}</div>${fixo?'':`<input type="hidden" data-c="${k}" value="${esc(v[k])}">`}</div>`;
}
// ---------- Planejamento: tabela do mês e painel do dia ----------
const temNome=(x,F)=>F.some(([k])=>dados[x.id]?.[k]);
const minhas=x=>soSetor()?meusCampos(x):funDia(x);
const completo=x=>{const F=minhas(x);return F.length>0&&F.every(([k])=>dados[x.id]?.[k])};
const falta=x=>(culto(x)||temNome(x,minhas(x)))&&!completo(x);
const visiveis=()=>DIAS.filter(x=>x.m==aba&&(semana===null||x.w==semana)&&(!soFalta||falta(x))&&(!soSetor()||noPlano(x)));
function estadoDia(x){
  if(soSetor()){if(meus[x.id])return ['Não enviado','av'];if(publicado(x.id))return ['Publicada','ok'];if(mudou(x.id))return ['Aguardando publicação','av']}
  else{if(mudou(x.id))return marc.has(x.id)?['Em revisão','rv']:['Rascunho','av'];if(lancado(x.id))return ['Publicada','ok']}
  if(!culto(x)&&!temNome(x,funDia(x)))return ['Sem escala','nd'];
  return completo(x)?['Completa','ok']:['Falta preencher','av'];
}
const SELO={preg:'Pregação',equipe:'Música',som:'Sonoplastia',rec:'Recepção',diac:'Diáconos',diaca:'Diaconisas',es:'Escola Sabatina'};
const peloAdm=x=>{const q=dados[x.id]?.quem||{};return [...new Set(meusCampos(x).filter(([k])=>dados[x.id]?.[k]&&q[k]?.adm&&!(meus[x.id]&&k in meus[x.id])).map(([k])=>q[k].nome))]};
function abreDia(id){diaAberto=id;forcaDia=true;draw();$('dia').querySelector('[data-fecha]')?.focus({preventScroll:true})}
function calendarioPlano(m){
  const ini=new Date(ANO,m,1).getDay(),n=new Date(ANO,m+1,0).getDate(),antes=new Date(ANO,m,0).getDate();
  let g=['D','S','T','Q','Q','S','S'].map(s=>`<i aria-hidden="true">${s}</i>`).join('');
  for(let i=ini-1;i>=0;i--)g+=`<span>${antes-i}</span>`;
  for(const x of DIAS.filter(y=>y.m==m)){const f=FER[x.id.slice(5)],clica=!soSetor()||noPlano(x);
    g+=clica?`<button type="button" data-dia="${x.id}" data-k="g${x.id}" class="${culto(x)?'culto ':''}${completo(x)&&temNome(x,funDia(x))?'comp ':''}${f?'fer ':''}${marc.has(x.id)?'marc ':''}${diaAberto==x.id?'sel':''}" aria-label="${x.d} de ${MES[m].toLowerCase()}: ${estadoDia(x)[0]}${f?', '+f:''}">${x.d}</button>`:`<span class="neste">${x.d}</span>`}
  for(let d=1;(ini+n+d-1)%7;d++)g+=`<span>${d}</span>`;
  return `<aside class="pl-cal" aria-label="Calendário do mês"><h2>${MES[m]} ${ANO}</h2><div>${g}</div><p><span class="c1">Completo</span><span class="c2">Culto</span><span class="c3">Feriado</span></p></aside>`;
}
function desenhaPlano(){
  if(Math.floor(aba/3)!=tri)aba=tri*3;
  const seg=(at,val,atual,t)=>`<button type="button" data-${at}="${val}" data-k="${at}${val}" aria-pressed="${atual}">${t}</button>`;
  // cabeçalho: trimestre, mês (obrigatório), dia da semana e "só o que falta"
  $('pbar').innerHTML=`<label class="pl-tri">Trimestre<select data-tri data-k="ptri">${[0,1,2,3].map(t=>`<option value="${t}"${tri==t?' selected':''}>${t+1}º trimestre</option>`).join('')}</select></label>
  <div class="pl-seg" role="group" aria-label="Mês">${[0,1,2].map(i=>seg('pm',tri*3+i,aba==tri*3+i,MES[tri*3+i])).join('')}</div>
  <div class="pl-seg" role="group" aria-label="Dia da semana">${[['','Todos'],['6','Sábados'],['0','Domingos'],['3','Quartas']].map(([v,t])=>seg('ps',v,(semana===null?'':String(semana))===v,t)).join('')}</div>
  <label class="pl-so"><input type="checkbox" data-so data-k="pso"${soFalta?' checked':''}> Só o que falta</label>`;
  const L=visiveis(),todos=L.length>0&&L.every(x=>marc.has(x.id));
  $('meses').innerHTML=`<div class="pl">${calendarioPlano(aba)}<div class="pl-tab">
  <div class="pl-h">${geral()?`<button type="button" class="pl-cx" data-todos data-k="ptodos" aria-pressed="${todos}" aria-label="Selecionar todos os dias mostrados"><i></i></button>`:''}<div><span>Data</span><span>Programação</span><span>Escala</span><span>Situação</span></div></div>
  ${L.map(x=>{const v=dados[x.id]||{},[st,cor]=estadoDia(x),F=minhas(x),mostra=culto(x)||temNome(x,F);
    return `<div class="pl-l${marc.has(x.id)?' marc':''}${diaAberto==x.id?' sel':''}">${geral()?`<label class="pl-cx"><input type="checkbox" data-marca="${x.id}" data-k="c${x.id}" aria-label="Selecionar ${x.d} de ${MES[x.m].toLowerCase()}"${marc.has(x.id)?' checked':''}></label>`:''}<button type="button" data-dia="${x.id}" data-k="d${x.id}"><span class="pl-d"><b>${x.d}</b><small>${SEM[x.w].slice(0,3)}</small></span><span class="pl-p"><b>${esc(v.prog||SEM[x.w])}</b>${v.min?`<small>${esc(v.min)}</small>`:''}</span><span class="pl-f">${mostra?F.map(([k,n])=>`<i class="${v[k]?'on':''}" title="${n}: ${esc(v[k]||'sem nome')}">${n.replace('Equipe de ','').replace('(a)','')}</i>`).join(''):'<em>Sem escala</em>'}</span><span class="pl-s ${cor}">${st}</span></button></div>`}).join('')||'<p class="pl-nada">Nada faltando neste filtro.</p>'}
  </div></div>`;
  desenhaDia();
}
function desenhaDia(){
  const caixa=$('dia'),x=DIAS.find(y=>y.id==diaAberto);
  if(!x){caixa.hidden=true;caixa.innerHTML='';return}
  // não redesenha enquanto há texto digitado e ainda não guardado
  const a=document.activeElement,digitando=a&&caixa.contains(a)&&a.matches('input[type=text],input.campo,textarea.campo')&&(a.dataset.add?a.value!='':a.value!=a.defaultValue);
  if(!forcaDia&&digitando&&caixa.firstElementChild?.dataset.linha==x.id)return;
  forcaDia=false;
  const v=dados[x.id]||{},rot=`, ${x.d} de ${MES[x.m].toLowerCase()}`,F=minhas(x),feitos=F.filter(([k])=>v[k]).length,ok=completo(x);
  const attr=(k,n)=>`class="campo" data-c="${k}" data-k="e${x.id}${k}" aria-label="${n}${rot}" autocomplete="off"${geral()?'':' disabled'}`;
  const L=soSetor()?DIAS.filter(noPlano):DIAS,i=L.findIndex(y=>y.id==x.id),vai=(j,t,r)=>L[j]?`<button type="button" data-dia="${L[j].id}" data-k="n${t}" aria-label="${r}">${t}</button>`:`<button type="button" disabled aria-label="${r}">${t}</button>`;
  const mopa=[...linhasMopa(x.id).map((t,j)=>['d'+j,t]),...noDia(x.id).filter(p=>p.fixo&&!MOPA[x.id]?.includes(p.nome)).map(p=>[p.id,`${p.nome} (${faixa(p)})`])];
  const outros=noDia(x.id).filter(p=>!p.fixo),fer=FER[x.id.slice(5)];
  const noAr=publicado(x.id),[st]=estadoDia(x);
  caixa.hidden=false;
  caixa.innerHTML=`<div class="dw" data-linha="${x.id}" data-ver="${colr?.versao(x.id)||0}">
  <div class="dw-t"><div>${vai(i-1,'‹','Dia anterior')}<h2>${SEM[x.w].slice(0,3)}, ${x.d} de ${MES[x.m].toLowerCase()}</h2>${vai(i+1,'›','Próximo dia')}<button type="button" data-fecha data-k="fecha" aria-label="Fechar painel">×</button></div>
  <span>${esc(fer||st)}</span><progress max="${F.length||1}" value="${feitos}" aria-label="Funções preenchidas"></progress><span role="status" class="${ok?'ok':'av'}">${ok?'Todas as funções preenchidas':`${feitos} de ${F.length} funções preenchidas`}</span></div>
  <div class="dw-c">
  ${ok?`<div class="dw-ok">✓ Dia completo!<button type="button" class="b" data-falta="${x.id}">Próxima falta →</button></div>`:''}
  ${mopa.length?`<div class="bloco azul"><h4>Eventos MOPa</h4>${mopa.map(([c,t])=>`<label class="ev"><input type="checkbox" data-mopa="${c}" data-k="e${x.id}${c}" aria-label="Mostrar na tela principal: ${esc(t)}${rot}"${ocultos(x.id).includes(c)?'':' checked'}${geral()?'':' disabled'}><span>${esc(t)}</span></label>`).join('')}</div>`:''}
  ${outros.length||geral()?`<div class="dw-ev">${outros.map(p=>geral()?`<button type="button" class="link" data-p="${esc(p.id)}">${esc(p.nome)} (${faixa(p)}) · editar</button>`:`<span>${esc(p.nome)} (${faixa(p)})</span>`).join('')}${geral()?`<button type="button" class="link" data-novo="${x.id}">+ Adicionar evento</button>`:''}</div>`:''}
  ${geral()?`<h4>Programação</h4>
  <label>Título do dia<input ${attr('prog','Título do dia')} maxlength="600" placeholder="${SEM[x.w]}" value="${esc(v.prog)}"></label>
  <label>Departamento<select ${attr('min','Departamento')}><option value="">Definir</option>${[...new Set([...deps.map(d=>d.nome),v.min].filter(Boolean))].map(n=>`<option${n==v.min?' selected':''}>${esc(n)}</option>`).join('')}</select></label>`
  :`<p class="dica">${[v.prog||SEM[x.w],v.min&&'Departamento: '+v.min,!pode('preg')&&v.preg&&'Pregador(a): '+v.preg].filter(Boolean).map(esc).join(' · ')}</p>`}
  ${soSetor()&&peloAdm(x).length?`<p class="dica">Preenchido pelo Administrador: ${esc(peloAdm(x).join(', '))}</p>`:''}
  <h4>Escala</h4>${F.map(([k,n])=>campoEscala(x,v,k,n)).join('')}
  ${geral()?`<label>Observação<textarea ${attr('obs','Observação')} rows="2" maxlength="600">${esc(v.obs)}</textarea></label>`:''}
  <p class="dica">${esc(autoria(x.id))}</p></div>
  <span class="estado" role="status"></span>
  <div class="dw-r">${geral()?`<button type="button" class="b p" data-concluir="${x.id}" data-k="concl"${noAr||!live?' disabled':''}>${noAr?'✓ Publicado':'Concluir e revisar'}</button>${lancado(x.id)?`<button type="button" class="b retirar" data-retirar="${x.id}" data-k="ret"${live?'':' disabled'}>Retirar da escala</button>`:''}`:'<button type="button" class="b p" data-fecha>Pronto</button>'}</div></div>`;
}
const balao=(p,tira)=>`<span class="balao">${esc(p)}${tira?`<button type="button" data-tirar="${esc(p)}" aria-label="Excluir ${esc(p)}">×</button>`:''}</span>`;
// guarda a nova lista de um campo da escala e dispara o salvamento
function guardaPessoas(campo,nomes){
  const h=campo.querySelector('input[type=hidden]'),add=campo.querySelector('[data-add]');
  h.value=nomes.join(', ');add.placeholder=nomes.length?'Adicionar':vazio(add.dataset.add);
  if(add.dataset.obriga)add.required=!nomes.length;
  h.dispatchEvent(new Event('change',{bubbles:true}));
}
function somaPessoas(add,texto){
  const campo=add.closest('.pessoas'),antes=gente(campo.querySelector('input[type=hidden]').value),novos=gente(texto).filter(p=>!antes.includes(p));
  if(!novos.length)return;
  const nomes=[...new Set([...antes,...novos])];
  if(nomes.join(', ').length>300){toast('A lista de nomes ficou grande demais.');return}
  add.insertAdjacentHTML('beforebegin',[...new Set(novos)].map(p=>balao(p,true)).join(''));guardaPessoas(campo,nomes);
}
function fechaNome(add){const t=add.value;add.value='';somaPessoas(add,t)}
for(const raiz of [$('meses'),$('dia')]){
raiz.addEventListener('input',e=>{const a=e.target;if(!a.dataset?.add||!/[,;]/.test(a.value))return;
  const partes=a.value.split(/[,;]/),resto=partes.pop();a.value=resto.trimStart();somaPessoas(a,partes.join(','))});
raiz.addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.dataset?.add){e.preventDefault();fechaNome(e.target)}});
raiz.addEventListener('change',e=>{if(e.target.dataset?.add)fechaNome(e.target)});
// o toque no × não tira o cursor do campo, para a tela não se mexer no meio do toque
raiz.addEventListener('mousedown',e=>{if(e.target.closest('[data-tirar]'))e.preventDefault()});
raiz.addEventListener('click',e=>{const b=e.target.closest('[data-tirar]');if(!b)return;
  const campo=b.closest('.pessoas'),nomes=gente(campo.querySelector('input[type=hidden]').value).filter(p=>p!==b.dataset.tirar);
  b.parentElement.remove();guardaPessoas(campo,nomes)});
}
// salva uma data no rascunho; "ver" é a versão que está na tela
async function gravaDia(id,muda,cartao){
  const estado=cartao?.querySelector('.estado');
  const v=Object.fromEntries(TUDO.map(k=>[k,salvo(id)[k]||'']));Object.assign(v,muda);v.mopa='';
  if(TUDO.every(k=>v[k]==(salvo(id)[k]||'')))return true;
  try{const ver=cartao?+cartao.dataset.ver:colr.versao(id);const nova=await colr.grava(id,v,ver);
    if(cartao){cartao.dataset.ver=nova;estado.textContent='Salvo no rascunho.';estado.classList.remove('falha')}return true}
  catch(e){if(estado){estado.classList.add('falha');toast('Não foi salvo. Veja o aviso no dia.');estado.textContent=e?.code=='42501'?'Seu nível de acesso não permite esta alteração.':e?.message=='mudou'?'Outra pessoa alterou esta data. Toque em Início, volte ao Planejamento e refaça a sua mudança.':'Não foi possível salvar. Verifique a conexão.'}return false}
  finally{barraPlano()}
}
document.addEventListener('change',e=>{
  const el=e.target;
  if(el.dataset.tri!==undefined){tri=+el.value;aba=tri*3;diaAberto=null;draw();return}
  if(el.dataset.so!==undefined){soFalta=el.checked;draw();return}
  if(el.dataset.marca){el.checked?marc.add(el.dataset.marca):marc.delete(el.dataset.marca);draw();return}
  if(!el.closest('#dia'))return;
  const ev=el.dataset.mopa,k=ev?'ocultar':el.dataset.c,linha=el.closest('[data-linha]');if(!k||!plan||!live)return;
  const id=linha.dataset.linha,x=DIAS.find(y=>y.id==id);
  const valor=ev?el.checked:k=='culto'?(el.checked==!!CL[x.w]?'':el.checked?'sim':'nao'):FUN.some(f=>f[0]==k)?junta(el.value):el.value.trim();
  if(soSetor()){
    meus[id]={...meus[id],[k]:valor};if(valor==(salvo(id)[k]||''))delete meus[id][k];if(!Object.keys(meus[id]).length)delete meus[id];
    linha.querySelector('.estado').textContent='';mescla();draw();return}
  const antes=salvo(id)[k]||'',novo=ev?[...String(plano(id).ocultar||'').split(',').filter(c=>c&&c!=ev),...valor?[]:[ev]].sort().join(','):valor;
  fila=fila.then(()=>new Promise(r=>setTimeout(r))).then(()=>gravaDia(id,{[k]:novo},linha)).then(ok=>{
    if(ok&&novo!=antes)toast('Alterado.',()=>{fila=fila.then(()=>gravaDia(id,{[k]:antes})).then(()=>{forcaDia=true;draw()})});
    if(ok&&(ev||k=='culto'||fora(id,k))){forcaDia=true;draw()}});
});
const publica=async ids=>{
  const {error}=await sb.rpc('publicar',{dias:ids});
  // publicou: desmarca e fecha todos os cards
  if(!error){ids.forEach(i=>marc.delete(i));diaAberto=null;avisaLeitores()}
  await carrega();if(error)toast('Não foi possível publicar.');else $('sucesso').showModal();return !error;
};
// tira uma ou várias datas da escala publicada; o preenchimento volta para o Planejamento como rascunho
const noArEscolhidos=()=>escolhidos().filter(lancado);
async function retirar(ids){
  const uma=ids.length==1;
  if(!ids.length||!confirm(`Retirar ${uma?dia(ids[0]):quantos(ids.length)} da escala?\n\n${uma?'':ids.map(dia).join(', ')+'\n\n'}Quem só lê deixa de ver ${uma?'essa data':'essas datas'}. O preenchimento continua salvo no Planejamento.`))return;
  await fila;let feitas=0,erro=null;
  for(const id of ids){const {error}=await sb.rpc('retirar',{dia:id});if(error){erro=error;break}feitas++;marc.delete(id)}
  if(feitas){avisaLeitores();await carrega();mescla();draw()}
  toast(erro?(erro.code=='PGRST202'?'Falta rodar o script regra-retirar.sql no Supabase.':`${feitas} de ${quantos(ids.length)} retiradas. Verifique a conexão e tente de novo.`)
    :`${uma?'Retirado':quantos(feitas)+' retirados'} da escala. Continua salvo no Planejamento.`);
}
const quantos=n=>`${n} ${n==1?'dia':'dias'}`;
async function enviaSetor(){
  await fila;let falhou=0;
  $('publicar').disabled=true;
  const enviados=[];
  for(const id of Object.keys(meus)){const muda={...meus[id]};if(await gravaDia(id,muda)){enviados.push([id,muda]);delete meus[id]}else falhou++}
  // data já publicada: o banco coloca direto na escala. Busca de novo para saber o que entrou de fato.
  if(enviados.length){await carrega();avisaLeitores()}
  mescla();draw();
  const noAr=enviados.filter(([id,muda])=>lancado(id)&&Object.entries(muda).every(([k,v])=>(raw[id]?.[k]||'')==v)).length,espera=enviados.length-noAr;
  toast(falhou?`Não foi possível enviar ${quantos(falhou)}. Verifique a conexão e tente de novo.`
    :!espera?'Publicado na escala.':!noAr?'Enviado. Aguardando publicação.':`${quantos(noAr)} na escala e ${quantos(espera)} aguardando publicação.`);
}
$('publicar').onclick=async()=>{
  if(soSetor()){await enviaSetor();return}
  await revisa();
};
$('rvvoltar').onclick=()=>$('rv').close();
$('rvlista').onclick=e=>{const b=e.target.closest('[data-rved]');if(!b)return;e.stopPropagation();$('rv').close();const x=DIAS.find(y=>y.id==b.dataset.rved);aba=x.m;abreDia(x.id)};
$('rvpub').onclick=async()=>{
  $('rvpub').disabled=true;
  try{await fila;const L=alvo();$('rv').close();if(!L.length)return;
    for(const id of L.filter(i=>!lancado(i)&&!mudou(i)))if(!await gravaDia(id,{lancado:'sim'}))return toast('Não foi possível salvar. Verifique a conexão.');
    await publica(L)}
  finally{$('rvpub').disabled=false}
};
$('descartar').onclick=async()=>{
  await fila;const L=pendentesTri();
  if(!L.length||!confirm(`Descartar a mudança não publicada de ${quantos(L.length)}? Isso não pode ser desfeito.`))return;
  const {error}=await sb.from('rascunho').delete().in('id',L);
  if(!error)L.forEach(i=>marc.delete(i));
  await carrega();toast(error?'Não foi possível descartar.':'Rascunho descartado.');
};
const entraPlano=v=>{plan=v;diaAberto=null;semana=null;soFalta=false;marc.clear();mescla();draw();scrollTo({top:0,behavior:'instant'})};
addEventListener('beforeunload',e=>{if(soSetor()&&Object.keys(meus).length)e.preventDefault()});
$('planejar').onclick=()=>{if(edita()){inicio=false;entraPlano(true)}};
const saiPlano=async()=>{
  if(soSetor()){await fila;const n=Object.keys(meus).length;
    if(n&&!confirm(`Você tem ${quantos(n)} sem enviar. Sair e perder o que preencheu?`))return false;
    meus={};entraPlano(false);return true}
  await fila;const L=escolhidos().filter(mudou);
  if(L.length&&geral()&&live&&confirm(`${quantos(L.length)} marcado(s) ainda não aparece(m) na tela principal. Publicar agora?\n\nOK publica. Cancelar sai sem publicar e guarda o rascunho.`)){if(!await publica(L))return false}
  entraPlano(false);return true;
};
const vai=()=>{draw();scrollTo({top:0,behavior:'instant'})};
// números do sistema: saem do que o banco já guarda (cadastros, último acesso e histórico)
let adm={pessoas:null,hist:null,em:0,erro:false,lendo:false};
async function leAdm(){
  if(adm.lendo||Date.now()-adm.em<20000)return;adm.lendo=true;
  try{const [p,h]=await Promise.all([sb.from('perfis').select('*').order('criado_em'),sb.from('historico').select('*').order('n',{ascending:false}).limit(500)]);
    adm.erro=!!(p.error||h.error);if(!p.error)adm.pessoas=p.data||[];if(!h.error)adm.hist=h.data||[]}catch{adm.erro=true}
  adm.em=Date.now();adm.lendo=false;painelAdm();
}
const haQuanto=t=>{if(!t)return 'nunca entrou';const m=Math.max(0,Math.round((Date.now()-Date.parse(t))/6e4));return m<2?'agora há pouco':m<60?`há ${m} min`:m<1440?`há ${Math.round(m/60)} h`:m<2880?'ontem':`há ${Math.round(m/1440)} dias`};
function painelAdm(){
  const mostra=ehAdmin()&&document.body.classList.contains('inicio');
  document.body.classList.toggle('adm',ehAdmin());
  document.querySelector('#inicio h1').textContent=ehAdmin()?'Painel administrativo':`Calendário de ${ANO}`;
  let el=$('painel');
  if(!mostra){el?.remove();return}
  if(!el){el=document.createElement('div');el.id='painel';$('inicio').append(el)}
  leAdm();
  const h=hojeId(),px=DIAS.find(x=>x.id>=h&&culto(x)),t=px?Math.floor(px.m/3):0;
  const meses=[0,1,2].map(i=>{const m=t*3+i,c=DIAS.filter(x=>x.m==m&&culto(x));return {nome:MES[m],total:c.length,feitos:c.filter(x=>lancado(x.id)).length}});
  const total=meses.reduce((s,m)=>s+m.total,0),feitos=meses.reduce((s,m)=>s+m.feitos,0),pend=Object.keys(ras).filter(mudou).length;
  const P=adm.pessoas,H=adm.hist,n=v=>v===null?(adm.erro?'—':'…'):v,dias=d=>Date.now()-d*864e5;
  const ativos=P&&P.filter(p=>!p.excluido_em&&(p.admin||(p.aprovado_por||[]).length>=(acesso.minimo||2))),pedidos=P&&P.filter(p=>!p.excluido_em&&!p.admin&&(p.aprovado_por||[]).length<(acesso.minimo||2)).length;
  const pubs=H&&H.filter(x=>x.tabela=='agenda'),p30=pubs&&pubs.filter(x=>Date.parse(x.em)>=dias(30)).length;
  const semana=ativos&&ativos.filter(p=>Date.parse(p.ultimo_acesso)>=dias(7)).length;
  const card=(rot,val,det,extra='')=>`<div class="kpi"><span>${rot}</span><b>${val}</b><small>${det}</small>${extra}</div>`;
  const barra=(a,b)=>`<i class="bar" role="img" aria-label="${a} de ${b}"><i style="width:${b?Math.round(a/b*100):0}%"></i></i>`;
  const ultimos=ativos&&[...ativos].sort((a,b)=>(Date.parse(b.ultimo_acesso)||0)-(Date.parse(a.ultimo_acesso)||0)).slice(0,5);
  const nomeP=p=>p.nome||String(p.email||'').split('@')[0];
  const oQue=x=>x.tabela=='agenda'?`${x.acao=='apagou'?'Removeu':x.acao=='criou'?'Publicou':'Atualizou'} a data ${dia(x.item)}`:x.tabela=='rascunho'?`Salvou o rascunho de ${dia(x.item)}`:x.tabela=='perfis'?'Alterou um acesso':x.tabela=='departamentos'?'Alterou um departamento':'Alterou um evento';
  const lista=(itens,vazio)=>itens===null?`<p class="nada">${adm.erro?'Não foi possível carregar.':'Carregando…'}</p>`:itens.length?`<ul>${itens.join('')}</ul>`:`<p class="nada">${vazio}</p>`;
  el.innerHTML=`<div class="kpis">
    ${card(`Cultos publicados · ${t+1}º tri`,`${feitos}<em>/${total}</em>`,`${total?Math.round(feitos/total*100):0}% do trimestre`,barra(feitos,total))}
    ${card('Publicações',n(p30),'datas publicadas ou atualizadas em 30 dias')}
    ${card('Aguardando publicação',pend,pend?'datas com rascunho salvo':'nada pendente')}
    ${card('Acessos recentes',n(semana),'pessoas entraram nos últimos 7 dias')}
    ${card('Usuários ativos',n(ativos&&ativos.length),pedidos?`${pedidos} ${pedidos==1?'pedido':'pedidos'} de acesso aguardando`:'nenhum pedido pendente')}
  </div>
  <div class="blocos">
    <section><h2>Publicação por mês</h2>${meses.map(m=>`<div class="mm"><span>${m.nome}</span>${barra(m.feitos,m.total)}<b>${m.feitos}/${m.total}</b></div>`).join('')}</section>
    <section><h2>Últimos acessos</h2>${lista(ultimos&&ultimos.map(p=>`<li><span>${esc(nomeP(p))}</span><small>${haQuanto(p.ultimo_acesso)}</small></li>`),'Ninguém cadastrado ainda.')}</section>
    <section><h2>Atividade recente</h2>${lista(H&&H.slice(0,6).map(x=>`<li><span>${esc(oQue(x))}<i>${esc(x.por||'Sem usuário')}</i></span><small>${haQuanto(x.em)}</small></li>`),'Nenhuma alteração ainda.')}</section>
  </div>`;
}
$('vinicio').onclick=async()=>{if(plan&&!await saiPlano())return;inicio=true;vai()};
$('vescala').onclick=()=>{inicio=false;vai()};
$('tadm').onclick=()=>$('acessos').click();

/* ==========================================================
   6. BANCO
   Supabase: tela(), carregaPublico(), tabela() (ler e gravar) e inicia() (sessão).
   ========================================================== */
const cfg=window.CONFIG||{};
let sb=null,eu=null,canal=null,entrou=null;
// quem publica manda um sinal (sem dados) e quem só lê busca a escala de novo em poucos segundos
let radio=null,esperaAviso=0;
function ligaRadio(){
  if(radio)return;
  radio=sb.channel('aviso').on('broadcast',{event:'mudou'},()=>{
    if(eu||document.hidden)return; // quem fez login já recebe direto do banco
    clearTimeout(esperaAviso);esperaAviso=setTimeout(()=>carregaPublico(true),500+Math.random()*1500);
  }).subscribe();
}
const avisaLeitores=()=>{try{radio?.send({type:'broadcast',event:'mudou',payload:{}})}catch{}}; // se falhar, vale a atualização de 5 em 5 minutos
let modoLogin='entrar',recuperando=/type=recovery/.test(location.hash),erroLink=/error_code=/.test(location.hash);
function modo(m){
  modoLogin=m;$('lerro').textContent='';$('senha').value=$('senha2').value='';
  document.querySelectorAll('#login [data-em]').forEach(e=>e.hidden=!e.dataset.em.split(' ').includes(m));
  document.querySelector('.modos').hidden=m=='nova';
  document.querySelectorAll('.modos button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.modo==m));
  $('rsenha').textContent=m=='nova'?'Nova senha':'Senha';$('senha').autocomplete=m=='entrar'?'current-password':'new-password';
  $('lbtn').textContent={entrar:'Entrar',criar:'Criar conta',esqueci:'Enviar link para trocar a senha',nova:'Salvar nova senha'}[m];
}
const tela=(msg,login,sair)=>{modo('entrar');$('app').hidden=true;$('entrada').hidden=false;$('estado').textContent=msg;$('login').hidden=!login;$('sair2').hidden=!sair;$('voltar').hidden=false;
  $('entrada').dataset.tipo=/aprovado/.test(msg)?'espera':/verificar|carregar|config/.test(msg)?'erro':'';$('recarregar').hidden=$('entrada').dataset.tipo!='erro'};
// a animação de abertura fica um tempo mínimo na tela, para terminar sem "piscar"
const TEMPO_ABERTURA=document.documentElement.classList.contains('rapido')?0:3000;
let desde=0; // quando a animação começou (0 = ao abrir a página)
const tempoMinimo=()=>new Promise(r=>setTimeout(r,Math.max(0,TEMPO_ABERTURA-(performance.now()-desde))));
// leitura sem login: só o que foi publicado, sem e-mails nem autoria
// cópia da última escala pública neste aparelho: ao recarregar, ela aparece na hora (sem passar pela tela vazia)
const COPIA='7lib-publico';
function guardaCopia(){if(eu)return;try{localStorage.setItem(COPIA,JSON.stringify({raw,per:per.filter(p=>!p.fixo),ext,reg}))}catch{}}
function usaCopia(){
  try{const c=JSON.parse(localStorage.getItem(COPIA));if(!c?.raw)return false;
    raw=c.raw;ext=c.ext||{};reg=c.reg||{};per=[...MOPA_P,...(c.per||[])].sort((a,b)=>a.ini.localeCompare(b.ini)||a.fim.localeCompare(b.fim));mescla();return true}
  catch{return false}
}
// aviso para quem só lê: diz o que mudou (adicionada, alterada ou removida) e em qual data; some sozinho
let someAviso=0;
const dataLonga=id=>{const t=new Date(id.slice(0,10)+'T12:00').toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long',year:'numeric'});return t[0].toUpperCase()+t.slice(1)};
const ICONES={add:'<path d="M12 7v10M7 12h10"/>',alt:'<path d="M7.5 16.5l.6-3 6.6-6.6a1.7 1.7 0 0 1 2.4 2.4l-6.6 6.6z"/>',rem:'<path d="M7 12h10"/>'};
const NOMES={add:'adicionada',alt:'alterada',rem:'removida'};
function mudancas(antes,depois){
  const igual=(a,b)=>JSON.stringify(a,ordena)===JSON.stringify(b,ordena);
  return [...new Set([...Object.keys(antes),...Object.keys(depois)])].sort()
    .map(id=>({id,tipo:!(id in antes)?'add':!(id in depois)?'rem':igual(antes[id],depois[id])?'':'alt'})).filter(m=>m.tipo);
}
function avisoAtualizada(lista){
  let el=$('atualizada');
  if(!el){el=document.createElement('div');el.id='atualizada';el.setAttribute('role','status');el.onclick=()=>el.classList.remove('ver');document.body.appendChild(el)}
  const tipos=new Set(lista.map(m=>m.tipo)),tipo=tipos.size==1?lista[0].tipo:'alt',n=lista.length;
  const titulo=!n?'Eventos atualizados':n==1?'Escala '+NOMES[tipo]:tipos.size==1?n+' datas '+NOMES[tipo]+'s':n+' datas atualizadas';
  const linhas=!n?['O calendário de eventos mudou.']:n==1?[dataLonga(lista[0].id)]
    :[...lista.slice(0,3).map(m=>dataLonga(m.id)+(tipos.size>1?' · '+NOMES[m.tipo]:'')),...(n>3?['e mais '+(n-3)]:[])];
  el.dataset.tipo=tipo;
  el.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11"/>'+ICONES[tipo]+'</svg><div><b>'+titulo+'</b>'+linhas.map(l=>'<span>'+esc(l)+'</span>').join('')+'</div>';
  requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('ver')));
  clearTimeout(someAviso);someAviso=setTimeout(()=>{el.classList.remove('ver');setTimeout(()=>{if(!el.classList.contains('ver'))el.textContent=''},400)},7000);
}
async function carregaPublico(quieto){
  const tinha=Object.keys(raw).length>0,dadosAntes=JSON.stringify([raw,per],ordena),agendaAntes=raw;
  const antes=quieto===true?foto():null;
  const {data,error}=await sb.rpc('escala_publica');
  if(eu&&live)return;
  $('tentar').hidden=!(error||!data);
  if(error||!data){$('aviso').textContent='Não foi possível carregar a escala. Verifique a conexão e recarregue a página.'}
  else{$('aviso').textContent='';raw=Object.fromEntries(data.agenda.map(r=>[r.id,r.dados]));
    per=[...MOPA_P,...data.periodos.map(r=>({id:r.id,...r.dados}))].filter(p=>p.nome&&p.ini&&p.fim).sort((a,b)=>a.ini.localeCompare(b.ini)||a.fim.localeCompare(b.fim));guardaCopia()}
  mescla();if(antes!==foto())draw();
  if(tinha&&!error&&data&&dadosAntes!==JSON.stringify([raw,per],ordena))avisoAtualizada(mudancas(agendaAntes,raw));
}
async function abrePublico(){
  acesso={nivel:'ler',setores:[]};inicio=false;
  $('acessos').hidden=true;$('fab').hidden=false;document.body.classList.add('publico');$('sair').hidden=true;
  const copia=usaCopia();
  ligaRadio();
  // primeira visita: não mostra o calendário vazio enquanto busca
  const mostra=()=>{$('entrada').hidden=true;$('app').hidden=false;marcaMenu()};
  if(!copia){$('app').hidden=true;$('entrada').hidden=false;$('entrada').dataset.tipo='carregando'}
  draw();
  const busca=Promise.all([carregaPublico(true),leSonoplastia(true)]);
  if(!copia)await Promise.race([busca,new Promise(r=>setTimeout(r,4000))]);
  await tempoMinimo();if(!eu)mostra();
}
function tabela(nomeT,aplica){
  let ver={},autor={};
  return {
    versao:id=>ver[id]||0,
    autor:id=>autor[id],
    async le(){const {data,error}=await sb.from(nomeT).select('id,dados,versao,por,em');if(error)throw error;
      autor=Object.fromEntries(data.filter(r=>r.por).map(r=>[r.id,`Última alteração: ${r.por}, em ${new Date(r.em).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'})}`]));
      ver=Object.fromEntries(data.map(r=>[r.id,r.versao]));aplica(data)},
    // ver = versão que a pessoa estava vendo; 0 = item novo
    async grava(id,v,antes){
      let q;
      if(!antes){if(!v)return 0;q=sb.from(nomeT).insert({id,dados:v,versao:1})}
      else if(v)q=sb.from(nomeT).update({dados:v,versao:antes+1}).eq('id',id).eq('versao',antes);
      else q=sb.from(nomeT).delete().eq('id',id).eq('versao',antes);
      const {data,error}=await q.select('versao');
      if(error)throw error.code=='23505'?new Error('mudou'):error;
      if(!data.length)throw new Error('mudou');
      if(nomeT=='agenda'||nomeT=='periodos')avisaLeitores();
      await this.le().then(draw).catch(()=>{});
      return v?data[0].versao:0;
    }
  };
}
const carrega=async quieto=>{
  const antes=quieto===true?foto():null;
  const n=await sb.rpc('meu_acesso');if(n.data)acesso=n.data;
  try{await Promise.all([col.le(),pcol.le(),colr.le(),dcol.le()]);live=true;$('aviso').textContent='';bancoAs=agora();situacao('stbanco','ok','Conectado · atualizado às '+bancoAs)}
  catch{live=false;situacao('stbanco','falha','Sem resposta'+(bancoAs?'. Dados lidos às '+bancoAs:'')+(ehAdmin()?'. Se o projeto pausou, reative no painel do Supabase.':'. Avise o responsável.'))}
  lib();if(antes!==foto())draw();carregaNotas();
};
async function inicia(sessao){
  const uid=sessao?.user?.id||null;
  if(uid&&uid===entrou)return;
  entrou=uid;eu=sessao?.user||null;live=false;plan=false;pubf='';meus={};raw={};ras={};ext={};reg={};notas=[];mescla();per=[...MOPA_P];deps=[];
  if(canal){sb.removeChannel(canal);canal=null}
  document.querySelectorAll('dialog[open]').forEach(d=>d.close());
  if(!eu)return abrePublico();
  $('fab').hidden=true;document.body.classList.remove('publico');$('tentar').hidden=true;$('sair').hidden=false;
  await sb.rpc('registrar_acesso');
  const [m,a,n]=await Promise.all([sb.rpc('eh_membro'),sb.rpc('eh_admin'),sb.rpc('meu_acesso')]);
  if(n.data)acesso=n.data;else acesso={nivel:'ler',setores:[]};
  if(m.error||a.error){entrou=null;return tela('Não foi possível verificar seu acesso. Recarregue a página. Se continuar, o banco de dados pode estar pausado: avise o responsável.',false,true)}
  if(!m.data){entrou=null;return tela(`Você entrou como ${eu.email}. O acesso ainda precisa ser aprovado pelos responsáveis. Depois da aprovação, recarregue a página. São aceitos e-mails de provedores conhecidos, como Gmail, Outlook, Hotmail, Yahoo e iCloud.`,false,true)}
  // com login: fica na tela da logo até os dados chegarem e só então mostra o sistema, já pronto
  $('login').hidden=$('voltar').hidden=$('sair2').hidden=$('recarregar').hidden=true;if($('entrada').dataset.tipo!='carregando')desde=performance.now(); // veio do formulário de login
  $('entrada').dataset.tipo='carregando';
  $('acessos').hidden=!a.data;
  inicio=edita()||ehAdmin();
  col=tabela('agenda',l=>{raw=Object.fromEntries(l.map(r=>[r.id,r.dados]));mescla()});
  colr=tabela('rascunho',l=>{ras=Object.fromEntries(l.map(r=>[r.id,r.dados]));mescla()});
  dcol=tabela('departamentos',l=>deps=l.map(r=>({id:r.id,nome:r.dados.nome})).filter(d=>d.nome).sort((a,b)=>a.nome.localeCompare(b.nome)));
  pcol=tabela('periodos',l=>per=[...MOPA_P,...l.map(r=>({id:r.id,...r.dados}))].filter(p=>p.nome&&p.ini&&p.fim).sort((a,b)=>a.ini<b.ini?-1:a.ini>b.ini?1:a.fim<b.fim?-1:1));
  ligaRadio();
  canal=sb.channel('calendario').on('postgres_changes',{event:'*',schema:'public'},()=>carrega(true)).subscribe();
  const limite=new Promise(r=>setTimeout(r,4000)); // fonte lenta não prende a tela
  await Promise.race([Promise.all([carrega(),leSonoplastia()]),limite]);
  await Promise.race([(async()=>{while(adm.lendo)await new Promise(r=>setTimeout(r,50))})(),limite]);
  await tempoMinimo();
  if(entrou!==uid)return;
  $('entrada').hidden=true;$('app').hidden=false;marcaMenu();
}

/* ==========================================================
   7. NOTIFICAÇÕES
   Monta, filtra e conta as notificações.
   ========================================================== */
// Notificações: o que foi adicionado, alterado ou removido (Administrador / Acesso Geral)
let notas=[],nfiltro='',nvisto=0,naberto=0;
const chaveVisto=()=>'notif-visto-'+(eu?.id||'')+(soSetor()?'-'+acesso.setores.join('.'):'');
const lido=()=>{try{return +localStorage.getItem(chaveVisto())||0}catch{return nvisto}};
const marcaLido=n=>{nvisto=n;try{localStorage.setItem(chaveVisto(),n)}catch{}};
function eventos(h){
  const quando=h.em,base={n:h.n,quem:h.por||'Sem usuário',quando},d=h.dados||{},a=h.antes;
  if(h.tabela=='perfis')return [{...base,tipo:'rem',titulo:'Acesso de '+(d.nome||d.email||''),det:h.acao=='apagou o cadastro de'?'Cadastro apagado':'Acesso excluído'}];
  if(h.tabela=='departamentos'||h.tabela=='periodos'){
    const coisa=h.tabela=='departamentos'?'Departamento':'Evento';
    return [{...base,tipo:h.acao=='criou'?'add':h.acao=='apagou'?'rem':'alt',titulo:`${coisa}: ${d.nome||''}`,det:a&&a.nome&&a.nome!=d.nome?`${a.nome} → ${d.nome}`:''}]}
  const [ano,mes,dd]=h.item.split('-').map(Number),data=`${SEM[new Date(ano,mes-1,dd).getDay()]}, ${dd} de ${MES[mes-1].toLowerCase()}`;
  const onde=h.tabela=='agenda'?'Publicado':'Falta publicar';
  if(h.acao=='apagou')return [{...base,tipo:'rem',titulo:data,det:'Dia removido da escala',onde}];
  if(h.acao=='alterou'&&!a)return [{...base,tipo:'alt',titulo:data,det:Object.entries(d).filter(([k,v])=>v&&k!='quem').map(([k,v])=>`${CAMPO[k]||k}: ${v}`).join(' · '),onde}];
  const antes=a||{};
  return [...new Set([...Object.keys(antes),...Object.keys(d)])].filter(k=>k!='quem').map(k=>{
    const v=String(antes[k]||''),n=String(d[k]||'');if(v==n)return null;
    const oculto=k=='ocultar';
    return {...base,tipo:oculto?'alt':!v?'add':!n?'rem':'alt',titulo:`${CAMPO[k]||(FUN.find(f=>f[0]==k)||[])[1]||k} · ${data}`,det:oculto?'Mudou o que aparece da MOPa':!v?n:!n?v:`${v} → ${n}`,onde}}).filter(Boolean);
}
const TIPO={add:'Adição',alt:'Alteração',rem:'Remoção'};
function contaNotas(){
  const v=lido(),q=notas.filter(x=>x.n>v&&x.quem!=eu?.email).length,c=$('nconta');
  c.hidden=!q;c.textContent=q>99?'99+':q;
  $('vnotif').setAttribute('aria-label',q?`Notificações, ${q} ${q==1?'nova':'novas'}`:'Notificações');
}
function listaNotas(){
  const L=notas.filter(x=>!nfiltro||x.tipo==nfiltro);
  $('ntlista').innerHTML=L.map(x=>`<article class="nota${x.n>naberto&&x.quem!=eu?.email?' nova':''}"><div class="nt1"><i class="${x.tipo}">${TIPO[x.tipo]}</i>${x.onde?`<i>${x.onde}</i>`:''}${x.n>naberto&&x.quem!=eu?.email?'<i class="nv">Nova</i>':''}</div><b>${esc(x.titulo)}</b>${x.det?`<p>${esc(x.det)}</p>`:''}<small>${esc(x.quem)} · ${esc(new Date(x.quando).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'}))}</small></article>`).join('')||'<p>Nenhuma notificação neste filtro.</p>';
}
async function carregaNotas(){
  if(!geral()&&!soSetor()){notas=[];return}
  // departamento: o banco devolve só as mudanças do administrador na área da pessoa
  const {data,error}=geral()?await sb.from('historico').select('*').order('n',{ascending:false}).limit(200):await sb.rpc('minhas_notificacoes');
  $('nterro').textContent=error?'Não foi possível carregar as notificações.':'';
  if(!error)notas=(data||[]).flatMap(eventos);
  contaNotas();if($('nt').open){listaNotas();if(notas[0])marcaLido(notas[0].n);contaNotas()}
}
$('vnotif').onclick=async()=>{naberto=lido();$('nt').showModal();await carregaNotas();listaNotas()};
$('ntf').onclick=()=>$('nt').close();
document.querySelectorAll('[data-nf]').forEach(b=>b.onclick=()=>{nfiltro=b.dataset.nf;document.querySelectorAll('[data-nf]').forEach(x=>x.setAttribute('aria-pressed',x==b));listaNotas()});

/* ==========================================================
   8. MENUS
   Menu lateral (marcaMenu, gaveta) e atalhos da tela pública.
   ========================================================== */
// menu lateral de quem entrou com conta
function marcaMenu(){
  const com=!document.body.classList.contains('publico')&&!$('app').hidden;
  document.body.classList.toggle('comlado',com);
  const atual=$('ac').open?'tadm':inicio?'vinicio':plan?'planejar':'vescala',menu=edita()||ehAdmin();
  // a tela Escala é só leitura: sem o sino nela
  $('vnotif').hidden=!geral()&&!soSetor()||atual=='vescala';
  document.querySelectorAll('#lado [data-ir]').forEach(b=>{const k=b.dataset.ir;
    b.hidden=k=='vinicio'&&!menu||k=='planejar'&&!edita()||k=='tadm'&&!ehAdmin();
    if(k=='planejar')b.querySelector('span').textContent=soSetor()?'Preencher':'Planejamento';
    b.toggleAttribute('aria-current',k==atual)});
}
function gaveta(a){$('lado').classList.toggle('aberto',a);$('veu').hidden=!a;$('mabre').setAttribute('aria-expanded',a)}
$('mabre').onclick=()=>gaveta(!$('lado').classList.contains('aberto'));
$('veu').onclick=()=>gaveta(false);
document.addEventListener('keydown',e=>{if(e.key!='Escape')return;gaveta(false);if(diaAberto&&!$('rv').open&&!$('pd').open){diaAberto=null;draw()}});
$('lado').addEventListener('click',async e=>{const b=e.target.closest('[data-ir]');if(!b)return;
  const k=b.dataset.ir;gaveta(false);b.blur();
  if(k=='sair')return $('sair').click();
  if(k=='tadm'){if(!$('ac').open)$('tadm').click();return}
  if(plan&&k=='planejar'){$('ac').close();marcaMenu();return}
  if(plan){if(!await saiPlano())return}
  $('ac').close();
  if(k=='vinicio'){inicio=true;vai()}else $(k).click();
});
$('ac').addEventListener('close',marcaMenu);
$('nt').addEventListener('click',e=>{if(e.target==$('nt'))$('nt').close()});

const menuF=abre=>{$('fmenu').hidden=!abre;$('fbtn').setAttribute('aria-expanded',abre);$('fbtn').setAttribute('aria-label',abre?'Fechar o menu':'Abrir o menu')};
$('fbtn').onclick=()=>menuF($('fmenu').hidden);
$('fescala').onclick=()=>{menuF(false);verTudo=false;filtro='todos';umMes=null;draw();scrollTo({top:0,behavior:'smooth'})};
document.addEventListener('click',e=>{if(!$('fab').contains(e.target))menuF(false)});
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&!$('fmenu').hidden){menuF(false);$('fbtn').focus()}});
$('entrar').onclick=()=>(menuF(false),tela('Entre com a sua conta de administrador ou departamento.',true));

/* ==========================================================
   9. BALÃO DO DIA
   Balão que explica o dia no calendário.
   ========================================================== */
// balão com o motivo do dia: ao passar o mouse, focar ou tocar
const balaoDia=document.createElement('div');balaoDia.id='dica-dia';balaoDia.setAttribute('role','tooltip');balaoDia.hidden=true;document.body.appendChild(balaoDia);
let diaDica=null;
function poeDica(){
  if(!diaDica||!diaDica.isConnected||!diaDica.dataset.info){balaoDia.hidden=true;return}
  const r=diaDica.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight){balaoDia.hidden=true;return}
  const w=balaoDia.offsetWidth,h=balaoDia.offsetHeight,vw=document.documentElement.clientWidth;
  balaoDia.style.left=Math.max(8,Math.min(r.left+r.width/2-w/2,vw-w-8))+'px';
  balaoDia.style.top=(r.top-h-8>8?r.top-h-8:r.bottom+8)+'px';
}
function mostraDica(b){
  diaDica=b;if(!b?.dataset.info){balaoDia.hidden=true;return}
  balaoDia.textContent=b.dataset.info;balaoDia.hidden=false;poeDica();
}
const diaDe=e=>plan?e.target.closest?.('.grade [data-info]'):null;
document.addEventListener('mouseover',e=>{const b=diaDe(e);if(b)mostraDica(b)});
document.addEventListener('mouseout',e=>{if(diaDe(e)&&matchMedia('(hover:hover)').matches)mostraDica(null)});
document.addEventListener('focusin',e=>{const b=diaDe(e);if(b)mostraDica(b)});
document.addEventListener('click',e=>mostraDica(diaDe(e)));
document.addEventListener('keydown',e=>{if(e.key=='Escape')mostraDica(null)});
addEventListener('scroll',poeDica,{passive:true});addEventListener('resize',poeDica);

/* ==========================================================
   10. ADMINISTRAÇÃO
   Departamentos, aprovação e nível de acesso das pessoas, histórico.
   ========================================================== */
$('dform').onsubmit=async e=>{
  e.preventDefault();const nome=$('dnome').value.trim();if(!nome||!live||!geral())return;
  if(deps.some(d=>d.nome.toLocaleLowerCase()==nome.toLocaleLowerCase())){toast('Esse departamento já está na lista.');return}
  try{await dcol.grava(crypto.randomUUID(),{nome},0);$('dnome').value='';toast('Departamento adicionado.')}catch{toast('Não foi possível adicionar.')}
};
const SETOR=[['louv','Música (equipe de louvor)'],['som','Sonoplastia'],['preg','Pregador(a)'],['rec','Recepção'],['diac','Diáconos'],['diaca','Diaconisas'],['es','Escola Sabatina']];
const editando=new Set(),decidido=new Set(); // cartões de pessoas com o "Editar" aberto
async function listaAcessos(){
  const {data,error}=await sb.from('perfis').select('*').order('criado_em');
  $('acerro').textContent=error?'Não foi possível carregar a lista.':'';
  const min=acesso.minimo||2,todos=data||[];
  const quando=t=>t?new Date(t).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'}):'Nunca entrou';
  const tipo=(p,semTipo)=>`<label>Tipo de acesso<select data-nivel="${esc(p.id)}">${semTipo?'<option value="" selected disabled>Escolha o tipo de acesso</option>':''}${[['ler','Apenas Leitura'],['departamento','Acesso Apenas Departamento'],['geral','Acesso Geral']].map(([v,t])=>`<option value="${v}"${!semTipo&&p.nivel==v?' selected':''}>${t}</option>`).join('')}</select></label><div class="setores"${!semTipo&&p.nivel=='departamento'?'':' hidden'}><p class="dica">Marque as áreas que a pessoa vai acessar.</p>${SETOR.map(([k,t])=>`<label><input type="checkbox" data-setor="${k}"${p.setores?.includes(k)?' checked':''}> ${t}</label>`).join('')}</div>`;
  const resumo=p=>`<div class="acesso">Tipo de acesso: <b>${esc(p.nivel=='geral'?'Acesso Geral':p.nivel=='departamento'?'Acesso Apenas Departamento ('+(SETOR.filter(([k])=>p.setores?.includes(k)).map(([,t])=>t.split(' (')[0]).join(', ')||'nenhuma área')+')':'Apenas Leitura')}</b></div>`;
  const confirma=p=>`<button class="b p" type="button" data-salva="${esc(p.id)}"${editando.has(p.id)?'':' hidden'}>Aprovar</button>`;
  const painel=(p,dentro)=>`<div class="painel"${editando.has(p.id)?'':' hidden'}>${dentro}</div>`;
  const edita=p=>`<button class="b" type="button" data-edita="${esc(p.id)}" aria-expanded="${editando.has(p.id)}">${editando.has(p.id)?'Fechar':'Editar'}</button>`;
  const exclui=(p,texto='Excluir')=>`<button class="b perigo" type="button" data-tira="${esc(p.id)}"${texto=='Recusar'?' data-recusa="1"':''}>${texto}</button>`;
  const cartao=(p,meio,botoes)=>`<div class="pessoa"><b>${esc(p.nome||(p.admin?p.email.split('@')[0]:'Sem nome'))}</b>${p.admin?' <span class="selo adm">Administrador</span>':''}<div>${esc(p.email)}</div><div class="dica">Último acesso: ${esc(quando(p.ultimo_acesso))}</div>${meio}<div class="ac">${botoes}</div></div>`;
  const ok=p=>p.admin||!p.excluido_em&&p.aprovado_por.length>=min;
  const pend=todos.filter(p=>!p.excluido_em&&!ok(p)),users=todos.filter(ok),fora=todos.filter(p=>p.excluido_em);
  const aprova=p=>p.aprovado_por.includes(eu.id)?'':`<button class="b p" type="button" data-ok="${esc(p.id)}">Aprovar</button>`;
  $('pessoas').innerHTML=`<h4>Pedidos de acesso (${pend.length})</h4>`+(pend.map(p=>cartao(p,`<div><span class="selo">${p.aprovado_por.length} de ${min} aprovações</span>${p.aprovado_por.includes(eu.id)?' Você já aprovou.':p.aprovado_por.length?' Falta a sua.':''}</div>${tipo(p,!p.aprovado_por.length&&p.nivel=='ler'&&!decidido.has(p.id))}<p class="erro" role="alert"></p>`,aprova(p)+exclui(p,'Recusar'))).join('')||'<p>Nenhum pedido.</p>')
    +`<h4>Usuários (${users.length})</h4>`+users.map(p=>p.admin?cartao(p,'',''):cartao(p,resumo(p)+painel(p,tipo(p)+'<p class="erro" role="alert" data-u="1"></p>'),confirma(p)+edita(p)+exclui(p))).join('')
    +(fora.length?`<details${$('pessoas').querySelector('details')?.open?' open':''}><summary>Excluídos (${fora.length})</summary>${fora.map(p=>cartao(p,painel(p,tipo(p)+'<div class="dica">O tipo de acesso escolhido vale depois que o acesso for aprovado.</div><p class="erro" role="alert" data-u="1"></p>'),aprova(p)+edita(p)+`<button class="b perigo" type="button" data-apaga="${esc(p.id)}">Excluir</button>`)).join('')}</details>`:'');
}
const escolha=box=>({novo:box.querySelector('[data-nivel]').value,areas:[...box.querySelectorAll('[data-setor]:checked')].map(i=>i.dataset.setor)});
const salvaTipo=(box,alvo)=>sb.rpc('definir_nivel',{alvo,...escolha(box)});
$('pessoas').onchange=async e=>{
  const box=e.target.closest('.pessoa'),sel=box.querySelector('[data-nivel]'),erro=box.querySelector('.erro');
  if(!sel.value)return;
  box.querySelector('.setores').hidden=sel.value!='departamento';if(erro)erro.textContent='';
  if(!erro||erro.dataset.u)return; // usuário ou excluído: só grava no Aprovar
  decidido.add(sel.dataset.nivel);
  const {error}=await salvaTipo(box,sel.dataset.nivel);
  await listaAcessos();
  if(error)$('acerro').textContent='Não foi possível alterar o nível.';
};
const CAMPO={ocultar:'Linhas da MOPa ocultas',preg:'Pregador(a)',louv:'Louvor',som:'Sonoplastia',equipe:'Equipe de Louvor',esp:'Músico especial',rec:'Recepção',min:'Departamento',minr:'Descrição do ministério',prog:'Igreja local',obs:'Observação',mopa:'Evento MOPa',nome:'Evento',ini:'Início',fim:'Fim'};
const dia=t=>t.split('-').reverse().join('/');
async function listaHistorico(){
  const {data,error}=await sb.from('historico').select('*').order('n',{ascending:false}).limit(100);
  $('hist').innerHTML=error?'<p>Não foi possível carregar o histórico.</p>':(data||[]).map(h=>`<div class="pessoa"><b>${esc(h.por||'Sem usuário')}</b> ${esc(h.acao)} ${h.tabela=='agenda'?'a data publicada '+esc(dia(h.item)):h.tabela=='rascunho'?'o rascunho de '+esc(dia(h.item)):h.tabela=='perfis'?'':'um evento'}<div class="dica">${esc(new Date(h.em).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'}))}</div><div>${Object.entries(h.dados||{}).filter(([k,v])=>v&&k!='quem').map(([k,v])=>`${esc(h.tabela=='perfis'?(k=='nome'?'Nome':'E-mail'):CAMPO[k]||k)}: ${esc(v)}`).join(' · ')}</div></div>`).join('')||'<p>Nenhuma alteração ainda.</p>';
}
$('farea').innerHTML='<option value="">Todas as áreas</option>'+FUN.map(([k,n])=>`<option value="${k}">${n}</option>`).join('');
// quem preencheu cada área, a partir do que está no Planejamento
function listaPre(){
  const DEPTO={preg:'Departamento de Pregação',equipe:'Departamento de Música',esp:'Departamento de Música',som:'Departamento de Sonoplastia',rec:'Departamento de Recepção',diac:'Departamento dos Diáconos',diaca:'Departamento das Diaconisas',es:'Departamento da Escola Sabatina'};
  const t=+$('ftri').value,area=$('farea').value,so=$('fquem').value;let feitos=0,faltam=0;
  const html=DIAS.filter(x=>Math.floor(x.m/3)==t).map(x=>{
    const v=salvo(x.id),eCulto=v.culto=='sim'||v.culto!='nao'&&!!CL[x.w];
    const linhas=funDia(x).filter(([k])=>!area||k==area).map(([k,n])=>{
      const veio=v[k]?undefined:fora(x.id,k),val=veio?veio.nomes:v[k],q=v.quem?.[k];
      if(!val){if(!eCulto||so&&so!='falta')return '';faltam++;return `<p><b>${n}:</b><i class="falta">Falta preencher</i></p>`}
      const tipo=veio||!q?'':q.adm?'adm':'dep';
      if(so&&so!=tipo)return '';feitos++;
      return `<p><b>${n}:</b> ${esc(val)}<i class="${tipo}">${veio?'Escala da '+ORIGEM[k]:!q?'Autor não registrado':q.adm?'Administrador: '+esc(q.nome):`${DEPTO[k]} publicou · ${esc(q.nome)}`}</i></p>`}).join('');
    if(!linhas)return '';
    const sit=publicado(x.id)?'Escala publicada':'Falta publicar';
    return `<div class="pdia"><h4>${SEM[x.w]}, ${x.d} de ${MES[x.m].toLowerCase()}</h4><small>${sit}</small>${linhas}</div>`}).join('');
  $('presumo').textContent=`${feitos} ${feitos==1?'área preenchida':'áreas preenchidas'}${so&&so!='falta'?'':` · ${faltam} ${faltam==1?'falta':'faltam'}`}`;
  $('prelista').innerHTML=html||'<p>Nada neste filtro.</p>';
}
for(const i of ['ftri','farea','fquem'])$(i).onchange=listaPre;
const guia=g=>{document.querySelectorAll('[data-g]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g==g));
  $('pessoas').hidden=g!='pessoas';$('pre').hidden=g!='pre';$('hist').hidden=g!='hist';$('sis').hidden=g!='sis';$('deps').hidden=g!='deps';$('acerro').textContent='';if(g=='hist')listaHistorico();else if(g=='pre'){$('ftri').value=tri||0;listaPre()}else if(g=='pessoas')listaAcessos()};
document.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>guia(b.dataset.g));
$('acessos').onclick=()=>{if(diaAberto){diaAberto=null;draw()}$('ac').show();marcaMenu();guia('pessoas')};
$('acf').onclick=()=>$('ac').close();
$('pessoas').onclick=async e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.edita){const id=b.dataset.edita,abre=!editando.has(id);abre?editando.add(id):editando.delete(id);
    if(!abre){await listaAcessos();return}
    const c=b.closest('.pessoa');c.querySelector('.painel').hidden=false;c.querySelector('[data-salva]')?.removeAttribute('hidden');b.textContent='Fechar';b.setAttribute('aria-expanded',true);return}
  if(b.dataset.apaga){
    if(!confirm('Excluir de vez este cadastro? Não dá para desfazer. O histórico é mantido.'))return;
    const {error}=await sb.rpc('apagar',{alvo:b.dataset.apaga});
    await listaAcessos();if(error)$('acerro').textContent='Não foi possível excluir.';return}
  const card=b.closest('.pessoa'),erro=card.querySelector('.erro');
  if((b.dataset.ok||b.dataset.salva)&&erro){const sel=card.querySelector('[data-nivel]');
    if(!sel.value){erro.textContent='Escolha o tipo de acesso antes de aprovar.';sel.focus();return}
    if(sel.value=='departamento'&&!b.closest('.pessoa').querySelector('[data-setor]:checked')){erro.textContent='Marque pelo menos uma área antes de aprovar.';return}}
  if(b.dataset.salva){const {error}=await salvaTipo(card,b.dataset.salva);
    if(!error)editando.delete(b.dataset.salva);await listaAcessos();if(error)$('acerro').textContent='Não foi possível alterar o nível.';return}
  if(b.dataset.ok&&card.querySelector('[data-nivel]')){const {error}=await salvaTipo(card,b.dataset.ok);
    if(error){$('acerro').textContent='Não foi possível alterar o nível.';return}editando.delete(b.dataset.ok)}
  if(b.dataset.tira&&!confirm(b.dataset.recusa?'Recusar este pedido de acesso? Ele vai para Excluídos. O histórico é mantido.':'Excluir esta pessoa? Ela perde todos os acessos. O histórico é mantido.'))return;
  const {error}=await sb.rpc(b.dataset.ok?'aprovar':'excluir',{alvo:b.dataset.ok||b.dataset.tira});
  await listaAcessos();
  if(error)$('acerro').textContent='Não foi possível alterar o acesso.';
};

/* ==========================================================
   11. LOGIN
   Envio do formulário de entrada, criar conta, senha e sair.
   ========================================================== */
$('voltar').onclick=()=>{if(eu){sb.auth.signOut().then(()=>location.reload())}else abrePublico()};
document.querySelectorAll('#login [data-modo]').forEach(b=>b.onclick=()=>{modo(b.dataset.modo);
  $('estado').textContent={entrar:'Entre com o e-mail e a senha da sua conta.',criar:'Crie sua conta. O acesso só libera depois da aprovação de um responsável.',esqueci:'Informe o e-mail da conta.'}[modoLogin]});
$('versenha').onchange=e=>$('senha').type=$('senha2').type=e.target.checked?'text':'password';
$('login').onsubmit=async e=>{
  e.preventDefault();
  const m=modoLogin,nome=$('nomeu').value.trim().replace(/\s+/g,' '),email=$('email').value.trim(),senha=$('senha').value,erro=t=>$('lerro').textContent=t;
  erro('');
  if(m=='criar'&&nome.split(' ').length<2)return erro('Escreva o nome completo (nome e sobrenome).');
  if(m!='nova'&&!/^\S+@\S+\.\S+$/.test(email))return erro('Informe um e-mail válido.');
  if(m=='entrar'&&!senha)return erro('Digite a senha.');
  if((m=='criar'||m=='nova')&&senha.length<10)return erro('A senha precisa ter pelo menos 10 caracteres.');
  if((m=='criar'||m=='nova')&&senha!=$('senha2').value)return erro('As duas senhas não são iguais.');
  const volta=location.origin+location.pathname;$('lbtn').disabled=true;
  const r=m=='entrar'?await sb.auth.signInWithPassword({email,password:senha})
    :m=='criar'?await sb.auth.signUp({email,password:senha,options:{emailRedirectTo:volta,data:{nome}}})
    :m=='esqueci'?await sb.auth.resetPasswordForEmail(email,{redirectTo:volta})
    :await sb.auth.updateUser({password:senha});
  $('lbtn').disabled=false;
  if(r.error){const c=r.error.code;return erro(c=='email_not_confirmed'?'Confirme primeiro o e-mail: toque no link que enviamos.'
    :c=='weak_password'?'Senha fraca. Use uma frase mais longa.'
    :c=='same_password'?'A nova senha precisa ser diferente da anterior.'
    :m=='entrar'?'E-mail ou senha incorretos. Se já confirmou o e-mail, verifique também a conexão.'
    :'Não foi possível concluir. Espere um minuto e tente de novo.')}
  if(m=='criar'&&!r.data?.session){modo('entrar');$('estado').textContent='Quase lá: se o e-mail ainda não tinha conta, enviamos um link para confirmar. Depois um responsável precisa aprovar.'}
  else if(m=='esqueci'){modo('entrar');$('estado').textContent='Se houver uma conta com esse e-mail, enviamos um link para criar outra senha.'}
  else if(m=='nova'){recuperando=false;entrou=null;history.replaceState(null,'',volta);const {data}=await sb.auth.getSession();inicia(data.session)}
  else $('senha').value=$('senha2').value='';
};
$('recarregar').onclick=$('tentar').onclick=()=>location.reload();
$('sair').onclick=$('sair2').onclick=async()=>{await sb.auth.signOut();location.reload()};

/* ==========================================================
   12. INÍCIO
   Liga o app. Precisa ficar no fim do arquivo.
   ========================================================== */
draw();
mescla();
if(!window.supabase||!cfg.url||cfg.url.includes('SEU-PROJETO'))tela(window.supabase?'Falta preencher o arquivo config.js. Veja o PASSO-A-PASSO.':'Não foi possível carregar o sistema de login. Verifique a conexão.');
else{
  sb=window.supabase.createClient(cfg.url,cfg.chave,{auth:{persistSession:true,autoRefreshToken:true}});
  sb.auth.onAuthStateChange((ev,s)=>{if(ev=='PASSWORD_RECOVERY')recuperando=true;setTimeout(async()=>{
    if(recuperando&&s){tela('Crie a sua nova senha.',true);modo('nova');return}
    await inicia(s);
    if(erroLink&&!s){erroLink=false;tela('Esse link expirou ou já foi usado. Entre com a senha ou peça outro em "Esqueci minha senha".',true)}
  },0)});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)return;if(live){carrega(true);leSonoplastia(true)}else if(!eu){carregaPublico(true);leSonoplastia(true)}});
  setInterval(()=>{if(document.hidden)return;if(!eu)carregaPublico(true);if(live||!eu)leSonoplastia(true)},300000);
}
}
setInterval(() => {
  const m = document.querySelector('#entrada .marca');
  if (!m || !m.offsetParent || document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  m.classList.add('saindo');
  setTimeout(() => {
    m.getAnimations({ subtree: true }).forEach(a => { a.currentTime = 0; a.play(); });
    m.classList.remove('saindo');
  }, 600);
}, 12000);

/* instalar como aplicativo (tela inicial) */
(()=>{
  const d=document.getElementById('inst'),agora=document.getElementById('instagora'),botoes=()=>document.querySelectorAll('.abre-inst');
  if(!d)return;
  const jaApp=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
  const aparelho=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1)?'ios':/android/i.test(navigator.userAgent)?'android':'pc';
  let pedido=null,so=aparelho;
  const onde=document.getElementById('instonde'),guia=document.getElementById('guia'),boas=document.getElementById('boas');
  const dentroDeApp=/FBAN|FBAV|Instagram|Line\//i.test(navigator.userAgent);
  const foraDoSafari=aparelho=='ios'&&(dentroDeApp||/CriOS|FxiOS|EdgiOS|OPiOS|GSA\//.test(navigator.userAgent));
  const ipad=aparelho=='ios'&&!/iphone|ipod/i.test(navigator.userAgent);
  // o caminho no Safari muda conforme a versão: 27 (≡ à esquerda), 26 (··· à direita), antes (Compartilhar no meio)
  const versao=+(navigator.userAgent.match(/Version\/(\d+)/)||[])[1]||0;
  const svgShare='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M8 7l4-4 4 4M6 11H5v10h14V11h-1"/></svg>';
  const menu=ipad||versao<26?null:versao>=27?{b:'☰',onde:'Embaixo, à esquerda do endereço'}:{b:'···',onde:'Embaixo, à direita do endereço'};
  const some=(sim=true)=>{botoes().forEach(b=>b.hidden=sim);if(sim&&boas.open)boas.close()};
  // lembra neste aparelho que o app já foi instalado
  const instalado=()=>{try{return localStorage.getItem('7lib-instalado')=='1'}catch{return false}};
  const marca=v=>{try{v?localStorage.setItem('7lib-instalado','1'):localStorage.removeItem('7lib-instalado')}catch{}};
  const jaInstalei=document.getElementById('jainstalei');
  const mostra=()=>{
    d.querySelectorAll('[data-so]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.so==so));
    d.querySelectorAll('[data-p]').forEach(l=>l.hidden=l.dataset.p!=so);
    agora.hidden=!pedido||so!=aparelho;
    jaInstalei.hidden=aparelho!='ios'||so!='ios';
    onde.hidden=aparelho!='ios'||so!='ios'||foraDoSafari;
    document.getElementById('instapp').hidden=document.getElementById('instsafari').hidden=!foraDoSafari||so!=aparelho;
  };
  if(jaApp){marca(true);some();return}
  // o link com ?instalar mostra tudo de novo (para quem apagou o app)
  if(new URLSearchParams(location.search).has('instalar'))marca(false);
  if(instalado())some();
  // Android e computador informam se o app está instalado
  navigator.getInstalledRelatedApps?.().then(l=>{if(l.length){marca(true);some()}}).catch(()=>{});
  jaInstalei.onclick=()=>{marca(true);d.close();some()};
  const fechaGuia=()=>{guia.hidden=true};
  const passosGuia=menu
    ?[`Toque em <b class="bt">${menu.b}</b><small>${menu.onde}</small>`,`Toque em <b>Compartilhar</b> ${svgShare}`,'Toque em <b>Adicionar à Tela de Início</b><span class="vermais">Não apareceu? Toque em <b>Ver Mais</b></span>','Toque em <b>Adicionar</b>']
    :[`Toque em <b>Compartilhar</b> ${svgShare}<small>${ipad?'No alto, à direita':'No meio da barra de baixo'}</small>`,'Escolha <b>Adicionar à Tela de Início</b><span class="vermais">Não apareceu? Role a lista ou toque em <b>Ver Mais</b></span>','Toque em <b>Adicionar</b>'];
  // reserva: se o símbolo da versão não estiver na tela, mostra os outros
  const simbolos=[['☰',menu&&menu.b=='☰'],['···',menu&&menu.b=='···'],[svgShare,!menu]].filter(x=>!x[1]).map(x=>`<b class="bt">${x[0]}</b>`).join(' ou ');
  passosGuia[0]+=`<small class="reserva">Não achou? Procure ${simbolos}</small>`;
  guia.querySelector('ol').innerHTML=passosGuia.map(t=>`<li>${t}</li>`).join('');
  if(menu){
    const li=d.querySelectorAll('[data-p=ios] li')[1];
    li.querySelector('b').textContent=`Toque em ${menu.b} e depois em Compartilhar`;li.querySelector('small').textContent=menu.onde+'.';
    d.querySelectorAll('[data-p=ios] li')[2].querySelector('small').textContent='Não apareceu? Toque em Ver Mais.';
  }
  onde.onclick=()=>{
    d.close();
    guia.dataset.pos=ipad?'topo':versao>=27?'esquerda':versao==26?'direita':'meio';
    guia.hidden=false;
  };
  document.getElementById('guiax').onclick=fechaGuia;
  // tela de boas-vindas: aparece uma única vez, só para quem não está logado nem instalou
  const forcado=new URLSearchParams(location.search).has('instalar');
  const viu=()=>{try{return localStorage.getItem('7lib-boas')=='1'}catch{return true}};
  const logado=()=>{try{return Object.keys(localStorage).some(k=>/^sb-.*-auth-token$/.test(k))}catch{return false}};
  const icone=p=>`<i><svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg></i>`;
  const certo='<path d="M5 12.500l4.500 4.500L19 7.500"/>';
  const boasVindas=()=>{
    const passos=aparelho=='ios'
      ?[['<path d="M12 15V3M8 6.500L12 3l4 3.500M6 11H5v10h14V11h-1"/>',menu?`1. ${menu.b} e depois Compartilhar`:'1. Compartilhar',menu?menu.onde:ipad?'No alto do Safari':'Na barra do Safari'],['<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/>','2. Adicionar à Tela de Início',menu?'Não apareceu? Toque em Ver Mais':'Role a lista para baixo'],[certo,'3. Adicionar','O ícone 7 aparece']]
      :[[certo,aparelho=='pc'?'Um clique só':'Um toque só','Sem loja de aplicativos'],[certo,'De graça e leve','Quase não ocupa espaço'],[certo,'Sempre atualizado','Não precisa baixar de novo']];
    document.getElementById('bpassos').innerHTML=passos.map(([p,t,s])=>`<li>${icone(p)}<span><b>${t}</b>${s}</span></li>`).join('');
    document.getElementById('binstalar').textContent=aparelho=='ios'?(foraDoSafari?'Como instalar':'Mostrar onde tocar'):aparelho=='pc'?'Instalar no computador':'Instalar agora';
    boas.showModal();
    try{localStorage.setItem('7lib-boas','1')}catch{}
  };
  if(forcado||!viu()&&!instalado()&&!logado()){
    // espera a escala aparecer; desiste se a pessoa já abriu outra janela
    let n=0;const t=setInterval(()=>{
      if(++n>100)return clearInterval(t);
      const f=document.getElementById('fab');
      if(f.hidden||document.getElementById('app').hidden||performance.now()<3600)return;
      clearInterval(t);
      if(!d.open&&!document.querySelector('dialog[open]')&&(forcado||!instalado()))boasVindas();
    },300);
  }
  document.getElementById('bnao').onclick=()=>boas.close();
  document.getElementById('binstalar').onclick=async()=>{
    boas.close();
    if(aparelho=='ios'&&!foraDoSafari)return onde.onclick();
    if(!pedido)return abre();
    const p=pedido;pedido=null;p.prompt();await p.userChoice;
  };
  // se o navegador oferece instalar, é porque não está instalado (ou foi apagado)
  addEventListener('beforeinstallprompt',e=>{e.preventDefault();pedido=e;marca(false);some(false);mostra()});
  addEventListener('appinstalled',()=>{
    marca(true);d.close();some();
    const ok=document.getElementById('feito');ok.hidden=false;setTimeout(()=>{ok.hidden=true},2600);
  });
  const abre=()=>{fechaGuia();so=aparelho;mostra();d.showModal()};
  document.addEventListener('click',e=>{if(e.target.closest('.abre-inst'))abre()});
  d.addEventListener('click',e=>{
    if(e.target==d||e.target.closest('#instx'))return d.close();
    const g=e.target.closest('[data-so]');if(g){so=g.dataset.so;mostra()}
  });
  agora.onclick=async()=>{const p=pedido;if(!p)return;pedido=null;p.prompt();await p.userChoice;mostra()};
  document.getElementById('instlink').onclick=async e=>{
    const b=e.currentTarget;
    try{await navigator.clipboard.writeText(location.origin+location.pathname);b.textContent='Link copiado'}catch{b.textContent=location.origin+location.pathname}
  };
})();
