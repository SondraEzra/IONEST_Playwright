import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const apiName = dataRumahBurung.namaApi;

test('Pencarian Api Key Arduino', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.searchApiKey(apiName);
    await pageRumahBurung.verifySearchApiKey(apiName);

});