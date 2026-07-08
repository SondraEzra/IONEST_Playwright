const randomNum0_99= Math.floor(Math.random()*100);
const randomNum27_30= Math.floor(Math.random()*4)+ 27;
const randomNum70_99= Math.floor(Math.random()*30)+ 70;
const randomNumSuhu1= Math.floor(Math.random()*4)+ 27;
const randomNumSuhu2= Math.floor(Math.random()*4)+ 27;
const randomNumKelembapan1= Math.floor(Math.random()*30)+ 70;
const randomNumKelembapan2= Math.floor(Math.random()*30)+ 70;


export const dataRumahBurung = {
    
    // Data
    userLapangan: 'SondraLap',
    userLapangan2: 'SondraLap2',
    userHq: 'SondraHQ',
    userHq2: 'SondraHQ2',
    userAudit: 'SondraAudit',
    userAdmin: 'sondra',
    wilayah: 'SONDRA TEST',
    wilayah2: 'SONDRA TEST 2',
    gudang: 'SONDRA GUDANG',
    gudang2: 'SONDRA GUDANG 2',
    subWil:'SONDRA SUBWIL 1',
    subWil2: 'SONDRA SUBWIL 2',
    subWil3: 'SONDRA SUBWIL 2.2',
    grupRsb: 'SONDRA GRUP RSB',
    grupRsb2: 'SONDRA GRUP RSB 2',
    rsb: 'SONDRA RSB 1.1',
    rsb2: 'SONDRA RSB 1.2',
    rsb3: 'SONDRA RSB 2.1',
    rsb4: 'SONDRA RSB 2.2',
    rsb5: 'SONDRA RSB 3.1',
    rbi: 'SBLH',

    // Pencarian API key arduino
    namaApi: 'API Sondra 1.1',

    // Tambah API key arduino
    namaApiKey: 'TEST ARDUINO PLAYWRIGHT',
    clientId: 'sagdhasduia7856a7stydgauysdg78',
    clientSecret: 'kjashd8ashd98HUISjd9akjshd09',

    // Edit API key arduino
    newClienid: 'sagdhasduia7856a7stydgauysdg78||EDITED||',
    newClientSecret: 'kjashd8ashd98HUISjd9akjshd09||EDITED||',
    
    // Username Terpakai
    usedUsername: 'SondraLap',

    // Buat User
    username: 'SondraTest',
    password: 'sondra123',
    nama: 'SondraTest',
    email: 'sondra@mail',

    // Master
    namaWilayah: 'TEST WIL PLAYWRIGHT',
    namaGudang: 'TEST GUDANG PLAYWRIGHT',
    namaSubWil: 'TEST SUBWILAYAH PLAYWRIGHT',
    namaGrupRsb: 'TEST GRUP PLAYWRIGHT',
    namaRsb: 'TEST RSB PLAYWRIGHT',
    // rbi: 'Test',

    // Input Populasi Petik
    inap: Math.floor(Math.random()*20001)+ 50000,
    kadarAir: `${randomNum0_99}`,
    suhuLuar: `${randomNum27_30}`,
    kelembapanLuar: `${randomNum70_99}`,
    populasiSA: Math.floor(Math.random()*6001)+ 19000,
    populasiSP: Math.floor(Math.random()*2001)+ 4000,
    petikSA: Math.floor(Math.random()*3001)+ 7000,
    petikSP: Math.floor(Math.random()*1101)+ 900,
    petikBerat: Math.floor(Math.random()*7001)+ 28000,
    suhu1: `${randomNumSuhu1}`,
    suhu2: `${randomNumSuhu2}`,
    kelembapan1: `${randomNumKelembapan1}`,
    kelembapan2:  `${randomNumKelembapan2}`,
    tetasan: Math.floor(Math.random()*2001)+ 8000,
    rampasan: Math.floor(Math.random()*2001)+ 6000,

    // Alasan Izin Masuk
    alasan: 'Test Alasan1',
    alasan2: 'Test Alasan2',
    
    // Grading
    kartuGrade: 'K.2150/25',
    kartuGrade2: 'K.2149/25',
    masterGrade: 'TEST GRADE SONDRA',
    grupMasterGrade: 'TEST MASTER GRADE 1.1',

    // Device RSB
    deviceId: '0000000085dc0c21',
    deviceId2: '00000000f73fc92f',
    deviceCctv: '',
    deviceSuhuKelembapan: '',

    // Daftar Alasan Izin Masuk
    alasanIzin: 'Test Playwright Alasan',
};