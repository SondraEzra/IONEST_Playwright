import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const nama = dataRumahBurung.userLapangan2;
const namaWilayah = dataRumahBurung.wilayah;
const namaSubWil = dataRumahBurung.subWil;

test('Unchecklist RSB per ketua yang sudah diatur', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);
    test.setTimeout(60000);

    await pageRumahBurung.goto();
    await pageRumahBurung.setRsbKetua(nama, { checkAllWilayah: namaWilayah, uncheckSubWil: namaSubWil });
    await pageRumahBurung.verifySetRsbKetua();
});