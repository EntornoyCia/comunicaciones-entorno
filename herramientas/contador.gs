// Contador de solicitudes de Entorno y Compañía (Google Apps Script, aplicación web).
// Entrega el siguiente código SE-AAMMDD-T000. El consecutivo vuelve a 001 cada trimestre.
// Solo guarda números: no recibe ni almacena datos de clientes.
function doGet(e) {
  var id = e && e.parameter && e.parameter.uid;
  if (!id) return responder({ estado: 'Contador activo' });
  var lock = LockService.getScriptLock();
  lock.waitLock(6000);
  try {
    var cache = CacheService.getScriptCache(), previo = cache.get(id);
    if (previo) return responder({ codigo: previo }); // mismo envío repetido: mismo número
    var f = Utilities.formatDate(new Date(), 'America/Bogota', 'yyMMdd');
    var trimestre = Math.ceil(Number(f.slice(2, 4)) / 3);
    var props = PropertiesService.getScriptProperties(), clave = f.slice(0, 2) + '-T' + trimestre;
    var n = Number(props.getProperty(clave) || 0) + 1;
    props.setProperty(clave, String(n));
    var codigo = 'SE-' + f + '-' + trimestre + ('00' + n).slice(-Math.max(3, String(n).length));
    cache.put(id, codigo, 21600);
    return responder({ codigo: codigo });
  } finally { lock.releaseLock(); }
}
function responder(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
