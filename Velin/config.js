/* Configuración del sitio. La edita Velin Admin; también podés editarla a mano (es JSON dentro de window.SITE). */
window.SITE = {
  "meta": {
    "lang": "es",
    "title": "Velin — Launcher de Minecraft by Brhenja",
    "description": "Velin es un launcher de Minecraft para gestionar instancias, mods, mundos y más.",
    "url": "https://brhenja.github.io/Velin/",
    "image": "https://brhenja.github.io/Velin/icon.png",
    "icon": "icon.png",
    "ogTitle": "Velin — Launcher de Minecraft",
    "twitterCard": "summary"
  },
  "brand": "Velin",
  "theme": {
    "bgDark": "#2a1a0d",
    "bgMid": "#4a2f17",
    "bgLight": "#6b4521",
    "tan": "#c4955f",
    "cream": "#f1e2c4",
    "dim": "#d3bd98",
    "deep": "#140a03",
    "shade": "#1e1208",
    "bootBg": "#1d1109",
    "btnTop": "#8a5a2b",
    "btnBottom": "#5e3a1a",
    "btnHoverTop": "#a06b35",
    "btnHoverBottom": "#6e4521",
    "fontsUrl": "https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700;900&family=MedievalSharp&display=swap",
    "displayFont": "Cinzel",
    "bodyFont": "MedievalSharp",
    "baseSize": 17
  },
  "fx": {
    "boot": {
      "enabled": true,
      "ms": 1000
    },
    "dust": {
      "enabled": true,
      "max": 60,
      "color": "245,196,120"
    },
    "artGold": "36,58%,64%"
  },
  "audio": {
    "music": "",
    "click": "audio/click.wav",
    "musicVolume": 0.28,
    "clickVolume": 0.5,
    "toggles": true
  },
  "footer": [
    {
      "label": "← Brhenja",
      "url": "https://brhenja.github.io/"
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
    "descargas": "inicio",
    "review": "galeria"
  },
  "news": [],
  "newsFile": "news.js",
  "newsExports": [],
  "redirects": {},
  "cats": [
    {
      "id": "inicio",
      "label": "Inicio",
      "type": "page",
      "wide": true,
      "blocks": [
        {
          "type": "hero",
          "icon": "icon.png",
          "title": "Velin",
          "subtitle": "By Brhenja"
        },
        {
          "type": "p",
          "text": "Un launcher de Minecraft Java para Windows con soporte para cuentas de Minecraft premium: liviano, con muy bajo consumo de recursos y muchas funciones útiles."
        },
        {
          "type": "p",
          "text": "Cada instancia tiene su propia carpeta, Java se descarga solo, funciona con Fabric, Forge, Quilt y NeoForge, y podés buscar mods, modpacks, resource packs y shaders de Modrinth y CurseForge sin salir del launcher."
        },
        {
          "type": "h2",
          "text": "Liviano de verdad"
        },
        {
          "type": "p",
          "text": "Abiertos los tres a la vez, Velin usa **0,2 % de CPU y 1,1 MB de memoria**, frente a 0,5 % y 5,4 MB de Prism Launcher y 75,4 % y 128,5 MB de Battly Launcher. [Más detalles](#rendimiento)"
        },
        {
          "type": "img",
          "src": "assets/launchers_comparacion.png",
          "alt": "Administrador de tareas de Windows: Velin usa 0,2% de CPU y 1,1 MB de memoria; Prism Launcher 0,5% y 5,4 MB; Battly Launcher 75,4% y 128,5 MB",
          "caption": "Administrador de tareas de Windows con los tres launchers abiertos."
        },
        {
          "type": "h2",
          "text": "Descargas"
        },
        {
          "type": "buttons",
          "items": [
            {
              "label": "Instalador (.exe)",
              "url": "https://github.com/Brhenja/Velin/releases/download/v1.0.0/VelinSetup-1.0.0.exe",
              "dl": "exe"
            },
            {
              "label": "Versión portable (.zip)",
              "url": "https://github.com/Brhenja/Velin/releases/download/v1.0.0/Velin-1.0.0-portable-win-x64.zip",
              "dl": "zip"
            }
          ]
        },
        {
          "type": "p",
          "style": "ver",
          "text": "Última versión: **{ver}** · {date}"
        },
        {
          "type": "p",
          "style": "note",
          "text": "Para Windows 10 u 11 de 64 bits. El instalador no está firmado, así que Windows puede mostrar un aviso: elegí «Más información» y después «Ejecutar de todas formas»."
        },
        {
          "type": "p",
          "style": "note",
          "text": "Velin no es un producto oficial de Minecraft ni está afiliado a Mojang o Microsoft."
        }
      ]
    },
    {
      "id": "funciones",
      "label": "Funciones",
      "type": "page",
      "wide": true,
      "blocks": [
        {
          "type": "h1",
          "text": "Funciones"
        },
        {
          "type": "features",
          "columns": [
            {
              "title": "Instancias",
              "items": [
                "Cada una con su propia carpeta: crear, duplicar, renombrar y eliminar",
                "Exportar e importar: .zip de Velin, .mrpack de Modrinth y .zip de CurseForge",
                "Grupos con filtro, orden por nombre, última vez jugada o tiempo jugado",
                "Cambiar la versión o el loader conservando mundos, mods y configuración",
                "Instancias con .jar propio"
              ]
            },
            {
              "title": "Loaders",
              "items": [
                "Vanilla, Fabric, Forge, Quilt y NeoForge",
                "La lista solo muestra versiones compatibles y elige por defecto la estable más nueva"
              ]
            },
            {
              "title": "Java y lanzamiento",
              "items": [
                "Java Temurin descargado automáticamente según la versión de Minecraft",
                "Detección de otros Java instalados y Java propio por instancia",
                "Flags de JVM tipo Aikar y RAM fija por instancia",
                "Ventana o pantalla completa, entrar directo a un servidor o mundo y argumentos extra",
                "Descargas verificadas (SHA1 y tamaño) y reintentos",
                "Consola en vivo y log de lanzamiento"
              ]
            },
            {
              "title": "Contenido",
              "items": [
                "Mods, modpacks, resource packs, shaders y datapacks desde Modrinth y CurseForge",
                "Instalación automática de las dependencias obligatorias de los mods",
                "Activar, desactivar, quitar y actualizar mods",
                "Mundos: backup, duplicar, eliminar, exportar e importar",
                "Copias de seguridad automáticas (opcionales) con restauración",
                "Servidores con estado en vivo y capturas de pantalla con miniaturas",
                "Vault: explorador de archivos propio con extracción de .zip, .7z y .rar"
              ]
            },
            {
              "title": "Interfaz",
              "items": [
                "Ventana propia sin bordes de Windows",
                "Temas personalizables en .json (Velin medieval y Flash)",
                "Español e inglés",
                "Música de fondo con interruptor, sonido de click y pantalla de inicio opcional",
                "Proxy opcional"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "rendimiento",
      "label": "Rendimiento",
      "type": "page",
      "wide": true,
      "blocks": [
        {
          "type": "h1",
          "text": "Rendimiento"
        },
        {
          "type": "p",
          "text": "Velin está pensado para gastar lo mínimo mientras no estás jugando. Esta es una medición real en el Administrador de tareas de Windows con Velin, Prism Launcher y Battly Launcher abiertos al mismo tiempo."
        },
        {
          "type": "img",
          "src": "assets/launchers_comparacion.png",
          "alt": "Administrador de tareas de Windows: Velin usa 0,2% de CPU y 1,1 MB de memoria; Prism Launcher 0,5% y 5,4 MB; Battly Launcher 75,4% y 128,5 MB",
          "caption": "Administrador de tareas de Windows con los tres launchers abiertos."
        },
        {
          "type": "features",
          "columns": [
            {
              "title": "Velin",
              "items": [
                "CPU: **0,2 %**",
                "Memoria: **1,1 MB**",
                "Disco: 0 MB/s"
              ]
            },
            {
              "title": "Prism Launcher",
              "items": [
                "CPU: 0,5 %",
                "Memoria: 5,4 MB",
                "Disco: 0 MB/s"
              ]
            },
            {
              "title": "Battly Launcher",
              "items": [
                "CPU: 75,4 %",
                "Memoria: 128,5 MB",
                "Disco: 0,1 MB/s"
              ]
            }
          ]
        },
        {
          "type": "p",
          "style": "note",
          "text": "Los valores varían según el equipo y el momento de la medición."
        }
      ]
    },
    {
      "id": "galeria",
      "label": "Galería",
      "type": "grid",
      "wide": true,
      "items": [
        {
          "name": "Pantalla principal",
          "glyph": "I",
          "img": "assets/captura-principal.png",
          "kind": "Captura",
          "desc": "La pantalla principal de Velin con la lista de instancias y los botones.",
          "tags": [
            "Instancias"
          ],
          "links": [
            {
              "label": "Ver en grande",
              "url": "assets/captura-principal.png"
            }
          ],
          "art": {
            "a": 28,
            "b": 20,
            "motif": "rings",
            "seed": 201
          }
        },
        {
          "name": "Mods y contenido",
          "glyph": "II",
          "img": "assets/captura-mods.png",
          "kind": "Captura",
          "desc": "El buscador de mods de Modrinth dentro de Velin.",
          "tags": [
            "Modrinth",
            "Mods"
          ],
          "links": [
            {
              "label": "Ver en grande",
              "url": "assets/captura-mods.png"
            }
          ],
          "art": {
            "a": 22,
            "b": 36,
            "motif": "lozenge",
            "seed": 203
          }
        },
        {
          "name": "Configuración",
          "glyph": "III",
          "img": "assets/captura-configuracion.png",
          "kind": "Captura",
          "desc": "La ventana de configuración de Velin.",
          "tags": [
            "Ajustes"
          ],
          "links": [
            {
              "label": "Ver en grande",
              "url": "assets/captura-configuracion.png"
            }
          ],
          "art": {
            "a": 34,
            "b": 18,
            "motif": "stripes",
            "seed": 207
          }
        },
        {
          "name": "Rendimiento",
          "kind": "Captura",
          "desc": "Rendimiento de Velin vs. Battly y Prism.",
          "art": {
            "a": 28,
            "b": 28,
            "motif": "rings",
            "seed": 5
          },
          "links": [
            {
              "label": "Ver en grande",
              "url": "assets/launchers_comparacion.png"
            }
          ],
          "img": "assets/launchers_comparacion.png",
          "tags": [
            "Rendimiento"
          ],
          "fit": true
        },
        {
          "name": "Review del launcher",
          "glyph": "▶",
          "keepGlyph": true,
          "img": "https://i.ytimg.com/vi/Q0_SXW16naQ/maxresdefault.jpg",
          "imgFallback": "https://i.ytimg.com/vi/Q0_SXW16naQ/mqdefault.jpg",
          "kind": "Video",
          "year": "YouTube",
          "desc": "Una review de Velin en video.",
          "tags": [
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
            "motif": "checker",
            "seed": 209
          }
        }
      ]
    },
    {
      "id": "preguntas",
      "label": "Preguntas",
      "type": "page",
      "wide": true,
      "blocks": [
        {
          "type": "h1",
          "text": "Preguntas frecuentes"
        },
        {
          "type": "faq",
          "items": [
            {
              "q": "¿Por qué me da error al intentar agregar una cuenta de Microsoft?",
              "a": "Puede deberse a varias razones. Envíame un mensaje desde **Contacto** con el error que tengas y trataré de ayudarte."
            },
            {
              "q": "¿Es seguro?",
              "a": "Velin es de código abierto y puedes consultar su [código fuente](https://github.com/Brhenja/Velin). Descárgalo desde sus fuentes oficiales."
            },
            {
              "q": "¿Por qué CurseForge no me funciona?",
              "a": "Para que CurseForge funcione, tienes que agregar tu API en Configuración, en el apartado que dice \"API de CurseForge\"."
            },
            {
              "q": "Velin no me inicia, ¿por qué?",
              "a": "Puede deberse a varias razones. Envíame un mensaje desde **Contacto** con el error que tengas y trataré de ayudarte."
            }
          ]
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
          "text": "Novedades"
        },
        {
          "type": "news",
          "only": "velin"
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
          "text": "Dudas y errores"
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
              "label": "Código",
              "value": "github.com/Brhenja/Velin",
              "url": "https://github.com/Brhenja/Velin",
              "whole": true
            }
          ]
        }
      ]
    }
  ]
};
