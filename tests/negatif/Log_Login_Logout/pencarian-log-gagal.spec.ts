import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const keyword= 'invalid keyword';

test('Melakukan filter pencarian data berdasarkan Kolom List menu Login & Logout dengan kata kunci invalid', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.searchLog(keyword);
    await pageRumahBurung.verifySearchLogFailed();
});