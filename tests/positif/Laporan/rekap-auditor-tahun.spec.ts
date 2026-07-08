import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const namaRsb= dataRumahBurung.rsb3;
const inap= Math.floor(Math.random()*20001)+ 50000;
const populasiSA= Math.floor(Math.random()*6001)+ 19000;
const populasiSP= Math.floor(Math.random()*2001)+ 4000;
const petikSA= Math.floor(Math.random()*3001)+ 7000;
const petikSP= Math.floor(Math.random()*1101)+ 900;
const petikBerat= Math.floor(Math.random()*7001)+ 28000;
const populasiSA2= Math.floor(Math.random()*6001)+ 19000;
const populasiSP2= Math.floor(Math.random()*2001)+ 4000;
const petikSA2= Math.floor(Math.random()*3001)+ 7000;
const petikSP2= Math.floor(Math.random()*1101)+ 900;
const petikBerat2= Math.floor(Math.random()*7001)+ 28000;
const tetasan= Math.floor(Math.random()*2001)+ 8000;
const user= process.env.IONEST_NAMA!;

const petikData= {
    rsb: `${dataRumahBurung.subWil2} - ${dataRumahBurung.rsb3}`,
    inap: inap,
    kadarAir: dataRumahBurung.kadarAir,
    kelembapanLuar: dataRumahBurung.kelembapanLuar,
    suhuLuar: dataRumahBurung.suhuLuar,
    populasiSa1: populasiSA,
    populasiSp1: populasiSP,
    petikSa1: petikSA,
    petikSp1: petikSP,
    petikBerat1: petikBerat,
    suhu1: dataRumahBurung.suhu1,
    kelembapan1: dataRumahBurung.kelembapan1,
    populasiSa2: populasiSA2,
    populasiSp2: populasiSP2,   
    petikSa2: petikSA2,
    petikSp2: petikSP2,
    petikBerat2: petikBerat2,
    suhu2: dataRumahBurung.suhu2,
    kelembapan2: dataRumahBurung.kelembapan2,
    tetasan: tetasan,
    keterangan: 'test'+randomNum
};


test('Melihat laporan rekap survey auditor per tahun dan memastikan data laporan rekap survey auditor per tahun sesuai dengan total inputan survey', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    test.setTimeout(60000);
    await pageRumahBurung.goto();
    await pageRumahBurung.inputPopulasiPetik(petikData);
    await pageRumahBurung.inputSurvey(petikData, {});
    await pageRumahBurung.rekapAuditorTahun(user);
    await pageRumahBurung.verifyRekapAuditorTahun(petikData);
});
