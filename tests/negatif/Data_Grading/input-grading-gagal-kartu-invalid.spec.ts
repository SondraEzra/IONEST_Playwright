import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const rsb= dataRumahBurung.rsb;
const noKartu= 'kartu invalid';

test('Gagal melakukan input grading rsb karena mengisi field No Kartu dengan no kartu invalid', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.inputGradingFailed(rsb, noKartu);
    await pageRumahBurung.verifyInputGradingFailed({kartuInvalid: true});
});