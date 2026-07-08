import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const now = new Date();
const date = `${now.toISOString().split('T')[0]}-${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
const nama = `${dataRumahBurung.nama}${randomNum}${date}`;
const namaWilayah = dataRumahBurung.wilayah;
const namaGudang = dataRumahBurung.gudang;
const wilayahGudang = `${namaWilayah} - ${namaGudang}`;

const keterangan = `test keluar ${randomNum} ${date}`;
const alasan = dataRumahBurung.alasan;
const tipe = 'Keluar';

const fieldKosong = "Gudang"; // Pilih field yang ingin dikosongkan (Gudang, Alasan, Tanggal)


test('Gagal menambah data izin masuk Gudang karena tidak mengisi field mandatory (wajib diisi: Gudang, Alasan, atau Tanggal)', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.tambahIzinGudangFailed(wilayahGudang, alasan, keterangan, tipe, nama, fieldKosong);
    await pageRumahBurung.verifyTambahIzinMasukGagal(fieldKosong);
});