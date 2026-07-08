import { test, Expect } from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const now = new Date();
const date = `${now.toISOString().split('T')[0]}-${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
const alasan = `${dataRumahBurung.alasanIzin}${randomNum} ${date}`;
const newAlasan = `${dataRumahBurung.alasanIzin}${randomNum} ${date} ||EDITED||`;

test('Batal mengedit alasan izin masuk dengan menekan tombol reset', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.addAlasan(alasan);
    await pageRumahBurung.searchAlasanIzin(alasan);
    await pageRumahBurung.editAlasanIzinCancel(alasan, newAlasan);
    await pageRumahBurung.verifyEditAlasanIzinCancel();
});