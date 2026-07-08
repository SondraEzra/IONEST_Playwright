import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const now = new Date();
const date = `${now.toISOString().split('T')[0]}-${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
const nama = `${dataRumahBurung.nama}${randomNum}${date}`;
const namaWilayah = dataRumahBurung.wilayah;
const namaWilayah2 = dataRumahBurung.wilayah2;
const namaGudang = dataRumahBurung.gudang;
const wilayahGudang = `${namaWilayah} - ${namaGudang}`;

const keterangan = `test ${randomNum} ${date}`;
const alasan = dataRumahBurung.alasan;
const tipe = 'Keluar';



test('Melakukan pencarian berdasarkan Wilayah yang tidak memiliki Data Izin Masuk Gudang', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.tambahIzinMasukGudang(keterangan, tipe, nama, { gudang: wilayahGudang, alasan: alasan, tanggal: true });
    await pageRumahBurung.filterWilayahIzinMasukGudang(wilayahGudang, { dataKosong: namaWilayah2 });
    await pageRumahBurung.verifyFilterWilayahIzinMasuk(wilayahGudang, { dataKosong: true });
});