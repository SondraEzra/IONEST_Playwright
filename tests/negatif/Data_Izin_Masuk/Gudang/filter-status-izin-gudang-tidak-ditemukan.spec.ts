import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const status= 'salah123';




test('Melakukan pencarian Data Izin Masuk Gudang berdasarkan status yang tidak terdaftar', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);
    
    await pageRumahBurung.goto()
    await pageRumahBurung.filterStatusIzinMasukGudang(status);
    await pageRumahBurung.verifyFilterStatusIzinMasuk(status, {tidakDitemukan: true});
});