// Servidor do site. Rode com:  node server.js   e abra  http://localhost:3000
// Não precisa instalar nada (usa só módulos do próprio Node).
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');

const PORT = process.env.PORT || 3000;
const RAIZ = __dirname;
const ARQUIVO_DB = path.join(RAIZ, 'data', 'db.json');

// "Banco de dados": um arquivo JSON { usuarios: {nome: {sal, hash, personagens}}, sessoes: {token: nome} }
let db = { usuarios: {}, sessoes: {} };
try { db = JSON.parse(fs.readFileSync(ARQUIVO_DB, 'utf8')); } catch (e) {}
function salvar() {
  fs.mkdirSync(path.dirname(ARQUIVO_DB), { recursive: true });
  fs.writeFileSync(ARQUIVO_DB, JSON.stringify(db));
}

const gerarHash = (senha, sal) => crypto.scryptSync(senha, sal, 32).toString('hex');
const responder = (res, codigo, obj) => { res.writeHead(codigo, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(obj)); };
const usuarioLogado = req => db.sessoes[(req.headers.authorization || '').replace('Bearer ', '')];

function lerCorpo(req) {
  return new Promise(ok => {
    let texto = '';
    req.on('data', parte => { texto += parte; if (texto.length > 1e6) req.destroy(); });
    req.on('end', () => { try { ok(JSON.parse(texto || '{}')); } catch (e) { ok({}); } });
  });
}

function criarSessao(nome) {
  const token = crypto.randomBytes(24).toString('hex');
  db.sessoes[token] = nome;
  salvar();
  return token;
}

async function api(req, res, rota) {
  if (req.method === 'POST' && (rota === 'registrar' || rota === 'entrar')) {
    const { usuario = '', senha = '' } = await lerCorpo(req);
    const nome = String(usuario).trim().toLowerCase();
    if (!/^[\w.-]{3,20}$/.test(nome)) return responder(res, 400, { erro: 'Usuário: 3 a 20 letras, números, . _ -' });
    if (String(senha).length < 4) return responder(res, 400, { erro: 'A senha precisa de pelo menos 4 caracteres.' });

    if (rota === 'registrar') {
      if (db.usuarios[nome]) return responder(res, 400, { erro: 'Esse usuário já existe.' });
      const sal = crypto.randomBytes(16).toString('hex');
      db.usuarios[nome] = { sal, hash: gerarHash(String(senha), sal), personagens: [] };
      return responder(res, 200, { token: criarSessao(nome), usuario: nome });
    }
    const u = db.usuarios[nome];
    const ok = u && crypto.timingSafeEqual(Buffer.from(u.hash), Buffer.from(gerarHash(String(senha), u.sal)));
    if (!ok) return responder(res, 401, { erro: 'Usuário ou senha incorretos.' });
    return responder(res, 200, { token: criarSessao(nome), usuario: nome });
  }

  const nome = usuarioLogado(req);
  if (!nome) return responder(res, 401, { erro: 'Faça login.' });

  if (rota === 'personagens' && req.method === 'GET') return responder(res, 200, { personagens: db.usuarios[nome].personagens });
  if (rota === 'personagens' && req.method === 'PUT') {
    const { personagens } = await lerCorpo(req);
    if (!Array.isArray(personagens) || personagens.length > 50) return responder(res, 400, { erro: 'Dados inválidos.' });
    db.usuarios[nome].personagens = personagens;
    salvar();
    return responder(res, 200, { ok: true });
  }
  responder(res, 404, { erro: 'Rota não encontrada.' });
}

const TIPOS = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname.startsWith('/api/')) return api(req, res, url.pathname.slice(5));

  // Arquivos do site (HTML, CSS, JS, img)
  let rota = decodeURIComponent(url.pathname);
  if (rota === '/') rota = '/HTML/index.html';
  const arquivo = path.normalize(path.join(RAIZ, rota));
  const proibido = !arquivo.startsWith(RAIZ + path.sep) || /[\\/]data[\\/]|server\.js$/.test(arquivo);
  if (proibido) { res.writeHead(403); return res.end('Acesso negado'); }
  fs.readFile(arquivo, (erro, dados) => {
    if (erro) { res.writeHead(404); return res.end('Não encontrado'); }
    res.writeHead(200, { 'Content-Type': TIPOS[path.extname(arquivo)] || 'application/octet-stream' });
    res.end(dados);
  });
}).listen(PORT, () => console.log('Site no ar: http://localhost:' + PORT));