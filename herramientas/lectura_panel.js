// Actualiza en el panel comercial la lista de preguntas de los dos formularios, para que
// pueda leer el correo de cada solicitud. Ejecutar tras cambiar títulos o preguntas:
//   node herramientas/lectura_panel.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const raiz = path.join(__dirname, '..');
const lectura = {};
for (const f of ['solicitud-empresas', 'solicitud-personas']) {
  const s = fs.readFileSync(path.join(raiz, f, 'index.html'), 'utf8');
  const js = s.slice(s.indexOf('const WA = '), s.indexOf('const $ = (id)'));
  const { OPC, QMAP } = vm.runInNewContext(js + '\n;({ OPC, QMAP })');
  for (const [q, ops] of Object.entries(OPC)) for (const [t, titulo, , campos] of ops) {
    const r = lectura[titulo] = lectura[titulo] || { t, q: QMAP[q], e: {} };
    if (r.t !== t) throw new Error('Título repetido con otro tipo: ' + titulo);
    campos.forEach((c) => { r.e[c[1]] = c[0]; });
  }
}
const p = path.join(raiz, 'panel-comercial', 'index.html');
const antes = fs.readFileSync(p, 'utf8');
if (!/^const LECTURA = .*$/m.test(antes)) throw new Error('No se encontró LECTURA en el panel');
// Conserva las preguntas anteriores para poder leer correos ya enviados
for (const [titulo, v] of Object.entries(JSON.parse(antes.match(/^const LECTURA = (.*);$/m)[1]))) {
  const n = lectura[titulo] = lectura[titulo] || v;
  n.e = { ...v.e, ...n.e };
}
fs.writeFileSync(p, antes.replace(/^const LECTURA = .*$/m, () => 'const LECTURA = ' + JSON.stringify(lectura) + ';'));
console.log(Object.keys(lectura).length + ' servicios actualizados en el panel');
