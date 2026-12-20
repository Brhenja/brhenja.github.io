/* Configuración del sitio. La edita Velin Admin; también podés editarla a mano (es JSON dentro de window.SITE). */
window.SITE = {
  "meta": {
    "lang": "es",
    "title": "Brhenja",
    "description": "Página personal de Brhenja: Velin, videos, novedades y contacto.",
    "url": "https://brhenja.github.io/",
    "image": "https://brhenja.github.io/icon.png",
    "icon": "icon.png",
    "ogTitle": "Brhenja",
    "twitterCard": "summary"
  },
  "brand": "Brhenja",
  "theme": {
    "bgDark": "#1d1109",
    "bgMid": "#3a2412",
    "bgLight": "#6b4521",
    "tan": "#c4955f",
    "cream": "#f1e2c4",
    "dim": "#d3bd98",
    "deep": "#140a03",
    "shade": "#1e1208",
    "bootBg": "#1d1109",
    "btnTop": "#8f5d2d",
    "btnBottom": "#5f3a1b",
    "btnHoverTop": "#9a6630",
    "btnHoverBottom": "#6b4322",
    "btnBorder": "#e0b27a",
    "btnText": "#fff6e4",
    "fontsUrl": "https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap",
    "titleFont": "Cinzel",
    "displayFont": "Cinzel",
    "bodyFont": "Space Grotesk",
    "baseSize": 16,
    "radius": 14,
    "glassBlur": 10,
    "glassAlpha": 0.6,
    "borderAlpha": 0.27
  },
  "fx": {
    "boot": {
      "enabled": false,
      "ms": 1000
    },
    "dust": {
      "enabled": false,
      "max": 40,
      "color": "245,196,120"
    },
    "artGold": "36,58%,64%"
  },
  "audio": {
    "music": "",
    "click": "",
    "musicVolume": 0.28,
    "clickVolume": 0.5,
    "toggles": true
  },
  "footer": [
    {
      "label": "brhenja.github.io"
    }
  ],
  "release": {
    "enabled": true,
    "repo": "Brhenja/Velin",
    "cacheMinutes": 60,
    "locale": "es-AR",
    "liveLabel": "Última versión {ver}",
    "fallbackVer": "v1.3.0",
    "fallbackDate": "Windows 10 u 11 de 64 bits",
    "assets": {
      "exe": "\\.exe$",
      "zip": "portable.*\\.zip$"
    }
  },
  "ui": {
    "prevLabel": "Categoría anterior",
    "nextLabel": "Categoría siguiente",
    "tabsLabel": "Categorías",
    "soundGroup": "Sonido",
    "music": "Música",
    "musicTitle": "Música de fondo",
    "sfx": "Sonido",
    "sfxTitle": "Sonido de click",
    "copy": "Copiar",
    "copied": "Copiado",
    "selectIt": "Seleccionalo",
    "toTop": "↑ Categorías",
    "keyPrev": "Q",
    "keyNext": "E"
  },
  "aliases": {
    "descargas": "velin/inicio",
    "review": "velin/galeria",
    "funciones": "velin/funciones",
    "preguntas": "velin/preguntas",
    "galeria": "velin/galeria",
    "paint": "extras",
    "velinpaint": "extras"
  },
  "news": [
    {
      "when": "Hoy",
      "title": "Nueva Pagina",
      "text": "hice una nueva pagina llamada VelinPaint, es medio una boludez pero estaba aburrido asi q la hice, es una pagina para dibujar."
    },
    {
      "when": "27 nov 2026",
      "title": "Velin 1.4.0",
      "text": "Nueva version de Velin, mejore la interfaz, saque la musica ya q es muy slop y tambien separe todo lo que no usa winforms en velin.core, para poder portearlo mas facil. Lo voy a portear a rust, y la 1.x va a quedar para c++ mientras que la 2.x va a quedar para la version rust.\n Cuando termina la version de rust voy a portearlo a linux jeje.",
      "velin": true
    },
    {
      "when": "20 nov 2026",
      "title": "Velin 1.3.0",
      "text": "Nueva versión de Velin: Versión de calidad: menos consumo, mejor soporte para pantallas con escala (HiDPI), analizador de crashes, capas y historial de skins, actualización de modpacks de CurseForge y arrastrar archivos fuera de la Vault.",
      "velin": true
    },
    {
      "when": "En curso",
      "title": "Mod de optimización para Minecraft Java",
      "text": "Estoy empezando a hacerlo. Cuando tenga algo para probar lo publico acá."
    },
    {
      "when": "11 nov 2026",
      "title": "Velin 1.2.0",
      "text": "Nueva version de Velin: Versión de comodidad e infraestructura: un solo .exe, avisos de actualización, accesos directos a instancias, 13 idiomas,\nfiltros en los buscadores, actualización de modpacks de Modrinth e importación desde otros launchers.",
      "velin": true
    },
    {
      "when": "6 nov 2026",
      "title": "Una review mejor de Velin",
      "text": "https://www.youtube.com/watch?v=mHAUxjYubSs"
    },
    {
      "when": "4 nov 2026",
      "title": "Velin 1.1.1",
      "text": "Arregla bugs y agrega nuevas mini funciones: paginación, íconos en los detalles de los mods y un gestor de skins.",
      "velin": true
    },
    {
      "when": "3 nov 2026",
      "title": "Velin 1.1.0",
      "text": "Velin ya soporta cuentas premium con el login de Microsoft. También suma detalles de mods, mejoras en la configuración, el tema B&W y soporte para GraalVM y Semeru.",
      "velin": true
    },
    {
      "when": "21 oct 2026",
      "title": "Velin 1.0.0",
      "text": "Primera versión: instancias, loaders (Fabric, Forge, Quilt y NeoForge), Java automático, mods y modpacks de Modrinth y CurseForge, mundos, servidores y temas.",
      "velin": true
    },
    {
      "when": "21 oct 2026",
      "title": "Mi primer video",
      "text": "Una review de Velin, crota y larga."
    }
  ],
  "newsFile": "",
  "newsExports": [
    {
      "file": "Velin/news.js",
      "only": "velin"
    }
  ],
  "redirects": {
    "velin": "Velin/"
  },
  "cats": [
    {
      "id": "proyectos",
      "label": "Proyectos",
      "type": "grid",
      "items": [
        {
          "name": "Velin",
          "glyph": "V",
          "icon": "icon.png",
          "live": true,
          "kind": "Launcher de Minecraft",
          "year": "Última versión v1.1.1",
          "desc": "Launcher de Minecraft Java para Windows: liviano, con muy bajo consumo de recursos y muchas funciones útiles. Instancias, mods, mundos y más.",
          "tags": [
            "Minecraft",
            "Windows",
            "Código abierto"
          ],
          "links": [
            {
              "label": "Ver página",
              "url": "Velin/",
              "same": true
            },
            {
              "label": "Descargar",
              "url": "https://github.com/Brhenja/Velin/releases/latest",
              "dl": "exe"
            },
            {
              "label": "Código",
              "url": "https://github.com/Brhenja/Velin"
            }
          ],
          "art": {
            "a": 30,
            "b": 22,
            "motif": "lozenge",
            "seed": 11
          }
        },
        {
          "name": "Mi GitHub",
          "glyph": "GH",
          "icon": "github.png",
          "iconRound": true,
          "kind": "Perfil",
          "year": "Brhenja",
          "desc": "Todos mis repositorios y proyectos, con el código fuente abierto.",
          "tags": [
            "Código abierto"
          ],
          "links": [
            {
              "label": "Abrir perfil",
              "url": "https://github.com/Brhenja"
            }
          ],
          "art": {
            "a": 36,
            "b": 24,
            "motif": "checker",
            "seed": 37
          }
        }
      ],
      "head": [
        {
          "type": "hero",
          "eyebrow": "Portfolio",
          "title": "Brhenja",
          "lead": "Proyectos de Minecraft y optimización: un launcher y algunos videos.",
          "buttons": [
            {
              "label": "Ver Velin",
              "url": "Velin/",
              "same": true
            },
            {
              "label": "Mi GitHub",
              "url": "https://github.com/Brhenja",
              "ghost": true
            }
          ]
        }
      ]
    },
    {
      "id": "velin",
      "label": "Velin",
      "type": "link",
      "url": "Velin/"
    },
    {
      "id": "videos",
      "label": "Videos",
      "type": "grid",
      "wide": true,
      "items": [
        {
          "name": "Review de Velin",
          "glyph": "▶",
          "keepGlyph": true,
          "img": "https://i.ytimg.com/vi/Q0_SXW16naQ/maxresdefault.jpg",
          "imgFallback": "https://i.ytimg.com/vi/Q0_SXW16naQ/mqdefault.jpg",
          "kind": "Video",
          "year": "YouTube",
          "desc": "Una review de Velin, ni la edite asi que es medio crota pero va, explica masomenos la mayoria de funciones que trae el launcher bastante bien. Probablemente vaya a subir mas videos sobre Velin en el futuro.",
          "tags": [
            "Velin",
            "Review"
          ],
          "links": [
            {
              "label": "Ver en YouTube",
              "url": "https://www.youtube.com/watch?v=mHAUxjYubSs"
            }
          ],
          "art": {
            "a": 18,
            "b": 38,
            "motif": "stripes",
            "seed": 23
          }
        }
      ]
    },
    {
      "id": "novedades",
      "label": "Novedades",
      "type": "page",
      "blocks": [
        {
          "type": "h1",
          "eyebrow": "Actualizaciones",
          "text": "Novedades"
        },
        {
          "type": "news"
        }
      ]
    },
    {
      "id": "extras",
      "label": "Extras",
      "type": "grid",
      "head": [
        {
          "type": "h2",
          "eyebrow": "Extras",
          "text": "Cosas chicas, hechas por diversión"
        },
        {
          "type": "p",
          "text": "No son proyectos principales, pero andan y son gratis."
        }
      ],
      "items": [
        {
          "name": "VelinPaint",
          "glyph": "VP",
          "kind": "Editor de dibujo",
          "year": "En el navegador",
          "desc": "Editor de dibujo pixelado para el navegador: pinceles, capas, animación por cuadros y exportación a PNG y GIF.",
          "tags": [
            "Pixel art",
            "Animación",
            "GIF"
          ],
          "links": [
            {
              "label": "Abrir",
              "url": "VelinPaint/",
              "same": true
            }
          ],
          "art": {
            "a": 200,
            "b": 260,
            "motif": "checker",
            "seed": 77
          }
        }
      ]
    },
    {
      "id": "sobre-mi",
      "label": "Sobre mí",
      "type": "page",
      "blocks": [
        {
          "type": "h1",
          "eyebrow": "Quién soy",
          "text": "Sobre mí"
        },
        {
          "type": "p",
          "text": "Soy Brhenja, suelo hacer proyectos relacionados con Minecraft y en general me gusta la optimización. También me gusta hacer videos, aunque actualmente tengo pocos subidos y son de dudosa calidad."
        },
        {
          "type": "p",
          "text": "Mi proyecto más reciente es Velin, un launcher de Minecraft ligero. Ya soporta cuentas premium y ahora estoy empezando a hacer un mod de optimización para Minecraft Java."
        },
        {
          "type": "h2",
          "text": "Ahora"
        },
        {
          "type": "defs",
          "items": [
            {
              "term": "Proyecto actual",
              "text": "Velin, [brhenja.github.io/Velin](https://brhenja.github.io/Velin/)"
            },
            {
              "term": "Plataforma",
              "text": "Windows 10 u 11 de 64 bits"
            },
            {
              "term": "Idiomas",
              "text": "Español, Ingles y 13 mas que me da paja nombrar."
            },
            {
              "term": "Próximamente",
              "text": "Actualizaciones de Velin, un mod de optimizacion Y un sistema operativo.."
            },
            {
              "term": "Ayudantes a la causa",
              "text": "Sujeto 1122 :)"
            }
          ]
        }
      ]
    },
    {
      "id": "contacto",
      "label": "Contacto",
      "type": "page",
      "blocks": [
        {
          "type": "h1",
          "eyebrow": "Escribime",
          "text": "Contacto"
        },
        {
          "type": "rows",
          "rows": [
            {
              "label": "Discord",
              "value": "brhenja.",
              "copy": "brhenja."
            },
            {
              "label": "Gmail",
              "value": "brhenja@gmail.com",
              "url": "mailto:brhenja@gmail.com",
              "copy": "brhenja@gmail.com"
            },
            {
              "label": "GitHub",
              "value": "github.com/Brhenja",
              "url": "https://github.com/Brhenja",
              "whole": true
            }
          ]
        }
      ]
    }
  ],
  "brandIcon": "",
  "analytics": {
    "goatcounter": "brhenja"
  }
};
