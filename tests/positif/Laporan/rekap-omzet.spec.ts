import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const now = new Date();
const date = `${now.toISOString().split('T')[0]}-${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
const nama = dataRumahBurung.userLapangan;
const namaWilayah = dataRumahBurung.wilayah;
const namaSubWil = dataRumahBurung.namaSubWil + randomNum + date;
const namaGrupRsb = dataRumahBurung.namaGrupRsb + randomNum;
const zonaWaktu = 'WIB';
const jumlahLantai = '2';
const namaRsb = dataRumahBurung.namaRsb + randomNum + date;
const kodeRbi = (() => {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const length = 4 + Math.floor(Math.random() * 2); // 4-5 chars

    let result = '';
    for (let i = 0; i < length; i++) {
        result += alphabet.charAt(Math.floor(Math.random() * alphabet.length));
    }
    return result;
})();

const petikData = {
    rsb: `${namaSubWil} - ${namaRsb}`,
    inap: dataRumahBurung.inap,
    kadarAir: dataRumahBurung.kadarAir,
    kelembapanLuar: dataRumahBurung.kelembapanLuar,
    suhuLuar: dataRumahBurung.suhuLuar,
    populasiSa1: dataRumahBurung.populasiSA,
    populasiSp1: dataRumahBurung.populasiSP,
    petikSa1: dataRumahBurung.petikSA,
    petikSp1: dataRumahBurung.petikSP,
    petikBerat1: dataRumahBurung.petikBerat,
    suhu1: dataRumahBurung.suhu1,
    kelembapan1: dataRumahBurung.kelembapan1,
    populasiSa2: dataRumahBurung.populasiSA,
    populasiSp2: dataRumahBurung.populasiSP,
    petikSa2: dataRumahBurung.petikSA,
    petikSp2: dataRumahBurung.petikSP,
    petikBerat2: dataRumahBurung.petikBerat,
    suhu2: dataRumahBurung.suhu2,
    kelembapan2: dataRumahBurung.kelembapan2,
    tetasan: dataRumahBurung.tetasan,
    keterangan: 'test' + randomNum
};

const totalPetikGram = `${petikData.petikBerat1 + petikData.petikBerat2}`;


test('Melihat laporan rekap omzet dan memastikan data laporan rekap omzet sesuai dengan jumlah total petik gram rsb di setiap bulanya', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    test.setTimeout(60000);
    await pageRumahBurung.goto();
    await pageRumahBurung.daftarSubWilayah(namaWilayah, namaSubWil, nama);
    await pageRumahBurung.daftarGrupRsb(namaSubWil, namaGrupRsb);
    await pageRumahBurung.daftarRsb(namaSubWil, namaGrupRsb, zonaWaktu, jumlahLantai, namaRsb, kodeRbi);
    await pageRumahBurung.inputPopulasiPetik(petikData);
    await pageRumahBurung.rekapOmzet(namaWilayah, namaSubWil);
    await pageRumahBurung.verifyRekapOmzet(namaRsb, totalPetikGram);
});