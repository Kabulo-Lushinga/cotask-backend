import app from './src/app.js';
import config from './src/config/config.js';

const PORT = config.port || 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
// Handle unhandled promise rejections