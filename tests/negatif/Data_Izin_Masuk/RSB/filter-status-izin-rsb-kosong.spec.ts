import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const wilayahSubwil= `${dataRumahBurung.wilayah2} - ${dataRumahBurung.subWil3}`;
const status= 'Pengajuan'; // Pilih status (Pengajuan, Pintu Terbuka, Buka Manual, Pintu Tertutup, atau Pengajuan Ditolak)

test('Gagal melakukan pencarian berdasarkan status yang dipilih, karena tidak ada Data Izin Masuk dalam status tersebut', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);
    
    await pageRumahBurung.goto()
    await pageRumahBurung.filterStatusIzinMasuk(status, wilayahSubwil);
    await pageRumahBurung.verifyFilterStatusIzinMasuk(status, {dataKosong: true});
});