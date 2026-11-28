"""Tamaño real de cada imagen del stage plot (D-069).

Cada imagen se dibuja a escala: su ancho en el plot es el ancho real del objeto
sobre un escenario de ESCENARIO_M metros de ancho (16:9). El alto sale de la
proporción de la imagen. Lo muy chico (un micrófono suelto, una DI) se dibuja
con un mínimo para que se vea.

Uso: python3 scripts/medidas.py   (desde app/) → reescribe src/biblioteca.json
"""
import json, re, subprocess, os

ESCENARIO_M = 10.0
MINIMO = 2.5  # % del ancho del escenario

# Ancho real, en metros, de lo que se ve en la imagen (de lado a lado).
ANCHO_M = {
    # Audio y monitoreo
    'amp': 0.5, 'amp_stand': 0.6, 'cabinet': 0.75, 'cdj_multiplayer': 0.33, 'cdj_set': 1.2,
    'digital_stagebox': 0.48, 'direct_injection_box': 0.12, 'dj_controller': 0.7, 'djm_mixer': 0.32,
    'flightcase': 1.2, 'head_amp': 0.7, 'in_ear': 0.08, 'laptop': 0.35, 'line_array': 0.9,
    'monitors_mixer': 0.6, 'pa_front': 0.5, 'paddle_antenna': 0.6, 'patch': 0.48, 'power': 0.3,
    'power_without_voltaje': 0.3, 'sidefill': 0.6, 'speaker': 0.45, 'stack_amp': 0.75, 'stage_monitor': 0.65, 'subwofer': 0.65,
    'subwoofer': 0.65, 'tablet': 0.25, 'vinyl_drive': 0.45, 'vinyl_mixer': 0.32, 'vinyl_set': 1.3,
    'wireless_rack': 0.6,
    # Batería y percusión
    'bass_drum': 0.55, 'bata': 0.7, 'bongos': 0.45, 'cabasa': 0.25, 'chimes': 1.0, 'claves': 0.25,
    'congas': 0.75, 'cowbell': 0.15, 'cymbal': 0.5, 'cymbal_set': 0.6, 'cymbal_stand': 0.6,
    'darbuka': 0.3, 'djembe': 0.35, 'drum_throne': 0.45, 'drumpad': 0.45, 'drumset': 1.9,
    'electronic_drumset': 1.4, 'flamenco_box': 0.32, 'folk_bass_drum': 0.5, 'folk_drum': 0.4,
    'grancassa': 0.9, 'guira': 0.3, 'guiro': 0.4, 'hihat': 0.6, 'maracas': 0.3, 'marimba': 2.4,
    'octaban': 0.6, 'omele': 0.3, 'onepad': 0.25, 'platillos_choque': 0.5, 'sampler': 0.4,
    'shaker': 0.2, 'shekere': 0.3, 'snare': 0.4, 'talking_drum': 0.3, 'tambourine': 0.25,
    'timbales': 0.75, 'timpani': 0.8, 'tom1': 0.3, 'tom2': 0.35, 'tom3': 0.45, 'vibraphone': 1.5,
    'wind_chimes': 0.9,
    # Guitarras y cuerdas (las guitarras vienen en diagonal: el ancho es el de la caja que las encierra)
    '12_strings_guitar': 0.75, 'acoustic_guitar': 0.75, 'babybass': 1.2, 'banjo': 0.65, 'cello': 0.75,
    'classic_guitar': 0.75, 'cuatro': 0.55, 'double_bass': 0.6, 'electric_bass': 0.85,
    'electric_guitar': 0.7, 'guitar': 0.7, 'guitar_amp': 0.6, 'guitar_stand': 0.4, 'guitarron': 0.8,
    'harp': 0.5, 'lute': 0.6, 'mandolin': 0.45, 'pedal': 0.5, 'pedal_multi': 0.6,
    'pedal_steel_guitar': 1.0, 'steel_guitar': 0.8, 'timple': 0.45, 'ukelele': 0.4, 'viola': 0.5,
    'violin': 0.55, 'zanfona': 0.7,
    # Escenario e iluminación
    'atril': 0.5, 'batten_large': 2.0, 'bench': 1.2, 'blinder': 0.4, 'camera': 0.9, 'chair': 0.45,
    'circle_truss': 2.0, 'fan': 0.6, 'laser': 0.3, 'led_panel': 0.5, 'led_panels_display': 3.0,
    'ledbar': 1.0, 'light_desk': 1.0, 'moving_head': 0.4, 'normal_curtain': 6.0, 'num': 0.3,
    'par_64': 0.3, 'parled': 0.3, 'plattform': 2.0, 'plattform_choir': 2.5, 'profile_spotlight': 0.3,
    'projector': 0.4, 'screen': 3.0, 'small_curtain': 2.0, 'small_curtain_lateral': 2.5, 'smoke': 0.35,
    'sofa': 2.0, 'spotlight': 0.4, 'stage_edge': 10.0, 'stool': 0.4, 'table': 1.2, 'tower': 0.5,
    'truss_large': 3.0, 'truss_medium': 2.0, 'truss_pedestal': 0.6, 'truss_square': 0.3, 'windup': 1.5,
    # Micrófonos (los pedestales se ven de lado: el ancho es el de las patas y el boom)
    '414_mic': 0.05, 'clamp_mic': 0.08, 'instrument_mic': 0.04, 'km': 0.03, 'mic': 0.05,
    'mic_conf': 0.1, 'vocal_mic': 0.05, 'wireless_mic': 0.05,
    'microphone_jiraffe_large_stand': 1.0, 'microphone_jiraffe_short_stand': 0.8,
    'microphone_straight_stand': 0.3, 'microphone_straight_tripod_stand': 0.6,
    'microphone_ultrashort_stand': 0.3,
    # Teclados
    'accordion': 0.45, 'bandoneon': 0.4, 'digital_piano': 1.4, 'hammond': 1.25, 'harpsichord': 0.95,
    'keyboard_49': 0.85, 'keyboard_61': 1.0, 'keyboard_76': 1.2, 'keyboard_88': 1.35, 'keys_stand': 1.0,
    'keytar': 0.9, 'leslie': 0.55, 'midi_controller': 0.35, 'piano': 1.5, 'synth_grandmother': 0.8,
    'synth_minifreak': 0.55,
    # Vientos
    'bagpipes': 0.6, 'bassoon': 0.5, 'clarinet': 0.37, 'clarinet_bass': 0.6, 'contrabassoon': 1.0,
    'cornet': 0.2, 'didgeridoo': 1.3, 'english_horn': 0.47, 'euphonium': 0.45, 'flute': 0.67,
    'french_horn': 0.5, 'harmonica': 0.1, 'oboe': 0.37, 'ocarina': 0.15, 'piccolo': 0.32, 'quena': 0.3,
    'recorder': 0.3, 'sax': 0.38, 'sax_alto': 0.38, 'sax_baritone': 0.55, 'sax_soprano': 0.37,
    'sax_tenor': 0.45, 'sousaphone': 0.75, 'trombone': 0.57, 'trumpet': 0.28, 'tuba': 0.75,
    'zampona': 0.3,
}
# Tarimas: la medida depende de la pieza (2×1, 1×1, 2×2, 3×2…).
TARIMA = {'plattform_5': 1.0, 'plattform_6': 1.0, 'plattform_7': 1.0, 'plattform_8': 1.0,
          'plattform_9': 3.0, 'plattform_10': 3.0, 'plattform_11': 1.6, 'plattform_12': 1.6}

# Imágenes de personas: Memo pidió quitarlas (D-069).
PERSONAS = re.compile(r'^(singer|people_|pianist|drummer|dancer|trumpeter|trombonist|saxophonist|horn_player|dj_\d)')


def familia(i):
    if i.startswith('microphone_'):
        return next(k for k in ANCHO_M if k.startswith('microphone_') and i.startswith(k))
    if i in ANCHO_M:
        return i
    b = re.sub(r'_small$', '', i)
    b2 = re.sub(r'_\d+[a-z]?$', '', b)
    if b2 in ANCHO_M:
        return b2
    if re.sub(r'_\d+(_uk)?$', '', b) in ANCHO_M:
        return re.sub(r'_\d+(_uk)?$', '', b)
    return b2


carpeta = 'public/plot/biblioteca'
viejo = {i['id']: i for i in json.load(open('src/biblioteca.json'))}
items, sin = [], []
for nombre in sorted(os.listdir(carpeta)):
    if not nombre.endswith('.png'):
        continue
    i = nombre[:-4]
    if PERSONAS.match(i):
        os.remove(os.path.join(carpeta, nombre))
        continue
    out = subprocess.run(['sips', '-g', 'pixelWidth', '-g', 'pixelHeight', os.path.join(carpeta, nombre)], capture_output=True, text=True).stdout
    pw = int(re.search(r'pixelWidth: (\d+)', out).group(1))
    ph = int(re.search(r'pixelHeight: (\d+)', out).group(1))
    f = familia(i)
    m = TARIMA.get(i, ANCHO_M.get(f))
    if m is None:
        sin.append(i)
        m = 0.5
    w = max(m / ESCENARIO_M * 100, MINIMO)
    h = w * 16 / 9 * ph / pw
    cat = viejo[i]['cat'] if i in viejo else 'escenario'
    items.append({'id': i, 'cat': cat, 'w': round(w, 2), 'h': round(h, 2), 'm': m})

items.sort(key=lambda x: (x['cat'], x['id']))
json.dump(items, open('src/biblioteca.json', 'w'), ensure_ascii=False, indent=0)
print(len(items), 'imágenes;', 'sin medida:', sin)
