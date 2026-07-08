import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const now = new Date();
const date = `${now.toISOString().split('T')[0]}-${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
const nama = `${dataRumahBurung.nama}${randomNum}${date}`;
const namaSubWil = dataRumahBurung.subWil;
const namaRsb = dataRumahBurung.rsb;
const subwilRsb = `${namaSubWil} - ${namaRsb}`;

const alasan = dataRumahBurung.alasan;
const tipe = 'Keluar'; // Pilih tipe (Keluar atau Masuk)
const keterangan = `test ${tipe} ${randomNum} ${date}`;


test('Tambah data izin masuk RSB dengan memilih tipe Keluar atau Masuk', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.tambahIzinMasuk(keterangan, tipe, nama, { rsb: subwilRsb, alasan: alasan, tanggal: true });
    await pageRumahBurung.verifyTambahIzinMasuk(namaRsb, keterangan, tipe);
});