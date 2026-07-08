import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const now = new Date();
const date = `${now.toISOString().split('T')[0]}-${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
const nama = `${dataRumahBurung.nama}${randomNum}${date}`;
const subwil = dataRumahBurung.subWil
const subwilRsb = `${dataRumahBurung.subWil} - ${dataRumahBurung.rsb}`;
const wilayahSubwil = `${dataRumahBurung.wilayah} - ${dataRumahBurung.subWil}`;

const keterangan = `test ${randomNum} ${date}`;
const alasan = dataRumahBurung.alasan;
const tipe = 'Keluar';



test('Melakukan pencarian Data Izin Masuk RSB yang terdaftar berdasarkan Sub Wilayah yang terdaftar', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.tambahIzinMasuk(keterangan, tipe, nama, { rsb: subwilRsb, alasan: alasan, tanggal: true });
    await pageRumahBurung.filterSubwilIzinMasuk(wilayahSubwil, {});
    await pageRumahBurung.verifyFilterWilayahIzinMasuk(subwil, {});
});