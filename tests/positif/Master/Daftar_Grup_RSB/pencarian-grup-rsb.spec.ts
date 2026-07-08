import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const namaGrupRsb = dataRumahBurung.grupRsb2;

test('Melakukan pencarian nama Grup RSB yang terdaftar di dalam sistem', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.searchGrupRsb(namaGrupRsb);
    await pageRumahBurung.verifySearchGrupRsb(namaGrupRsb);
});