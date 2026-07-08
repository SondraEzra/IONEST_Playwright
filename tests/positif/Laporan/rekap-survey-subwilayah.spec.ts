import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const now = new Date();
const date = `${now.toISOString().split('T')[0]}-${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
const namaWilayah = dataRumahBurung.wilayah2;
const namaSubWil = dataRumahBurung.subWil3;
const namaRsb = dataRumahBurung.rsb5;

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

const totalPopulasiSa = petikData.populasiSa1 + petikData.populasiSa2;
const totalPopulasiSp = petikData.populasiSp1 + petikData.populasiSp2;
const totalPetikSa = petikData.petikSa1 + petikData.petikSa2;
const totalPetikSp = petikData.petikSp1 + petikData.petikSp2;
const totalPetikGram = petikData.petikBerat1 + petikData.petikBerat2;
const hitungBeratKpg = totalPetikGram / totalPetikSa;
const hitungSisaSa = totalPopulasiSa - totalPetikSa;
const hitungSisaSp = totalPopulasiSp - totalPetikSp;
const hitungTetasanPersen = (petikData.tetasan / totalPetikSa) * 100;
const jumlahRampasan = totalPetikSa - petikData.tetasan;
const hitungRampasanPersen = (jumlahRampasan / totalPetikSa) * 100;

const verifyData = {
    inap: `${petikData.inap}`,
    populasiSa: `${totalPopulasiSa}`,
    populasiSp: `${totalPopulasiSp}`,
    populasiTotal: `${totalPopulasiSa + totalPopulasiSp}`,
    petikSa: `${totalPetikSa}`,
    petikSp: `${totalPetikSp}`,
    petikTotal: `${totalPetikSa + totalPetikSp}`,
    petikGram: `${totalPetikGram}`,
    beratKpg: `${Math.floor(hitungBeratKpg)}`,
    sisaSa: `${hitungSisaSa}`,
    sisaSp: `${hitungSisaSp}`,
    sisaTotal: `${hitungSisaSa + hitungSisaSp}`,
    tetasanPersen: `${Math.floor(hitungTetasanPersen)}`,
    tetasanKpg: `${petikData.tetasan}`,
    rampasanPersen: `${Math.floor(hitungRampasanPersen)}`,
    rampasanKpg: `${jumlahRampasan}`
}



test('Melihat laporan rekap survey RSB per Subwilayah dan memastikan data pada laporan rekap survey RSB per Subwilayah sesuai dengan total input rsb disetiap wilayah', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    test.setTimeout(60000);
    await pageRumahBurung.goto();
    await pageRumahBurung.inputPopulasiPetik(petikData);
    const hasilHitung = await pageRumahBurung.hitungRekapSurveySubwil(namaRsb);
    await pageRumahBurung.rekapSurveySubwilayah(namaWilayah, namaSubWil);
    await pageRumahBurung.verifyRekapSurveySubwilayah(namaRsb, hasilHitung);
});
