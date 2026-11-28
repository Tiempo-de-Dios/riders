// Base de datos de equipo recomendado (D-059). Sale como lista desplegable;
// siempre se puede escribir un modelo propio. Solo modelos reales y comunes en México y la industria.

const KICK = ['Shure Beta 91A', 'Shure Beta 52A', 'AKG D112 MKII', 'Audix D6', 'Sennheiser e 901', 'Sennheiser e 902', 'Electro-Voice RE20'];
const CONDENSADOR = ['Shure SM81', 'Shure SM137', 'AKG C451 B', 'Neumann KM 184', 'Rode NT5', 'Rode NT55', 'Audio-Technica AT4041', 'AKG C414 XLS', 'Shure Beta 181'];

export const EQUIPO: Record<string, string[]> = {
  mic_voz: [
    'Shure SM58',
    'Shure Beta 58A',
    'Shure Beta 87A',
    'Shure KSM9',
    'Sennheiser e 835',
    'Sennheiser e 935',
    'Sennheiser e 945',
    'Sennheiser e 965',
    'Audix OM2',
    'Audix OM5',
    'Audix OM7',
    'Electro-Voice ND76',
    'Electro-Voice ND96',
    'Electro-Voice RE510',
    'AKG D5',
    'Neumann KMS 105',
    'Telefunken M80',
    'Heil PR35',
  ],
  mic_voz_inalambrico: [
    'Shure SLXD24/SM58',
    'Shure SLXD24/B58',
    'Shure QLXD24/B58',
    'Shure ULXD24/B58',
    'Shure ULXD24/B87A',
    'Shure Axient Digital AD2 con cápsula KSM9',
    'Sennheiser EW-D 835-S',
    'Sennheiser EW-DX 835-S',
    'Sennheiser ew 500 G4-935',
    'Sennheiser Digital 6000 con cápsula MD 9235',
    'Audio-Technica 3000 Series',
    'Lectrosonics HHa',
  ],
  mic_instrumento: [...CONDENSADOR, 'Sennheiser e 914', 'Sennheiser e 614', 'Audio-Technica AT4050', 'DPA 4099 (de clip)'],
  mic_bombo_in: KICK,
  mic_bombo_out: KICK,
  mic_tarola: ['Shure SM57', 'Shure Beta 57A', 'Shure Beta 56A', 'Sennheiser e 905', 'Sennheiser MD 421-II', 'Audix i5', 'Beyerdynamic M 201 TG'],
  mic_tom: ['Sennheiser e 604', 'Sennheiser e 904', 'Sennheiser MD 421-II', 'Shure Beta 98AMP', 'Shure Beta 56A', 'Shure SM57', 'Audix D2', 'Audix D4'],
  mic_overhead: CONDENSADOR,
  mic_amplificador: ['Shure SM57', 'Shure Beta 57A', 'Sennheiser e 906', 'Sennheiser e 609', 'Sennheiser MD 421-II', 'Audix i5', 'Royer R-121'],
  mic_cajon: ['Shure Beta 91A', 'Shure Beta 52A', 'Shure SM57', 'Audix D6', 'Sennheiser e 901'],
  di: [
    'Radial J48',
    'Radial ProDI',
    'Radial ProD2 (estéreo)',
    'Radial JDI',
    'Radial PZ-DI',
    'BSS AR-133',
    'Klark Teknik DN100',
    'Klark Teknik DN200 (estéreo)',
    'Countryman Type 85',
    'Rupert Neve Designs RNDI',
    'Behringer Ultra-DI DI20',
    'Palmer PAN 01',
    'Entrada de instrumento (Hi-Z) en consola',
  ],
  linea: [
    'Línea balanceada XLR desde procesador',
    'Line 6 Helix (salida XLR)',
    'Kemper Profiler (salida XLR)',
    'Fractal Audio Axe-Fx (salida XLR)',
    'Neural DSP Quad Cortex (salida XLR)',
    'Boss GT-1000 (salida XLR)',
    'Caja directa',
  ],
  click: ['Línea desde interfaz', 'Salida de audífonos de interfaz'],
  inear: [
    'Shure PSM 300',
    'Shure PSM 900',
    'Shure PSM 1000',
    'Sennheiser ew IEM G4',
    'Sennheiser ew IEM G4-TWIN',
    'Sennheiser 2000 IEM',
    'Lectrosonics Duet',
  ],
  consola: [
    'Waves LV1',
    'Behringer WING',
    'Midas M32',
    'Allen & Heath Avantis',
    'Allen & Heath dLive',
    'Allen & Heath SQ-6',
    'Allen & Heath SQ-7',
    'Yamaha DM7',
    'Yamaha CL5',
    'Yamaha QL5',
    'Yamaha TF5',
    'DiGiCo SD12',
    'DiGiCo Quantum 225',
    'Soundcraft Vi3000',
  ],
  pa: [
    'L-Acoustics K2',
    'L-Acoustics KARA II',
    'L-Acoustics A15',
    'd&b audiotechnik V-Series',
    'd&b audiotechnik Y-Series',
    'Meyer Sound LEOPARD',
    'JBL VTX A12',
    'RCF HDL 30-A',
    'RCF HDL 20-A',
    'dBTechnologies VIO L210',
    'Martin Audio WPC',
    'NEXO GEO M10',
    'Line array profesional dimensionado al aforo, o equivalente',
  ],
};

export function opciones(clave: string): string[] {
  return EQUIPO[clave] ?? [];
}

export function ListaEquipo({ id, clave }: { id: string; clave: string }) {
  return (
    <datalist id={id}>
      {opciones(clave).map((o) => (
        <option key={o} value={o} />
      ))}
    </datalist>
  );
}
