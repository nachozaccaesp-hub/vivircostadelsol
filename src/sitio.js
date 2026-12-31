// Ajustes generales del sitio.
export const sitio = {
  nombre: 'Vivir Costa del Sol',
  descripcion: 'Teatro, música y arte de Estepona a Torremolinos, elegidos por gente que vive aquí.',
  url: 'https://vivircostadelsol.com', // dominio por confirmar
  indexar: false, // pasar a true el día del lanzamiento: hasta entonces Google no lo muestra
  altaNewsletter: '', // enlace de alta de beehiiv; vacío = se anuncia sin formulario
  correo: '', // correo público para recibir actos y correcciones
};

export const municipios = [
  { slug: 'estepona', nombre: 'Estepona', color: '#74399A', tinta: '#FFFFFF' },
  { slug: 'marbella', nombre: 'Marbella', color: '#C42847', tinta: '#FFFFFF' },
  { slug: 'mijas', nombre: 'Mijas', color: '#1D57B0', tinta: '#FFFFFF' },
  { slug: 'fuengirola', nombre: 'Fuengirola', color: '#F2B632', tinta: '#1E2A2B' },
  { slug: 'benalmadena', nombre: 'Benalmádena', color: '#1F6B4A', tinta: '#FFFFFF' },
  { slug: 'torremolinos', nombre: 'Torremolinos', color: '#C43A6D', tinta: '#FFFFFF' },
];
export const municipio = (slug) => municipios.find((m) => m.slug === slug);
