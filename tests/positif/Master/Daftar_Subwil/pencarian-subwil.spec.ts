import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const namaSubWil = dataRumahBurung.subWil3;

test('Melakukan pencarian nama Sub Wilayah yang terdaftar di dalam sistem', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.searchSubwil(namaSubWil);
    await pageRumahBurung.verifySearchSubwil(namaSubWil);
});