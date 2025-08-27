# GenAI Stories API

Una API REST desarrollada con Node.js y Express que utiliza OpenAI GPT-4o-mini para generar historias y contenido personalizado basado en parámetros específicos.

## 🚀 Características

- ✨ Generación de historias personalizadas usando OpenAI GPT-4o-mini
- 🛡️ Seguridad implementada con Helmet y CORS
- 🚦 Rate limiting para prevenir abuso de la API
- 📝 Validación de entrada con Zod
- 📊 Logging estructurado con Pino
- 🏥 Health check endpoint
- 🎯 Respuestas estructuradas con metadatos de uso

## 📋 Requisitos Previos

- Node.js 18+
- npm o yarn
- Clave API de OpenAI

## 🛠️ Instalación

1. **Clona el repositorio:**

```bash
git clone <repository-url>
cd genai-stories-api
```

2. **Instala las dependencias:**

```bash
npm install
```

3. **Configura las variables de entorno:**
   Crea un archivo `.env` en la raíz del proyecto:

```env
OPENAI_API_KEY=tu_clave_api_de_openai
PORT=3000
NODE_ENV=development
LOG_LEVEL=info
```

4. **Inicia el servidor:**

```bash
# Desarrollo (con logs bonitos)
npm run dev

# Producción
npm start
```

## 📚 Uso de la API

### Base URL

```
http://localhost:3000
```

### Endpoints

#### 🏥 Health Check

```http
GET /health
```

**Respuesta:**

```json
{
  "status": "ok",
  "ts": 1724673600000
}
```

#### 📖 Generar Historia

```http
POST /v1/stories/generate
```

**Headers:**

```
Content-Type: application/json
```

**Cuerpo de la petición:**

```json
{
  "language": "es",
  "topic": "Hábitos de estudio para ingenieros de software",
  "audience": "estudiantes universitarios de sistemas",
  "style": "blog educativo",
  "tone": "motivador",
  "length": 350,
  "callToAction": "Comparte este artículo con un compañero y establece un plan de estudio de 7 días."
}
```

**Parámetros:**

| Campo          | Tipo   | Requerido | Por defecto       | Descripción                        |
| -------------- | ------ | --------- | ----------------- | ---------------------------------- |
| `language`     | string | No        | "es"              | Idioma de la historia              |
| `topic`        | string | Sí        | -                 | Tema principal (mín. 3 caracteres) |
| `audience`     | string | No        | "público general" | Audiencia objetivo                 |
| `style`        | string | No        | "storytelling"    | Estilo narrativo                   |
| `tone`         | string | No        | "inspirador"      | Tono de la historia                |
| `length`       | number | No        | 300               | Longitud en palabras (80-1200)     |
| `callToAction` | string | No        | -                 | Llamada a la acción opcional       |

**Respuesta exitosa (200):**

```json
{
  "ok": true,
  "meta": {
    "language": "es",
    "topic": "Hábitos de estudio para ingenieros de software",
    "audience": "estudiantes universitarios de sistemas",
    "style": "blog educativo",
    "tone": "motivador",
    "lengthTarget": 350
  },
  "content": "### Título atractivo: \n¡Conviértete en el ingeniero de software que sueñas ser! Hábitos de estudio que te impulsarán al éxito\n\n### Introducción:\nEstudiar ingeniería de software puede ser un viaje apasionante, lleno de desafíos y oportunidades. Sin embargo, lo que diferencia a un ingeniero promedio de uno excepcional son los hábitos de estudio que adopta. En este artículo, te compartimos técnicas efectivas que no solo potenciarán tu aprendizaje, sino que también te mantendrán motivado en el camino hacia el éxito.\n\n### Desarrollo:\nPrimero, establece un ambiente de estudio propicio. Asegúrate de tener un espacio libre de distracciones, donde la concentración sea tu mejor aliada. La iluminación adecuada y la organización de tus materiales son clave para maximizar tu productividad. Considera crear un horario diario que incluya bloques de tiempo dedicados exclusivamente a estudiar, programando descansos regulares para evitar el agotamiento. Recuerda, la calidad del tiempo de estudio es más importante que la cantidad.\n\nA continuación, adopta el método de aprendizaje activo. En lugar de limitarte a leer o tomar apuntes pasivamente, intenta poner en práctica lo que aprendes. Realiza ejercicios de programación, participa en proyectos colaborativos o enseña lo que sabes a otros. Estos enfoques te ayudarán a consolidar tu conocimiento y a enfrentar problemas de programación de manera más efectiva. Además, integrar herramientas como plataformas de codificación en línea puede enriquecer tu experiencia.\n\nFinalmente, no subestimes la importancia de la revisión continua. Dedica tiempo cada semana para repasar lo que has aprendido. Esto no solo reforzará tu memoria, sino que también te permitirá identificar áreas que necesitan más atención. Considera la posibilidad de formar grupos de estudio donde se fomente el intercambio de ideas y técnicas, creando un ambiente de aprendizaje colaborativo que te beneficiará a ti y a tus compañeros.\n\n### Cierre:\nAhora que conoces estos hábitos, es hora de ponerlos en práctica. ¡Comparte este artículo con un compañero y establece un plan de estudio de 7 días! Recuerda, el éxito en la ingeniería de software no es solo una cuestión de talento, sino de dedicación y disciplina.\n\n### Palabras clave:\nhábitos de estudio, ingeniería de software, aprendizaje activo, revisión continua, plan de estudio.",
  "usage": {
    "prompt_tokens": 244,
    "completion_tokens": 478,
    "total_tokens": 722,
    "prompt_tokens_details": {
      "cached_tokens": 0,
      "audio_tokens": 0
    },
    "completion_tokens_details": {
      "reasoning_tokens": 0,
      "audio_tokens": 0,
      "accepted_prediction_tokens": 0,
      "rejected_prediction_tokens": 0
    }
  }
}
```

**Respuesta de error (400):**

```json
{
  "ok": false,
  "error": "Bad Request",
  "details": [
    {
      "code": "too_small",
      "minimum": 3,
      "type": "string",
      "inclusive": true,
      "exact": false,
      "message": "topic es requerido y debe tener al menos 3 caracteres",
      "path": ["topic"]
    }
  ]
}
```

**Respuesta de error (500):**

```json
{
  "error": "Internal Server Error"
}
```

## 🏗️ Arquitectura del Proyecto

```
genai-stories-api/
├── src/
│   ├── logger.js              # Configuración de logging con Pino
│   ├── server.js              # Servidor Express y configuración
│   ├── prompts/
│   │   └── story.prompts.js   # Prompts para OpenAI
│   ├── routes/
│   │   └── stories.routes.js  # Rutas de la API
│   └── services/
│       └── stories.services.js # Lógica de negocio y OpenAI
├── package.json
├── .env                       # Variables de entorno
└── README.md
```

## 🔧 Tecnologías Utilizadas

- **[Node.js](https://nodejs.org/)** - Runtime de JavaScript
- **[Express.js](https://expressjs.com/)** - Framework web
- **[OpenAI](https://openai.com/)** - API de inteligencia artificial
- **[Zod](https://zod.dev/)** - Validación de esquemas TypeScript-first
- **[Helmet](https://helmetjs.github.io/)** - Middleware de seguridad
- **[Pino](https://getpino.io/)** - Logger de alto rendimiento
- **[CORS](https://github.com/expressjs/cors)** - Cross-Origin Resource Sharing
- **[express-rate-limit](https://github.com/express-rate-limit/express-rate-limit)** - Rate limiting

## ⚙️ Configuración

### Variables de Entorno

| Variable         | Descripción          | Por defecto |
| ---------------- | -------------------- | ----------- |
| `OPENAI_API_KEY` | Clave API de OpenAI  | Requerida   |
| `PORT`           | Puerto del servidor  | 3000        |
| `NODE_ENV`       | Entorno de ejecución | development |
| `LOG_LEVEL`      | Nivel de logging     | info        |

### Rate Limiting

La API implementa rate limiting con las siguientes configuraciones:

- **Ventana de tiempo:** 60 segundos
- **Máximo de peticiones:** 30 por IP
- **Headers estándar:** Habilitados

### Seguridad

- **Helmet:** Headers de seguridad HTTP
- **CORS:** Configurado para permitir credenciales
- **Validación:** Zod para validar entrada
- **Rate Limiting:** Prevención de abuso

## 🧪 Desarrollo

### Scripts Disponibles

```bash
# Desarrollo con logs formateados
npm run dev

# Producción
npm start
```

### Estructura de Logs

Los logs están estructurados usando Pino y incluyen:

- Timestamp
- Nivel de log
- Mensaje
- Contexto adicional (errores, request info, etc.)

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Añadir nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia ISC.

## 👨‍💻 Autor

**Jorge Luis Rodriguez**

## 🐛 Reporte de Bugs

Si encuentras algún bug, por favor abre un issue con:

- Descripción del problema
- Pasos para reproducirlo
- Comportamiento esperado vs actual
- Screenshots si aplica

## ❓ FAQ

**¿Cómo obtengo una clave API de OpenAI?**
Visita [OpenAI Platform](https://platform.openai.com/api-keys) y crea una cuenta.

**¿Puedo usar otros modelos de OpenAI?**
Actualmente la API está configurada para GPT-4o-mini, pero puedes modificar el código para usar otros modelos.

**¿Hay límites en el uso?**
Sí, hay rate limiting de 30 peticiones por minuto por IP y los límites dependen de tu plan de OpenAI.
