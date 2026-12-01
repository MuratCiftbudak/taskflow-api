import { app } from './app.js';
import { config } from './config.js';

app.listen(config.port, () => {
  console.log(`Taskflow API listening at http://localhost:${config.port}`);
});
