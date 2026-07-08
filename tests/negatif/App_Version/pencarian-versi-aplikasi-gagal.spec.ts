import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const versi= 'Invalid Keyworrd 123';

test('Melakukan pencarian data menggunakan kata kunci yang invalid', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.searchVersion(versi);
    await pageRumahBurung.verifySearchVersionFailed();
});