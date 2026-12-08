"""Tamaño real de cada imagen del stage plot (D-069, D-140).

Cada imagen se dibuja a escala sobre un escenario de ESCENARIO_M metros de ancho (16:9).
Lo que se mide es el dibujo, no el archivo (D-140): se quita el borde transparente.
- LARGO_M: el lado más largo del dibujo mide lo que mide el objeto de verdad (un teclado, su ancho).
- CAJA_M (D-141, revisadas imagen por imagen): ancho y alto reales del objeto tal como está dibujado;
  el dibujo se ajusta para caber en esa caja, así nada ocupa más que el objeto de verdad. Sirve para lo
  que se ve de lado (atriles, bancos) o cuando dos imágenes de la misma familia son cosas distintas.
  Los pedestales altos de micrófono no van a su altura: van a lo que ocupan en el piso (D-143).
Lo muy chico (un micrófono suelto, una DI) se dibuja con un mínimo para que se vea.

Uso: python3 scripts/medidas.py   (desde app/) → reescribe src/biblioteca.json
"""
import json, re, os, struct, zlib

ESCENARIO_M = 10.0
MINIMO = 0.25  # m: lo más chico que se dibuja

# Medida real, en metros, del lado más largo del dibujo.
LARGO_M = {
    # Audio y monitoreo
    'amp': 0.5, 'amp_stand': 0.6, 'cabinet': 0.75, 'cdj_multiplayer': 0.41, 'cdj_set': 1.2,
    'digital_stagebox': 0.48, 'direct_injection_box': 0.12, 'dj_controller': 0.7, 'djm_mixer': 0.32,
    'flightcase': 1.2, 'head_amp': 0.7, 'in_ear': 0.08, 'laptop': 0.35, 'line_array': 0.9,
    'monitors_mixer': 0.6, 'pa_front': 0.85, 'paddle_antenna': 1.0, 'patch': 0.64, 'power': 0.3,
    'power_without_voltaje': 0.3, 'sidefill': 0.6, 'speaker': 0.45, 'stack_amp': 0.75, 'stage_monitor': 0.65, 'subwofer': 0.65,
    'subwoofer': 0.65, 'tablet': 0.25, 'vinyl_drive': 0.45, 'vinyl_mixer': 0.45, 'vinyl_set': 1.3,
    'wireless_rack': 0.6,
    # Batería y percusión
    'bass_drum': 0.55, 'bata': 0.7, 'bongos': 0.45, 'cabasa': 0.25, 'chimes': 1.0, 'claves': 0.25,
    'congas': 0.75, 'cowbell': 0.15, 'cymbal': 0.5, 'cymbal_set': 1.1, 'cymbal_stand': 1.2,
    'darbuka': 0.45, 'djembe': 0.6, 'drum_throne': 0.55, 'drumpad': 0.55, 'drumset': 1.9,
    'electronic_drumset': 1.4, 'flamenco_box': 0.48, 'folk_bass_drum': 0.55, 'folk_drum': 0.4,
    'grancassa': 0.9, 'guira': 0.3, 'guiro': 0.4, 'hihat': 1.0, 'maracas': 0.3, 'marimba': 2.4,
    'octaban': 0.8, 'omele': 0.3, 'onepad': 0.25, 'platillos_choque': 0.5, 'sampler': 0.4,
    'shaker': 0.2, 'shekere': 0.3, 'snare': 0.6, 'talking_drum': 0.3, 'tambourine': 0.25,
    'timbales': 0.75, 'timpani': 0.8, 'tom1': 0.3, 'tom2': 0.35, 'tom3': 0.6, 'vibraphone': 1.5,
    'wind_chimes': 0.9,
    # Guitarras y cuerdas (las guitarras vienen en diagonal: una de 1 m de largo ocupa una caja de 0.7 m)
    '12_strings_guitar': 0.75, 'acoustic_guitar': 0.75, 'babybass': 1.4, 'banjo': 0.67, 'cello': 1.2,
    'classic_guitar': 0.75, 'cuatro': 0.53, 'double_bass': 1.8, 'electric_bass': 0.85,
    'electric_guitar': 0.72, 'guitar': 0.72, 'guitar_amp': 0.6, 'guitar_stand': 0.4, 'guitarron': 1.0,
    'harp': 1.5, 'lute': 0.55, 'mandolin': 0.46, 'pedal': 0.5, 'pedal_multi': 0.6,
    'pedal_steel_guitar': 1.0, 'steel_guitar': 0.85, 'timple': 0.4, 'ukelele': 0.4, 'viola': 0.47,
    'violin': 0.42, 'zanfona': 0.7,
    # Escenario e iluminación
    'atril': 0.5, 'batten_large': 2.0, 'bench': 1.2, 'blinder': 0.4, 'camera': 0.9, 'chair': 0.5,
    'circle_truss': 2.0, 'fan': 0.6, 'laser': 0.3, 'led_panel': 0.5, 'led_panels_display': 3.0,
    'ledbar': 1.0, 'light_desk': 1.0, 'moving_head': 0.4, 'normal_curtain': 6.0, 'num': 0.25,
    'par_64': 0.4, 'parled': 0.3, 'plattform': 2.0, 'plattform_choir': 2.5, 'profile_spotlight': 0.5,
    'projector': 0.4, 'screen': 3.0, 'small_curtain': 2.0, 'small_curtain_lateral': 2.5, 'smoke': 0.5,
    'sofa': 2.0, 'spotlight': 0.55, 'stage_edge': 10.0, 'stool': 0.6, 'table': 1.2, 'tower': 0.5,
    'truss_large': 3.0, 'truss_medium': 2.0, 'truss_pedestal': 0.6, 'truss_square': 0.3, 'windup': 1.5,
    # Micrófonos (para los pedestales manda CAJA_M: los altos van a lo que ocupan en el piso, D-143)
    '414_mic': 0.16, 'clamp_mic': 0.15, 'instrument_mic': 0.15, 'km': 0.1, 'mic': 0.18,
    'mic_conf': 0.4, 'vocal_mic': 0.18, 'wireless_mic': 0.25,
    'microphone_jiraffe_large_stand': 1.5, 'microphone_jiraffe_short_stand': 0.8,
    'microphone_straight_stand': 1.5, 'microphone_straight_tripod_stand': 1.5,
    'microphone_ultrashort_stand': 0.4,
    # Teclados
    'accordion': 0.45, 'bandoneon': 0.4, 'digital_piano': 1.4, 'hammond': 1.25, 'harpsichord': 2.2,
    'keyboard_49': 0.85, 'keyboard_61': 1.0, 'keyboard_76': 1.25, 'keyboard_88': 1.35, 'keys_stand': 1.0,
    'keytar': 0.9, 'leslie': 0.75, 'midi_controller': 0.35, 'piano': 1.6, 'synth_grandmother': 0.8,
    'synth_minifreak': 0.55,
    # Vientos
    'bagpipes': 0.6, 'bassoon': 1.3, 'clarinet': 0.66, 'clarinet_bass': 1.0, 'contrabassoon': 1.4,
    'cornet': 0.35, 'didgeridoo': 1.3, 'english_horn': 0.8, 'euphonium': 0.7, 'flute': 0.67,
    'french_horn': 0.5, 'harmonica': 0.1, 'oboe': 0.65, 'ocarina': 0.15, 'piccolo': 0.32, 'quena': 0.38,
    'recorder': 0.33, 'sax': 0.65, 'sax_alto': 0.65, 'sax_baritone': 1.1, 'sax_soprano': 0.65,
    'sax_tenor': 0.8, 'sousaphone': 1.3, 'trombone': 1.2, 'trumpet': 0.5, 'tuba': 1.0,
    'zampona': 0.3,
}
# Ancho y alto reales (m) del objeto tal como está dibujado. Por imagen o por familia; la imagen manda.
CAJA_M = {
    # Audio y monitoreo (casi todo visto desde arriba). La antena va en pedestal: a medida de piso, como ellos (D-144).
    'amp': (0.6, 0.25), 'amp_stand': (0.5, 0.35), 'cdj_multiplayer': (0.33, 0.45), 'cdj_set': (1.02, 0.45),
    'djm_mixer': (0.33, 0.41), 'flightcase': (0.9, 0.76),
    'monitors_mixer_1': (0.44, 0.52), 'monitors_mixer_2': (0.9, 0.9), 'monitors_mixer_3': (1.3, 0.85), 'monitors_mixer_4': (0.32, 0.38),
    'pa_front_1': (0.45, 0.8), 'pa_front_2': (0.75, 1.1), 'paddle_antenna': (0.28, 0.7),
    'patch_1': (0.28, 0.45), 'patch_2': (0.3, 0.36), 'speaker_1': (0.5, 0.48),
    'subwofer_3': (1.1, 0.62), 'subwoofer_1': (1.0, 0.55),
    # Batería y percusión
    'congas_2': (0.4, 0.75), 'cymbal_set': (0.55, 1.2), 'cymbal_stand': (0.5, 1.2),
    'drumset_10': (2.0, 1.5), 'drumset_10_small': (2.0, 1.5), 'marimba': (2.2, 1.1), 'octaban': (0.55, 1.0),
    'sampler_1': (0.3, 0.3), 'sampler_2': (0.2, 0.28), 'timbales': (0.8, 0.9), 'tom2': (0.42, 0.45), 'tom3': (0.45, 0.62),
    # Guitarras y cuerdas
    'babybass': (0.55, 1.4), 'double_bass': (0.7, 1.85), 'guitar_amp': (0.65, 0.3), 'guitar_stand': (0.45, 0.6),
    'harp': (0.8, 1.7), 'viola_1': (0.68, 0.52), 'viola_2': (0.5, 0.5),
    'violin_1': (0.6, 0.45), 'violin_2': (0.42, 0.5), 'violin_3': (0.45, 0.45),
    # Escenario e iluminación
    'atril_2': (0.6, 0.45), 'atril_3': (0.6, 0.6), 'bench_1': (0.76, 0.42), 'bench_2': (0.6, 0.55), 'bench_4': (0.76, 0.5),
    'light_desk_1': (1.2, 0.77), 'light_desk_2': (0.9, 0.6), 'light_desk_3': (0.48, 0.14), 'light_desk_4': (0.5, 0.22),
    'profile_spotlight': (0.25, 0.65), 'table_2': (0.9, 0.9), 'table_3': (0.9, 0.86), 'tower': (1.8, 1.8), 'truss_pedestal': (0.6, 0.8),
    # Micrófonos. El plano es el piso visto desde arriba, y un pedestal se dibuja de lado: a su altura (1.5 m)
    # se come el escenario y su micrófono sale de 50 cm. Por eso el pedestal alto mide lo que ocupa en el piso
    # (D-143, Memo eligió entre 1.5, 1 y 0.7 m): 70 cm el recto, 1 m la jirafa alta con su brazo. Son las cajas de
    # D-141 (0.36 × 1.5, 0.75 × 1.5, 1.25 × 1.6) achicadas parejo, para que el mismo pedestal con y sin micrófono
    # siga a la misma escala.
    'microphone_jiraffe_large_stand': (0.78, 1.0), 'microphone_jiraffe_short_stand': (0.75, 0.75),
    'microphone_jiraffe_short_stand_b52_top_1': (0.25, 0.5), 'microphone_straight_stand': (0.17, 0.7),
    'microphone_straight_tripod_stand': (0.35, 0.7), 'mic_conf_2': (0.25, 0.22),
    # Teclados
    'accordion': (0.5, 0.4), 'harpsichord': (0.95, 2.3), 'keytar': (1.1, 0.4),
    'piano_1': (1.5, 1.8), 'piano_2': (1.5, 1.8), 'piano_3': (1.5, 1.4), 'piano_4': (1.5, 1.75), 'piano_5': (1.57, 2.7), 'piano_6': (1.5, 1.3),
    'synth_grandmother': (0.58, 0.37), 'synth_minifreak': (0.58, 0.24),
    # Vientos
    'clarinet_bass': (0.45, 1.35), 'contrabassoon': (0.57, 1.6), 'flute_2': (0.06, 0.6),
}
# Tarimas: la medida depende de la pieza (2×1, 1×1, 2×2, 3×2…).
TARIMA = {'plattform_5': 1.0, 'plattform_6': 1.0, 'plattform_7': 1.0, 'plattform_8': 1.0,
          'plattform_9': 3.0, 'plattform_10': 3.0, 'plattform_11': 1.6, 'plattform_12': 1.6}

# Imágenes de personas: Memo pidió quitarlas (D-069).
PERSONAS = re.compile(r'^(singer|people_|pianist|drummer|dancer|trumpeter|trombonist|saxophonist|horn_player|dj_\d)')


def familia(i):
    if i.startswith('microphone_'):
        return next(k for k in LARGO_M if k.startswith('microphone_') and i.startswith(k))
    if i in LARGO_M:
        return i
    b = re.sub(r'_small$', '', i)
    b2 = re.sub(r'_\d+[a-z]?$', '', b)
    if b2 in LARGO_M:
        return b2
    if re.sub(r'_\d+(_uk)?$', '', b) in LARGO_M:
        return re.sub(r'_\d+(_uk)?$', '', b)
    return b2


def dibujo(ruta):
    """Caja del dibujo dentro del archivo, sin el borde transparente: (ancho, alto, x0, y0, x1, y1) en pixeles."""
    d = open(ruta, 'rb').read()
    p, idat, trns = 8, b'', None
    while p < len(d):
        n, tipo = struct.unpack('>I4s', d[p:p + 8])
        cuerpo = d[p + 8:p + 8 + n]
        if tipo == b'IHDR':
            w, h, bits, color, _, _, entrelazado = struct.unpack('>IIBBBBB', cuerpo)
        elif tipo == b'tRNS':
            trns = cuerpo
        elif tipo == b'IDAT':
            idat += cuerpo
        p += 12 + n
    if entrelazado or bits != 8 or color not in (3, 6):
        return w, h, 0, 0, w, h  # formato que no se lee aquí: se toma el archivo entero
    bpp = 1 if color == 3 else 4
    largo = w * bpp
    crudo = zlib.decompress(idat)
    # Con paleta, un pixel se ve si su color no es transparente; en RGBA, si su alfa pasa de 8.
    visible = bytes(1 if (trns[i] if trns and i < len(trns) else 255) > 8 else 0 for i in range(256)) if color == 3 else None
    ant = bytearray(largo)
    x0, y0, x1, y1 = w, h, 0, 0
    for y in range(h):
        f = crudo[y * (largo + 1)]
        fila = bytearray(crudo[y * (largo + 1) + 1:(y + 1) * (largo + 1)])
        if f == 1:
            for i in range(bpp, largo):
                fila[i] = (fila[i] + fila[i - bpp]) & 255
        elif f == 2:
            for i in range(largo):
                fila[i] = (fila[i] + ant[i]) & 255
        elif f == 3:
            for i in range(largo):
                fila[i] = (fila[i] + (((fila[i - bpp] if i >= bpp else 0) + ant[i]) >> 1)) & 255
        elif f == 4:
            for i in range(largo):
                a = fila[i - bpp] if i >= bpp else 0
                b = ant[i]
                c = ant[i - bpp] if i >= bpp else 0
                pa, pb, pc = abs(b - c), abs(a - c), abs(a + b - 2 * c)
                fila[i] = (fila[i] + (a if pa <= pb and pa <= pc else b if pb <= pc else c)) & 255
        ant = fila
        ve = fila.translate(visible) if color == 3 else bytes(1 if v > 8 else 0 for v in fila[3::4])
        a = ve.find(1)
        if a >= 0:
            x0, x1 = min(x0, a), max(x1, ve.rfind(1) + 1)
            y0, y1 = min(y0, y), y + 1
    return (w, h, x0, y0, x1, y1) if x1 > x0 else (w, h, 0, 0, w, h)


carpeta = 'public/plot/biblioteca'
viejo = {i['id']: i for i in json.load(open('src/biblioteca.json'))}
V1 = {k: i.get('v1', [i['w'], i['h']]) for k, i in viejo.items()}
# Un campo por cada cambio de medidas ya publicado (D-143, D-144): la medida que la imagen tenía justo antes.
# Los anteriores se arrastran tal cual; el último es el que se está escribiendo.
# Al cambiar medidas después de publicar: agregar un paso nuevo aquí (y su marca en store.ts); nunca reusar el último.
PASOS = ['v2', 'v3']
r1 = lambda v: round(v, 1)
items, sin = [], []
for nombre in sorted(os.listdir(carpeta)):
    if not nombre.endswith('.png'):
        continue
    i = nombre[:-4]
    if PERSONAS.match(i):
        os.remove(os.path.join(carpeta, nombre))
        continue
    pw, ph, x0, y0, x1, y1 = dibujo(os.path.join(carpeta, nombre))
    vw, vh = x1 - x0, y1 - y0
    f = familia(i)
    caja = None if i in TARIMA else CAJA_M.get(i, CAJA_M.get(f))
    m = TARIMA.get(i, LARGO_M.get(f))
    if caja:
        metros_px = min(caja[0] / vw, caja[1] / vh)
        m = round(max(vw, vh) * metros_px, 2)
    elif m is None:
        sin.append(i)
        m = 0.5
    if not caja:
        metros_px = m / max(vw, vh)
    metros_px = max(metros_px, MINIMO / max(vw, vh))
    w = vw * metros_px / ESCENARIO_M * 100
    h = vh * metros_px / (ESCENARIO_M * 9 / 16) * 100
    cat = viejo[i]['cat'] if i in viejo else 'escenario'
    item = {'id': i, 'cat': cat, 'w': round(w, 2), 'h': round(h, 2), 'm': m}
    # Cómo se acomoda el archivo en la caja del dibujo: tamaño y corrimiento, en % (el borde transparente queda fuera).
    if (vw, vh) != (pw, ph):
        item['img'] = [r1(pw / vw * 100), r1(ph / vh * 100), r1(-x0 / pw * 100), r1(-y0 / ph * 100)]
    # El tamaño de antes de D-140, para recolocar una sola vez lo que ya estaba puesto (store.ts).
    antes = viejo[i].get('antes', [viejo[i]['w'], viejo[i]['h']]) if i in viejo else None
    if antes and (abs(antes[0] - item['w']) > 0.05 or abs(antes[1] - item['h']) > 0.05):
        item['antes'] = antes
    # El tamaño con las primeras medidas de D-140: los datos que ya se recolocaron con ellas parten de ahí (D-141).
    v1 = V1.get(i)
    if v1 and (abs(v1[0] - item['w']) > 0.05 or abs(v1[1] - item['h']) > 0.05):
        item['v1'] = v1
    # El tamaño de antes de D-143 (pedestales a su altura) o de D-144 (antena): lo puesto a mano se recentra una vez desde ahí.
    for paso in PASOS[:-1]:
        if paso in viejo.get(i, {}):
            item[paso] = viejo[i][paso]
    previa = viejo[i].get(PASOS[-1], [viejo[i]['w'], viejo[i]['h']]) if i in viejo else None
    if previa and (abs(previa[0] - item['w']) > 0.05 or abs(previa[1] - item['h']) > 0.05):
        item[PASOS[-1]] = previa
    items.append(item)

items.sort(key=lambda x: (x['cat'], x['id']))
json.dump(items, open('src/biblioteca.json', 'w'), ensure_ascii=False, indent=0)
print(len(items), 'imágenes;', 'sin medida:', sin)
