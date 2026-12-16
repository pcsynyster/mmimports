const CHAVE = 'mm_imports_v1';

const PADRAO = {
  agenda: [],
  produtos: [],
  dividas: [],
  vendas: [],
  config: {
    apelido: 'magnata',
    dono: 'Manoel Martins',
    pix: '',
    msgHoje: '*Aviso automático - MM Imports*\n\nOlá, {nome}! Este é um lembrete automático do nosso sistema: hoje ({data}) vence a parcela {parcela} no valor de {valor}, referente a {descricao}.{pix}\n\nSe o pagamento já foi feito, é só desconsiderar esta mensagem.',
    msgAtraso: '*Aviso automático - MM Imports*\n\nOlá, {nome}! Este é um lembrete automático do nosso sistema: consta em aberto a parcela {parcela} no valor de {valor}, com vencimento em {data}, referente a {descricao}.{pix}\n\nSe o pagamento já foi feito, é só desconsiderar esta mensagem.',
    msgLembrete: '*Aviso automático - MM Imports*\n\nOlá, {nome}! Este é um lembrete automático do nosso sistema: a parcela {parcela} no valor de {valor}, referente a {descricao}, vence em {data}.{pix}'
  }
};

const MSG_ANTIGA = {
  msgHoje: ['Olá, {nome}! Tudo bem? Aqui é da MM Imports. Passando para lembrar que hoje ({data}) vence a parcela {parcela} no valor de {valor}, referente a {descricao}.{pix} Qualquer dúvida, estou à disposição.', 'Olá, {nome}! Tudo bem? Aqui é o {dono}, da MM Imports. Passando para lembrar que hoje ({data}) vence a parcela {parcela} no valor de {valor}, referente a {descricao}.{pix} Qualquer dúvida, estou à disposição.'],
  msgAtraso: ['Olá, {nome}! Tudo bem? Aqui é da MM Imports. Consta em aberto a parcela {parcela} no valor de {valor}, que venceu em {data}, referente a {descricao}.{pix} Consegue me dar uma posição?', 'Olá, {nome}! Tudo bem? Aqui é o {dono}, da MM Imports. Consta em aberto a parcela {parcela} no valor de {valor}, que venceu em {data}, referente a {descricao}.{pix} Consegue me dar uma posição?'],
  msgLembrete: ['Olá, {nome}! Tudo bem? Aqui é da MM Imports. Só lembrando que a parcela {parcela} no valor de {valor}, referente a {descricao}, vence em {data}.{pix}', 'Olá, {nome}! Tudo bem? Aqui é o {dono}, da MM Imports. Só lembrando que a parcela {parcela} no valor de {valor}, referente a {descricao}, vence em {data}.{pix}']
};

const ICONE = {
  zap: '<svg viewBox="0 0 24 24"><path d="M21 11.5a8.4 8.4 0 0 1-12.5 7.4L3 21l2.1-5.4A8.4 8.4 0 1 1 21 11.5z"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>',
  mais: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  menos: '<svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg>',
  lixo: '<svg viewBox="0 0 24 24"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>',
  lapis: '<svg viewBox="0 0 24 24"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
  busca: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  fechar: '<svg viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  som: '<svg viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
  agenda: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
  caixa: '<svg viewBox="0 0 24 24"><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/></svg>',
  dinheiro: '<svg viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="13" rx="2"/><circle cx="12" cy="12.5" r="2.5"/><path d="M6 10h.01M18 15h.01"/></svg>',
  esq: '<svg viewBox="0 0 24 24"><path d="m15 18-6-6 6-6"/></svg>',
  dir: '<svg viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg>',
  baixar: '<svg viewBox="0 0 24 24"><path d="M12 3v12M7 10l5 5 5-5M4 20h16"/></svg>',
  subir: '<svg viewBox="0 0 24 24"><path d="M12 15V3M7 8l5-5 5 5M4 20h16"/></svg>',
  foto: '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="14" rx="2"/><circle cx="12" cy="13" r="3.5"/><path d="M8 6l1.5-2h5L16 6"/></svg>'
};

let db = carregar();
let viewAtual = 'inicio';
let diaSel = hoje();
let agMes = hoje().slice(0, 7);
let filtroCob = 'aberto';
let buscaEst = '';
let catEst = '';
let buscaCob = '';
let refrescarSheet = null;

function carregar() {
  try {
    const d = JSON.parse(localStorage.getItem(CHAVE));
    if (d) {
      const config = { ...PADRAO.config, ...d.config };
      Object.entries(MSG_ANTIGA).forEach(([k, v]) => { if (v.includes(config[k])) config[k] = PADRAO.config[k]; });
      return { ...structuredClone(PADRAO), ...d, config };
    }
  } catch (e) {}
  return structuredClone(PADRAO);
}

function salvar() {
  try { localStorage.setItem(CHAVE, JSON.stringify(db)); }
  catch (e) { toast('Memória do aparelho cheia. Remova algumas fotos.'); }
}

/* Utilitários */
const $ = (s, el = document) => el.querySelector(s);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const soma = arr => arr.reduce((s, v) => s + (Number(v) || 0), 0);
const brl = v => (Number(v) || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const fmtNum = v => (Number(v) || 0).toFixed(2).replace('.', ',');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const normalizar = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const cap = s => String(s || '').charAt(0).toUpperCase() + String(s || '').slice(1);
const primeiroNome = s => String(s || '').trim().split(/\s+/)[0];
const iniciais = s => String(s || '?').trim().split(/\s+/).slice(0, 2).map(p => p[0]).join('').toUpperCase();

function iso(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function hoje() { return iso(new Date()); }
function parseISO(s) { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }
function addDias(d, n) { const x = new Date(d); x.setDate(x.getDate() + n); return x; }
function somarMeses(s, k) {
  const d = parseISO(s);
  const dia = d.getDate();
  const ultimo = new Date(d.getFullYear(), d.getMonth() + k + 1, 0).getDate();
  return iso(new Date(d.getFullYear(), d.getMonth() + k, Math.min(dia, ultimo)));
}
const fmtData = s => parseISO(s).toLocaleDateString('pt-BR');
const fmtCurta = s => parseISO(s).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' }).replace('.', '');
const diasEntre = (a, b) => Math.round((parseISO(b) - parseISO(a)) / 86400000);

function dinheiro(s) {
  s = String(s || '').replace(/[^\d.,-]/g, '').trim();
  if (!s) return 0;
  if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
  return Math.round((Number(s) || 0) * 100) / 100;
}

function saudacao() {
  const h = new Date().getHours();
  return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
}

function linkWhats(fone, texto) {
  let n = String(fone || '').replace(/\D/g, '');
  if (n.length <= 11) n = '55' + n;
  return `https://wa.me/${n}` + (texto ? `?text=${encodeURIComponent(texto)}` : '');
}

/* Regras de cobrança */
const acharDivida = id => db.dividas.find(d => d.id === id);
const acharParcela = (id, n) => acharDivida(id)?.parcelas.find(p => p.n === Number(n));
const acharProduto = id => db.produtos.find(p => p.id === id);
const acharVenda = id => db.vendas.find(v => v.id === id);
const FORMAS = ['Pix', 'Dinheiro', 'Cartão de débito', 'Cartão de crédito'];
const GARANTIAS = [['', 'Sem garantia'], ['7d', '7 dias'], ['30d', '30 dias'], ['90d', '90 dias'], ['6m', '6 meses'], ['12m', '1 ano']];
let textoComprovante = '';
const pendentes = d => d.parcelas.filter(p => !p.pago).sort((a, b) => a.venc.localeCompare(b.venc));
const restante = d => soma(pendentes(d).map(p => p.valor));

function gerarParcelas(total, entrada, n, primeiro) {
  const resto = Math.round((total - entrada) * 100);
  const base = Math.floor(resto / n);
  return Array.from({ length: n }, (_, i) => ({
    n: i + 1,
    valor: (i === n - 1 ? resto - base * (n - 1) : base) / 100,
    venc: somarMeses(primeiro, i),
    pago: false,
    pagoEm: null
  }));
}

function cobrancas() {
  const h = hoje();
  const out = [];
  db.dividas.forEach(d => d.parcelas.forEach(p => {
    if (!p.pago) out.push({ d, p, status: p.venc < h ? 'atraso' : p.venc === h ? 'hoje' : 'futuro' });
  }));
  return out.sort((a, b) => a.p.venc.localeCompare(b.p.venc));
}

function mensagem(d, p) {
  const h = hoje();
  const tpl = p.venc < h ? db.config.msgAtraso : p.venc === h ? db.config.msgHoje : db.config.msgLembrete;
  const pix = db.config.pix ? `\n\nChave Pix: ${db.config.pix}` : '';
  return tpl
    .replaceAll('{nome}', primeiroNome(d.cliente))
    .replaceAll('{dono}', primeiroNome(db.config.dono))
    .replaceAll('{valor}', brl(p.valor))
    .replaceAll('{data}', fmtData(p.venc))
    .replaceAll('{parcela}', `${p.n}/${d.parcelas.length}`)
    .replaceAll('{descricao}', d.descricao || 'sua compra')
    .replaceAll('{pix}', pix);
}

/* Navegação */
function irPara(v) {
  viewAtual = v;
  document.querySelectorAll('.view').forEach(s => s.classList.toggle('ativa', s.id === 'view-' + v));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('ativo', b.dataset.view === v));
  render();
  window.scrollTo(0, 0);
}

document.querySelectorAll('.nav-btn').forEach(b => b.addEventListener('click', () => irPara(b.dataset.view)));

function render() {
  $('#topoTitulo').textContent = { inicio: 'MM Imports', agenda: 'Agenda', estoque: 'Estoque', cobrancas: 'Cobranças' }[viewAtual];
  $('#topoData').textContent = cap(new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }));
  ({ inicio: renderInicio, agenda: renderAgenda, estoque: renderEstoque, cobrancas: renderCobrancas })[viewAtual]();
  const n = cobrancas().filter(x => x.status !== 'futuro').length;
  const b = $('#badgeCob');
  b.textContent = n;
  b.classList.toggle('on', n > 0);
  if (refrescarSheet) refrescarSheet();
}

/* Blocos de interface */
const stat = (rot, val, sub = '', cls = '') => `<div class="stat ${cls}"><span>${rot}</span><strong>${val}</strong>${sub ? `<small>${sub}</small>` : ''}</div>`;
const vazio = t => `<div class="vazio">${t}</div>`;
const secao = (titulo, corpo, extra = '') => `<section class="secao"><div class="secao-cab"><h2 class="titulo-sec">${titulo}</h2>${extra}</div>${corpo}</section>`;

function tagVenc(venc) {
  const h = hoje();
  if (venc < h) return `<span class="tag tag-verm">Atrasada ${diasEntre(venc, h)}d</span>`;
  if (venc === h) return '<span class="tag tag-amar">Vence hoje</span>';
  return `<span class="tag">Vence ${fmtCurta(venc)}</span>`;
}

function cardCobranca({ d, p }) {
  const cobrado = p.cobradoEm === hoje() ? '<span class="tag tag-ok">Cobrado hoje</span>' : '';
  return `<article class="card">
    <div class="cob-info" data-acao="abrirDivida" data-id="${d.id}">
      <div class="linha"><strong>${esc(d.cliente)}</strong><span class="valor">${brl(p.valor)}</span></div>
      <p class="mudo">${esc(d.descricao || 'Compra')} · parcela ${p.n}/${d.parcelas.length}</p>
      <div class="tags">${tagVenc(p.venc)}${cobrado}</div>
    </div>
    <div class="cob-acoes">
      ${d.telefone
        ? `<a class="btn btn-zap" href="${linkWhats(d.telefone, mensagem(d, p))}" target="_blank" rel="noopener" data-acao="cobrar" data-id="${d.id}" data-n="${p.n}">${ICONE.zap}Cobrar</a>`
        : '<span class="mudo pequeno">Sem WhatsApp</span>'}
      <button class="btn btn-sec" data-acao="receber" data-id="${d.id}" data-n="${p.n}">${ICONE.check}Recebido</button>
    </div>
  </article>`;
}

function cardCompromisso(a, comData = false) {
  return `<article class="card comp ${a.feito ? 'feito' : ''}">
    <button class="check ${a.feito ? 'on' : ''}" data-acao="feito" data-id="${a.id}" aria-label="Concluir">${ICONE.check}</button>
    <div class="comp-info" data-acao="editarComp" data-id="${a.id}">
      <div class="linha"><strong>${esc(a.titulo)}</strong><span class="hora">${comData ? fmtCurta(a.data) + ' · ' : ''}${a.hora || 'Dia todo'}</span></div>
      ${a.obs ? `<p class="mudo">${esc(a.obs)}</p>` : ''}
    </div>
    ${a.telefone ? `<a class="icon-btn zap" href="${linkWhats(a.telefone)}" target="_blank" rel="noopener" aria-label="WhatsApp">${ICONE.zap}</a>` : ''}
  </article>`;
}

function fotoProduto(p) {
  return p.foto ? `<img src="${p.foto}" alt="">` : `<span>${esc(iniciais(p.nome))}</span>`;
}

function cardProduto(p) {
  return `<article class="card prod">
    <div class="prod-foto" data-acao="editarProd" data-id="${p.id}">${fotoProduto(p)}</div>
    <div class="prod-info" data-acao="editarProd" data-id="${p.id}">
      <strong>${esc(p.nome)}</strong>
      <p class="mudo">${esc(p.categoria || 'Sem categoria')}</p>
      <p class="preco">${brl(p.venda)}</p>
    </div>
    <div class="qtd ${p.qtd <= (p.minimo || 0) ? 'baixo' : ''}">
      <button data-acao="qtd" data-id="${p.id}" data-d="1" aria-label="Aumentar">${ICONE.mais}</button>
      <strong>${p.qtd}</strong>
      <button data-acao="qtd" data-id="${p.id}" data-d="-1" aria-label="Diminuir">${ICONE.menos}</button>
    </div>
  </article>`;
}

const porHora = (a, b) => (a.hora || '00:00').localeCompare(b.hora || '00:00');
const porDataHora = (a, b) => (a.data + (a.hora || '')).localeCompare(b.data + (b.hora || ''));

/* Início */
function renderInicio() {
  const c = cobrancas();
  const h = hoje();
  const limite = iso(addDias(new Date(), 7));
  const hj = c.filter(x => x.status === 'hoje');
  const at = c.filter(x => x.status === 'atraso');
  const prox = c.filter(x => x.status === 'futuro' && x.p.venc <= limite);
  const ag = db.agenda.filter(a => a.data === h).sort(porHora);
  const baixo = db.produtos.filter(p => p.qtd <= (p.minimo || 0));
  const clientes = new Set(c.map(x => x.d.id)).size;

  $('#view-inicio').innerHTML = `
    ${backupAtrasado() ? `<button class="aviso-backup" data-acao="ajustes">${ICONE.baixar}<span><strong>Faça o backup dos seus dados</strong><small>${ultimoBackup() ? 'O último foi há mais de 7 dias' : 'Você ainda não salvou nenhum backup'}</small></span></button>` : ''}
    <div class="stats">
      ${stat('A receber', brl(soma(c.map(x => x.p.valor))), `${clientes} ${clientes === 1 ? 'venda' : 'vendas'} em aberto`)}
      ${stat('Cobrar hoje', brl(soma(hj.map(x => x.p.valor))), `${hj.length} ${hj.length === 1 ? 'parcela' : 'parcelas'}`, hj.length ? 'destaque' : '')}
      ${stat('Em atraso', brl(soma(at.map(x => x.p.valor))), `${at.length} ${at.length === 1 ? 'parcela' : 'parcelas'}`, at.length ? 'alerta' : '')}
      ${stat('Estoque', `${soma(db.produtos.map(p => p.qtd))} peças`, `${db.produtos.length} produtos`)}
    </div>
    ${secao('Cobrar hoje', hj.length ? hj.map(cardCobranca).join('') : vazio('Nenhuma cobrança para hoje.'))}
    ${at.length ? secao('Atrasadas', at.map(cardCobranca).join('')) : ''}
    ${secao('Agenda de hoje', ag.length ? ag.map(a => cardCompromisso(a)).join('') : vazio('Nada marcado para hoje.'), '<button class="link" data-acao="ir" data-view="agenda">Ver agenda</button>')}
    ${prox.length ? secao('Próximos 7 dias', prox.map(cardCobranca).join('')) : ''}
    ${baixo.length ? secao('Estoque baixo', baixo.map(cardProduto).join('')) : ''}
  `;
}

/* Agenda */
function tituloDia(d) {
  if (d === hoje()) return 'Hoje';
  if (d === iso(addDias(new Date(), 1))) return 'Amanhã';
  return cap(parseISO(d).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'short' }).replace('.', ''));
}

function renderAgenda() {
  const h = hoje();
  const [y, m] = agMes.split('-').map(Number);
  const qtdDias = new Date(y, m, 0).getDate();
  const offset = (new Date(y, m - 1, 1).getDay() + 6) % 7;
  const nomeMes = cap(new Date(y, m - 1, 1).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' }));
  const cobs = cobrancas();

  let celulas = '<span></span>'.repeat(offset);
  for (let d = 1; d <= qtdDias; d++) {
    const k = `${agMes}-${String(d).padStart(2, '0')}`;
    const temComp = db.agenda.some(a => a.data === k && !a.feito);
    const temCob = cobs.some(x => x.p.venc === k);
    celulas += `<button class="cal-dia ${k === diaSel ? 'sel' : ''} ${k === h ? 'hoje' : ''} ${k < h ? 'passado' : ''}" data-acao="dia" data-d="${k}">
      <strong>${d}</strong><span class="marcas">${temComp ? '<i class="m-comp"></i>' : ''}${temCob ? '<i class="m-cob"></i>' : ''}</span>
    </button>`;
  }

  const doDia = db.agenda.filter(a => a.data === diaSel).sort(porHora);
  const cobDia = cobs.filter(x => x.p.venc === diaSel);
  const noMes = diaSel.startsWith(agMes);

  $('#view-agenda').innerHTML = `
    <div class="nav-periodo">
      <button class="icon-btn" data-acao="agmes" data-n="-1" aria-label="Mês anterior">${ICONE.esq}</button>
      <strong>${nomeMes}</strong>
      <button class="icon-btn" data-acao="agmes" data-n="1" aria-label="Próximo mês">${ICONE.dir}</button>
    </div>
    ${agMes === h.slice(0, 7) ? '' : '<button class="link-hoje" data-acao="agmesHoje">Voltar para hoje</button>'}
    <div class="cal">
      <div class="cal-sem">${['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'].map(d => `<span>${d}</span>`).join('')}</div>
      <div class="cal-grade">${celulas}</div>
      <div class="cal-leg">
        <span><i style="background:var(--amar)"></i>Compromisso</span>
        <span><i style="background:#25d366"></i>Cobrança</span>
      </div>
    </div>
    ${noMes ? `
      ${secao(tituloDia(diaSel), doDia.length ? doDia.map(a => cardCompromisso(a)).join('') : vazio('Nenhum compromisso neste dia.'), '<button class="link" data-acao="novoComp">Adicionar</button>')}
      ${cobDia.length ? secao('Cobranças do dia', cobDia.map(cardCobranca).join('')) : ''}
    ` : ''}
  `;
}

function formCompromisso(id) {
  refrescarSheet = null;
  const a = id ? db.agenda.find(x => x.id === id) : null;
  abrirSheet(a ? 'Editar compromisso' : 'Novo compromisso', `
    <form id="fComp" class="form">
      <label>O quê<input name="titulo" required value="${esc(a?.titulo)}" placeholder="Ex: Entrega para Carlos"></label>
      <div class="grid2">
        <label>Data<input name="data" type="date" required value="${a?.data || diaSel}"></label>
        <label>Hora<input name="hora" type="time" value="${a?.hora || ''}"></label>
      </div>
      <label>WhatsApp do contato (opcional)<input name="telefone" inputmode="tel" value="${esc(a?.telefone)}" placeholder="(84) 99999-9999"></label>
      <label>Observação<textarea name="obs" rows="3" placeholder="Endereço, produto, valor...">${esc(a?.obs)}</textarea></label>
      <button class="btn btn-primary btn-bloco">Salvar</button>
      ${a ? `<button type="button" class="btn btn-perigo btn-bloco" data-acao="excluirComp" data-id="${a.id}">${ICONE.lixo}Excluir compromisso</button>` : ''}
    </form>`, s => {
    $('#fComp', s).addEventListener('submit', ev => {
      ev.preventDefault();
      const f = ev.target;
      const dados = { titulo: f.titulo.value.trim(), data: f.data.value, hora: f.hora.value, telefone: f.telefone.value.trim(), obs: f.obs.value.trim() };
      if (a) Object.assign(a, dados);
      else db.agenda.push({ id: uid(), feito: false, ...dados });
      salvar();
      diaSel = dados.data;
      agMes = diaSel.slice(0, 7);
      fecharSheet();
      if (viewAtual !== 'inicio') irPara('agenda'); else render();
      toast(a ? 'Compromisso atualizado' : 'Compromisso adicionado');
    });
  });
}

/* Estoque */
function renderEstoque() {
  const cats = [...new Set(db.produtos.map(p => p.categoria).filter(Boolean))].sort();
  if (catEst && !cats.includes(catEst)) catEst = '';
  const custo = soma(db.produtos.map(p => (p.custo || 0) * p.qtd));
  $('#view-estoque').innerHTML = `
    <div class="stats stats3">
      ${stat('Produtos', db.produtos.length)}
      ${stat('Peças', soma(db.produtos.map(p => p.qtd)))}
      ${stat('Valor em estoque', brl(soma(db.produtos.map(p => p.venda * p.qtd))), custo ? 'custo ' + brl(custo) : '')}
    </div>
    <div class="busca">${ICONE.busca}<input id="buscaEst" type="search" placeholder="Buscar produto" value="${esc(buscaEst)}"></div>
    ${cats.length ? `<div class="chips">
      <button class="chip ${!catEst ? 'on' : ''}" data-acao="cat" data-c="">Todos</button>
      ${cats.map(c => `<button class="chip ${catEst === c ? 'on' : ''}" data-acao="cat" data-c="${esc(c)}">${esc(c)}</button>`).join('')}
    </div>` : ''}
    <div id="listaEst"></div>
  `;
  $('#buscaEst').addEventListener('input', e => { buscaEst = e.target.value; renderListaEstoque(); });
  renderListaEstoque();
}

function renderListaEstoque() {
  const q = normalizar(buscaEst);
  const itens = db.produtos
    .filter(p => (!catEst || p.categoria === catEst) && (!q || normalizar(p.nome + ' ' + (p.categoria || '')).includes(q)))
    .sort((a, b) => a.nome.localeCompare(b.nome));
  $('#listaEst').innerHTML = itens.length
    ? itens.map(cardProduto).join('')
    : vazio(db.produtos.length ? 'Nenhum produto encontrado.' : 'Nenhum produto cadastrado ainda. Toque no + para adicionar.');
}

function redimensionar(arquivo, max = 480) {
  return new Promise((ok, erro) => {
    const img = new Image();
    const url = URL.createObjectURL(arquivo);
    img.onload = () => {
      const r = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * r);
      c.height = Math.round(img.height * r);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      ok(c.toDataURL('image/jpeg', .75));
    };
    img.onerror = erro;
    img.src = url;
  });
}

function formProduto(id) {
  refrescarSheet = null;
  const p = id ? acharProduto(id) : null;
  let foto = p?.foto || '';
  const cats = [...new Set(db.produtos.map(x => x.categoria).filter(Boolean))];
  abrirSheet(p ? 'Editar produto' : 'Novo produto', `
    <form id="fProd" class="form">
      <label class="foto-pick">
        <div class="prod-foto" id="prevFoto">${foto ? `<img src="${foto}" alt="">` : ICONE.foto}</div>
        <span>${foto ? 'Trocar foto' : 'Adicionar foto'}</span>
        <input type="file" accept="image/*" id="arqFoto" hidden>
      </label>
      <label>Nome<input name="nome" required value="${esc(p?.nome)}" placeholder="Ex: iPhone 13 128GB"></label>
      <label>Categoria<input name="categoria" list="listaCats" value="${esc(p?.categoria)}" placeholder="Ex: Celulares, Perfumes, Relógios"></label>
      <datalist id="listaCats">${cats.map(c => `<option value="${esc(c)}">`).join('')}</datalist>
      <div class="grid2">
        <label>Preço de custo<input name="custo" inputmode="decimal" value="${p?.custo ? fmtNum(p.custo) : ''}" placeholder="0,00"></label>
        <label>Preço de venda<input name="venda" inputmode="decimal" required value="${p ? fmtNum(p.venda) : ''}" placeholder="0,00"></label>
      </div>
      <div class="grid2">
        <label>Quantidade<input name="qtd" type="number" min="0" required value="${p?.qtd ?? 1}"></label>
        <label>Avisar com<input name="minimo" type="number" min="0" value="${p?.minimo ?? 1}"></label>
      </div>
      <p class="ajuda">"Avisar com" mostra o produto em Estoque baixo quando chegar nessa quantidade.</p>
      <button class="btn btn-primary btn-bloco">Salvar produto</button>
      ${p ? `<button type="button" class="btn btn-perigo btn-bloco" data-acao="excluirProd" data-id="${p.id}">${ICONE.lixo}Excluir produto</button>` : ''}
    </form>`, s => {
    $('#arqFoto', s).addEventListener('change', async e => {
      const arq = e.target.files[0];
      if (!arq) return;
      try {
        foto = await redimensionar(arq);
        $('#prevFoto', s).innerHTML = `<img src="${foto}" alt="">`;
        $('.foto-pick span', s).textContent = 'Trocar foto';
      } catch (err) { toast('Não foi possível abrir a imagem'); }
    });
    $('#fProd', s).addEventListener('submit', ev => {
      ev.preventDefault();
      const f = ev.target;
      const dados = {
        nome: f.nome.value.trim(),
        categoria: f.categoria.value.trim(),
        custo: dinheiro(f.custo.value),
        venda: dinheiro(f.venda.value),
        qtd: Math.max(0, parseInt(f.qtd.value) || 0),
        minimo: Math.max(0, parseInt(f.minimo.value) || 0),
        foto
      };
      if (p) Object.assign(p, dados);
      else db.produtos.push({ id: uid(), ...dados });
      salvar();
      fecharSheet();
      render();
      toast(p ? 'Produto atualizado' : 'Produto cadastrado');
    });
  });
}

/* Cobranças */
function renderCobrancas() {
  const h = hoje();
  const todas = db.dividas.map(d => {
    const pend = pendentes(d);
    return { d, pend, atrasada: pend.some(p => p.venc < h), quitada: !pend.length };
  });
  const abertas = todas.filter(x => !x.quitada);
  const nAtras = todas.filter(x => x.atrasada).length;
  const mes = h.slice(0, 7);
  const vHoje = db.vendas.filter(v => v.data === h);
  const vMes = db.vendas.filter(v => v.data.startsWith(mes));

  $('#view-cobrancas').innerHTML = `
    ${filtroCob === 'avista' ? `<div class="stats">
      ${stat('Vendido hoje', brl(soma(vHoje.map(v => v.valor))), `${vHoje.length} ${vHoje.length === 1 ? 'venda' : 'vendas'}`, 'destaque')}
      ${stat('Vendido no mês', brl(soma(vMes.map(v => v.valor))), `${vMes.length} ${vMes.length === 1 ? 'venda' : 'vendas'}`)}
    </div>` : `<div class="stats">
      ${stat('Total a receber', brl(soma(abertas.map(x => restante(x.d)))), `${abertas.length} ${abertas.length === 1 ? 'venda' : 'vendas'} em aberto`, 'destaque')}
      ${stat('Em atraso', brl(soma(cobrancas().filter(x => x.status === 'atraso').map(x => x.p.valor))), `${nAtras} ${nAtras === 1 ? 'cliente' : 'clientes'}`, nAtras ? 'alerta' : '')}
    </div>`}
    <div class="chips">
      <button class="chip ${filtroCob === 'aberto' ? 'on' : ''}" data-acao="filtroCob" data-f="aberto">Em aberto</button>
      <button class="chip ${filtroCob === 'atrasadas' ? 'on' : ''}" data-acao="filtroCob" data-f="atrasadas">Atrasadas${nAtras ? `<b>${nAtras}</b>` : ''}</button>
      <button class="chip ${filtroCob === 'quitadas' ? 'on' : ''}" data-acao="filtroCob" data-f="quitadas">Quitadas</button>
      <button class="chip ${filtroCob === 'avista' ? 'on' : ''}" data-acao="filtroCob" data-f="avista">À vista</button>
    </div>
    <div class="busca">${ICONE.busca}<input id="buscaCob" type="search" placeholder="${filtroCob === 'avista' ? 'Buscar venda' : 'Buscar cliente'}" value="${esc(buscaCob)}"></div>
    <div id="listaCob"></div>
  `;
  $('#buscaCob').addEventListener('input', e => { buscaCob = e.target.value; renderListaCob(todas); });
  renderListaCob(todas);
}

function renderListaCob(todas) {
  const q = normalizar(buscaCob);
  if (filtroCob === 'avista') return renderListaVendas(q);
  const lista = todas
    .filter(x => filtroCob === 'quitadas' ? x.quitada : filtroCob === 'atrasadas' ? x.atrasada : !x.quitada)
    .filter(x => !q || normalizar(x.d.cliente + ' ' + (x.d.descricao || '')).includes(q))
    .sort((a, b) => filtroCob === 'quitadas'
      ? (b.d.criadoEm || '').localeCompare(a.d.criadoEm || '')
      : a.pend[0].venc.localeCompare(b.pend[0].venc));

  const msgs = { aberto: 'Nenhuma venda a prazo em aberto. Toque no + para lançar.', atrasadas: 'Nenhuma parcela atrasada.', quitadas: 'Nenhuma venda quitada ainda.' };
  $('#listaCob').innerHTML = lista.length ? lista.map(({ d, pend, quitada }) => {
    const pagas = d.parcelas.length - pend.length;
    return `<article class="card div" data-acao="abrirDivida" data-id="${d.id}">
      <div class="linha"><strong>${esc(d.cliente)}</strong><span class="valor">${quitada ? 'Quitado' : brl(restante(d))}</span></div>
      <p class="mudo">${esc(d.descricao || 'Compra')}</p>
      <div class="barra"><i style="width:${Math.round(pagas / d.parcelas.length * 100)}%"></i></div>
      <div class="linha pequeno"><span class="mudo">${pagas}/${d.parcelas.length} parcelas pagas</span>${pend[0] ? tagVenc(pend[0].venc) : '<span class="tag tag-ok">Quitado</span>'}</div>
    </article>`;
  }).join('') : vazio(msgs[filtroCob]);
}

function renderListaVendas(q) {
  const lista = db.vendas
    .filter(v => !q || normalizar((v.cliente || '') + ' ' + v.descricao + ' ' + v.forma).includes(q))
    .sort((a, b) => (b.data + b.criadoEm).localeCompare(a.data + a.criadoEm));
  let dataAtual = '';
  $('#listaCob').innerHTML = lista.length ? lista.map(v => {
    const cab = v.data !== dataAtual ? `<p class="grupo-data">${tituloDia(v.data)}</p>` : '';
    dataAtual = v.data;
    return `${cab}<article class="card div" data-acao="editarVenda" data-id="${v.id}">
      <div class="linha"><strong>${esc(v.descricao)}</strong><span class="valor">${brl(v.valor)}</span></div>
      <p class="mudo">${v.cliente ? esc(v.cliente) + ' · ' : ''}${esc(v.forma)}</p>
      <div class="tags"><span class="tag tag-ok">Pago</span></div>
    </article>`;
  }).join('') : vazio('Nenhuma venda à vista registrada. Toque no + para lançar.');
}

function itensDe(x) {
  if (x.itens && x.itens.length) return x.itens;
  const total = x.valor ?? x.total ?? 0;
  const q = x.qtd || 1;
  return [{ produtoId: x.produtoId || '', nome: x.descricao || 'Compra', qtd: q, valor: Math.round(total / q * 100) / 100 }];
}

const descreverItens = itens => itens.map(i => (i.qtd > 1 ? `${i.qtd}x ` : '') + i.nome).join(' + ');

function linhaItem(item = {}, podeRemover = false) {
  const opts = db.produtos.filter(p => p.qtd > 0 || p.id === item.produtoId).sort((a, b) => a.nome.localeCompare(b.nome))
    .map(p => `<option value="${p.id}" ${p.id === item.produtoId ? 'selected' : ''}>${esc(p.nome)} (${p.qtd} un.)</option>`).join('');
  return `<div class="item-venda">
    <div class="item-topo">
      <select name="iProd"><option value="">Produto fora do estoque</option>${opts}</select>
      ${podeRemover ? `<button type="button" class="icon-btn" data-remover-item aria-label="Remover produto">${ICONE.lixo}</button>` : ''}
    </div>
    <input name="iNome" required placeholder="Nome do produto" value="${esc(item.nome)}">
    <div class="grid2">
      <label>Qtd<input name="iQtd" type="number" min="1" value="${item.qtd || 1}"></label>
      <label>Preço unitário<input name="iValor" inputmode="decimal" placeholder="0,00" value="${item.valor ? fmtNum(item.valor) : ''}"></label>
    </div>
  </div>`;
}

function blocoItens(itens) {
  const lista = itens && itens.length ? itens : [{}];
  return `<p class="rotulo">Produtos</p>
    <div class="lista-itens">${lista.map((it, i) => linhaItem(it, lista.length > 1)).join('')}</div>
    <button type="button" class="btn btn-sec btn-bloco" data-add-item>${ICONE.mais}Adicionar outro produto</button>`;
}

function lerItens(raiz) {
  return [...raiz.querySelectorAll('.item-venda')].map(el => ({
    produtoId: el.querySelector('[name=iProd]').value,
    nome: el.querySelector('[name=iNome]').value.trim(),
    qtd: Math.max(1, parseInt(el.querySelector('[name=iQtd]').value) || 1),
    valor: dinheiro(el.querySelector('[name=iValor]').value)
  })).filter(i => i.nome);
}

function ligarItens(raiz, campoTotal, aoMudar) {
  const lista = $('.lista-itens', raiz);
  const somar = () => {
    const t = soma(lerItens(raiz).map(i => i.qtd * i.valor));
    if (t) campoTotal.value = fmtNum(t);
    if (aoMudar) aoMudar();
  };
  const atualizarRemover = () => {
    const linhas = lista.querySelectorAll('.item-venda');
    linhas.forEach(l => {
      const topo = l.querySelector('.item-topo');
      let b = topo.querySelector('[data-remover-item]');
      if (linhas.length > 1 && !b) topo.insertAdjacentHTML('beforeend', `<button type="button" class="icon-btn" data-remover-item aria-label="Remover produto">${ICONE.lixo}</button>`);
      if (linhas.length === 1 && b) b.remove();
    });
  };
  lista.addEventListener('change', e => {
    if (e.target.name !== 'iProd') return;
    const linha = e.target.closest('.item-venda');
    const p = acharProduto(e.target.value);
    if (p) {
      linha.querySelector('[name=iNome]').value = p.nome;
      linha.querySelector('[name=iValor]').value = fmtNum(p.venda);
    }
    somar();
  });
  lista.addEventListener('input', e => { if (e.target.name === 'iQtd' || e.target.name === 'iValor') somar(); });
  lista.addEventListener('click', e => {
    if (!e.target.closest('[data-remover-item]')) return;
    e.target.closest('.item-venda').remove();
    atualizarRemover();
    somar();
  });
  $('[data-add-item]', raiz).addEventListener('click', () => {
    lista.insertAdjacentHTML('beforeend', linhaItem({}, true));
    atualizarRemover();
    lista.lastElementChild.querySelector('select').focus();
  });
}

function baixarEstoque(itens, sinal) {
  itens.forEach(i => {
    const p = i.produtoId ? acharProduto(i.produtoId) : null;
    if (p) p.qtd = Math.max(0, p.qtd - sinal * i.qtd);
  });
}

function formVenda(id) {
  refrescarSheet = null;
  const v = id ? acharVenda(id) : null;
  abrirSheet(v ? 'Editar venda à vista' : 'Venda à vista', `
    <form id="fVenda" class="form">
      ${blocoItens(v ? itensDe(v) : null)}
      <div class="grid2">
        <label>Valor recebido<input name="valor" inputmode="decimal" required value="${v ? fmtNum(v.valor) : ''}" placeholder="0,00"></label>
        <label>Data<input name="data" type="date" required value="${v?.data || hoje()}"></label>
      </div>
      <p class="ajuda">O valor soma os produtos sozinho. Se der desconto, é só mudar.</p>
      <label>Forma de pagamento<select name="forma">${FORMAS.map(f => `<option ${(v?.forma || 'Pix') === f ? 'selected' : ''}>${f}</option>`).join('')}</select></label>
      <label>Cliente (opcional)<input name="cliente" value="${esc(v?.cliente)}" placeholder="Nome do cliente"></label>
      <label>WhatsApp do cliente (para o comprovante)<input name="telefone" inputmode="tel" value="${esc(v?.telefone)}" placeholder="(84) 99999-9999"></label>
      ${camposExtras(v)}
      <button class="btn btn-primary btn-bloco">${v ? 'Salvar alterações' : 'Registrar venda'}</button>
      ${v ? `<button type="button" class="btn btn-sec btn-bloco" data-acao="comprovanteVenda" data-id="${v.id}">${ICONE.zap}Ver comprovante</button>
      <button type="button" class="btn btn-perigo btn-bloco" data-acao="excluirVenda" data-id="${v.id}">${ICONE.lixo}Excluir venda</button>` : ''}
    </form>`, s => {
    const f = $('#fVenda', s);
    ligarItens(f, f.valor);
    f.addEventListener('submit', ev => {
      ev.preventDefault();
      const itens = lerItens(f);
      if (!itens.length) return toast('Adicione pelo menos um produto');
      const valor = dinheiro(f.valor.value);
      if (valor <= 0) return toast('Informe o valor recebido');
      const dados = {
        itens, descricao: descreverItens(itens), qtd: soma(itens.map(i => i.qtd)),
        valor, data: f.data.value, forma: f.forma.value, cliente: f.cliente.value.trim(),
        telefone: f.telefone.value.trim(), garantia: f.garantia.value, obs: f.obs.value.trim()
      };
      if (v) {
        baixarEstoque(itensDe(v), -1);
        baixarEstoque(itens, 1);
        delete v.produtoId;
        Object.assign(v, dados);
        salvar();
        fecharSheet();
        filtroCob = 'avista';
        irPara('cobrancas');
        toast('Venda atualizada');
        return;
      }
      const nova = { id: uid(), criadoEm: new Date().toISOString(), ...dados };
      baixarEstoque(itens, 1);
      db.vendas.unshift(nova);
      salvar();
      filtroCob = 'avista';
      irPara('cobrancas');
      abrirComprovante('venda', nova.id, true);
    });
  });
}

function garantiaAte(data, g) {
  if (!g) return '';
  const n = parseInt(g);
  return g.endsWith('d') ? iso(addDias(parseISO(data), n)) : somarMeses(data, n);
}

function textoGarantia(data, g) {
  if (!g) return 'Sem garantia';
  return `${GARANTIAS.find(x => x[0] === g)?.[1] || g} (válida até ${fmtData(garantiaAte(data, g))})`;
}

function camposExtras(item) {
  return `<label>Garantia<select name="garantia">${GARANTIAS.map(([v, t]) => `<option value="${v}" ${(item?.garantia || '') === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
      <label>Detalhes do produto (opcional)<textarea name="obs" rows="2" placeholder="IMEI, número de série, cor, capacidade...">${esc(item?.obs)}</textarea></label>`;
}

const codigoVenda = x => x.id.slice(-6).toUpperCase();

function blocoProdutos(itens) {
  const linhas = ['*PRODUTOS:*'];
  itens.forEach((it, n) => {
    linhas.push(`${n + 1}. ${it.nome} (${it.qtd}x)`);
    if (it.valor) linhas.push(`   ${brl(it.qtd * it.valor)}`);
  });
  return linhas;
}

function blocoTotais(itens, total) {
  const subtotal = soma(itens.map(i => i.qtd * i.valor));
  const linhas = [`Subtotal: ${brl(subtotal || total)}`];
  if (subtotal && subtotal - total > 0.009) linhas.push(`Desconto: ${brl(subtotal - total)}`);
  linhas.push(`*TOTAL: ${brl(total)}*`);
  return linhas;
}

function blocoGarantia(data, x) {
  const linhas = [`*Garantia:* ${textoGarantia(data, x.garantia)}`];
  if (x.obs) linhas.push(`*Detalhes:* ${x.obs}`);
  return linhas;
}

function comprovanteVenda(v) {
  const itens = itensDe(v);
  const linhas = [
    '*COMPROVANTE DE VENDA*', 'MM Imports', '',
    `*Código:* ${codigoVenda(v)}`,
    `*Data:* ${fmtData(v.data)}`,
    '*Status:* Pago',
    `*Pagamento:* ${v.forma.toUpperCase()}`, ''
  ];
  if (v.cliente) linhas.push(`*Cliente:* ${v.cliente}`, '');
  linhas.push(...blocoProdutos(itens), '', ...blocoTotais(itens, v.valor), '', ...blocoGarantia(v.data, v));
  linhas.push('', '---', `MM Imports • ${fmtData(hoje())}`);
  return linhas.join('\n');
}

function comprovanteDivida(d) {
  const itens = itensDe(d);
  const pend = pendentes(d);
  const linhas = [
    '*COMPROVANTE DE VENDA*', 'MM Imports', '',
    `*Código:* ${codigoVenda(d)}`,
    `*Data:* ${fmtData(d.criadoEm)}`,
    `*Status:* ${pend.length ? 'Pendente' : 'Pago'}`,
    `*Pagamento:* A PRAZO (${d.parcelas.length}x)`, '',
    `*Cliente:* ${d.cliente}`, '',
    ...blocoProdutos(itens), '', ...blocoTotais(itens, d.total)
  ];
  if (d.entrada) linhas.push(`Entrada paga: ${brl(d.entrada)}`);
  linhas.push(`Restante: ${brl(restante(d))}`, '', '*PARCELAS:*',
    ...d.parcelas.map(p => `${p.n}. ${fmtData(p.venc)} - ${brl(p.valor)}${p.pago ? ' (paga)' : ''}`));
  linhas.push('', ...blocoGarantia(d.criadoEm, d));
  linhas.push('', '---', `MM Imports • ${fmtData(hoje())}`);
  return linhas.join('\n');
}

function abrirComprovante(tipo, id, recemCriada) {
  const item = tipo === 'venda' ? acharVenda(id) : acharDivida(id);
  if (!item) return;
  refrescarSheet = null;
  textoComprovante = tipo === 'venda' ? comprovanteVenda(item) : comprovanteDivida(item);
  const previa = esc(textoComprovante).replace(/\*(.+?)\*/g, '<b>$1</b>');
  abrirSheet(recemCriada ? 'Venda registrada' : 'Comprovante', `
    <div class="form">
      ${recemCriada ? '<p class="ajuda">Quer mandar o comprovante para o cliente?</p>' : ''}
      <div class="comprovante">${previa}</div>
      ${item.telefone
        ? `<a class="btn btn-zap btn-bloco" href="${linkWhats(item.telefone, textoComprovante)}" target="_blank" rel="noopener">${ICONE.zap}Enviar no WhatsApp</a>`
        : '<p class="ajuda">Sem WhatsApp do cliente cadastrado. Edite a venda para adicionar ou copie o texto abaixo.</p>'}
      <button type="button" class="btn btn-sec btn-bloco" data-acao="copiarComprovante">Copiar texto</button>
      <button type="button" class="btn btn-sec btn-bloco" data-acao="fecharSheet">${recemCriada ? 'Agora não' : 'Fechar'}</button>
    </div>`);
}

function menuVenda() {
  refrescarSheet = null;
  abrirSheet('Nova venda', `
    <div class="menu-novo">
      <button data-acao="novaVenda">${ICONE.check}<span><strong>Venda à vista</strong><small>Cliente já pagou</small></span></button>
      <button data-acao="novaDivida">${ICONE.dinheiro}<span><strong>Venda a prazo</strong><small>Cliente vai pagar depois</small></span></button>
    </div>`);
}

function formDivida() {
  refrescarSheet = null;
  abrirSheet('Nova venda a prazo', `
    <form id="fDiv" class="form">
      <label>Cliente<input name="cliente" required placeholder="Nome do cliente"></label>
      <label>WhatsApp<input name="telefone" inputmode="tel" placeholder="(84) 99999-9999"></label>
      ${blocoItens()}
      <div class="grid2">
        <label>Valor total<input name="total" inputmode="decimal" required placeholder="0,00"></label>
        <label>Entrada<input name="entrada" inputmode="decimal" placeholder="0,00"></label>
      </div>
      <div class="grid2">
        <label>Parcelas<input name="n" type="number" min="1" max="36" value="1" required></label>
        <label>1º pagamento<input name="venc" type="date" required value="${somarMeses(hoje(), 1)}"></label>
      </div>
      <p class="resumo" id="resDiv"></p>
      ${camposExtras()}
      <button class="btn btn-primary btn-bloco">Salvar venda</button>
    </form>`, s => {
    const f = $('#fDiv', s);
    const atualizar = () => {
      const t = dinheiro(f.total.value), e = dinheiro(f.entrada.value), n = Math.max(1, parseInt(f.n.value) || 1);
      const r = Math.max(0, t - e);
      const dia = f.venc.value ? parseISO(f.venc.value).getDate() : '';
      $('#resDiv', s).textContent = r ? `${n}x de ${brl(r / n)}${n > 1 ? ` · todo dia ${dia}` : ` · dia ${f.venc.value ? fmtData(f.venc.value) : ''}`}` : '';
    };
    ligarItens(f, f.total, atualizar);
    f.addEventListener('input', atualizar);
    f.addEventListener('submit', ev => {
      ev.preventDefault();
      const itens = lerItens(f);
      if (!itens.length) return toast('Adicione pelo menos um produto');
      const total = dinheiro(f.total.value);
      const entrada = dinheiro(f.entrada.value);
      const n = Math.min(36, Math.max(1, parseInt(f.n.value) || 1));
      if (total <= 0) return toast('Informe o valor total');
      if (entrada >= total) return toast('A entrada cobre o valor todo. Registre como venda à vista.');
      const d = {
        id: uid(),
        cliente: f.cliente.value.trim(),
        telefone: f.telefone.value.trim(),
        itens,
        descricao: descreverItens(itens),
        qtd: soma(itens.map(i => i.qtd)),
        total, entrada,
        criadoEm: hoje(),
        garantia: f.garantia.value,
        obs: f.obs.value.trim(),
        parcelas: gerarParcelas(total, entrada, n, f.venc.value)
      };
      baixarEstoque(itens, 1);
      db.dividas.unshift(d);
      salvar();
      filtroCob = 'aberto';
      irPara('cobrancas');
      abrirComprovante('divida', d.id, true);
    });
  });
}

function abrirDivida(id) {
  const d = acharDivida(id);
  if (!d) return fecharSheet();
  refrescarSheet = () => abrirDivida(id);
  const h = hoje();
  const pagas = d.parcelas.filter(p => p.pago).length;
  const linhas = d.parcelas.map(p => {
    const st = p.pago ? 'pago' : p.venc < h ? 'atraso' : p.venc === h ? 'hoje' : 'futuro';
    const tag = {
      pago: `<span class="tag tag-ok">Pago${p.pagoEm ? ' em ' + fmtCurta(p.pagoEm) : ''}</span>`,
      atraso: `<span class="tag tag-verm">Atrasada ${diasEntre(p.venc, h)}d</span>`,
      hoje: '<span class="tag tag-amar">Vence hoje</span>',
      futuro: ''
    }[st] + (!p.pago && p.cobradoEm === h ? ' <span class="tag tag-ok">Cobrado hoje</span>' : '');
    return `<div class="parcela ${st}">
      <div>
        <strong>${p.n}ª · ${brl(p.valor)}</strong>
        <p class="mudo">Vence ${fmtData(p.venc)}</p>
        ${tag}
      </div>
      <div class="parcela-acoes">
        ${!p.pago && d.telefone ? `<a class="icon-btn zap" href="${linkWhats(d.telefone, mensagem(d, p))}" target="_blank" rel="noopener" data-acao="cobrar" data-id="${d.id}" data-n="${p.n}" aria-label="Cobrar">${ICONE.zap}</a>` : ''}
        ${p.pago
          ? `<button class="btn btn-sec btn-p" data-acao="desfazerPag" data-id="${d.id}" data-n="${p.n}">Desfazer</button>`
          : `<button class="btn btn-sec btn-p" data-acao="receber" data-id="${d.id}" data-n="${p.n}">${ICONE.check}Pago</button>`}
      </div>
    </div>`;
  }).join('');

  abrirSheet(esc(d.cliente), `
    <div class="det-resumo">
      <div><span class="mudo">Falta receber</span><strong class="grande">${brl(restante(d))}</strong></div>
      <div><span class="mudo">Total</span><strong>${brl(d.total)}</strong></div>
      <div><span class="mudo">Pagas</span><strong>${pagas}/${d.parcelas.length}</strong></div>
    </div>
    <p class="mudo det-info">${esc(d.descricao || 'Compra')}${d.entrada ? ' · entrada de ' + brl(d.entrada) : ''} · vendido em ${fmtData(d.criadoEm)}</p>
    ${d.telefone ? `<p class="mudo det-info">WhatsApp: <a href="${linkWhats(d.telefone)}" target="_blank" rel="noopener">${esc(d.telefone)}</a></p>` : ''}
    <div class="lista-parcelas">${linhas}</div>
    <button class="btn btn-sec btn-bloco" data-acao="comprovanteDivida" data-id="${d.id}" style="margin-bottom:10px">${ICONE.zap}Comprovante da compra</button>
    <div class="grid2">
      <button class="btn btn-sec" data-acao="editarDivida" data-id="${d.id}">${ICONE.lapis}Editar</button>
      <button class="btn btn-perigo" data-acao="excluirDivida" data-id="${d.id}">${ICONE.lixo}Excluir</button>
    </div>
  `);
}

function formEditarDivida(id) {
  refrescarSheet = null;
  const d = acharDivida(id);
  abrirSheet('Editar venda', `
    <form id="fEd" class="form">
      <label>Cliente<input name="cliente" required value="${esc(d.cliente)}"></label>
      <label>WhatsApp<input name="telefone" inputmode="tel" value="${esc(d.telefone)}"></label>
      ${d.itens ? `<p class="ajuda">Produtos: <b>${esc(d.descricao)}</b></p>` : `<label>O que comprou<input name="descricao" value="${esc(d.descricao)}"></label>`}
      ${camposExtras(d)}
      <p class="rotulo">Parcelas</p>
      <p class="ajuda">Para remarcar um pagamento, mude a data da parcela.</p>
      ${d.parcelas.map((p, i) => `<div class="grid2">
        <label>${p.n}ª vence em<input type="date" name="v${i}" value="${p.venc}" ${p.pago ? 'disabled' : ''} required></label>
        <label>Valor${p.pago ? ' (paga)' : ''}<input name="x${i}" inputmode="decimal" value="${fmtNum(p.valor)}" ${p.pago ? 'disabled' : ''}></label>
      </div>`).join('')}
      <button class="btn btn-primary btn-bloco">Salvar alterações</button>
    </form>`, s => {
    $('#fEd', s).addEventListener('submit', ev => {
      ev.preventDefault();
      const f = ev.target;
      d.cliente = f.cliente.value.trim();
      d.telefone = f.telefone.value.trim();
      if (f.descricao) d.descricao = f.descricao.value.trim();
      d.garantia = f.garantia.value;
      d.obs = f.obs.value.trim();
      d.parcelas.forEach((p, i) => {
        if (p.pago) return;
        p.venc = f['v' + i].value;
        p.valor = dinheiro(f['x' + i].value);
      });
      d.total = Math.round((d.entrada + soma(d.parcelas.map(p => p.valor))) * 100) / 100;
      salvar();
      abrirDivida(id);
      render();
      toast('Venda atualizada');
    });
  });
}

/* Ajustes */
function abrirAjustes() {
  refrescarSheet = null;
  const c = db.config;
  const ult = ultimoBackup();
  abrirSheet('Configurações', `
    <div class="form">
      <p class="rotulo">Backup dos dados</p>
      <div class="backup-card ${backupAtrasado() ? 'pendente' : ''}">
        <span class="mudo">Último backup</span>
        <strong>${ult ? `${fmtData(iso(ult))} às ${ult.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}` : 'Nenhum backup feito ainda'}</strong>
        <small class="mudo">${db.dividas.length} vendas a prazo · ${db.vendas.length} à vista · ${db.produtos.length} produtos · ${db.agenda.length} compromissos</small>
      </div>
      <button type="button" class="btn btn-primary btn-bloco" data-acao="exportar">${ICONE.baixar}Salvar backup</button>
      <label class="btn btn-sec btn-bloco">${ICONE.subir}Restaurar backup<input type="file" accept=".json,application/json,text/plain" id="arqBackup" hidden></label>
      <p class="ajuda">Os dados ficam guardados só neste aparelho. Se a memória do navegador for apagada, eles somem. Salve um backup toda semana.<br><br>No iPhone: toque em <b>Salvar backup</b> e escolha <b>Salvar em Arquivos</b>. Para recuperar, toque em <b>Restaurar backup</b> e escolha o arquivo na pasta Arquivos.</p>
    </div>
    <form id="fAj" class="form" style="margin-top:22px">
      <p class="rotulo">Loja</p>
      <label>Nome do dono<input name="dono" required value="${esc(c.dono)}"></label>

      <p class="rotulo">Cobranças</p>
      <label>Chave Pix (vai junto na mensagem)<input name="pix" value="${esc(c.pix)}" placeholder="CPF, telefone, e-mail ou aleatória"></label>
      <label>Mensagem quando vence hoje<textarea name="msgHoje" rows="6">${esc(c.msgHoje)}</textarea></label>
      <label>Mensagem quando está atrasada<textarea name="msgAtraso" rows="6">${esc(c.msgAtraso)}</textarea></label>
      <label>Mensagem de lembrete antes do dia<textarea name="msgLembrete" rows="6">${esc(c.msgLembrete)}</textarea></label>
      <p class="ajuda">Use {nome}, {dono}, {valor}, {data}, {parcela}, {descricao} e {pix}. O app troca pelos dados de cada cliente na hora de cobrar.</p>
      <button class="btn btn-sec btn-bloco">Salvar configurações</button>
    </form>`, s => {
    $('#fAj', s).addEventListener('submit', ev => {
      ev.preventDefault();
      const f = ev.target;
      Object.assign(db.config, {
        dono: f.dono.value.trim() || PADRAO.config.dono,
        pix: f.pix.value.trim(),
        msgHoje: f.msgHoje.value.trim() || PADRAO.config.msgHoje,
        msgAtraso: f.msgAtraso.value.trim() || PADRAO.config.msgAtraso,
        msgLembrete: f.msgLembrete.value.trim() || PADRAO.config.msgLembrete
      });
      salvar();
      fecharSheet();
      render();
      toast('Configurações salvas');
    });
    $('#arqBackup', s).addEventListener('change', e => {
      const arq = e.target.files[0];
      if (!arq) return;
      const leitor = new FileReader();
      leitor.onload = () => {
        try {
          const dados = JSON.parse(leitor.result);
          if (!Array.isArray(dados.dividas) || !Array.isArray(dados.produtos)) throw new Error();
          if (!confirm(`Restaurar este backup?\n\n${dados.dividas.length} vendas a prazo, ${(dados.vendas || []).length} à vista, ${dados.produtos.length} produtos e ${(dados.agenda || []).length} compromissos.\n\nOs dados atuais deste aparelho serão substituídos.`)) return;
          db = { ...structuredClone(PADRAO), ...dados, config: { ...PADRAO.config, ...dados.config } };
          salvar();
          fecharSheet();
          render();
          toast('Backup restaurado');
        } catch (err) { toast('Arquivo de backup inválido'); }
      };
      leitor.readAsText(arq);
      e.target.value = '';
    });
  });
}

const CHAVE_BACKUP = 'mm_imports_ultimo_backup';

function ultimoBackup() {
  try { const t = Number(localStorage.getItem(CHAVE_BACKUP)); return t ? new Date(t) : null; } catch (e) { return null; }
}

function backupAtrasado() {
  const temDados = db.dividas.length || db.vendas.length || db.produtos.length || db.agenda.length;
  const ult = ultimoBackup();
  return temDados && (!ult || Date.now() - ult.getTime() > 7 * 86400000);
}

function marcarBackup() {
  try { localStorage.setItem(CHAVE_BACKUP, String(Date.now())); } catch (e) {}
  if (document.body.classList.contains('sheet-aberto')) abrirAjustes();
  render();
  toast('Backup salvo');
}

async function exportar() {
  const nome = `mm-imports-backup-${hoje()}.json`;
  const conteudo = JSON.stringify(db);
  const arquivo = new File([conteudo], nome, { type: 'application/json' });
  if (navigator.canShare && navigator.canShare({ files: [arquivo] })) {
    try {
      await navigator.share({ files: [arquivo], title: 'Backup MM Imports' });
      marcarBackup();
      return;
    } catch (e) {
      if (e.name === 'AbortError') return;
    }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([conteudo], { type: 'application/json' }));
  a.download = nome;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  marcarBackup();
}

function menuNovo() {
  refrescarSheet = null;
  abrirSheet('Adicionar', `
    <div class="menu-novo">
      <button data-acao="novaVenda">${ICONE.check}<span><strong>Venda à vista</strong><small>Cliente já pagou</small></span></button>
      <button data-acao="novaDivida">${ICONE.dinheiro}<span><strong>Venda a prazo</strong><small>Cliente que vai pagar depois</small></span></button>
      <button data-acao="novoProd">${ICONE.caixa}<span><strong>Produto</strong><small>Cadastrar no estoque</small></span></button>
      <button data-acao="novoComp">${ICONE.agenda}<span><strong>Compromisso</strong><small>Marcar na agenda</small></span></button>
    </div>`);
}

$('#fab').addEventListener('click', () => {
  ({ inicio: menuNovo, agenda: () => formCompromisso(), estoque: () => formProduto(), cobrancas: () => (filtroCob === 'avista' ? formVenda() : menuVenda()) })[viewAtual]();
});

/* Sheet e toast */
function abrirSheet(titulo, corpo, aoMontar) {
  const s = $('#sheet');
  const aberto = document.body.classList.contains('sheet-aberto');
  const rolagem = aberto ? ($('.sheet-corpo', s)?.scrollTop || 0) : 0;
  s.innerHTML = `<div class="sheet-alca"></div>
    <div class="sheet-topo"><h2>${titulo}</h2><button class="icon-btn" data-acao="fecharSheet" aria-label="Fechar">${ICONE.fechar}</button></div>
    <div class="sheet-corpo">${corpo}</div>`;
  if (aberto && refrescarSheet) $('.sheet-corpo', s).scrollTop = rolagem;
  document.body.classList.add('sheet-aberto');
  if (aoMontar) aoMontar(s);
}

function fecharSheet() {
  document.body.classList.remove('sheet-aberto');
  refrescarSheet = null;
}

let toastTimer;
function toast(msg, desfazer) {
  const t = $('#toast');
  t.innerHTML = `<span>${esc(msg)}</span>${desfazer ? '<button>Desfazer</button>' : ''}`;
  if (desfazer) t.querySelector('button').onclick = () => { desfazer(); t.classList.remove('on'); };
  t.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('on'), desfazer ? 5000 : 2500);
}

/* Ações */
const acoes = {
  ir: ds => irPara(ds.view),
  fecharSheet: () => fecharSheet(),
  ajustes: () => abrirAjustes(),
  exportar: () => exportar(),
  novaDivida: () => formDivida(),
  novaVenda: () => formVenda(),
  comprovanteVenda: ds => abrirComprovante('venda', ds.id),
  comprovanteDivida: ds => abrirComprovante('divida', ds.id),
  copiarComprovante: async () => {
    try { await navigator.clipboard.writeText(textoComprovante); toast('Comprovante copiado'); }
    catch (e) { toast('Não foi possível copiar'); }
  },
  editarVenda: ds => formVenda(ds.id),
  excluirVenda: ds => {
    const v = acharVenda(ds.id);
    if (!v) return;
    const itens = itensDe(v);
    const temEstoque = itens.some(i => i.produtoId && acharProduto(i.produtoId));
    if (!confirm(`Excluir a venda de ${v.descricao}?${temEstoque ? ' Os produtos voltam para o estoque.' : ''}`)) return;
    baixarEstoque(itens, -1);
    db.vendas = db.vendas.filter(x => x.id !== ds.id);
    salvar();
    fecharSheet();
    render();
    toast('Venda excluída');
  },
  novoProd: () => formProduto(),
  novoComp: () => formCompromisso(),
  abrirDivida: ds => abrirDivida(ds.id),
  editarDivida: ds => formEditarDivida(ds.id),
  excluirDivida: ds => {
    const d = acharDivida(ds.id);
    if (!d || !confirm(`Excluir a venda de ${d.cliente}? Isso não pode ser desfeito.`)) return;
    db.dividas = db.dividas.filter(x => x.id !== ds.id);
    salvar();
    fecharSheet();
    render();
    toast('Venda excluída');
  },
  cobrar: ds => {
    const p = acharParcela(ds.id, ds.n);
    if (!p) return;
    p.cobradoEm = hoje();
    salvar();
    setTimeout(render, 300);
  },
  receber: ds => {
    const d = acharDivida(ds.id);
    const p = acharParcela(ds.id, ds.n);
    if (!p) return;
    p.pago = true;
    p.pagoEm = hoje();
    salvar();
    render();
    const quitou = !pendentes(d).length;
    toast(quitou ? `${primeiroNome(d.cliente)} quitou tudo` : `${brl(p.valor)} recebido de ${primeiroNome(d.cliente)}`, () => {
      p.pago = false;
      p.pagoEm = null;
      salvar();
      render();
    });
  },
  desfazerPag: ds => {
    const p = acharParcela(ds.id, ds.n);
    if (!p) return;
    p.pago = false;
    p.pagoEm = null;
    salvar();
    render();
  },
  filtroCob: ds => { filtroCob = ds.f; render(); },
  dia: ds => {
    diaSel = ds.d;
    render();
    document.querySelector('#view-agenda .secao')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  },
  agmes: ds => {
    const [y, m] = agMes.split('-').map(Number);
    agMes = iso(new Date(y, m - 1 + Number(ds.n), 1)).slice(0, 7);
    diaSel = agMes === hoje().slice(0, 7) ? hoje() : agMes + '-01';
    render();
  },
  agmesHoje: () => { agMes = hoje().slice(0, 7); diaSel = hoje(); render(); },
  feito: ds => {
    const a = db.agenda.find(x => x.id === ds.id);
    if (!a) return;
    a.feito = !a.feito;
    salvar();
    render();
  },
  editarComp: ds => formCompromisso(ds.id),
  excluirComp: ds => {
    if (!confirm('Excluir este compromisso?')) return;
    db.agenda = db.agenda.filter(x => x.id !== ds.id);
    salvar();
    fecharSheet();
    render();
    toast('Compromisso excluído');
  },
  cat: ds => { catEst = ds.c; render(); },
  editarProd: ds => formProduto(ds.id),
  excluirProd: ds => {
    const p = acharProduto(ds.id);
    if (!p || !confirm(`Excluir ${p.nome} do estoque?`)) return;
    db.produtos = db.produtos.filter(x => x.id !== ds.id);
    salvar();
    fecharSheet();
    render();
    toast('Produto excluído');
  },
  qtd: ds => {
    const p = acharProduto(ds.id);
    if (!p) return;
    p.qtd = Math.max(0, p.qtd + Number(ds.d));
    salvar();
    render();
  }
};

document.addEventListener('click', e => {
  const el = e.target.closest('[data-acao]');
  if (!el) return;
  const fn = acoes[el.dataset.acao];
  if (fn) fn(el.dataset, el, e);
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) return;
  render();
});

if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  const tinhaSw = !!navigator.serviceWorker.controller;
  let recarregou = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (tinhaSw && !recarregou) { recarregou = true; location.reload(); }
  });
  navigator.serviceWorker.register('sw.js').then(r => r.update()).catch(() => {});
}

render();

setTimeout(() => {
  const c = $('#carregando');
  c.classList.add('saindo');
  setTimeout(() => c.remove(), 500);
}, 1700);
