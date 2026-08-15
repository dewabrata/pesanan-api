import type { Pesanan, Pelanggan } from './tipe.js';

export const pelanggan: Pelanggan[] = [
  { id: 'c1', nama: 'Ratna Wijaya', email: 'ratna@contoh.id' },
  { id: 'c2', nama: 'Hendra Gunawan', email: 'hendra@contoh.id' },
];

export const pesanan: Pesanan[] = [
  {
    id: 'p1',
    nomor_pesanan: 'INV-2026-0041',
    nama_pelanggan: 'Ratna Wijaya',
    total_harga: 1250000,
    status: 2,
    catatan: 'Titip di pos satpam',
    dibuat_pada: '2026-08-10T03:20:00.000Z',
  },
  {
    id: 'p2',
    nomor_pesanan: 'INV-2026-0042',
    nama_pelanggan: 'Hendra Gunawan',
    total_harga: 480000,
    status: 1,
    catatan: null,
    dibuat_pada: '2026-08-11T07:45:00.000Z',
  },
  {
    id: 'p3',
    nomor_pesanan: 'INV-2026-0043',
    nama_pelanggan: 'Ratna Wijaya',
    total_harga: 2100000,
    status: 4,
    catatan: null,
    dibuat_pada: '2026-08-12T01:10:00.000Z',
  },
];
