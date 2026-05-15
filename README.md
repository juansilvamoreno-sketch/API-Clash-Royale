# 👑 Clash Royale Explorer

Una aplicación web moderna y avanzada que consume la **API oficial de Clash Royale** para explorar cartas, perfiles de jugadores y clanes en tiempo real.

![Preview](https://i.imgur.com/placeholder.png)

---

## 🚀 Características

| Feature | Descripción |
|---|---|
| ⚔️ Biblioteca de Cartas | +100 cartas con filtros por rareza, búsqueda y ordenamiento |
| 🏆 Perfil de Jugador | Busca cualquier jugador por tag con estadísticas completas |
| 🛡️ Buscador de Clanes | Encuentra y analiza clanes con info detallada |
| 🎨 UI Avanzada | Tema oscuro fantasy con partículas, animaciones y gradientes |
| 📱 Responsive | Funciona en móvil, tablet y escritorio |
| 🔌 API Real | Integración con RoyaleAPI proxy o API oficial de Supercell |

---

## 🛠️ Tecnologías

- **HTML5** — Estructura semántica
- **CSS3** — Animaciones, variables CSS, Grid/Flexbox, Glassmorphism
- **JavaScript (ES6+)** — Fetch API, async/await, DOM manipulation
- **Google Fonts** — Cinzel Decorative, Orbitron, Rajdhani
- **Clash Royale API** — [developer.clashroyale.com](https://developer.clashroyale.com)

---

## ⚙️ Configuración

### Opción A — Sin API Key (modo demo)
Abre `index.html` directamente en el navegador. Usa datos de ejemplo automáticamente.

### Opción B — Con API Key (datos reales)

1. Regístrate en [developer.clashroyale.com](https://developer.clashroyale.com)
2. Crea una aplicación y obtén tu API key
3. En `app.js`, cambia la línea:
```javascript
const API_KEY = 'YOUR_API_KEY_HERE';
const USE_PROXY = false; // Cambia a false para usar la API oficial
```
4. Reemplaza `YOUR_API_KEY_HERE` con tu clave real

### Opción C — RoyaleAPI Proxy (recomendado para desarrollo)
Mantén `USE_PROXY = true` para usar el proxy público de RoyaleAPI sin necesidad de key.

---

## 📂 Estructura del Proyecto

```
clash-royale-app/
├── index.html      # Estructura HTML principal
├── style.css       # Estilos y animaciones (600+ líneas)
├── app.js          # Lógica JS y llamadas a API (400+ líneas)
└── README.md       # Este archivo
```

---

## 🌐 Despliegue

### Vercel (recomendado)
```bash
npm i -g vercel
vercel --prod
```

### Netlify
Arrastra la carpeta del proyecto al dashboard de [netlify.com](https://netlify.com)

### GitHub Pages
1. Sube el código a GitHub
2. Settings → Pages → Deploy from branch `main`

---

## 📡 Endpoints API Utilizados

| Endpoint | Descripción |
|---|---|
| `GET /cards` | Todas las cartas del juego |
| `GET /players/{tag}` | Perfil de jugador |
| `GET /clans?name={name}` | Búsqueda de clanes |

---

## 🎓 Contexto Académico

Proyecto desarrollado para demostrar:
- **Consumo de APIs REST** con fetch y async/await
- **Diseño UI/UX avanzado** con CSS moderno
- **Buenas prácticas** de código JavaScript
- **Manejo de errores** y estados de carga
- **Responsividad** y accesibilidad

---

## 📄 Licencia

MIT — Libre para uso educativo.

---

> ⚠️ **Nota**: Este proyecto usa la API de Clash Royale. Clash Royale es marca registrada de Supercell. Este proyecto no está afiliado con Supercell.
