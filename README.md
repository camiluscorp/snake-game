<div align="center">

# 🐍 Snake Game

### Un clásico, reinventado.

**Desarrollado por Camilus Corp**

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

[![Jugar en línea](https://img.shields.io/badge/Jugar_en_línea-256343?style=for-the-badge&logo=github&logoColor=white)](https://camiluscorp.github.io/snake-game/)

</div>


---

## 📖 Descripción

Snake Game es una reinterpretación del clásico videojuego de la serpiente, desarrollada por **Camilus Corp** utilizando tecnologías web modernas.

El proyecto combina una arquitectura modular con una interfaz minimalista, elegante y adaptable a diferentes dispositivos. Su diseño utiliza una paleta monocromática de azules pastel, complementada con colores semánticos para identificar las acciones del juego.

El objetivo consiste en controlar la serpiente, consumir alimentos, incrementar la puntuación y evitar las colisiones con los límites del tablero o con su propio cuerpo.

## 🌐 Jugar en línea

Accede al juego directamente desde tu navegador, sin necesidad de instalar aplicaciones:

**https://camiluscorp.github.io/snake-game/**

Disponible para computadoras, teléfonos inteligentes y tabletas con navegadores modernos.

## ✨ Características

- Interfaz responsive con diseño monocromático azul pastel.
- Tablero de 20 × 20 celdas.
- Puntuación animada con formato de cuatro dígitos.
- Incremento progresivo de la velocidad.
- Generación aleatoria de alimentos en posiciones libres.
- Detección de colisiones y validación de cambios de dirección.
- Controles mediante teclado, mando virtual y gestos táctiles (Swipe).
- Instrucciones adaptadas al tipo de entrada y tamaño de pantalla.
- Opciones para iniciar, pausar, continuar y reiniciar la partida.
- Colores semánticos: verde para iniciar o continuar, amarillo para pausar y rojo para reiniciar una partida activa.
- Ejecución en el navegador sin servicios backend ni base de datos.

## 🎮 Cómo jugar

### Computadoras

| Tecla | Acción |
| --- | --- |
| ↑ | Mover hacia arriba |
| ↓ | Mover hacia abajo |
| ← | Mover hacia la izquierda |
| → | Mover hacia la derecha |
| Espacio | Pausar o continuar |

### Dispositivos móviles

Utiliza los botones direccionales del mando virtual o desliza el dedo directamente sobre el tablero hacia la dirección deseada.

### Reglas

- Cada alimento consumido suma 10 puntos y aumenta la longitud de la serpiente.
- La velocidad aumenta progresivamente hasta alcanzar el límite configurado.
- No se permite invertir directamente la dirección del movimiento.
- La partida termina al colisionar con una pared o con el propio cuerpo.
- Completar todas las celdas del tablero representa la victoria.

## 🛠️ Tecnologías utilizadas

| Tecnología | Propósito |
| --- | --- |
| React | Construcción de la interfaz mediante componentes reutilizables. |
| TypeScript | Tipado estático y mantenimiento del código. |
| Vite | Servidor de desarrollo y compilación del proyecto. |
| CSS3 | Diseño responsive, animaciones y variables de estilo. |
| Pointer Events | Gestión de gestos táctiles. |
| ESLint | Análisis estático del código. |
| Git | Control de versiones. |

## 📋 Requisitos previos

- Node.js compatible con la versión de Vite del proyecto. Se recomienda Node.js 22.12 o superior dentro de una rama LTS compatible.
- npm (incluido con Node.js).
- Git.
- Visual Studio Code (opcional, recomendado).

Verifica las herramientas instaladas:

```bash
node -v
npm -v
git --version
```

## 🚀 Instalación y ejecución local

### 1. Clonar el repositorio

```bash
git clone https://github.com/camiluscorp/snake-game.git
cd snake-game
```

### 2. Instalar las dependencias

```bash
npm ci
```

Este comando utiliza el archivo `package-lock.json` para realizar una instalación reproducible. Si se necesita actualizar o generar dicho archivo, utiliza `npm install`.

### 3. Abrir el proyecto en Visual Studio Code (opcional)

```bash
code .
```

### 4. Iniciar el servidor de desarrollo

```bash
npm run dev
```

Abre la dirección indicada en la terminal. Con la configuración actual de la ruta base, normalmente será:

```text
http://localhost:5173/snake-game/
```

Para detener el servidor, presiona `Ctrl + C`.

### 5. Realizar pruebas desde un dispositivo móvil

```bash
npm run dev -- --host 0.0.0.0
```

Conecta la computadora y el dispositivo móvil a la misma red Wi-Fi de confianza. Abre desde el navegador móvil la dirección `Network` indicada por Vite en la terminal.

Puede ser necesario permitir el puerto del servidor de desarrollo en el firewall local.

## 📦 Compilación del proyecto

Para generar una versión optimizada del proyecto:

```bash
npm run build
```

Los archivos estáticos resultantes se generan en el directorio `dist/`.

Para verificar localmente el resultado de la compilación:

```bash
npm run preview
```

La dirección habitual de previsualización es:

```text
http://localhost:4173/snake-game/
```

El servidor de previsualización está destinado a pruebas locales.

## 💻 Comandos disponibles

| Comando | Descripción |
| --- | --- |
| `npm ci` | Instala las dependencias a partir del archivo de bloqueo. |
| `npm install` | Instala las dependencias y actualiza el archivo de bloqueo cuando corresponde. |
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm run dev -- --host 0.0.0.0` | Permite pruebas desde otros dispositivos de la red local. |
| `npm run build` | Genera la compilación optimizada. |
| `npm run preview` | Previsualiza localmente la compilación. |
| `npm run lint` | Ejecuta el análisis estático del código. |

## 📂 Arquitectura del proyecto

Estructura de los principales archivos de código fuente:

```text
snake-game/
├── src/
│   ├── components/
│   │   ├── GameBoard.tsx
│   │   ├── GameInstructions.tsx
│   │   └── MobileControls.tsx
│   ├── constants/
│   │   └── game.constants.ts
│   ├── hooks/
│   │   ├── useSnakeGame.ts
│   │   └── useSwipe.ts
│   ├── types/
│   │   └── game.types.ts
│   ├── utils/
│   │   └── game.utils.ts
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.ts
└── README.md
```

La arquitectura separa la presentación, la lógica del juego, las constantes, los tipos y las funciones auxiliares para facilitar el mantenimiento y la evolución del proyecto.

| Módulo | Responsabilidad |
| --- | --- |
| `GameBoard` | Representación visual del tablero, la serpiente y los alimentos. |
| `GameInstructions` | Instrucciones adaptadas a computadoras y dispositivos móviles. |
| `MobileControls` | Mando direccional táctil. |
| `useSnakeGame` | Estado, movimiento, puntuación, velocidad y colisiones. |
| `useSwipe` | Interpretación de gestos táctiles. |
| `game.constants` | Parámetros de configuración del juego. |
| `game.types` | Definiciones de tipos e interfaces. |
| `game.utils` | Funciones auxiliares para alimentos y colisiones. |

## 🎨 Diseño visual

La interfaz aplica una armonía monocromática basada en el azul y utiliza variables CSS (Design Tokens) para centralizar la identidad visual.

| Color | HEX | Aplicación |
| --- | --- | --- |
| Azul nieve | `#F5F8FC` | Fondo general |
| Azul hielo | `#EAF1F8` | Tablero y controles |
| Azul cielo pastel | `#A8C8E5` | Cuerpo de la serpiente |
| Azul acero | `#648EB5` | Cabeza de la serpiente |
| Azul marino | `#243B53` | Marcador y textos principales |
| Verde pastel | `#C5E7D0` | Iniciar y continuar |
| Amarillo pastel | `#FCE8B2` | Pausar |
| Rojo pastel | `#F4CDD0` | Reiniciar partida activa |

## 🤝 Colaboraciones

Las sugerencias, reportes de errores y propuestas de mejora pueden realizarse a través de [GitHub Issues](https://github.com/camiluscorp/snake-game/issues).

## 👨‍💻 Autoría

**Camilus Corp**

Diseño y desarrollo de Snake Game.

- GitHub: [@camiluscorp](https://github.com/camiluscorp)
- Repositorio: [snake-game](https://github.com/camiluscorp/snake-game)
- Juego en línea: https://camiluscorp.github.io/snake-game/

---

<div align="center">

**Snake Game · Desarrollado por Camilus Corp**

© 2026 Camilus Corp

</div>
