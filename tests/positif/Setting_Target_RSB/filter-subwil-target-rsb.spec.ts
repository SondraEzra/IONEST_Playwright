import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const wilayah= dataRumahBurung.wilayah;
const subwil= dataRumahBurung.subWil;


test('Melakukan filter daftar target RSB berdasarkan Subwilayah', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.filterSubwilTargetRsb(wilayah, subwil);
    await pageRumahBurung.verifyFilterSubwilTargetRsb(subwil);
});