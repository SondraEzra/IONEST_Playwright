import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const now = new Date();
const date = `${now.toISOString().split('T')[0]}-${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
const ketuaLapangan = dataRumahBurung.userLapangan;
const newKetua = dataRumahBurung.userLapangan2;
const namaWilayah = dataRumahBurung.wilayah;
const namaWilayah2 = dataRumahBurung.wilayah2;
const namaSubWil = dataRumahBurung.namaSubWil + randomNum + date;
const newNamaSubWil = dataRumahBurung.namaSubWil + randomNum + 'EDITED';

test('Batal mengedit Sub Wilayah dengan menekan tombol Reset', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.daftarSubWilayah(namaWilayah, namaSubWil, ketuaLapangan);
    await pageRumahBurung.editSubwilCancel(namaSubWil, namaWilayah2, newNamaSubWil, newKetua);
    await pageRumahBurung.verifyEditSubwilCancel(namaWilayah, namaSubWil, ketuaLapangan);
});