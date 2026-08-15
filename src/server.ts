import { buatApp } from './app.js';

const PORT = Number(process.env.PORT ?? 4001);
buatApp().listen(PORT, () => {
  console.log(`[pesanan-api] jalan di http://localhost:${PORT}`);
});
