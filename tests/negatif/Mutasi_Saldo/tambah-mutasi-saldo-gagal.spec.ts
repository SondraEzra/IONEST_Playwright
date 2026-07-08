import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const nama= dataRumahBurung.userLapangan;
const saldo= '';

test('Gagal Tambah Mutasi Saldo Karena Tidak Mengisi Nominal', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.addMutasiSaldo(nama, saldo);   
    await pageRumahBurung.verifyAddMutasiSaldoFailed();

});