import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const now = new Date();
const date = `${now.toISOString().split('T')[0]}-${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
const nama = `${dataRumahBurung.nama}${randomNum}${date}`;
const subwilRsb = `${dataRumahBurung.subWil} - ${dataRumahBurung.rsb}`;
const wilayahSubwil = `${dataRumahBurung.wilayah} - ${dataRumahBurung.subWil}`;

const keterangan = `test ${randomNum} ${date}`;
const alasan = dataRumahBurung.alasan;
const tipe = 'Keluar';



test('Melakukan filter Data Izin Masuk RSB berdasarkan Sub Wilayah yang tidak terdaftar', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.tambahIzinMasuk(keterangan, tipe, nama, { rsb: subwilRsb, alasan: alasan, tanggal: true });
    await pageRumahBurung.filterSubwilIzinMasuk(wilayahSubwil, { tidakDitemukan: 'Kosong123' });
    await pageRumahBurung.verifyFilterWilayahIzinMasuk(subwilRsb, { tidakDitemukan: true });
});