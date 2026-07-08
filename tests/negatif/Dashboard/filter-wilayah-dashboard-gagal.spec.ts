import {test, expect} from '@playwright/test';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const wilayahSalah= 'wilayah salah';

test ('Filter Monitor RSB Berdasarkan Nama Wilayah Tidak Ditemukan', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.filterWilayahDashboardSalah(wilayahSalah);
    await pageRumahBurung.verifyFilterWilayahDashboardFailed();
});