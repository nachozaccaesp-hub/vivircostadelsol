import { getCollection } from 'astro:content';
import portada from './portada.json';

const MES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const DIA = ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
export const iso = (d) => d.toISOString().slice(0, 10);
export const hoy = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid' }).format(new Date());
export const largo = (d) => `${DIA[d.getUTCDay()]} ${d.getUTCDate()} de ${MES[d.getUTCMonth()]}`;

// Lo que se lee en la placa de la puerta.
export function placa(a) {
  const i = a.inicio, f = a.fin, n = f.getUTCDate(), mes = MES[f.getUTCMonth()];
  if (a.tipo === 'exposicion') return { antes: 'hasta el', numero: `${n}`, mes };
  if (iso(i) === iso(f)) return { antes: '', numero: `${n}`, mes };
  if (i.getUTCMonth() === f.getUTCMonth()) return { antes: '', numero: `${i.getUTCDate()}–${n}`, mes };
  return { antes: 'hasta el', numero: `${n}`, mes };
}
export function cuando(a) {
  if (iso(a.inicio) === iso(a.fin)) return largo(a.inicio);
  if (a.tipo === 'exposicion') return `Hasta el ${largo(a.fin)}`;
  return `Del ${largo(a.inicio)} al ${largo(a.fin)}`;
}
export async function vigentes() {
  const t = hoy();
  return (await getCollection('actos', (e) => e.data.estado === 'verificado' && iso(e.data.fin) >= t))
    // Primero lo que tiene fecha; las exposiciones, por su cierre.
    .sort((a, b) => clave(a).localeCompare(clave(b)));
}
const clave = (e) => iso(e.data.tipo === 'exposicion' ? e.data.fin : e.data.inicio) + e.id;

// Los cinco elegidos. Si alguno ya pasó, ocupa su casa el siguiente de la agenda.
export async function elegidos() {
  const v = await vigentes();
  const e = v.filter((x) => portada.elegidos.includes(x.id));
  for (const x of v) if (e.length < 5 && !e.includes(x)) e.push(x);
  return e.slice(0, 5).sort((a, b) => clave(a).localeCompare(clave(b)));
}
export const historias = async () =>
  (await getCollection('historias', (h) => h.data.estado === 'verificado')).sort((a, b) => b.data.fecha - a.data.fecha);
export const guias = async () =>
  (await getCollection('guias', (g) => g.data.estado === 'verificado')).sort((a, b) => b.data.fecha - a.data.fecha);
export async function historiaPortada() {
  const h = await historias();
  return h.find((x) => x.id === portada.historia) ?? h[0];
}
