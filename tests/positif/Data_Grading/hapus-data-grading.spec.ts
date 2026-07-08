import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const rsb= dataRumahBurung.rsb;
const noKartu= dataRumahBurung.kartuGrade;

test('Menghapus data grading', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.inputGrading(rsb, noKartu);
    await pageRumahBurung.deleteDataGrading(noKartu);
    await pageRumahBurung.verifyDeleteDataGrading();
});