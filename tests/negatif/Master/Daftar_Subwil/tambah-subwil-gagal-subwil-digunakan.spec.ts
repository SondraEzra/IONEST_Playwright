import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const ketuaLapangan= dataRumahBurung.userLapangan;
const namaWilayah= dataRumahBurung.wilayah;
const namaSubWil= dataRumahBurung.subWil2;

test('Gagal menambah Sub wilayah karena nama Sub wilayah sudah digunakan', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.daftarSubWilayah(namaWilayah, namaSubWil, ketuaLapangan);
    await pageRumahBurung.verifyDaftarSubwilSubwilDigunakan();
});