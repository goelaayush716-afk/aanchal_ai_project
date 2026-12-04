import { createApp } from './src/app.js';

const port = Number.parseInt(process.env.PORT || '5000', 10);
const app = createApp();

app.listen(port, () => {
  console.log(`Luvia backend listening on http://localhost:${port}`);
});
