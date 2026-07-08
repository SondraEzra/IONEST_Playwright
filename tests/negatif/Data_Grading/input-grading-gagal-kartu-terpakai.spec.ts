import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const rsb= dataRumahBurung.rsb;
const noKartu= dataRumahBurung.kartuGrade2;

test('Gagal melakukan input grading rsb karena menggunakan no kartu yang sudah terpakai', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.inputGradingUsedCard(rsb, noKartu);
    await pageRumahBurung.verifyInputGradingFailed({kartuTerpakai: true});
});