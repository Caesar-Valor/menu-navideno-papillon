"""Ilustraciones de línea propias para el menú. Genera los SVG de img/.
Uso, desde la carpeta del proyecto:  python herramientas/dibujar.py"""
VERDE, ROJO, TINTA = "#5E7A62", "#9B1C24", "#6B3A0E"

def svg(nombre, caja, cuerpo, grosor=2):
    x, y, w, h = caja
    open(f"img/{nombre}.svg", "w", encoding="utf-8").write(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x} {y} {w} {h}" width="{w}" height="{h}" fill="none" '
        f'stroke-width="{grosor}" stroke-linecap="round" stroke-linejoin="round">{cuerpo}</svg>\n')

def g(x, y, cuerpo, color, esc=1, giro=0):
    return (f'<g transform="translate({x} {y}) rotate({giro}) scale({esc})" stroke="{color}" '
            f'stroke-width="{round(2/esc, 2)}">{cuerpo}</g>')

def p(d): return f'<path d="{d}"/>'

LAZO = p("M0 0C-7-13-25-15-25-5C-25 5-9 5 0 0C9 5 25 5 25-5C25-15 7-13 0 0"
         "C-5 8-14 14-25 14C-21 17-20 19-21 23C-11 20-3 12 0 0C4 11 12 19 22 21C20 17 21 15 25 12C14 12 5 7 0 0")
ESFERA = p("M-2 4C-9 7-7 14 0 13C6 12 5 5 0 6C-5 8-5 15-4 18C-20 20-31 32-30 47C-29 64-15 76 1 75C18 74 31 62 30 45"
           "C29 30 18 19 3 18") + p("M14 28C22 35 24 49 15 60")
CAMPANA = p("M-5 6C-21 8-26 22-28 40C-30 58-36 68-47 78C-30 70 28 69 47 77C36 67 31 57 29 40C26 21 20 8 5 6"
            ) + p("M-47 78C-52 88-20 94 2 93C26 93 52 87 47 77") + p("M-10 93C-13 106 9 108 9 93")
BOTA = p("M0 0C-8 4-7 14 0 13C6 12 5 2 0 0M0 13C-6 14-12 14-17 15C-22 20-22 30-18 35C-6 38 10 38 22 35C26 29 26 20 21 15"
         "C14 13 6 13 0 13M-14 36C-13 50-15 60-23 68C-32 76-45 79-45 90C-44 100-30 101-18 96C-4 90 12 80 17 67C20 57 19 47 19 36"
         ) + p("M-31 75C-25 79-22 86-22 97")

# --- Arriba a la izquierda: campana y esferas
def hilo(largo): return p(f"M1 {-largo}C-1 {-largo*.6:.0f} 2 {-largo*.3:.0f} 0 0")
svg("colgantes", (0, 0, 230, 250),
    g(58, 122, hilo(125) + LAZO + CAMPANA, VERDE, 1.08, 0)
    + g(142, 62, hilo(64) + LAZO + ESFERA, ROJO)
    + g(200, 34, hilo(50) + LAZO + ESFERA, ROJO, .72))

# --- Arriba a la derecha: botas en una cuerda
botas = p("M0 12C40 30 62 34 92 34C130 38 146 40 176 38C214 38 230 36 262 30C290 24 316 14 340 2")
svg("botas", (0, 0, 340, 150),
    f'<g stroke="{VERDE}">{botas}</g>'
    + g(62, 31, BOTA, VERDE, .98, 5) + g(134, 38, BOTA, VERDE, .98, -2)
    + g(206, 38, BOTA, ROJO, .98, 4) + g(278, 26, BOTA, VERDE, .98, -4))

# --- Abajo a la derecha: arbolito que sale de la línea del suelo
svg("arbolito", (0, 0, 220, 200),
    f'<g stroke="{VERDE}">'
    + p("M0 168C26 150 56 152 78 166C98 178 118 184 138 181C139 174 140 170 140 164"
        "C112 168 90 162 84 152C98 144 110 132 118 118C106 116 100 112 98 106C112 98 122 88 128 76C120 74 116 72 114 68"
        "C126 60 138 46 146 28C152 46 162 58 176 66C158 78 134 78 114 68M176 66C174 70 170 74 164 76C170 90 180 98 194 105"
        "C166 120 124 120 98 106M194 105C190 111 184 115 176 117C184 132 194 142 209 150C194 164 168 168 140 164"
        "M156 165C156 171 156 176 157 181C178 182 200 178 220 168")
    + "</g>"
    + f'<g stroke="{ROJO}">' + p("M146 28L138 33L140 23L133 17L142 16L146 7L150 16L159 17L152 23L154 33Z")
    + p("M140 92C134 92 134 101 140 101C146 101 146 92 140 92M158 134C151 134 151 144 158 144C165 144 165 134 158 134M122 140C116 140 116 149 122 149C128 149 128 140 122 140") + "</g>")

# --- Abajo a la izquierda: pan de molde, croissant y espiga sobre una sola línea
PAN = ("C14 92 22 92 30 94C27 78 27 64 30 50C17 46 18 26 35 24C45 14 70 14 80 24C98 26 99 46 86 50C88 64 88 80 86 95C66 98 48 98 30 94"
       "M80 24C98 18 124 18 134 24C150 28 149 45 138 49C140 62 139 76 136 90C120 94 102 96 86 95"
       "M98 21C104 27 105 34 100 41M117 20C123 26 124 33 119 40")
CRO = ("M136 90C150 90 160 92 170 96C170 62 192 36 226 36C260 36 282 62 283 96C274 102 262 101 255 94C248 87 238 84 226 84"
       "C214 84 204 87 197 94C190 101 178 102 170 96M197 94C183 82 179 66 185 53M215 85C204 70 204 51 211 39M237 85C248 70 248 51 241 39M255 94C269 82 273 66 267 53"
       "M283 96C300 92 316 92 330 98")
svg("panes", (0, 0, 330, 120),
    f'<g stroke="{VERDE}">' + p("M0 96" + PAN) + f'</g><g stroke="{ROJO}">' + p(CRO) + "</g>")

# --- Espigas (como las del mural)
def espiga():
    s = "M0 130C4 92 4 56 0 12"
    for i in range(6):
        y = 22 + i * 12
        s += f"M2 {y+12}C-12 {y+8}-15 {y-2}-12 {y-8}C-4 {y-4} 2 {y+2} 2 {y+12}C4 {y+2} 9 {y-4} 16 {y-8}C18 {y-1} 14 {y+9} 2 {y+12}"
    return p(s + "M0 12C-5 6-4-2 1-8C6-2 6 6 0 12")
svg("espigas", (0, 0, 110, 150), g(34, 18, espiga(), TINTA, .95, -14) + g(84, 24, espiga(), TINTA, .88, 18), 1.6)

# --- Mariposa: una línea continua (icono de la pestaña y separadores)
MARIPOSA = ("M100 134C97 112 97 84 100 60C92 36 62 10 36 16C14 22 18 56 38 72C54 84 84 82 99 80C78 84 50 90 48 112"
            "C47 134 72 140 84 124C92 112 97 96 100 82C103 96 108 112 116 124C128 140 153 134 152 112C150 90 122 84 101 80"
            "C116 82 146 84 162 72C182 56 186 22 164 16C138 10 108 36 100 60C99 42 95 22 84 9C95 22 99 42 100 60C101 42 105 22 116 9")
DETALLE = ("M42 30C58 32 76 48 86 64M36 46C50 52 66 60 80 70M158 30C142 32 124 48 114 64M164 46C150 52 134 60 120 70"
           "M66 108C58 108 58 121 66 121C74 121 74 108 66 108M134 108C126 108 126 121 134 121C142 121 142 108 134 108")
svg("mariposa", (10, 4, 180, 140), f'<g stroke="{TINTA}">{p(MARIPOSA)}<g stroke-width="2">{p(DETALLE)}</g></g>', 3.2)

# --- Separador: mariposa pequeña con su vuelo punteado, como en la pared
svg("separador", (0, 0, 320, 64),
    f'<g stroke="{VERDE}" stroke-width="1.5" stroke-dasharray="5 6">'
    + p("M4 40C34 18 62 20 76 34C86 46 70 56 64 44C60 30 92 22 130 38M190 30C222 14 246 22 254 34C260 46 244 52 242 40C242 26 284 22 316 36")
    + f'</g><g transform="translate(160 32) rotate(10) scale(.36) translate(-100 -76)" stroke="{TINTA}" stroke-width="4.6">{p(MARIPOSA)}</g>')
