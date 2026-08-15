import { LABEL_STATUS } from './tipe.js';
import type { StatusPesanan } from './tipe.js';

export class KesalahanInput extends Error {
  constructor(pesan: string, public kode = 'INPUT_TIDAK_SAH') {
    super(pesan);
  }
}

export function validasiStatus(nilai: unknown): StatusPesanan {
  const angka = Number(nilai);
  if (!(angka in LABEL_STATUS)) {
    throw new KesalahanInput('status harus 1 sampai 4');
  }
  return angka as StatusPesanan;
}

export function validasiCatatan(nilai: unknown): string | null {
  if (nilai === null || nilai === undefined || nilai === '') return null;
  if (typeof nilai !== 'string') {
    throw new KesalahanInput('catatan harus berupa teks');
  }
  if (nilai.length > 200) {
    throw new KesalahanInput('catatan maksimal 200 karakter');
  }
  return nilai;
}
