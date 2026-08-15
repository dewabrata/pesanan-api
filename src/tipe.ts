// Bentuk data yang dikirim API.
// Diubah di v1.4 — sebelumnya status berupa teks.

export type StatusPesanan = 1 | 2 | 3 | 4;

export const LABEL_STATUS: Record<StatusPesanan, string> = {
  1: 'menunggu pembayaran',
  2: 'diproses',
  3: 'dikirim',
  4: 'selesai',
};

export interface Pesanan {
  id: string;
  nomor_pesanan: string;
  nama_pelanggan: string;
  total_harga: number;
  status: StatusPesanan;
  catatan: string | null;
  dibuat_pada: string;
}

export interface Pelanggan {
  id: string;
  nama: string;
  email: string;
}
