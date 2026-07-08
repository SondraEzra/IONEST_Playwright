import { test, Expect } from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const keyword= 'kata kunci invalid';

test ('Melakukan pencarian alasan izin masuk berdasarkan kata kunci yang invalid', async ({page}) => {
    const pageRumahBurung = new PageRumahBurung(page);
    
    await pageRumahBurung.goto();
    await pageRumahBurung.searchAlasanIzin(keyword);
    await pageRumahBurung.verifySearchAlasanIzinGagal();
});