import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const now = new Date();
const date = `${now.toISOString().split('T')[0]}-${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
const nama = `${dataRumahBurung.nama}${randomNum}`;
const namaSubWil = dataRumahBurung.subWil;
const namaRsb = dataRumahBurung.rsb;
const subwilRsb = `${namaSubWil} - ${namaRsb}`;

const keterangan = `test keluar ${randomNum} ${date}`;
const alasan = dataRumahBurung.alasan;
const tipe = 'Keluar';


test('Batal tambah data izin masuk RSB karena menekan tombol kembali pada saat menambah izin', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.tambahIzinMasuk(keterangan, tipe, nama, { rsb: subwilRsb, alasan: alasan, tanggal: true, batal: true });
    await pageRumahBurung.verifyTambahIzinMasukBatal(namaRsb, keterangan, tipe);
});