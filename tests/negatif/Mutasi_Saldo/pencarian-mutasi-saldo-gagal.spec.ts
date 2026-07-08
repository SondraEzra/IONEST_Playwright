import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const randomNum2= Math.floor(Math.random()* 100)+ 1;
const randomNum3= Math.floor(Math.random()* 900)+ 100;
const nama= dataRumahBurung.userLapangan;
const saldo= `${randomNum2},${randomNum3}`;
const saldo2= `${Math.floor(Math.random()* 100000)}`;

test('Pencarian Mutasi Saldo Yang Tidak Terdaftar', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.addMutasiSaldo(nama, saldo);
    await pageRumahBurung.searchMutasiSaldo(saldo2);
    await pageRumahBurung.verifySearchMutasiSaldoFailed();

});