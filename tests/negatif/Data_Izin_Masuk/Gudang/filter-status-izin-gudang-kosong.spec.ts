import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const wilayah= dataRumahBurung.wilayah2;
const status= 'Pengajuan Ditolak'; // Pilih status (Pengajuan, Pintu Terbuka, Buka Manual, Pintu Tertutup, atau Pengajuan Ditolak

test('Gagal melakukan pencarian berdasarkan status, karena tidak ada Data Izin Masuk dalam status tersebut', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);
    
    await pageRumahBurung.goto()
    await pageRumahBurung.filterStatusIzinMasukGudang(status, wilayah);
    await pageRumahBurung.verifyFilterStatusIzinMasuk(status, {dataKosong: true});
});