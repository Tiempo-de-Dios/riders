// Sugerencias de lugares con Google Places API (New) (D-066).
// La llave vive en .env.local (VITE_GOOGLE_MAPS_KEY) y nunca en el código.
// Sin llave, la app funciona igual que antes: búsqueda por texto (D-065).

/* eslint-disable @typescript-eslint/no-explicit-any */
declare global {
  interface Window {
    google?: any;
    __ridersMapsListo?: () => void;
  }
}

export const MAPS_KEY: string | undefined = (import.meta as any).env?.VITE_GOOGLE_MAPS_KEY || undefined;

let carga: Promise<any> | null = null;

/** Carga la librería de lugares de Google una sola vez. */
export function cargarPlaces(): Promise<any> {
  if (!MAPS_KEY) return Promise.reject(new Error('sin llave'));
  if (!carga) {
    carga = new Promise<void>((resolve, reject) => {
      if (window.google?.maps?.importLibrary) return resolve();
      window.__ridersMapsListo = () => resolve();
      const s = document.createElement('script');
      s.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(MAPS_KEY)}&v=weekly&loading=async&callback=__ridersMapsListo`;
      s.async = true;
      s.onerror = () => reject(new Error('no cargó Google Maps'));
      document.head.appendChild(s);
    }).then(() => window.google.maps.importLibrary('places'));
    carga.catch(() => (carga = null));
  }
  return carga;
}

export interface Sugerencia {
  texto: string;
  prediccion: any;
}

export interface LugarElegido {
  nombre: string;
  direccion: string;
  url?: string;
}

/** Sugerencias para lo que se va escribiendo. */
export async function sugerencias(input: string, token: any, lang: string): Promise<Sugerencia[]> {
  const places = await cargarPlaces();
  const { suggestions } = await places.AutocompleteSuggestion.fetchAutocompleteSuggestions({
    input,
    sessionToken: token,
    language: lang,
    region: 'mx',
  });
  return (suggestions ?? [])
    .filter((s: any) => s.placePrediction)
    .map((s: any) => ({ texto: s.placePrediction.text.toString(), prediccion: s.placePrediction }));
}

export async function nuevoToken(): Promise<any> {
  const places = await cargarPlaces();
  return new places.AutocompleteSessionToken();
}

/** Datos del lugar elegido: nombre, dirección y link exacto de Google Maps. */
export async function detalleLugar(s: Sugerencia): Promise<LugarElegido> {
  const place = s.prediccion.toPlace();
  await place.fetchFields({ fields: ['displayName', 'formattedAddress', 'googleMapsURI'] });
  return { nombre: place.displayName ?? s.texto, direccion: place.formattedAddress ?? '', url: place.googleMapsURI ?? undefined };
}
