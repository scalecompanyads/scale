// Máscara e validação de WhatsApp brasileiro para formulários do site.
//
// Mesma regra das LPs de tráfego (scale-advogados*), que carregam uma cópia
// própria e protegida destas funções: DDD real, celular começa com 9, e
// número repetido (99999-9999) é recusado.

const VALID_DDDS = ["11","12","13","14","15","16","17","18","19","21","22","24","27","28","31","32","33","34","35","37","38","41","42","43","44","45","46","47","48","49","51","53","54","55","61","62","63","64","65","66","67","68","69","71","73","74","75","77","79","81","82","83","84","85","86","87","88","89","91","92","93","94","95","96","97","98","99"];

/** Só dígitos, sem o +55 quando o número veio com código do país. */
export function digitsOnly(v: string) {
  let d = v.replace(/\D/g, "");
  if ((d.length === 12 || d.length === 13) && d.slice(0, 2) === "55") {
    d = d.slice(2);
  }
  return d;
}

export function maskPhone(v: string) {
  const d = digitsOnly(v).slice(0, 11);
  if (d.length <= 2) return d.length ? "(" + d : d;
  if (d.length <= 6) return "(" + d.slice(0, 2) + ") " + d.slice(2);
  if (d.length <= 10) return "(" + d.slice(0, 2) + ") " + d.slice(2, 6) + "-" + d.slice(6);
  return "(" + d.slice(0, 2) + ") " + d.slice(2, 7) + "-" + d.slice(7);
}

export function isValidPhone(v: string) {
  const d = digitsOnly(v);
  if (d.length !== 10 && d.length !== 11) return false;
  if (VALID_DDDS.indexOf(d.slice(0, 2)) === -1) return false;
  if (d.length === 11 && d.charAt(2) !== "9") return false;
  if (/^(\d)\1+$/.test(d.slice(2))) return false;
  return true;
}
