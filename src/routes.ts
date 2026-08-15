import { Router } from 'express';
import { pesanan, pelanggan } from './data.js';
import { validasiStatus, validasiCatatan, KesalahanInput } from './validasi.js';

export const router = Router();

// GET /api/pesanan
// v1.4: dipecah jadi berhalaman. Sebelumnya mengembalikan array langsung.
router.get('/pesanan', (req, res) => {
  const halaman = Number(req.query.halaman ?? 1);
  const perHalaman = 20;
  const mulai = (halaman - 1) * perHalaman;

  res.json({
    data: pesanan.slice(mulai, mulai + perHalaman),
    halaman,
    total: pesanan.length,
  });
});

router.get('/pesanan/:id', (req, res) => {
  const item = pesanan.find((p) => p.id === req.params.id);
  if (!item) {
    res.status(404).json({ error: { kode: 'TIDAK_DITEMUKAN', pesan: 'pesanan tidak ada' } });
    return;
  }
  res.json(item);
});

router.patch('/pesanan/:id', (req, res) => {
  try {
    const item = pesanan.find((p) => p.id === req.params.id);
    if (!item) {
      res.status(404).json({ error: { kode: 'TIDAK_DITEMUKAN', pesan: 'pesanan tidak ada' } });
      return;
    }
    if (req.body?.status !== undefined) item.status = validasiStatus(req.body.status);
    if (req.body?.catatan !== undefined) item.catatan = validasiCatatan(req.body.catatan);
    res.json(item);
  } catch (e) {
    if (e instanceof KesalahanInput) {
      res.status(400).json({ error: { kode: e.kode, pesan: e.message } });
      return;
    }
    res.status(500).json({ error: { kode: 'KESALAHAN_SERVER', pesan: 'terjadi kesalahan' } });
  }
});

router.get('/pelanggan', (_req, res) => {
  res.json({ data: pelanggan, halaman: 1, total: pelanggan.length });
});

// CATATAN: GET /api/ringkasan dihapus di v1.4.
// Digantikan GET /api/pesanan?halaman=1 lalu hitung di sisi pemanggil.
