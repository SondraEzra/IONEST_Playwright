import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const now = new Date();
const date = `${now.toISOString().split('T')[0]}-${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
const nama = `${dataRumahBurung.nama}${randomNum} ${date}`;
const namaSubWil = dataRumahBurung.subWil;
const namaRsb = dataRumahBurung.rsb;
const subwilRsb = `${namaSubWil} - ${namaRsb}`;

const keterangan = `test keluar ${randomNum} ${date}`;
const alasan = dataRumahBurung.alasan;
const tipe = 'Keluar';

const fieldKosong = 'RSB'; // Pilih field yang ingin dikosongkan (RSB, Alasan, Tanggal)


test('Gagal menambah data izin masuk RSB karena tidak mengisi field mandatory (wajib diisi: RSB, Alasan, atau Tanggal)', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.tambahIzinRsbFailed(subwilRsb, alasan, keterangan, tipe, nama, fieldKosong);
    await pageRumahBurung.verifyTambahIzinMasukGagal(fieldKosong);
});