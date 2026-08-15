import { describe, it, expect } from 'vitest';
import { validasiStatus, validasiCatatan, KesalahanInput } from '../src/validasi.js';

describe('validasi status', () => {
  it('menerima angka 1 sampai 4', () => {
    expect(validasiStatus(1)).toBe(1);
    expect(validasiStatus(4)).toBe(4);
  });

  it('menolak angka di luar rentang', () => {
    expect(() => validasiStatus(9)).toThrow(KesalahanInput);
  });
});

describe('validasi catatan', () => {
  it('mengubah teks kosong jadi null', () => {
    expect(validasiCatatan('')).toBeNull();
  });

  it('menolak catatan lebih dari 200 karakter', () => {
    expect(() => validasiCatatan('x'.repeat(201))).toThrow(KesalahanInput);
  });
});
