/* Configuración del sitio. La edita Velin Admin; también podés editarla a mano (es JSON dentro de window.SITE). */
window.SITE = {
  "meta": {
    "lang": "en",
    "title": "Velin — Minecraft launcher by Brhenja",
    "description": "Velin is a lightweight Minecraft launcher to manage instances, mods, worlds and more.",
    "url": "https://brhenja.github.io/Velin/en/",
    "image": "https://brhenja.github.io/Velin/icon.png",
    "icon": "icon.png",
    "ogTitle": "Velin — Minecraft launcher",
    "twitterCard": "summary",
    "alternates": [
      {
        "lang": "es",
        "url": "https://brhenja.github.io/Velin/"
      },
      {
        "lang": "en",
        "url": "https://brhenja.github.io/Velin/en/"
      }
    ]
  },
  "brand": "Velin",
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
      "label": "← Brhenja",
      "url": "https://brhenja.github.io/"
    }
  ],
  "release": {
    "enabled": true,
    "repo": "Brhenja/Velin",
    "cacheMinutes": 60,
    "locale": "en-US",
    "liveLabel": "Latest version {ver}",
    "fallbackVer": "v1.3.0",
    "fallbackDate": "Windows 10 or 11, 64-bit",
    "assets": {
      "exe": "\\.exe$",
      "zip": "portable.*\\.zip$"
    }
  },
  "ui": {
    "prevLabel": "Previous category",
    "nextLabel": "Next category",
    "tabsLabel": "Categories",
    "soundGroup": "Sound",
    "music": "Music",
    "musicTitle": "Background music",
    "sfx": "Sound",
    "sfxTitle": "Click sound",
    "copy": "Copy",
    "copied": "Copied",
    "selectIt": "Select it",
    "toTop": "↑ Categories",
    "keyPrev": "Q",
    "keyNext": "E",
    "close": "Close"
  },
  "aliases": {
    "downloads": "home",
    "review": "gallery"
  },
  "redirects": {},
  "cats": [
    {
      "id": "home",
      "label": "Home",
      "type": "page",
      "wide": true,
      "blocks": [
        {
          "type": "hero",
          "eyebrow": "Minecraft Java launcher for Windows",
          "title": "A lightweight launcher",
          "accent": "for Minecraft",
          "lead": "Every instance has its own folder, Java downloads itself and mods install from Modrinth and CurseForge without leaving the window. Works with premium accounts.",
          "buttons": [
            {
              "label": "Download for Windows",
              "url": "https://github.com/Brhenja/Velin/releases/download/v1.0.0/VelinSetup-1.0.0.exe",
              "dl": "exe"
            },
            {
              "label": "See features",
              "url": "#features",
              "ghost": true
            }
          ],
          "note": "Latest version **{ver}** · {date}",
          "icon": "icon.png"
        },
        {
          "type": "showcase",
          "eyebrow": "Performance",
          "title": "Velin vs Prism and Battly",
          "text": "All three open at once, measured in the Windows Task Manager.",
          "src": "assets/launchers_comparacion.png",
          "alt": "Windows Task Manager: Velin uses 0.2% CPU and 1.1 MB of memory; Prism Launcher 0.5% and 5.4 MB; Battly Launcher 75.4% and 128.5 MB",
          "stats": [
            {
              "label": "Idle CPU",
              "value": "0.2 %",
              "note": "Prism 0.5 % · Battly 75.4 %",
              "hot": true
            },
            {
              "label": "Memory",
              "value": "1.1 MB",
              "note": "Prism 5.4 MB · Battly 128.5 MB"
            }
          ],
          "url": "#performance",
          "label": "See the measurement"
        },
        {
          "type": "h2",
          "eyebrow": "What's included",
          "text": "What Velin does"
        },
        {
          "type": "cards",
          "columns": 3,
          "items": [
            {
              "eyebrow": "Instances",
              "title": "One folder per instance",
              "text": "Each with its own version, loader, Java and settings. Export and import .zip, .mrpack and CurseForge packs.",
              "url": "#features",
              "label": "See features"
            },
            {
              "eyebrow": "Java",
              "title": "Automatic Java",
              "text": "Downloads Temurin Java for your Minecraft version and detects the ones you already have.",
              "url": "#features",
              "label": "See features"
            },
            {
              "eyebrow": "Content",
              "title": "Mods without leaving",
              "text": "Mods, modpacks, resource packs and shaders from Modrinth and CurseForge, with their dependencies.",
              "url": "#features",
              "label": "See features"
            }
          ]
        },
        {
          "type": "h2",
          "eyebrow": "Windows 10 or 11, 64-bit",
          "text": "Downloads"
        },
        {
          "type": "buttons",
          "items": [
            {
              "label": "Installer (.exe)",
              "url": "https://github.com/Brhenja/Velin/releases/download/v1.0.0/VelinSetup-1.0.0.exe",
              "dl": "exe"
            },
            {
              "label": "Portable version (.zip)",
              "url": "https://github.com/Brhenja/Velin/releases/download/v1.0.0/Velin-1.0.0-portable-win-x64.zip",
              "dl": "zip",
              "ghost": true
            }
          ]
        },
        {
          "type": "p",
          "style": "note",
          "text": "The installer is not signed, so Windows may show a warning: choose “More info” and then “Run anyway”."
        },
        {
          "type": "p",
          "style": "note",
          "text": "Velin is not an official Minecraft product and is not affiliated with Mojang or Microsoft."
        }
      ]
    },
    {
      "id": "features",
      "label": "Features",
      "type": "page",
      "wide": true,
      "blocks": [
        {
          "type": "h1",
          "eyebrow": "What it has",
          "text": "Features"
        },
        {
          "type": "features",
          "columns": [
            {
              "title": "Instances",
              "items": [
                "Each with its own folder: create, duplicate, rename and delete",
                "Export and import: Velin .zip, Modrinth .mrpack and CurseForge .zip",
                "Groups with filters, sorted by name, last played or play time",
                "Change the version or loader keeping worlds, mods and settings",
                "Instances with their own .jar"
              ]
            },
            {
              "title": "Loaders",
              "items": [
                "Vanilla, Fabric, Forge, Quilt and NeoForge",
                "The list only shows compatible versions and picks the newest stable one by default"
              ]
            },
            {
              "title": "Java and launching",
              "items": [
                "Temurin Java downloaded automatically for your Minecraft version",
                "Detection of other installed Java versions and per-instance custom Java",
                "Aikar-style JVM flags and fixed RAM per instance",
                "Windowed or fullscreen, join a server or world directly, and extra arguments",
                "Verified downloads (SHA1 and size) with retries",
                "Live console and launch log"
              ]
            },
            {
              "title": "Content",
              "items": [
                "Mods, modpacks, resource packs, shaders and datapacks from Modrinth and CurseForge",
                "Automatic install of required mod dependencies",
                "Enable, disable, remove and update mods",
                "Worlds: backup, duplicate, delete, export and import",
                "Optional automatic backups with restore",
                "Servers with live status and screenshots with thumbnails",
                "Vault: built-in file explorer that extracts .zip, .7z and .rar"
              ]
            },
            {
              "title": "Interface",
              "items": [
                "Custom borderless window",
                "Customizable .json themes (Medieval, Flash, Black & White)",
                "Spanish, English and several more.",
                "Optional click sound and startup screen",
                "Optional proxy"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "performance",
      "label": "Performance",
      "type": "page",
      "wide": true,
      "blocks": [
        {
          "type": "h1",
          "eyebrow": "Real measurement",
          "text": "Performance"
        },
        {
          "type": "p",
          "text": "Velin uses next to nothing while you are not playing. This is a measurement in the Windows Task Manager with Velin, Prism Launcher and Battly Launcher open at the same time."
        },
        {
          "type": "showcase",
          "eyebrow": "Task Manager",
          "title": "All three launchers open",
          "src": "assets/launchers_comparacion.png",
          "alt": "Windows Task Manager: Velin uses 0.2% CPU and 1.1 MB of memory; Prism Launcher 0.5% and 5.4 MB; Battly Launcher 75.4% and 128.5 MB",
          "caption": "Values vary by machine and by when you measure.",
          "stats": [
            {
              "label": "Idle CPU",
              "value": "0.2 %",
              "note": "Prism 0.5 % · Battly 75.4 %",
              "hot": true
            },
            {
              "label": "Memory",
              "value": "1.1 MB",
              "note": "Prism 5.4 MB · Battly 128.5 MB"
            }
          ]
        },
        {
          "type": "features",
          "columns": [
            {
              "title": "Velin",
              "items": [
                "CPU: **0.2 %**",
                "Memory: **1.1 MB**",
                "Disk: 0 MB/s"
              ]
            },
            {
              "title": "Prism Launcher",
              "items": [
                "CPU: 0.5 %",
                "Memory: 5.4 MB",
                "Disk: 0 MB/s"
              ]
            },
            {
              "title": "Battly Launcher",
              "items": [
                "CPU: 75.4 %",
                "Memory: 128.5 MB",
                "Disk: 0.1 MB/s"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "gallery",
      "label": "Gallery",
      "type": "grid",
      "wide": true,
      "items": [
        {
          "name": "Main screen",
          "glyph": "I",
          "img": "assets/captura-principal.png",
          "kind": "Screenshot",
          "desc": "Velin's main screen with the instance list and buttons.",
          "tags": [
            "Instances"
          ],
          "links": [
            {
              "label": "View larger",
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
          "name": "Mods and content",
          "glyph": "II",
          "img": "assets/captura-mods.png",
          "kind": "Screenshot",
          "desc": "The Modrinth mod browser inside Velin.",
          "tags": [
            "Modrinth",
            "Mods"
          ],
          "links": [
            {
              "label": "View larger",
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
          "name": "Settings",
          "glyph": "III",
          "img": "assets/captura-configuracion.png",
          "kind": "Screenshot",
          "desc": "Velin's settings window.",
          "tags": [
            "Settings"
          ],
          "links": [
            {
              "label": "View larger",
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
          "name": "Performance",
          "kind": "Screenshot",
          "desc": "Velin vs. Battly and Prism performance.",
          "art": {
            "a": 28,
            "b": 28,
            "motif": "rings",
            "seed": 5
          },
          "links": [
            {
              "label": "View larger",
              "url": "assets/launchers_comparacion.png"
            }
          ],
          "img": "assets/launchers_comparacion.png",
          "tags": [
            "Performance"
          ],
          "fit": true
        },
        {
          "name": "Launcher review",
          "glyph": "▶",
          "keepGlyph": true,
          "img": "https://i.ytimg.com/vi/Q0_SXW16naQ/maxresdefault.jpg",
          "imgFallback": "https://i.ytimg.com/vi/Q0_SXW16naQ/mqdefault.jpg",
          "kind": "Video",
          "year": "YouTube",
          "desc": "A video review of Velin (in Spanish).",
          "tags": [
            "Review"
          ],
          "links": [
            {
              "label": "Watch on YouTube",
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
      "id": "faq",
      "label": "FAQ",
      "type": "page",
      "wide": true,
      "blocks": [
        {
          "type": "h1",
          "eyebrow": "Common questions",
          "text": "Frequently asked questions"
        },
        {
          "type": "faq",
          "items": [
            {
              "q": "Why do I get an error when adding a Microsoft account?",
              "a": "It can have several causes. Send me a message from **Contact** with the error you get and I will try to help."
            },
            {
              "q": "Is it safe?",
              "a": "Velin is open source and you can read its [source code](https://github.com/Brhenja/Velin). Download it only from the official sources."
            },
            {
              "q": "Why doesn't CurseForge work?",
              "a": "For CurseForge to work, you need to add your API key in Settings, in the section called \"CurseForge API\"."
            },
            {
              "q": "Velin won't start, why?",
              "a": "It can have several causes. Send me a message from **Contact** with the error you get and I will try to help."
            }
          ]
        }
      ]
    },
    {
      "id": "news",
      "label": "News",
      "type": "page",
      "blocks": [
        {
          "type": "h1",
          "eyebrow": "Releases",
          "text": "News"
        },
        {
          "type": "news",
          "only": "velin"
        }
      ]
    },
    {
      "id": "contact",
      "label": "Contact",
      "type": "page",
      "blocks": [
        {
          "type": "h1",
          "eyebrow": "Contact",
          "text": "Questions and bugs"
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
              "label": "Code",
              "value": "github.com/Brhenja/Velin",
              "url": "https://github.com/Brhenja/Velin",
              "whole": true
            }
          ]
        }
      ]
    }
  ],
  "brandIcon": "icon.png",
  "cta": {
    "label": "Download",
    "url": "#home",
    "dl": "exe",
    "blank": false
  },
  "langLink": {
    "label": "ES",
    "url": "../",
    "title": "Versión en español"
  },
  "analytics": {
    "goatcounter": "brhenja"
  },
  "newsFile": "news.js"
};
