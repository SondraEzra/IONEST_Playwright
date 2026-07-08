import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung'

const namaRsb = dataRumahBurung.rsb3

test('Melakukan pencarian nama RSB yang terdaftar di dalam sistem', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.searchRsb(namaRsb);
    await pageRumahBurung.verifySearchRsb(namaRsb);
});