// Importamos las librerías necesarias
const express = require('express');
const axios = require('axios');
const app = express();
const port = 3000;

// Middleware para permitir CORS (Comunicación entre diferentes orígenes)
// Esto es crucial para que tu app nativa pueda hablar con el servidor.
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*'); // Permite el acceso desde cualquier origen
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    next();
});

// Middleware para parsear el cuerpo de las peticiones JSON
app.use(express.json());

// --- Configuración de la API de Google Search ---
// IMPORTANTE: NO pongas tu clave de API directamente en el código de producción.
// Usa variables de entorno (.env) para mayor seguridad.
const GOOGLE_API_KEY = 'AIzaSyCy_CWVGPYnao7AxT2RluDI181YZL4r5NQ';
const SEARCH_ENGINE_ID = '8397715abdc3b4c09';

// Ruta para manejar la búsqueda web
app.post('/search', async (req, res) => {
    const { query } = req.body; // Obtenemos la consulta del usuario del cuerpo de la petición

    if (!query) {
        return res.status(400).json({ error: 'La consulta es requerida.' });
    }

    try {
        // Hacemos la llamada a la API de Google Custom Search
        const response = await axios.get('https://www.googleapis.com/customsearch/v1', {
            params: {
                key: GOOGLE_API_KEY,
                cx: SEARCH_ENGINE_ID,
                q: query, // La consulta del usuario
            },
        });

        // Enviamos los resultados de vuelta al cliente
        res.json(response.data);

    } catch (error) {
        console.error('Error al llamar a la API de Google Search:', error.message);
        res.status(500).json({ error: 'Hubo un problema con la búsqueda.' });
    }
});

// Iniciamos el servidor
app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
});
