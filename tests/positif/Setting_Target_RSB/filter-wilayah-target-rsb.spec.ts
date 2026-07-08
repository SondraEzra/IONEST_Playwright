import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const wilayah= dataRumahBurung.wilayah;

test('Melakukan filter daftar target RSB berdasarkan Wilayah', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.filterWilayahTargetRsb(wilayah);
    await pageRumahBurung.verifyFilterWilayahTargetRsb(wilayah);

});