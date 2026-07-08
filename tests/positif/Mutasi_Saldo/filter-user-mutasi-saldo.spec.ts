import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const nama= dataRumahBurung.userLapangan;

test('Filter User Mutasi Saldo', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.filterUserMutasiSaldo(nama);
    await pageRumahBurung.verifyFilterUserMutasiSaldo(nama);
});