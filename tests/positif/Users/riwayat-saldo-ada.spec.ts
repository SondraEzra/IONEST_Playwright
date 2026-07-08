import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const randomNum2 = Math.floor(Math.random() * 100) + 1;
const randomNum3 = Math.floor(Math.random() * 900) + 100;
const nama = dataRumahBurung.userLapangan;
const saldo = `${randomNum2}${randomNum3}`;


test('Melihat riwayat saldo dari user yang memiliki riwayat saldo', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    test.setTimeout(120000);
    await pageRumahBurung.goto();
    await pageRumahBurung.addMutasiSaldo(nama, saldo);
    await pageRumahBurung.riwayatSaldo(nama);
    console.log(saldo);
    await pageRumahBurung.verifyRiwayatSaldoAda(saldo);
});