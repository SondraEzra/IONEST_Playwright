import {test, expect} from '@playwright/test';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const nama= 'salah123';

test('Filter User yang Tidak Terdaftar Pada Mutasi Saldo', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.filterUserMutasiSaldo(nama);
    await pageRumahBurung.verifyFilterUserMutasiSaldoFailed();
});