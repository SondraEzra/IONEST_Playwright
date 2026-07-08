import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const now = new Date();
const date = `${now.toISOString().split('T')[0]}-${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

const subwil = dataRumahBurung.subWil2;
const rsb = dataRumahBurung.rsb3;

test('Statistik Grafik Populasi', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);
    test.setTimeout(300000);

    await pageRumahBurung.goto();
    await pageRumahBurung.hitungGrafikPopulasi(rsb);
    await pageRumahBurung.statistikGrafikPopulasi(subwil, rsb);
    await pageRumahBurung.verifyGrafikPopulasi();
});
