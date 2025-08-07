# 🎰 Blackjack Cliente - Documentación del Proyecto

## 📋 Información General

**Nombre del Proyecto:** Blackjack Cliente  
**Framework:** Angular 20.0.0  
**Lenguaje:** TypeScript  
**Estilo:** TailwindCSS 4.1.11  
**Comunicación:** Socket.IO Client 4.8.1  
**API Backend:** http://localhost:3333  

## 🏗️ Estructura del Proyecto

```
blackjack-cliente/
├── 📁 public/                      # Recursos estáticos
│   ├── bg.png                      # Fondo principal del casino
│   ├── bg_auth.png                 # Fondo para páginas de autenticación
│   ├── bg_game.png                 # Fondo para el juego
│   ├── favicon.ico                 # Icono del sitio
│   ├── 📁 cards/                   # Imágenes de cartas del blackjack
│   │   ├── ace_of_spades.png       # Cartas individuales (52 total)
│   │   ├── back.png                # Reverso de las cartas
│   │   └── ... (todas las cartas)
│   ├── 📁 boards/                  # Fondos de mesas según número de jugadores
│   │   ├── 📁 0/ - 📁 7/           # Carpetas por cantidad de jugadores
│   │   │   └── 1.png - 4.png       # Variaciones de fondos
│   └── 📁 rooms/                   # Imágenes de salas
│       └── 1.png - 6.png           # Fondos para las salas
│
├── 📁 src/
│   ├── index.html                  # Archivo HTML principal
│   ├── main.ts                     # Punto de entrada de la aplicación
│   ├── styles.css                  # Estilos globales con TailwindCSS
│   │
│   └── 📁 app/
│       ├── app.ts                  # Componente raíz de la aplicación
│       ├── app.html                # Template del componente raíz
│       ├── app.css                 # Estilos del componente raíz
│       ├── app.config.ts           # Configuración de la aplicación
│       ├── app.routes.ts           # Configuración de rutas
│       │
│       ├── 📁 components/          # Componentes reutilizables
│       │   ├── 📁 card/            # Componente para mostrar cartas
│       │   ├── 📁 continue-round-prompt/  # Prompt para continuar ronda
│       │   ├── 📁 game-table/      # Mesa de juego principal
│       │   ├── 📁 player-hand/     # Mano del jugador
│       │   ├── 📁 player-state-icon/  # Iconos de estado del jugador
│       │   └── 📁 room-card/       # Tarjeta de sala en el lobby
│       │
│       ├── 📁 core/                # Funcionalidades principales
│       │   ├── 📁 guards/          # Guards de protección de rutas
│       │   │   └── auth.guard.ts   # Guard de autenticación
│       │   ├── 📁 interceptors/    # Interceptores HTTP
│       │   │   ├── token.interceptor.ts      # Inyección de tokens JWT
│       │   │   └── auth-error.interceptor.ts # Manejo de errores de auth
│       │   └── 📁 services/        # Servicios de la aplicación
│       │       ├── auth.service.ts    # Gestión de autenticación
│       │       ├── game.service.ts    # Lógica del juego
│       │       ├── room.service.ts    # Gestión de salas
│       │       └── ws.service.ts      # Comunicación WebSocket
│       │
│       ├── 📁 environments/        # Configuraciones de entorno
│       │   └── environment.ts      # Variables de desarrollo
│       │
│       ├── 📁 layouts/             # Layouts de la aplicación
│       │   ├── 📁 auth-layout/     # Layout para usuarios autenticados
│       │   └── 📁 guest-layout/    # Layout para usuarios no autenticados
│       │
│       ├── 📁 pages/               # Páginas principales de la aplicación
│       │   ├── 📁 landing/         # Página de inicio
│       │   ├── 📁 login/           # Página de inicio de sesión
│       │   ├── 📁 register/        # Página de registro
│       │   ├── 📁 lobby/           # Lobby principal con salas
│       │   ├── 📁 room/            # Sala de espera antes del juego
│       │   └── 📁 game/            # Página del juego de blackjack
│       │
│       └── 📁 shared/              # Recursos compartidos
│           └── 📁 models/          # Modelos e interfaces TypeScript
│               ├── user.model.ts   # Modelos de usuario y autenticación
│               ├── room.model.ts   # Modelos de salas y jugadores
│               └── game.model.ts   # Modelos del juego y cartas
│
├── angular.json                    # Configuración de Angular CLI
├── package.json                    # Dependencias y scripts
├── tsconfig.json                   # Configuración de TypeScript
├── tsconfig.app.json              # Config específica de la aplicación
├── tsconfig.spec.json             # Config para testing
└── README.md                      # Documentación básica
```

## 🎯 Funcionalidades Principales

### 🔐 Sistema de Autenticación
- **Registro de usuarios** con validación de formularios
- **Inicio de sesión** con JWT tokens
- **Protección de rutas** mediante guards
- **Interceptores** para manejo automático de tokens y errores

### 🏠 Gestión de Salas
- **Lobby principal** que muestra salas disponibles
- **Creación de salas** con nombres personalizados
- **Unión a salas** existentes
- **Sistema de roles** (anfitrión/jugador)
- **Visualización dinámica** según número de jugadores

### 🎮 Sistema de Juego
- **Blackjack completo** con todas las reglas
- **Turnos por jugadores** con indicadores visuales
- **Cartas animadas** con imágenes reales
- **Estados de jugador** (jugando, plantado, bust, blackjack)
- **Sistema de puntos** automático
- **Detección de ganadores**

### 🔄 Comunicación en Tiempo Real
- **WebSocket con Socket.IO** para actualizaciones instantáneas
- **Eventos de sala** (jugador se une, abandona, etc.)
- **Eventos de juego** (nueva carta, turno siguiente, fin de ronda)
- **Notificaciones** automáticas a todos los participantes

## 🗺️ Rutas de la Aplicación

### Rutas Públicas (Guest Layout)
```typescript
/                    # Landing page
/login              # Página de inicio de sesión
/register           # Página de registro
```

### Rutas Protegidas (Auth Layout)
```typescript
/lobby              # Lobby principal con salas
/room/:id           # Sala de espera específica
/game/:id           # Juego de blackjack en progreso
```

## 🧩 Componentes Principales

### 💳 CardComponent
- Muestra cartas del blackjack con imágenes reales
- Soporte para mostrar frente o reverso
- Mapeo automático de valores en español a nombres de archivos

### 🎲 GameTableComponent
- Mesa de juego principal con posiciones de jugadores
- Responsivo y adaptable a diferentes tamaños de pantalla
- Controles de juego (pedir carta, plantarse)
- Indicadores visuales de turnos

### 🏠 RoomCardComponent
- Tarjetas de salas en el lobby
- Información de jugadores conectados
- Botón de unirse a la sala
- Fondo dinámico según ocupación

### 👤 PlayerHandComponent
- Muestra las cartas de cada jugador
- Cálculo automático de puntos
- Indicadores de estado visual

## 🔧 Servicios Principales

### 🔐 AuthService
- Gestión completa de autenticación
- Observable reactivo para cambios de usuario
- Almacenamiento local de datos de sesión
- Métodos para login, registro y logout

### 🏠 RoomService
- CRUD de salas de juego
- Estado reactivo de salas disponibles
- Integración con WebSocket para actualizaciones

### 🎮 GameService
- Lógica del juego de blackjack
- Comunicación con el backend para acciones de juego
- Estado del juego en tiempo real

### 🌐 WsService
- Gestión de conexiones WebSocket
- Sistema de eventos tipados
- Canales de comunicación por sala
- Manejo de reconexiones automáticas

## 🎨 Tecnologías y Librerías

### Frontend Framework
- **Angular 20.0.0** - Framework principal
- **TypeScript 5.8.2** - Lenguaje de programación
- **Standalone Components** - Arquitectura moderna de Angular

### Estilos y UI
- **TailwindCSS 4.1.11** - Framework de CSS utility-first
- **PostCSS 8.5.6** - Procesador de CSS
- **Diseño responsivo** - Adaptable a móviles y desktop

### Comunicación
- **Socket.IO Client 4.8.1** - WebSocket para tiempo real
- **RxJS 7.8.0** - Programación reactiva
- **HTTP Client** - Comunicación con API REST

### Herramientas de Desarrollo
- **Angular CLI 20.0.4** - Herramientas de desarrollo
- **Karma + Jasmine** - Testing framework
- **TypeScript Compiler** - Compilación de código

## 🔒 Seguridad

### Autenticación y Autorización
- **JWT Tokens** para autenticación stateless
- **Guards de ruta** para proteger páginas privadas
- **Interceptores HTTP** para manejo automático de tokens
- **Validación de formularios** en frontend y backend

### Protección de Datos
- **Almacenamiento local seguro** de tokens
- **Logout automático** en caso de token inválido
- **Manejo de errores** de autenticación centralizado

## 🎮 Flujo de Usuario

### 1. Registro/Login
1. Usuario accede a la landing page
2. Se registra o inicia sesión
3. Obtiene JWT token
4. Es redirigido al lobby

### 2. Unirse a una Sala
1. Usuario ve salas disponibles en el lobby
2. Puede crear nueva sala o unirse a existente
3. Entra en sala de espera
4. Anfitrión puede iniciar el juego

### 3. Jugar Blackjack
1. Se inicia el juego con mínimo 4 jugadores
2. Cada jugador recibe cartas iniciales
3. Turnos rotativos para pedir carta o plantarse
4. Determinación automática de ganadores
5. Opción de continuar o terminar

## 🎯 Características Especiales

### ⚡ Tiempo Real
- Todas las acciones se sincronizan instantáneamente
- No hay necesidad de refrescar la página
- Notificaciones en vivo de eventos importantes

### 📱 Responsive Design
- Diseño adaptativo para móviles, tablets y desktop
- Interfaz táctil optimizada
- Elementos escalables según el dispositivo

### 🎨 Experiencia Visual
- Imágenes reales de cartas de poker
- Animaciones suaves y naturales
- Fondos temáticos de casino
- Efectos visuales para mejorar la inmersión

### 🔔 Sistema de Notificaciones
- Alertas contextuales para acciones importantes
- Mensajes de error informativos
- Confirmaciones de acciones exitosas

## 📊 Estados del Juego

### Estados de Sala
- `waiting_players` - Esperando más jugadores
- `waiting_start` - Listo para iniciar
- `full` - Sala llena
- `in_game` - Juego en progreso
- `between_rounds` - Entre rondas
- `ended` - Juego terminado

### Estados de Jugador
- `jugando` - Puede pedir cartas
- `plantado` - Ya no puede actuar
- `bust` - Se pasó de 21 puntos
- `bj` - Tiene blackjack (21 con 2 cartas)

## 🚀 Scripts Disponibles

```json
{
  "start": "ng serve",           // Servidor de desarrollo
  "build": "ng build",           // Construir para producción
  "test": "ng test",             // Ejecutar tests
  "watch": "ng build --watch"    // Construir con vigilancia de cambios
}
```

## 🌐 Configuración de Entorno

```typescript
// environment.ts
export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:3333'
};
```

## 📝 Notas Importantes

### Desarrollo
- La aplicación está configurada para desarrollo local
- Requiere servidor backend corriendo en puerto 3333
- Utiliza localStorage para persistencia de sesión
- Hot reload activado para desarrollo ágil

### Producción
- Configurar variables de entorno para producción
- Optimización automática de assets
- Minificación de código y estilos
- Tree shaking para reducir bundle size

---

*Este proyecto representa un casino de blackjack completo y funcional con todas las características de un juego multijugador moderno, incluyendo tiempo real, autenticación segura y una experiencia de usuario excepcional.*
