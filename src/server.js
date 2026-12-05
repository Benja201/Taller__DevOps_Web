const createApp = require('./app');

const port = process.env.PORT || 3000;
const apiUrl = process.env.API_URL || 'http://localhost:3001';
createApp(apiUrl).listen(port, () => console.log(`Web escuchando en el puerto ${port}`));
