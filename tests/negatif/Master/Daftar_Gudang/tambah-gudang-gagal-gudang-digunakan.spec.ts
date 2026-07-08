import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const namaWilayah= dataRumahBurung.wilayah;
const namaGudang= dataRumahBurung.gudang;

test('Gagal menambah Gudang karena nama gudang sudah digunakan di wilayah tersebut', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.daftarGudang(namaGudang, namaWilayah);
    await pageRumahBurung.verifyDaftarGudangGudangDigunakan();
});