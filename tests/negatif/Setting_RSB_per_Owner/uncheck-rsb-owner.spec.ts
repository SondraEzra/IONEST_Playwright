import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const nama = dataRumahBurung.userHq2;
const namaWilayah = dataRumahBurung.wilayah;
const namaSubWil = dataRumahBurung.subWil;

test('Unchecklist RSB per owner yang sudah diatur', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);
    test.setTimeout(60000);

    await pageRumahBurung.goto();
    await pageRumahBurung.setRsbOwner(nama, { checkAllWilayah: namaWilayah, uncheckSubWil: namaSubWil });
    await pageRumahBurung.verifySetRsbOwner();
});