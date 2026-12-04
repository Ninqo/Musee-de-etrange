import 'dotenv/config';
import app from './index.js';

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`API locale démarrée sur http://localhost:${PORT}`);
});