import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const keyword= 'kata kunci invalid 123';

test('Melakukan pencarian data menggunakan kata kunci yang invalid', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.searchDeviceRsbFailed(keyword);
    await pageRumahBurung.verifySearchDeviceRsbFailed();
});