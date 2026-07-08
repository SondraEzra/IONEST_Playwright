import { type Page, type Locator, expect } from '@playwright/test';
import { executionAsyncId } from 'async_hooks';
import { time } from 'console';
import { getCipherInfo } from 'crypto';
import { link } from 'fs';
import { networkInterfaces } from 'os';
import { getActiveResourcesInfo } from 'process';
import { text } from 'stream/consumers';

export class PageRumahBurung {
    readonly page: Page;
    hitungPopulasiPetikResult: {
        tanggalAwal: string,
        tanggalAkhir: string,
        jumlahRsb: number,
        inapTerbesar: number,
        totalPetikanKolom: number,
        populasiTerbesar: number,
        totalPetikan: number,
        totalBeratGram: number,
        totalRampasan: number,
        totalTetasan: number,
        totalTetasanRampasan: number
    } = {
            tanggalAwal: '',
            tanggalAkhir: '',
            jumlahRsb: 0,
            inapTerbesar: 0,
            totalPetikanKolom: 0,
            populasiTerbesar: 0,
            totalPetikan: 0,
            totalBeratGram: 0,
            totalRampasan: 0,
            totalTetasan: 0,
            totalTetasanRampasan: 0
        };

    hitungDataBiayaResult: {
        bulan: number,
        tahun: number,
        totalBiaya: number,
        jumlahBarisBulanAktif: number
    } = {
            bulan: 0,
            tahun: 0,
            totalBiaya: 0,
            jumlahBarisBulanAktif: 0
        };

    hitungGrafikPopulasiResult: {
        tahun: number,
        tanggalAwal: string,
        tanggalAkhir: string,
        totalJanuariMaret: number,
        totalAprilJuni: number,
        totalJuliSeptember: number,
        totalOktoberDesember: number,
        puncakJanuariMaret: { bulan: string, total: number },
        puncakAprilJuni: { bulan: string, total: number },
        puncakJuliSeptember: { bulan: string, total: number },
        puncakOktoberDesember: { bulan: string, total: number }
    } = {
            tahun: 0,
            tanggalAwal: '',
            tanggalAkhir: '',
            totalJanuariMaret: 0,
            totalAprilJuni: 0,
            totalJuliSeptember: 0,
            totalOktoberDesember: 0,
            puncakJanuariMaret: { bulan: '-', total: 0 },
            puncakAprilJuni: { bulan: '-', total: 0 },
            puncakJuliSeptember: { bulan: '-', total: 0 },
            puncakOktoberDesember: { bulan: '-', total: 0 }
        };
        

    // Locators
    get usernameInput(): Locator {
        return this.page.getByRole('textbox', { name: 'Username' });
    }

    get passwordInput(): Locator {
        return this.page.getByRole('textbox', { name: 'Password' });
    }

    get otpInput(): Locator {
        return this.page.locator('#isiotp');
    }

    get loginButton(): Locator {
        return this.page.getByRole('button', { name: /Login/i });
    }

    get dashboardMenu(): Locator {
        return this.page.getByRole('link', { name: /Dashboard/i });
    }

    get filterWilayahDropdownDashboard(): Locator {
        return this.page.getByRole('combobox');
    }

    get filterWilayahSubwilDropdown(): Locator {
        return this.page.getByRole('combobox', { name: /Wilayah - Subwilayah/i });
    }

    get dropdownSearchInput(): Locator {
        return this.page.locator('.select2-search__field');
    }

    get apiArduinoMenu(): Locator {
        return this.page.getByRole('link', { name: /API key arduino/i });
    }

    get apiKeyNameInput(): Locator {
        return this.page.getByRole('textbox', { name: 'Nama' });
    }

    get apiKeyClientIdInput(): Locator {
        return this.page.locator('textarea[name="client_id"]');
    }

    get apiKeyClientSecretInput(): Locator {
        return this.page.locator('textarea[name="client_secret"]');
    }

    get simpanButton(): Locator {
        return this.page.getByRole('button', { name: /simpan/i });
    }

    get searchInput(): Locator {
        return this.page.getByRole('searchbox');
    }

    get succesAllert(): Locator {
        return this.page.getByRole('heading', { name: 'Success' });
    }

    get errorAllert(): Locator {
        return this.page.getByRole('heading', { name: 'Error' });
    }

    get confirmDeleteButton(): Locator {
        return this.page.getByRole('button', { name: 'Hapus' });
    }

    get cancelDeleteButton(): Locator {
        return this.page.getByRole('button', { name: 'Batal' });
    }

    get closeAllertIcon(): Locator {
        return this.page.locator('.brighttheme-icon-closer');
    }

    get userMenu(): Locator {
        return this.page.getByRole('link', { name: /Users/i });
    }

    get addButton(): Locator {
        return this.page.getByRole('button', { name: /Tambah/i });
    }

    get addUserUsernameInput(): Locator {
        return this.page.getByRole('textbox', { name: /Username/i });
    }

    get addUserPasswordInput(): Locator {
        return this.page.getByRole('textbox', { name: /Password/i });
    }

    get addUserNameInput(): Locator {
        return this.page.getByRole('textbox', { name: /Nama/i });
    }

    get addUserEmailInput(): Locator {
        return this.page.getByRole('textbox', { name: /Email/i });
    }

    get addUserRoleSelect(): Locator {
        return this.page.locator('#select2-datarole-container');
    }

    get mutasiSaldoMenu(): Locator {
        return this.page.getByRole('link', { name: 'Mutasi Saldo' });
    }

    get addSaldoInput(): Locator {
        return this.page.locator('#datajumlah');
    }

    get tambahButton(): Locator {
        return this.page.getByRole('button', {name: 'Tambah'});
    }

    get dataBiayaMenu(): Locator {
        return this.page.getByRole('link', { name: /Data Biaya/i });
    }

    get subWilayahDropDown(): Locator {
        return this.page.locator('#select2-datasub-container');
    }

    get pilihSubWilayahDropDown(): Locator {
        return this.page.locator('#select2-datasubwilayah-container');
    }

    get userDropDown(): Locator {
        return this.page.locator('#select2-datauser-container');
    }

    get namaInput(): Locator {
        return this.page.getByRole('textbox', { name: /Nama/i });
    }

    get keteranganInput(): Locator {
        return this.page.getByRole('textbox', { name: /Keterangan/i });
    }

    get jumlahInput(): Locator {
        return this.page.getByRole('textbox', { name: /Jumlah Nominal/i });
    }

    get filterInput(): Locator {
        return this.page.getByRole('searchbox', { name: /Filter/i });
    }

    get updateButton(): Locator {
        return this.page.getByRole('button', { name: /Update/i });
    }

    get resetButton(): Locator {
        return this.page.getByRole('link', { name: /Reset/i });
    }

    get kembaliButton(): Locator {
        return this.page.getByRole('link', { name: /Kembali/i });
    }

    get confirmUserDeleteButton(): Locator {
        return this.page.getByRole('button', { name: "Delete" });
    }

    get cancelUserDeleteButton(): Locator {
        return this.page.getByRole('button', { name: /Cancel/i });
    }

    get setRsbOwnerMenu(): Locator {
        return this.page.getByRole('link', { name: /Setting RSB per Owner/i });
    }

    get setRsbKetuaMenu(): Locator {
        return this.page.getByRole('link', { name: /Setting RSB per Ketua/i });
    }

    get simpanSettingButton(): Locator {
        return this.page.getByRole('button', { name: /Simpan Setting/i });
    }

    get masterMenu(): Locator {
        return this.page.getByRole('link', { name: /Master/i });
    }

    get daftarWilayahMenu(): Locator {
        return this.page.getByRole('link', { name: /Daftar Wilayah/i });
    }

    get namaWilayahInput(): Locator {
        return this.page.locator('#datanama');
    }

    get backdateCheckbox(): Locator {
        return this.page.getByRole('checkbox', { name: 'Boleh Backdate?' });
    }

    get daftarGudangMenu(): Locator {
        return this.page.getByRole('link', { name: /Daftar Gudang/i });
    }

    get daftarSubWilayahMenu(): Locator {
        return this.page.getByRole('link', { name: /Daftar Sub Wilayah/i });
    }

    get daftarGrupRsbMenu(): Locator {
        return this.page.getByRole('link', { name: /Daftar Grup RSB/i });
    }

    get daftarRsbMenu(): Locator {
        return this.page.getByRole('link', { name: /Daftar RSB/i });
    }

    get pilihWilayahDropDown(): Locator {
        return this.page.locator('#select2-datawilayah-container');
    }

    get namaGudangInput(): Locator {
        return this.page.getByRole('textbox', { name: /Gudang/i });
    }

    get namaSubWilayahInput(): Locator {
        return this.page.getByRole('textbox', { name: /Kaltim 1/i });
    }

    get pilihKetuaInput(): Locator {
        return this.page.getByRole('group', { name: 'Tambah Sub Wilayah' }).locator('input[type="search"]');
    }

    get changeKetuaInput(): Locator {
        return this.page.getByRole('group', { name: 'Ubah Sub Wilayah' }).locator('input[type="search"]');
    }

    get pilihSubWilayahDropdown(): Locator {
        return this.page.getByRole('combobox', { name: /Pilih Sub Wilayah/i });
    }

    get pilihSubWil2Dropdown(): Locator {
        return this.page.getByRole('combobox', { name: /Pilih Subwilayah/i });
    }

    get namaGrupInput(): Locator {
        return this.page.getByRole('textbox', { name: /Kaltim 1/i });
    }

    get pilihGudangDropdown(): Locator {
        return this.page.getByRole('combobox', { name: /Pilih GUDANG/i });
    }

    get pilihGrupDropdown(): Locator {
        return this.page.getByRole('combobox', { name: /Pilih Grup/i });
    }

    get pilihZonaWaktuDropdown(): Locator {
        return this.page.locator('span[aria-labelledby="select2-datazonawaktu-container"]');
    }

    get totalLantaiInput(): Locator {
        return this.page.locator('#datatotallantai');
    }

    get namaRsbInput(): Locator {
        return this.page.locator('#datanama');
    }

    get kodeRbiInput(): Locator {
        return this.page.locator('#datakoderbi');
    }

    get dataInputanMenu(): Locator {
        return this.page.getByRole('link', { name: /Data Inputan/i });
    }

    get inputPopulasiPetikMenu(): Locator {
        return this.page.getByRole('link', { name: /Input Populasi Petik/i });
    }

    get pilihRsbDropdown(): Locator {
        return this.page.getByRole('combobox', { name: /Pilih RSB/i });
    }

    get pilihRsbDropdown2(): Locator {
        return this.page.locator('#select2-datarsb-container');
    }

    get pilihRsbDropdown3(): Locator {
        return this.page.locator('#select2-datarsbfilter-container');
    }

    get pilihRsbGradingDropdown(): Locator {
        return this.page.locator('#select2-data_asal-container');
    }

    get inapInput(): Locator {
        return this.page.locator('input[name="inap"]');
    }

    get kadarAirInput(): Locator {
        return this.page.locator('input[name="kadar_air"]');
    }

    get kelembapanLuarInput(): Locator {
        return this.page.locator('input[name="kelembapan_luar"]');
    }

    get suhuLuarInput(): Locator {
        return this.page.locator('input[name="suhu_luar"]');
    }

    get populasiSa1Input(): Locator {
        return this.page.getByRole('group', { name: 'Lantai 1' }).locator('input[name="populasisa[]"]');
    }

    get populasiSp1Input(): Locator {
        return this.page.getByRole('group', { name: 'Lantai 1' }).locator('input[name="populasisp[]"]');
    }

    get petikSa1Input(): Locator {
        return this.page.locator('#datapetiksa1');
    }

    get petikSp1Input(): Locator {
        return this.page.locator('#datapetiksp1');
    }

    get petikBerat1Input(): Locator {
        return this.page.locator('#datapetikberat1');
    }

    get suhu1Input(): Locator {
        return this.page.locator('#datasuhu1');
    }

    get kelembapan1Input(): Locator {
        return this.page.locator('#datakelembapan1');
    }

    get populasiSa2Input(): Locator {
        return this.page.getByRole('group', { name: 'Lantai 2' }).locator('input[name="populasisa[]"]');
    }

    get populasiSp2Input(): Locator {
        return this.page.getByRole('group', { name: 'Lantai 2' }).locator('input[name="populasisp[]"]');
    }

    get petikSa2Input(): Locator {
        return this.page.locator('#datapetiksa2');
    }

    get petikSp2Input(): Locator {
        return this.page.locator('#datapetiksp2');
    }

    get petikBerat2Input(): Locator {
        return this.page.locator('#datapetikberat2');
    }

    get suhu2Input(): Locator {
        return this.page.locator('#datasuhu2');
    }

    get kelembapan2Input(): Locator {
        return this.page.locator('#datakelembapan2');
    }

    get tetasanInput(): Locator {
        return this.page.locator('#datatetasan');
    }

    get rampasanInput(): Locator {
        return this.page.locator('#datarampasan');
    }

    get dataPopulasiPetikMenu(): Locator {
        return this.page.getByRole('link', { name: /Data Populasi Petik/i });
    }

    get allBijiInput(): Locator {
        return this.page.locator('.inputbiji');
    }

    get laporanMenu(): Locator {
        return this.page.getByRole('link', { name: /Laporan/i });
    }

    get rekapRsbMenu(): Locator {
        return this.page.getByRole('link', { name: /Rekap RSB/i });
    }

    get rekapSurveyRsbMenu(): Locator {
        return this.page.getByRole('link', { name: 'Rekap Survey RSB /Tahun' });
    }

    get rekapSurveyRsbInapTotal(): Locator {
        return this.page.locator('tbody').last().locator('td').nth(2);
    }

    get rekapOmzetMenu(): Locator {
        return this.page.getByRole('link', { name: /Rekap Omzet/i });
    }

    get rekapSurveySubwilMenu(): Locator {
        return this.page.getByRole('link', { name: /Rekap Survey Subwilayah/i });
    }

    get rekapSurveyAuditorTahun(): Locator {
        return this.page.getByRole('link', { name: 'Rekap Auditor /Tahun' });
    }

    get closeButton(): Locator {
        return this.page.locator('.close').first();
    }

    get dataIzinMasukMenu(): Locator {
        return this.page.getByRole('link', { name: /Data Izin Masuk/i });
    }

    get rsbMenu(): Locator {
        return this.page.getByRole('link', { name: 'RSB', exact: true });
    }

    get gudangMenu(): Locator {
        return this.page.getByRole('link', { name: 'Gudang', exact: true });
    }

    get pilihAlasanDropdown(): Locator {
        return this.page.getByRole('combobox', { name: /Pilih Alasan/i });
    }

    get tipeDropdown(): Locator {
        return this.page.locator('#select2-datatipe-container');
    }

    get tanggalInput(): Locator {
        return this.page.getByRole('textbox', { name: /Tanggal/i });
    }

    get keteranganTambahIzinInput(): Locator {
        return this.page.locator('#datanama');
    }

    get namaTambahIzinInput(): Locator {
        return this.page.locator('#datanama1');
    }

    get filterWilayahDropdown() {
        return this.page.getByRole('combobox', { name: /Wilayah/i });
    }

    get filterStatusDropdown() {
        return this.page.getByRole('combobox', { name: /Pilih Status/i });
    }

    get rowData() {
        return this.page.locator('tbody').getByRole('row');
    }

    get selectStatusDropdown() {
        return this.page.locator('#select2-dataizinstatus-container');
    }

    get prosesButton() {
        return this.page.getByRole('button', { name: /Proses/i });
    }

    get riwayatStatusFilterInput() {
        return this.page.locator('#tabel-log').getByRole('searchbox', { name: /Filter/i });
    }

    get auditorMenu() {
        return this.page.getByRole('link', { name: /Auditor/i });
    }

    get inputSurveyMenu() {
        return this.page.getByRole('link', { name: /Input Survey/i });
    }

    get dataSurveyMenu() {
        return this.page.getByRole('link', { name: /Data Survey/i });
    }

    get settingSuhuMenu() {
        return this.page.getByRole('link', { name: 'Setting Suhu Normal /LantaiRSB' });
    }

    get suhuInput() {
        return this.page.locator('input[name^="suhu["]');
    }

    get kelembapanInput() {
        return this.page.locator('input[name^="kelembapan["]');
    }

    get inputSuhuEdit() {
        return this.page.locator('input[name=suhu]');
    }

    get inputKelembapanEdit() {
        return this.page.locator('input[name=kelembapan]');
    }

    get daftarAlasanIzinMenu() {
        return this.page.getByRole('link', { name: 'Daftar Alasan Izin Masuk' });
    }

    get namaAlasanInput() {
        return this.page.locator('#dataalasan');
    }

    get prosesDataAdminButton() {
        return this.page.getByRole('button', { name: 'Proses Data Admin' });
    }

    get dataSamplingMenu() {
        return this.page.getByRole('link', { name: 'Data Sampling' });
    }

    get filterRsbDataSamplingDropDown() {
        return this.page.locator('span[id="select2-datarsb-container"]');
    }

    get tanggalInputAwal() {
        return this.page.locator('#datatanggalawal');
    }

    get tanggalInputAkhir() {
        return this.page.locator('#datatanggalakhir');
    }

    get gantiPasswordMenu() {
        return this.page.getByRole('link', { name: /Ganti Password/i });
    }

    get passwordLamaInput() {
        return this.page.locator('#old_pass');
    }

    get passwordBaruInput() {
        return this.page.locator('#new_pass');
    }

    get konfirmasiPasswordInput() {
        return this.page.locator('#con_pass');
    }

    get submitButton() {
        return this.page.getByRole('button', { name: /Submit/i });
    }

    get logoutButton() {
        return this.page.getByRole('link', { name: 'Logout' }).first();
    }

    get dataGradingDropDownMenu() {
        return this.page.getByRole('link', { name: 'Data Grading' }).first();
    }

    get inputGradingMenu() {
        return this.page.getByRole('link', { name: 'Input Grading' });
    }

    get noKartuInput() {
        return this.page.getByRole('textbox', { name: 'No Kartu' });
    }

    get cekApiButton() {
        return this.page.getByRole('button', { name: 'Cek API' });
    }

    get tanggalGradeInput() {
        return this.page.locator('#data_tanggal_grade');
    }

    get tanggalTimbangInput() {
        return this.page.locator('#data_tanggal_timbang');
    }

    get dataGradingMenu() {
        return this.page.locator('a[href$="/gradings"]').filter({ hasText: 'Data Grading' });
    }

    get masterGradeV2Menu() {
        return this.page.getByRole('link', { name: 'Master Grade Ver 2.0' });
    }

    get namaGradeInput() {
        return this.page.getByRole('textbox', { name: 'Nama grade...' });
    }

    get groupGradeInput() {
        return this.page.getByRole('textbox', { name: 'Grup grade...' });
    }

    get bentukInput() {
        return this.page.getByRole('textbox', { name: 'Bentuk...' });
    }

    get warnaInput() {
        return this.page.getByRole('textbox', { name: 'Warna...' });
    }

    get buluInput() {
        return this.page.getByRole('textbox', { name: 'Bulu...' });
    }

    get hargaBeliInput() {
        return this.page.locator('#harga_beli');
    }

    get hargaJualInput() {
        return this.page.locator('#harga_jual');
    }

    get filterGrup() {
        return this.page.locator('span[title="Semua Grup"]');
    }

    get masterGradeMenu() {
        return this.page.getByRole('link', { name: 'Master Grade', exact: true });
    }

    get updateDataButton() {
        return this.page.getByRole('button', { name: /Update Data/i });
    }

    get settingTargetRsbMenu() {
        return this.page.getByRole('link', { name: /Setting Target RSB/i });
    }

    get filterWilayahTargetRsbInput() {
        return this.page.locator('#select2-wilayahSelect-container');
    }

    get filterSubwilayahTargetRsbInput() {
        return this.page.locator('#select2-subwilayahSelect-container');
    }

    get filterButton() {
        return this.page.getByRole('button', { name: /Filter/i });
    }

    get simpanSemuaButton() {
        return this.page.getByRole('button', { name: /Simpan Semua/i });
    }

    get logLoginLogoutmenu() {
        return this.page.getByRole('link', {name: 'Log Login & Logout'});
    }
    
    get statistikMenu() {
        return this.page.getByRole('link', {name: 'Statistik'});
    }

    get statistikSuhuKelembapanMenu() {
        return this.page.getByRole('link', {name: 'Statistik Suhu dan Kelembapan'});
    }

    get pilihPeriode() {
        return this.page.getByRole('combobox', {name: 'Tahunan'});
    }
    
    get pilihData() {
        return this.page.getByRole('combobox', {name: 'Suhu'});
    }

    get statistikPopPetikMenu() {
        return this.page.getByRole('link', {name: 'Statistik Populasi Petik'});
    }
    
    get submitFilterButton() {
        return this.page.getByRole('button', {name: /Submit Filter/i });
    }

    get statistikBiayaMenu() {
        return this.page.getByRole('link', {name: /Statistik Biaya/i });
    }

    get statistikGrafikPopulasiMenu() {
        return this.page.getByRole('link', {name: /Statistik Grafik Populasi/i });
    }

    get appVersionMenu() {
        return this.page.getByRole('link', {name: /App Version/i });
    }

    get pilihAplikasiDropdown() {
        return this.page.locator('#select2-dataaplikasi-container');
    }

    get versiInput() {
        return this.page.locator('#dataversi');
    }

    get urlInput() {
        return this.page.locator('#dataurl');
    }

    get deviceRsbMenu() {
        return this.page.getByRole('link', {name: 'Device RSB'});
    }

    get editDeviceIdInput() {
        return this.page.getByRole('textbox', {name: 'Device ID'});
    }

    get editDeviceCctvInput() {
        return this.page.getByRole('textbox', {name: 'Device CCTV'});
    }

    get editDeviceSuhuKelembapanInput() {
        return this.page.getByRole('textbox', {name: 'Device Suhu Kelembapan'});
    }

    get batalButton() {
        return this.page.getByRole('button', {name: 'Batal'});
    }











    // Dynamic Locators
    rsbNameDashboard(namaRSB: string): Locator {
        return this.page.getByRole('heading', { name: new RegExp(namaRSB, 'i') }).first();
    }

    apiNameSearchResult(namaApi: string, exactMatch: boolean = false): Locator {
        return this.page.getByRole('gridcell', { name: namaApi, exact: exactMatch });
    }

    deleteApiKeyArduinoButton(namaAPI: string): Locator {
        return this.page.locator('tr').filter({ has: this.page.getByRole('gridcell', { name: namaAPI, exact: true }) }).locator('button.delbutton');
    }

    editApiKeyArduinoButton(namaAPI: string): Locator {
        return this.page.locator('tr').filter({ has: this.page.getByRole('gridcell', { name: namaAPI, exact: true }) }).locator('button.editbutton');
    }

    editButton(keyword: string): Locator {
        return this.page.locator('tr').filter({ has: this.page.getByRole('gridcell', { name: keyword, exact: true }) }).locator('a.editbutton');
    }

    editRsbButton(rsb: string): Locator {
        return this.page.locator('tr').filter({ has : this.page.getByRole('gridcell', { name: rsb, exact: true }) }).locator('a[data-original-title="Edit Rsb"]');
    }

    dataAdminButton(rsb: string) {
        return this.page.locator('tr').filter({ has: this.page.getByRole('gridcell', { name: rsb, exact: true }) }).locator('i[title="Proses Data Admin"]');
    }

    detailDataInputanButton(rsb: string) {
        return this.page.locator('tr').filter({ has: this.page.getByRole('gridcell', { name: rsb, exact: true }) }).locator('.detailbutton');
    }

    targetPetikPopInput(rsb: string): Locator {
        return this.page.locator('tr').filter({ has: this.page.getByRole('cell', { name: rsb, exact: true }) }).locator('input[name="target_petik_pop"]');
    }

    populasiSebenarnyaInput(rsb: string): Locator {
        return this.page.locator('tr').filter({ has: this.page.getByRole('cell', { name: rsb, exact: true }) }).locator('input[name="populasi_sebenarnya"]');
    }

    userSearchResult(userName: string): Locator {
        return this.page.getByRole('gridcell', { name: userName, exact: true});
    }

    addUserRoleVerify(userName: string, role: string): Locator {
        return this.page.locator('tr', { hasText: userName }).getByRole('gridcell', { name: role, exact: true });
    }

    riwayatSaldoUserButton(userName: string) {
        return this.page.locator('tr').filter({has: this.page.getByRole('gridcell', {name: userName, exact: true}) }).getByTitle('Riwayat Saldo');
    }

    editUserButton(userName: string) {
        return this.page.locator('tr', { hasText: userName }).locator('button:has([title="Edit"])');
    }

    editSettingSuhuButton(userName: string) {
        return this.page.locator('tr', { hasText: userName }).locator('button:has([data-original-title="Edit Setting Suhu"])');
    }

    deleteUserButton(userName: string) {
        return this.page.locator('tr', { hasText: userName }).locator('button:has([title="Delete"])');
    }

    detailDataButton(keyword: string) {
        return this.page.locator('tr', { hasText: keyword }).locator('.detailbutton');
    }

    checkAllWilayah(wilayah: string) {
        return this.page.locator('.card')
            .filter({ hasText: wilayah })
            .getByRole('checkbox', { name: 'Check All Wilayah' })
            .first();
    }

    checkAllSubWil(subWil: string) {
        return this.page.locator('.d-flex')
            .filter({ hasText: subWil })
            .getByRole('checkbox', { name: 'Check All Sub' });
    }

    selectDropDownItem(name: string, exactMatch: boolean = false) {
        return this.page.getByRole('treeitem', { name: name, exact: exactMatch });
    }

    prosesSamplingButton(rsb: string) {
        return this.page.locator('tr', { hasText: rsb }).locator('button:has([title="Proses Sampling"])');
    }

    suhuMonitoringText(namaLantai: string): Locator {
        return this.page.locator(`h6:text-is("${namaLantai}") + div.media div.media-body p`).nth(1);
    }

    kelembapanMonitoringText(namaLantai: string): Locator {
        return this.page.locator(`h6:text-is("${namaLantai}") + div.media div.media-body p`).nth(2);
    }

    rekapRsbWilayah(wilayah: string): Locator {
        return this.page.locator('tbody tr').filter({ hasText: wilayah });
    }

    rekapRsbSubwil(subwil: string): Locator {
        return this.page.locator('tbody tr').filter({ hasText: subwil });
    }

    rekapRsbJumlah(wilayah: string): Locator {
        return this.page.locator('tbody tr').filter({ hasText: wilayah }).locator('td').nth(3);
    }

    rekapSurveyRsbInap(index: number): Locator {
        return this.page.locator('tbody').nth(0).locator('td').nth(index);
    }

    rekapOmzetGram(rsb: string): Locator {
        return this.page.locator('tbody tr').filter({ hasText: rsb }).locator('td').nth(13);
    }

    rekapOmzetBulanGram(rsb: string): Locator {
        const bulanSekarang = new Date().getMonth();
        const targetKolom = bulanSekarang + 1;
        return this.page.locator('tbody tr').filter({ hasText: rsb }).locator('td').nth(targetKolom);
    }

    gantiStatusButton(nama: string) {
        return this.page.locator('tr', { hasText: nama }).locator('button[data-original-title="Ganti Status"]');
    }

    riwayatStatusButton(nama: string) {
        return this.page.locator('tr', { hasText: nama }).locator('button[data-original-title="Riwayat Status"]');
    }

    backdateStatus(wilayah: string, status: string) {
        return this.page.locator('tr', { hasText: wilayah }).getByRole('gridcell', { name: status });
    }

    kolomDataInput(lantai: number, kolom: number) {
        return this.page
            .locator('.modal-content table tbody')
            .last()
            .locator('tr')
            .nth(lantai)
            .locator('td')
            .nth(kolom);
    }

    editPopulasiPetikButton(namaData: string): Locator {
        return this.page.locator('tbody tr')
            .filter({ hasText: namaData })
            .locator('a[href*="/updatepopulasipetik/"]')
            .first();
    }

    prosesSamplingAdminButton(rsb: string) {
        return this.page.locator('tr', { hasText: rsb }).locator('button:has([title="Sampling Admin"])');
    }

    rekapSurveySubwilKolom(rsb: string, index: number): Locator {
        return this.page.locator('tbody tr').filter({ hasText: rsb }).locator('td').nth(index);
    }

    dataPopulasiPetikTable(): Locator {
        return this.page.locator('#DataTables_Table_0');
    }

    dataPopulasiPetikRows(): Locator {
        return this.dataPopulasiPetikTable().locator('tbody tr');
    }

    dataPopulasiPetikNextPageButton(): Locator {
        return this.page.locator('#DataTables_Table_0_wrapper .dataTables_paginate a.paginate_button.next').first();
    }

    rekapSurveySubwilRow(rsb: string): Locator {
        return this.page.locator('tbody tr').filter({ hasText: rsb }).first();
    }

    rekapAuditorTahunTable(): Locator {
        return this.page.locator('table').filter({ hasText: 'Penginput' }).first();
    }

    rekapAuditorTahunRows(): Locator {
        return this.rekapAuditorTahunTable().locator('tbody tr');
    }

    rekapAuditorTahunLastRow(): Locator {
        return this.rekapAuditorTahunRows().last();
    }

    rekapAuditorTahunCell(row: Locator, index: number): Locator {
        return row.locator('td').nth(index);
    }

    profileMenu(user: string) {
        return this.page.getByRole('link', { name: user });
    }

    editDeviceRsbButton(rsb: string): Locator {
        return this.page.locator('tr').filter({ has: this.page.getByRole('gridcell', { name: rsb, exact: true }) }).locator('button[title="Edit Device ID"]');
    }

    infoDeviceRsbButton(rsb: string): Locator {
        return this.page.locator('tr').filter({ has: this.page.getByRole('gridcell', { name: rsb, exact: true }) }).locator('button[title="Info Device ID"]');
    }















    constructor(page: Page) {
        this.page = page;
    }

    // Actions

    async getColumnIndexByName(columnName: string): Promise<number> {
        const headers = this.page.locator('thead th');
        const count = await headers.count();

        for (let i = 0; i < count; i++) {
            const text = await headers.nth(i).textContent();
            if (text && text.trim() === columnName) {
                return i;
            }
        }
        throw new Error(`Kolom dengan nama "${columnName}" tidak ditemukan di tabel!`);
    }

    async getColumnIndexByName2(columnName: string): Promise<number> {
        const headers = this.page.locator('#thcek').locator('th');
        const count = await headers.count();

        for (let i = 0; i < count; i++) {
            const text = await headers.nth(i).textContent();
            if (text && text.trim() === columnName) {
                return i;
            }
        }
        throw new Error(`Kolom dengan nama "${columnName}" tidak ditemukan di tabel!`);
    }

    private normalizeAlphaNum(text: string | null | undefined): string {
        return (text ?? '').toLowerCase().replace(/[^a-z0-9]/g, '');
    }

    private parseNominalCurrency(raw: string | null | undefined): number {
        const text = (raw ?? '').trim();
        if (!text) {
            return 0;
        }

        const negative = text.includes('-') ? -1 : 1;
        const normalized = text.replace(/[^\d.,-]/g, '').replace(/-/g, '');
        if (!normalized) {
            return 0;
        }

        const lastComma = normalized.lastIndexOf(',');
        const lastDot = normalized.lastIndexOf('.');
        const decimalIndex = Math.max(lastComma, lastDot);

        if (decimalIndex > -1) {
            const decimalDigits = normalized.slice(decimalIndex + 1).replace(/[^\d]/g, '');
            if (decimalDigits.length > 0 && decimalDigits.length <= 2) {
                const intPart = normalized.slice(0, decimalIndex).replace(/[^\d]/g, '');
                const merged = `${intPart || '0'}.${decimalDigits}`;
                const parsed = Number(merged);
                if (Number.isFinite(parsed)) {
                    return Math.round(parsed * negative);
                }
            }
        }

        const digitsOnly = normalized.replace(/[^\d]/g, '');
        return Number(digitsOnly || '0') * negative;
    }

    private parseDateMonthYear(raw: string | null | undefined): { month: number, year: number } | null {
        const text = (raw ?? '').trim();
        if (!text) {
            return null;
        }

        const ymdMatch = text.match(/(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
        if (ymdMatch) {
            return { month: Number(ymdMatch[2]), year: Number(ymdMatch[1]) };
        }

        const dmyMatch = text.match(/(\d{1,2})[-/](\d{1,2})[-/](\d{2,4})/);
        if (dmyMatch) {
            const rawYear = Number(dmyMatch[3]);
            const year = rawYear < 100 ? 2000 + rawYear : rawYear;
            return { month: Number(dmyMatch[2]), year };
        }

        const monthNameMatch = text.match(/(\d{1,2})\s+([a-zA-Z]+)\s+(\d{4})/);
        if (!monthNameMatch) {
            return null;
        }

        const monthMap: Record<string, number> = {
            jan: 1,
            january: 1,
            januari: 1,
            feb: 2,
            february: 2,
            februari: 2,
            mar: 3,
            march: 3,
            maret: 3,
            apr: 4,
            april: 4,
            may: 5,
            mei: 5,
            jun: 6,
            june: 6,
            juni: 6,
            jul: 7,
            july: 7,
            juli: 7,
            aug: 8,
            august: 8,
            ags: 8,
            agu: 8,
            agustus: 8,
            sep: 9,
            sept: 9,
            september: 9,
            oct: 10,
            october: 10,
            okt: 10,
            oktober: 10,
            nov: 11,
            november: 11,
            dec: 12,
            december: 12,
            des: 12,
            desember: 12
        };
        const monthLabel = monthNameMatch[2].toLowerCase();
        const month = monthMap[monthLabel];
        if (!month) {
            return null;
        }

        return { month, year: Number(monthNameMatch[3]) };
    }

    private async findHeaderIndexByCandidates(table: Locator, candidates: string[]): Promise<number> {
        const headers = table.locator('thead th');
        const headerCount = await headers.count();

        for (let i = 0; i < headerCount; i++) {
            const headerText = this.normalizeAlphaNum(await headers.nth(i).textContent());
            if (candidates.some((candidate) => headerText.includes(candidate))) {
                return i;
            }
        }

        return -1;
    }

    private async gotoFirstDataTablePage(wrapperSelector: string): Promise<void> {
        const prevButton = this.page
            .locator(`${wrapperSelector} .dataTables_paginate a.paginate_button.previous`)
            .first();

        while (true) {
            const visible = await prevButton.isVisible().catch(() => false);
            if (!visible) {
                break;
            }

            const className = (await prevButton.getAttribute('class')) ?? '';
            if (className.includes('disabled')) {
                break;
            }

            await prevButton.click();
            await this.page.waitForTimeout(300);
        }
    }

    private async gotoNextDataTablePage(wrapperSelector: string): Promise<boolean> {
        const currentPageButton = this.page
            .locator(`${wrapperSelector} .dataTables_paginate span a.paginate_button.current`)
            .first();
        const currentPageBefore = ((await currentPageButton.textContent()) ?? '').trim();

        const nextButton = this.page
            .locator(`${wrapperSelector} .dataTables_paginate a.paginate_button.next`)
            .last();

        const visible = await nextButton.isVisible().catch(() => false);
        if (!visible) {
            return false;
        }

        const className = (await nextButton.getAttribute('class')) ?? '';
        if (className.includes('disabled')) {
            return false;
        }

        await nextButton.click();
        await expect.poll(async () => {
            const currentAfter = ((await currentPageButton.textContent()) ?? '').trim();
            return currentAfter;
        }, { timeout: 10000 }).not.toBe(currentPageBefore);

        return true;
    }

    async goto() {
        await this.page.goto(process.env.URL!);
        await this.page.waitForLoadState('networkidle');
    }

    async login(username: string, password: string, otp: string) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.passwordInput.press('Enter');
        await this.page.waitForLoadState('domcontentloaded');
        await this.otpInput.fill(otp);
        await this.loginButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async loginFailed(username: string, password: string) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.passwordInput.press('Enter');
        await this.page.waitForLoadState('domcontentloaded');
    }

    async filterWilayahDashboard(namaWilayah: string, namaRsb: string) {
        await this.dashboardMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.filterWilayahDropdownDashboard.click();
        await this.dropdownSearchInput.fill(namaWilayah);
        await this.dropdownSearchInput.press('Enter');
        await this.page.waitForLoadState('networkidle');
        await this.rsbNameDashboard(namaRsb).click();
    }

    async filterWilayahDashboardSalah(namaWilayah: string) {
        await this.filterWilayahDropdownDashboard.click();
        await this.dropdownSearchInput.fill(namaWilayah);
        await this.dropdownSearchInput.press('Enter');
    }

    async addApiKeyArduino(keyName: string, clientId: string, clientSecret: string) {
        await this.apiArduinoMenu.click();
        await this.apiKeyNameInput.fill(keyName);
        await this.apiKeyClientIdInput.fill(clientId);
        await this.apiKeyClientSecretInput.fill(clientSecret);
        await this.simpanButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async addApiKeyFailed(name: string, clientId: string, clientSecret: string, dataToEmpty: string) {
        await this.apiArduinoMenu.click();
        await this.apiKeyNameInput.fill(name);
        if (dataToEmpty !== 'Client ID') {
            await this.apiKeyClientIdInput.fill(clientId);
        }
        if (dataToEmpty !== 'Client Secret') {
            await this.apiKeyClientSecretInput.fill(clientSecret);
        }
        await this.simpanButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async deleteApiKeyArduino(keyName: string) {
        await this.apiArduinoMenu.click();
        await this.searchInput.fill(keyName);
        await this.deleteApiKeyArduinoButton(keyName).first().click();
    }

    async editApiKeyArduino(keyName: string, newKeyName: string, clientId: string, clientSecret: string) {
        await this.editApiKeyArduinoButton(keyName).first().click();
        await this.apiKeyNameInput.fill(newKeyName);
        await this.apiKeyClientIdInput.fill(clientId);
        await this.apiKeyClientSecretInput.fill(clientSecret);
        await this.updateButton.click();
    }

    async editApiKey(keyname: string, dataToUpdate: {
        apiName?: string,
        clientId?: string,
        emptyClienId?: boolean,
        clientSecret?: string,
        emptyClientSecret?: boolean,
        cancelEdit?: boolean
    }) {
        await this.editApiKeyArduinoButton(keyname).first().click();

        if (dataToUpdate.apiName) {
            await this.apiKeyNameInput.fill(dataToUpdate.apiName);
        }
        if (dataToUpdate.clientId) {
            await this.apiKeyClientIdInput.fill(dataToUpdate.clientId);
        }
        if (dataToUpdate.emptyClienId) {
            await this.apiKeyClientIdInput.press('Control+A');
            await this.apiKeyClientIdInput.press('Backspace');
        }
        if (dataToUpdate.clientSecret) {
            await this.apiKeyClientSecretInput.fill(dataToUpdate.clientSecret);
        }
        if (dataToUpdate.emptyClientSecret) {
            await this.apiKeyClientSecretInput.press('Control+A');
            await this.apiKeyClientSecretInput.press('Backspace');
        }
        if (dataToUpdate.cancelEdit) {
            await this.resetButton.click();
        } else {
            await this.updateButton.click();
        }
        await this.page.waitForLoadState('networkidle');
    }

    async editApiFailed(name: string, clientId: string, clientSecret: string, dataToEmpty: string) {
        await this.editApiKeyArduinoButton(name).first().click();
        if (dataToEmpty == 'Client ID') {
            await this.apiKeyClientIdInput.fill('')
        } else {
            await this.apiKeyClientIdInput.fill(clientId);
        }
        if (dataToEmpty == 'Client Secret') {
            await this.apiKeyClientSecretInput.fill('')
        } else {
            await this.apiKeyClientSecretInput.fill(clientSecret)
        }
        await this.updateButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async searchApiKey(apiName: string) {
        await this.apiArduinoMenu.first().click();
        await this.page.waitForLoadState('networkidle');
        await this.searchInput.fill(apiName);
        await this.searchInput.press('Enter');
    }

    async searchUser(userName: string) {
        await this.userMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.searchInput.fill(userName);
        await this.searchInput.press('Enter');
    }

    async addUser(username: string, password: string, name: string, email: string, roleToSelect: {
        superAdmin?: boolean,
        adminHq?: boolean,
        ketuaLapangan?: boolean,
        auditor?: boolean,
        engineer?: boolean
    }) {
        await this.userMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.addButton.click();
        await this.page.waitForLoadState('networkidle');
        await this.addUserUsernameInput.fill(username);
        await this.addUserPasswordInput.fill(password);
        await this.addUserNameInput.fill(name);
        await this.addUserEmailInput.fill(email);
        await this.addUserRoleSelect.click();

        if (roleToSelect.superAdmin) {
            await this.page.getByRole('treeitem', { name: 'Super Admin' }).click();
        }
        if (roleToSelect.adminHq) {
            await this.page.getByRole('treeitem', { name: 'Admin Hq' }).click();
        }
        if (roleToSelect.ketuaLapangan) {
            await this.page.getByRole('treeitem', { name: 'Ketua Lapangan' }).click();
        }
        if (roleToSelect.auditor) {
            await this.page.getByRole('treeitem', { name: 'Auditor' }).click();
        }
        if (roleToSelect.engineer) {
            await this.page.getByRole('treeitem', { name: 'Engineer' }).click();
        }


        await this.simpanButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async addUserFailed(username: string, password: string, nama: string, email: string, role: string, dataToEmpty: string) {
        await this.userMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.addButton.click();
        await this.page.waitForLoadState('networkidle');

        if (dataToEmpty == 'Username') {
            await this.addUserUsernameInput.fill('');
        } else {
            await this.addUserUsernameInput.fill(username);
        }
        if (dataToEmpty == 'Password') {
            await this.addUserPasswordInput.fill('');
        } else {
            await this.addUserPasswordInput.fill(password);
        }
        if (dataToEmpty == 'Nama') {
            await this.addUserNameInput.fill('');
        } else {
            await this.addUserNameInput.fill(nama);
        }
        if (dataToEmpty == 'Email') {
            await this.addUserEmailInput.fill('');
        } else {
            await this.addUserEmailInput.fill(email);
        }
        await this.addUserRoleSelect.click();
        await this.page.getByRole('treeitem', { name: role }).click();
        await this.simpanButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async riwayatSaldo(userName: string) {
        await this.userMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.searchUser(userName);
        await this.riwayatSaldoUserButton(userName).click();
    }

    async filterUserMutasiSaldo(userName: string) {
        await this.mutasiSaldoMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.userDropDown.click();
        await this.dropdownSearchInput.fill(userName);
        await this.dropdownSearchInput.press('Enter');
        await this.page.waitForLoadState('networkidle');
    }

    async addMutasiSaldo(userName: string, saldo: string) {
        await this.filterUserMutasiSaldo(userName);
        await this.addButton.click();
        await this.addSaldoInput.fill(saldo);
        await this.addSaldoInput.press('Space');
        await this.addSaldoInput.press('Enter');
        console.log(`tambah mutasi saldo= ${saldo}`);
        await this.page.waitForLoadState('networkidle');
        await expect(this.addSaldoInput).toBeHidden({timeout: 10000});
    }

    async deleteMutasiSaldo(saldo: string) {
        await this.deleteApiKeyArduinoButton(saldo).click();
        await this.confirmUserDeleteButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async deleteMutasiSaldoCancel(saldo: string) {
        await this.deleteApiKeyArduinoButton(saldo).click();
        await this.cancelUserDeleteButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async searchMutasiSaldo(saldo: string) {
        await this.filterInput.fill(saldo);
        await this.filterInput.press('Enter');
    }

    async addDataBiaya(subWil: string, user: string, nama: string, keterangan: string, jumlah: string) {
        await this.dataBiayaMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.subWilayahDropDown.click();
        await this.page.getByRole('treeitem', { name: subWil, exact: true }).click();
        await this.userDropDown.click();
        await this.page.getByRole('treeitem', { name: user, exact: true }).click();
        await this.namaInput.fill(nama);
        await this.keteranganInput.fill(keterangan);
        await this.jumlahInput.fill(jumlah);
        await this.jumlahInput.press('Space');
        await this.simpanButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async addDataBiayaFailed(subWil: string, user: string, nama: string, keterangan: string, jumlah: string, dataToEmpty: {
        subWil?: boolean,
        user?: boolean
    }) {
        await this.dataBiayaMenu.click();
        await this.page.waitForLoadState('networkidle');
        if (dataToEmpty.subWil) {
            await this.userDropDown.click();
            await this.page.getByRole('treeitem', { name: user, exact: true }).click();
            await this.namaInput.fill(nama);
            await this.keteranganInput.fill(keterangan);
            await this.jumlahInput.fill(jumlah);
            await this.jumlahInput.press('Space');
            await this.simpanButton.click();
        }
        if (dataToEmpty.user) {
            await this.subWilayahDropDown.click();
            await this.page.getByRole('treeitem', { name: subWil }).click();
            await this.namaInput.fill(nama);
            await this.keteranganInput.fill(keterangan);
            await this.jumlahInput.fill(jumlah);
            await this.jumlahInput.press('Space');
            await this.simpanButton.click();
        }
        await this.page.waitForLoadState('networkidle');
    }

    async searchDataBiaya(namaBiaya: string) {
        await this.filterInput.fill(namaBiaya);
        await this.filterInput.press('Enter');
    }

    async editDataBiaya(namaBiaya: string, dataToUpdate: {
        subWilayah?: string,
        user?: string,
        namaBiaya?: string,
        keterangan?: string,
        jumlah?: string,
        cancelEdit?: boolean
    }) {
        await this.editApiKeyArduinoButton(namaBiaya).first().click();
        await this.page.waitForLoadState('networkidle');
        if (dataToUpdate.subWilayah) {
            this.subWilayahDropDown.click();
            await this.page.getByRole('treeitem', { name: dataToUpdate.subWilayah, exact: true }).click();
        }
        if (dataToUpdate.user) {
            await this.userDropDown.click();
            await this.page.getByRole('treeitem', { name: dataToUpdate.user, exact: true }).click();
        }
        if (dataToUpdate.namaBiaya) {
            await this.namaInput.fill(dataToUpdate.namaBiaya);
        }
        if (dataToUpdate.keterangan) {
            await this.keteranganInput.fill(dataToUpdate.keterangan)
        }
        if (dataToUpdate.jumlah) {
            await this.jumlahInput.fill(dataToUpdate.jumlah)
            await this.jumlahInput.press('Space');
        }
        if (dataToUpdate.cancelEdit) {
            await this.resetButton.click();
        } else {
            await this.updateButton.click();
        }

        await this.page.waitForLoadState('networkidle');
    }


    async deleteDataBiaya(namaBiaya: string) {
        await this.deleteApiKeyArduinoButton(namaBiaya).click();
        await this.confirmDeleteButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async cancelDeleteDataBiaya(namaBiaya: string) {
        await this.deleteApiKeyArduinoButton(namaBiaya).click();
        await this.cancelDeleteButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async searchRiwayatSaldo(namaBiaya: string) {
        await this.filterInput.fill(namaBiaya);
        await this.filterInput.press('Enter');
    }

    async editUser(userName: string, dataToUpdate: {
        username?: string,
        password?: string,
        nama?: string,
        email?: string,
        role?: string,
        cancelEdit?: boolean
    }) {
        await this.editUserButton(userName).click();
        if (dataToUpdate.username) {
            await this.addUserUsernameInput.fill(dataToUpdate.username);
        }
        if (dataToUpdate.password) {
            await this.addUserPasswordInput.fill(dataToUpdate.password);
        }
        if (dataToUpdate.nama) {
            await this.addUserNameInput.fill(dataToUpdate.nama);
        }
        if (dataToUpdate.email) {
            await this.addUserEmailInput.fill(dataToUpdate.email);
        }
        if (dataToUpdate.role) {
            await this.addUserRoleSelect.click();
            if (dataToUpdate.role == 'Super Admin') {
                await this.page.getByRole('treeitem', { name: 'Super Admin' }).click();
            }
            if (dataToUpdate.role == 'Admin HQ') {
                await this.page.getByRole('treeitem', { name: 'Admin HQ' }).click();
            }
            if (dataToUpdate.role == 'Ketua Lapangan') {
                await this.page.getByRole('treeitem', { name: 'Ketua Lapangan' }).click();
            }
            if (dataToUpdate.role == 'Auditor') {
                await this.page.getByRole('treeitem', { name: 'Auditor' }).click();
            }
            if (dataToUpdate.role == 'Engineer') {
                await this.page.getByRole('treeitem', { name: 'Engineer' }).click();
            }
        }
        if (dataToUpdate.cancelEdit) {
            await this.kembaliButton.click();
        } else {
            await this.updateButton.click();
        }
    }

    async editUser2(username: string, dataToUpdate: string, newData: string, role?: string) {
        await this.editUserButton(username).click();
        await this.page.waitForLoadState('networkidle');
        if (dataToUpdate == 'username') {
            await this.addUserUsernameInput.fill(newData);
        }
        if (dataToUpdate == 'password') {
            await this.addUserPasswordInput.fill(newData);
        }
        if (dataToUpdate == 'nama') {
            await this.addUserNameInput.fill(newData);
        }
        if (dataToUpdate == 'email') {
            await this.addUserEmailInput.fill(newData);
        }
        if (dataToUpdate == 'role') {
            if (role == 'Super Admin') {
                await this.page.getByRole('treeitem', { name: 'Super Admin' }).click();
            }
            if (role == 'Admin HQ') {
                await this.page.getByRole('treeitem', { name: 'Admin HQ' }).click();
            }
            if (role == 'Ketua Lapangan') {
                await this.page.getByRole('treeitem', { name: 'Ketua Lapangan' }).click();
            }
            if (role == 'Auditor') {
                await this.page.getByRole('treeitem', { name: 'Auditor' }).click();
            }
            if (role == 'Engineer') {
                await this.page.getByRole('treeitem', { name: 'Engineer' }).click();
            }
            if (role == 'Gudang') {
                await this.page.getByRole('treeitem', { name: 'Gudang' }).click();
            }
        }
        await this.updateButton.click();
    }

    async deleteUser(nama: string) {
        await this.searchUser(nama);
        await this.deleteUserButton(nama).click();
        await this.confirmUserDeleteButton.click();
    }

    async cancelDeleteUser(nama: string) {
        await this.searchUser(nama);
        await this.deleteUserButton(nama).click();
        await this.cancelUserDeleteButton.click();
    }

    async filterUserSetRsbOwner(name: string) {
        await this.setRsbOwnerMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.userDropDown.click();
        await this.dropdownSearchInput.fill(name);
        await this.dropdownSearchInput.press('Enter');
        await this.page.waitForLoadState('networkidle');
    }

    async setRsbOwner(name: string, dataToSelect: {
        checkAllWilayah?: string,
        checkAllSubWil?: string,
        uncheckSubWil?: string
    }) {
        await this.filterUserSetRsbOwner(name);

        if (dataToSelect.checkAllWilayah) {
            await this.checkAllWilayah(dataToSelect.checkAllWilayah).click();
            console.log(`check all wilayah`);
            await this.page.waitForTimeout(500);
            await this.simpanSettingButton.click();
            await this.page.waitForLoadState('networkidle');
        }
        if (dataToSelect.checkAllSubWil) {
            await this.checkAllSubWil(dataToSelect.checkAllSubWil).click();
            console.log(`check all sub wilayah`);
            await this.page.waitForTimeout(500);
            await this.simpanSettingButton.click();
            await this.page.waitForLoadState('networkidle');
        }
        if (dataToSelect.uncheckSubWil) {
            await this.checkAllSubWil(dataToSelect.uncheckSubWil).click();
            await this.page.waitForTimeout(1000);
            await this.checkAllSubWil(dataToSelect.uncheckSubWil).click();
            console.log(`Uncheck Sub Wilayah`);
            await this.page.waitForTimeout(500);
            await this.simpanSettingButton.click();
            await this.page.waitForLoadState('networkidle');
        }
    }

    async filterUserSetRsbKetua(name: string) {
        await this.setRsbKetuaMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.userDropDown.click();
        await this.dropdownSearchInput.fill(name);
        await this.dropdownSearchInput.press('Enter');
        await this.page.waitForLoadState('networkidle');
    }

    async setRsbKetua(name: string, dataToSelect: {
        checkAllWilayah?: string,
        checkAllSubWil?: string,
        uncheckSubWil?: string
    }) {
        await this.filterUserSetRsbKetua(name);

        if (dataToSelect.checkAllWilayah) {
            await this.checkAllWilayah(dataToSelect.checkAllWilayah).click();
            console.log(`check all wilayah`);
            await this.page.waitForTimeout(500);
            await this.simpanSettingButton.click();
            await this.page.waitForLoadState('networkidle');
        }
        if (dataToSelect.checkAllSubWil) {
            await this.checkAllSubWil(dataToSelect.checkAllSubWil).click();
            console.log(`check all sub wilayah`);
            await this.page.waitForTimeout(500);
            await this.simpanSettingButton.click();
            await this.page.waitForLoadState('networkidle');
        }
        if (dataToSelect.uncheckSubWil) {
            await this.checkAllSubWil(dataToSelect.uncheckSubWil).click();
            await this.page.waitForTimeout(1000);
            await this.checkAllSubWil(dataToSelect.uncheckSubWil).click();
            console.log(`Uncheck Sub Wilayah`);
            await this.page.waitForTimeout(500);
            await this.simpanSettingButton.click();
            await this.page.waitForLoadState('networkidle');
        }
    }

    async daftarWilayah(namaWilayah: string, Backdate?: boolean) {
        if (!(await this.daftarWilayahMenu.isVisible())) {
            await this.masterMenu.click();
        }
        await this.daftarWilayahMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.namaWilayahInput.fill(namaWilayah);
        if (Backdate) {
            await this.backdateCheckbox.click();
        }
        await this.page.waitForLoadState('domcontentloaded');
        await this.simpanButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async daftarWilayahCancel(namaWilayah: string) {
        if (!(await this.daftarWilayahMenu.isVisible())) {
            await this.masterMenu.click();
        }
        await this.daftarWilayahMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.namaWilayahInput.fill(namaWilayah);
        await this.page.waitForLoadState('domcontentloaded');
        await this.resetButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async daftarWilayahWilayahKosong(Backdate?: boolean) {
        if (!(await this.daftarWilayahMenu.isVisible())) {
            await this.masterMenu.click();
        }
        await this.daftarWilayahMenu.click();
        await this.page.waitForLoadState('networkidle');
        if (Backdate) {
            await this.backdateCheckbox.click();
        }
        await this.page.waitForLoadState('domcontentloaded');
        await this.simpanButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async searchWilayah(wilayah: string) {
        if (!(await this.daftarWilayahMenu.isVisible())) {
            await this.masterMenu.click();
        }
        await this.daftarWilayahMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.filterInput.fill(wilayah);
        await this.page.waitForLoadState('domcontentloaded');
    }

    async editWilayah(wilayah: string, newWilayah: string, backdate?: boolean) {
        await this.searchWilayah(wilayah);
        await this.editApiKeyArduinoButton(wilayah).click();
        await this.namaWilayahInput.fill(newWilayah);
        if (backdate) {
            await this.backdateCheckbox.click()
        }
        await this.updateButton.click();
    }

    async editWilayahBatal(wilayah: string, newWilayah: string) {
        await this.searchWilayah(wilayah);
        await this.editApiKeyArduinoButton(wilayah).click();
        await this.namaWilayahInput.fill(newWilayah);
        await this.resetButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async hapusWilayah(wilayah: string, option: {
        hapus?: boolean,
        batal?: boolean
    }) {
        await this.searchWilayah(wilayah);
        await this.deleteApiKeyArduinoButton(wilayah).click();
        if (option.hapus) {
            await this.confirmDeleteButton.click();
        }
        if (option.batal) {
            await this.cancelDeleteButton.click();
        }
    }

    async daftarGudang(namaGudang: string, namaWilayah: string) {
        if (!(await this.daftarGudangMenu.isVisible())) {
            await this.masterMenu.click();
        }
        await this.daftarGudangMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.pilihWilayahDropDown.click();
        await this.selectDropDownItem(namaWilayah, true).click();
        await this.namaGudangInput.fill(namaGudang);
        await this.simpanButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async daftarGudangCancel(namaGudang: string, namaWilayah: string) {
        if (!(await this.daftarGudangMenu.isVisible())) {
            await this.masterMenu.click();
        }
        await this.daftarGudangMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.pilihWilayahDropDown.click();
        await this.selectDropDownItem(namaWilayah, true).click();
        await this.namaGudangInput.fill(namaGudang);
        await this.resetButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async daftarGudangFailed(namaGudang: string) {
        if (!(await this.daftarGudangMenu.isVisible())) {
            await this.masterMenu.click();
        }
        await this.daftarGudangMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.namaGudangInput.fill(namaGudang);
        await this.simpanButton.click();
    }

    async searchGudang(gudang: string) {
        if (!(await this.daftarGudangMenu.isVisible())) {
            await this.masterMenu.click();
        }
        await this.daftarGudangMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.filterInput.fill(gudang);
        await this.page.waitForLoadState('domcontentloaded');
    }

    async editGudang(gudang: string, newWilayah: string, newGudang: string) {
        await this.searchGudang(gudang);
        await this.editApiKeyArduinoButton(gudang).click();
        await this.page.waitForLoadState('domcontentloaded');
        await this.pilihWilayahDropDown.click();
        await this.selectDropDownItem(newWilayah).click();
        await this.namaGudangInput.fill(newGudang);
        await this.updateButton.click();
    }

    async editGudangCancel(gudang: string, newWilayah: string, newGudang: string) {
        await this.searchGudang(gudang);
        await this.editApiKeyArduinoButton(gudang).click();
        await this.page.waitForLoadState('domcontentloaded');
        await this.pilihWilayahDropDown.click();
        await this.selectDropDownItem(newWilayah).click();
        await this.namaGudangInput.fill(newGudang);
        await this.resetButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async deleteGudang(gudang: string, option: {
        hapus?: boolean,
        batal?: boolean
    }) {
        await this.searchGudang(gudang);
        await this.deleteApiKeyArduinoButton(gudang).click();
        if (option.hapus) {
            await this.confirmDeleteButton.click();
        }
        if (option.batal) {
            await this.cancelDeleteButton.click();
        }
    }

    async daftarSubWilayah(namaWilayah: string, namaSubWilayah: string, namaKetua: string) {
        if (!(await this.daftarSubWilayahMenu.isVisible())) {
            await this.masterMenu.click();
        }
        await this.daftarSubWilayahMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.pilihWilayahDropDown.click();
        await this.selectDropDownItem(namaWilayah, true).click();
        await this.namaSubWilayahInput.fill(namaSubWilayah);
        await this.pilihKetuaInput.fill(namaKetua);
        await this.pilihKetuaInput.press('Enter');
        await this.simpanButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async daftarSubWilayahCancel(namaWilayah: string, namaSubWilayah: string, namaKetua: string) {
        if (!(await this.daftarSubWilayahMenu.isVisible())) {
            await this.masterMenu.click();
        }
        await this.daftarSubWilayahMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.pilihWilayahDropDown.click();
        await this.selectDropDownItem(namaWilayah, true).click();
        await this.namaSubWilayahInput.fill(namaSubWilayah);
        await this.pilihKetuaInput.fill(namaKetua);
        await this.pilihKetuaInput.press('Enter');
        await this.resetButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async daftarSubWilayahFailed(namaSubWilayah: string, namaKetua: string) {
        if (!(await this.daftarSubWilayahMenu.isVisible())) {
            await this.masterMenu.click();
        }
        await this.daftarSubWilayahMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.namaSubWilayahInput.fill(namaSubWilayah);
        await this.pilihKetuaInput.fill(namaKetua);
        await this.pilihKetuaInput.press('Enter');
        await this.simpanButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async searchSubwil(subwil: string) {
        if (!(await this.daftarSubWilayahMenu.isVisible())) {
            await this.masterMenu.click();
        }
        await this.daftarSubWilayahMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.filterInput.fill(subwil);
        await this.page.waitForLoadState('domcontentloaded');
    }

    async editSubwil(subwil: string, newWilayah: string, newSubwil: string, newKetua: string) {
        await this.searchSubwil(subwil);
        await this.editApiKeyArduinoButton(subwil).click();
        await this.page.waitForLoadState('domcontentloaded');
        await this.pilihWilayahDropDown.click();
        await this.selectDropDownItem(newWilayah, true).click();
        await this.namaSubWilayahInput.fill(newSubwil);
        await this.changeKetuaInput.fill(newKetua);
        await this.changeKetuaInput.press('Enter');
        await this.updateButton.click();
    }

    async editSubwilCancel(subwil: string, newWilayah: string, newSubwil: string, newKetua: string) {
        await this.searchSubwil(subwil);
        await this.editApiKeyArduinoButton(subwil).click();
        await this.page.waitForLoadState('domcontentloaded');
        await this.pilihWilayahDropDown.click();
        await this.selectDropDownItem(newWilayah).click();
        await this.namaSubWilayahInput.fill(newSubwil);
        await this.changeKetuaInput.fill(newKetua);
        await this.changeKetuaInput.press('Enter');
        await this.resetButton.click();
        await this.page.waitForLoadState('networkidle');
    }
    async deleteSubwil(subwil: string, option: {
        hapus?: boolean,
        batal?: boolean
    }) {
        await this.searchSubwil(subwil);
        await this.deleteApiKeyArduinoButton(subwil).click();
        await expect(this.page.locator('#delform').getByRole('heading', {name: 'Hapus Data'})).toBeVisible({timeout: 10000});
        if (option.hapus) {
            await this.confirmDeleteButton.click();
            await this.page.waitForLoadState('networkidle');

        }
        if (option.batal) {
            await this.cancelDeleteButton.click();
        }
    }

    async daftarGrupRsb(namaSubWil: string, namaGrup: string) {
        if (!(await this.daftarGrupRsbMenu.isVisible())) {
            await this.masterMenu.click();
        }
        await this.daftarGrupRsbMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.pilihSubWilayahDropdown.click();
        await this.selectDropDownItem(namaSubWil, true).click();
        await this.namaGrupInput.fill(namaGrup);
        await this.simpanButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async daftarGrupRsbCancel(namaSubWil: string, namaGrup: string) {
        if (!(await this.daftarGrupRsbMenu.isVisible())) {
            await this.masterMenu.click();
        }
        await this.daftarGrupRsbMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.pilihSubWilayahDropdown.click();
        await this.selectDropDownItem(namaSubWil, true).click();
        await this.namaGrupInput.fill(namaGrup);
        await this.resetButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async daftarGrupRsbFailed(namaGrup: string) {
        if (!(await this.daftarGrupRsbMenu.isVisible())) {
            await this.masterMenu.click();
        }
        await this.daftarGrupRsbMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.namaGrupInput.fill(namaGrup);
        await this.simpanButton.click();
    }
    async searchGrupRsb(grupRsb: string) {
        if (!(await this.daftarGrupRsbMenu.isVisible())) {
            await this.masterMenu.click();
        }
        await this.daftarGrupRsbMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.filterInput.fill(grupRsb);
        await this.page.waitForLoadState('domcontentloaded');
    }

    async editGrupRsb(grupRsb: string, newSubwil: string, newGrupRsb: string) {
        await this.searchGrupRsb(grupRsb);
        await this.editApiKeyArduinoButton(grupRsb).click();
        await this.subWilayahDropDown.click();
        await this.selectDropDownItem(newSubwil, true).click();
        await this.namaGrupInput.fill(newGrupRsb);
        await this.updateButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async editGrupRsbCancel(grupRsb: string, newSubwil: string, newGrupRsb: string) {
        await this.searchGrupRsb(grupRsb);
        await this.editApiKeyArduinoButton(grupRsb).click();
        await this.subWilayahDropDown.click();
        await this.selectDropDownItem(newSubwil, true).click();
        await this.namaGrupInput.fill(newGrupRsb);
        await this.resetButton.click();
        await this.page.waitForLoadState('networkidle');
    }
    async deleteGrupRsb(grupRsb: string, option: {
        hapus?: boolean,
        batal?: boolean
    }) {
        await this.searchGrupRsb(grupRsb);
        await this.deleteApiKeyArduinoButton(grupRsb).click();
        await expect(this.page.locator('#delform')).toBeVisible({timeout: 10000});
        if (option.hapus) {
            await this.confirmDeleteButton.click();
            await this.page.waitForLoadState('networkidle');
        }
        if (option.batal) {
            await this.cancelDeleteButton.click();
        }
        await expect(this.page.locator('#delform')).toBeHidden({timeout: 10000});
    }

    async gotoDaftarRsb() {
        await this.masterMenu.click();
        await this.daftarRsbMenu.click();
        await this.page.waitForLoadState('networkidle');
    }
    
    async gotoDaftarGrupRsb() {
        await this.masterMenu.click();
        await this.daftarGrupRsbMenu.click();
        await this.page.waitForLoadState('networkidle');
    }

    async gotoDaftarGudang() {
        await this.masterMenu.click();
        await this.daftarGudangMenu.click();
        await this.page.waitForLoadState('networkidle');
    }

    async gotoDaftarSubwil() {
        await this.masterMenu.click();
        await this.daftarSubWilayahMenu.click();
        await this.page.waitForLoadState('networkidle');
    }

    async gotoDaftarWilayah() {
        await this.masterMenu.click();
        await this.daftarWilayahMenu.click();
        await this.page.waitForLoadState('networkidle');
    }

    async gotoDaftarApiKeyArduino() {
        await this.masterMenu.click();
        await this.apiArduinoMenu.click();
        await this.page.waitForLoadState('networkidle');
    }

    async gotoDaftarUser() {
        await this.masterMenu.click();
        await this.userMenu.click();
        await this.page.waitForLoadState('networkidle');
    }

    async gotoDaftarDaftarAlasan() {
        await this.masterMenu.click();
        await this.daftarAlasanIzinMenu.click();
        await this.page.waitForLoadState('networkidle');
    }

    async daftarRsb(namaSubwil: string, namaGrup: string, zonaWaktu: string, lantai: string, namaRsb: string, kodeRbi: string) {
        if (!(await this.daftarRsbMenu.isVisible())) {
            await this.masterMenu.click();
        }
        await this.daftarRsbMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.addButton.click();
        await this.page.waitForLoadState('networkidle');
        await this.pilihSubWilayahDropdown.click();

        const responsePromiseGrup = this.page.waitForResponse(
            (res) => res.request().resourceType() === 'xhr' || res.request().resourceType() === 'fetch',
            { timeout: 10000 }
        ).catch(() => {});

        await this.selectDropDownItem(namaSubwil, true).click();
        
        await responsePromiseGrup;
        await this.page.waitForTimeout(100);

        await this.pilihGrupDropdown.click();
        await this.selectDropDownItem(namaGrup).click();

        await this.pilihZonaWaktuDropdown.click();
        await this.selectDropDownItem(zonaWaktu).click()
        await this.totalLantaiInput.fill(lantai);
        await this.namaRsbInput.fill(namaRsb);
        await this.kodeRbiInput.fill(kodeRbi);
        await this.simpanButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async daftarRsbCancel(namaSubwil: string, namaGrup: string, zonaWaktu: string, lantai: string, namaRsb: string, kodeRbi: string) {
        if (!(await this.daftarRsbMenu.isVisible())) {
            await this.masterMenu.click();
        }
        await this.daftarRsbMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.addButton.click();
        await this.page.waitForLoadState('networkidle');
        await this.pilihSubWilayahDropdown.click();
        await this.selectDropDownItem(namaSubwil, true).click();
        
        await this.page.waitForTimeout(1500);

        await this.pilihGrupDropdown.click();
        await this.selectDropDownItem(namaGrup).click();
        
        await this.page.waitForTimeout(1000);

        await this.pilihZonaWaktuDropdown.click();
        await this.selectDropDownItem(zonaWaktu).click()
        await this.totalLantaiInput.fill(lantai);
        await this.namaRsbInput.fill(namaRsb);
        await this.kodeRbiInput.fill(kodeRbi);
        await this.kembaliButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async daftarRsbFailed(namaSubwil: string, namaGrup: string, zonaWaktu: string, lantai: string, namaRsb: string, kodeRbi: string, option: {
        subwilKosong?: boolean,
        grupKosong?: boolean
    }) {
        if (!(await this.daftarRsbMenu.isVisible())) {
            await this.masterMenu.click();
        }
        await this.daftarRsbMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.addButton.click();
        await this.page.waitForLoadState('networkidle');

        if (option.subwilKosong) {
            await this.pilihZonaWaktuDropdown.click();
            await this.selectDropDownItem(zonaWaktu).click()
            await this.totalLantaiInput.fill(lantai);
            await this.namaRsbInput.fill(namaRsb);
            await this.kodeRbiInput.fill(kodeRbi);
            await this.simpanButton.click();
            await this.page.waitForLoadState('networkidle');
        }
        if (option.grupKosong) {
            await this.pilihSubWilayahDropdown.click();
            await this.selectDropDownItem(namaSubwil, true).click();
            
            await this.page.waitForTimeout(1500);

            await this.pilihZonaWaktuDropdown.click();
            await this.selectDropDownItem(zonaWaktu).click()
            await this.totalLantaiInput.fill(lantai);
            await this.namaRsbInput.fill(namaRsb);
            await this.kodeRbiInput.fill(kodeRbi);
            await this.simpanButton.click();
            await this.page.waitForLoadState('networkidle');
        }
    }

    async searchRsb(rsb: string) {
        if (!(await this.daftarRsbMenu.isVisible())) {
            await this.masterMenu.click();
        }
        await this.daftarRsbMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.filterInput.fill(rsb);
        await this.page.waitForLoadState('domcontentloaded');
    }

    async editRsb(rsb: string, newSubwil: string, newGrup: string, newRsb: string, newLantai: string, newZonaWaktu: string, rbi?: string) {
        await this.searchRsb(rsb);
        await this.editRsbButton(rsb).click();
        await this.page.waitForLoadState('networkidle');
        await this.subWilayahDropDown.click();
        await this.selectDropDownItem(newSubwil, true).click();
        await this.pilihGrupDropdown.click();
        await this.selectDropDownItem(newGrup).click();
        await this.namaRsbInput.fill(newRsb);
        await this.totalLantaiInput.fill(newLantai);
        await this.pilihZonaWaktuDropdown.click();
        await this.selectDropDownItem(newZonaWaktu).click();
        if (rbi) {
            await this.kodeRbiInput.fill(rbi);
        }
        await this.updateButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async editRsbCancel(rsb: string, newSubwil: string, newGrup: string, newRsb: string, newLantai: string, newZonaWaktu: string) {
        await this.searchRsb(rsb);
        await expect(this.editRsbButton(rsb)).toBeVisible({timeout: 10000});
        await this.editRsbButton(rsb).click();
        await this.page.waitForLoadState('networkidle');
        await this.subWilayahDropDown.click();
        await this.selectDropDownItem(newSubwil, true).click();
        await this.pilihGrupDropdown.click();
        await this.selectDropDownItem(newGrup).click();
        await this.namaRsbInput.fill(newRsb);
        await this.totalLantaiInput.fill(newLantai);
        await this.pilihZonaWaktuDropdown.click();
        await this.selectDropDownItem(newZonaWaktu).click();
        await this.kembaliButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async deleteRsb(rsb: string, option: {
        hapus?: boolean,
        batal?: boolean
    }) {
        await this.searchRsb(rsb);
        await this.deleteApiKeyArduinoButton(rsb).click();
        await this.page.waitForLoadState('domcontentloaded');
        await expect(this.page.locator('#delform').getByRole('heading', {name: 'Hapus Data?'})).toBeVisible({timeout: 10000});
        
        if (option.hapus) {
            await expect(this.confirmDeleteButton).toBeVisible({timeout: 10000});
            await this.confirmDeleteButton.click();
            await this.page.waitForLoadState('networkidle');
        }
        if (option.batal) {
            await expect(this.cancelDeleteButton).toBeVisible({timeout: 10000});
            await this.cancelDeleteButton.click();
        }
    }

    async inputPopulasiPetik(data: {
        rsb: string,
        inap: number,
        kadarAir: string,
        kelembapanLuar: string,
        suhuLuar: string,
        populasiSa1: number,
        populasiSp1: number,
        petikSa1: number,
        petikSp1: number,
        petikBerat1: number,
        suhu1: string,
        kelembapan1: string,
        populasiSa2: number,
        populasiSp2: number,
        petikSa2: number,
        petikSp2: number,
        petikBerat2: number,
        suhu2: string,
        kelembapan2: string,
        tetasan: number,
        keterangan: string
    }) {
        await this.dataInputanMenu.click();
        await this.inputPopulasiPetikMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.pilihRsbDropdown.click();
        await this.selectDropDownItem(data.rsb, true).click();
        await this.inapInput.fill(data.inap.toString());
        await this.kadarAirInput.fill(data.kadarAir);
        await this.kelembapanLuarInput.fill(data.kelembapanLuar);
        await this.suhuLuarInput.fill(data.suhuLuar);
        await this.populasiSa1Input.fill(data.populasiSa1.toString());
        await this.populasiSp1Input.fill(data.populasiSp1.toString());
        await this.petikSa1Input.fill(data.petikSa1.toString());
        await this.petikSp1Input.fill(data.petikSp1.toString());
        await this.petikBerat1Input.fill(data.petikBerat1.toString());
        await this.suhu1Input.fill(data.suhu1);
        // console.log(`suhu lantai 1: ${data.suhu1}`);
        await this.kelembapan1Input.fill(data.kelembapan1);

        await this.populasiSa2Input.fill(data.populasiSa2.toString());
        await this.populasiSp2Input.fill(data.populasiSp2.toString());
        await this.petikSa2Input.fill(data.petikSa2.toString());
        await this.petikSp2Input.fill(data.petikSp2.toString());
        await this.petikBerat2Input.fill(data.petikBerat2.toString());
        await this.suhu2Input.fill(data.suhu2);
        await this.kelembapan2Input.fill(data.kelembapan2);

        await this.tetasanInput.fill(data.tetasan.toString());

        await this.keteranganInput.fill(data.keterangan);

        await this.simpanButton.click();
        await this.page.waitForLoadState('networkidle');
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
    }

    async editInputPopulasiPetik(data: {
        namaRsb: string,
        rsb: string,
        inap: number,
        kadarAir: string,
        kelembapanLuar: string,
        suhuLuar: string,
        populasiSa1: number,
        populasiSp1: number,
        petikSa1: number,
        petikSp1: number,
        petikBerat1: number,
        suhu1: string,
        kelembapan1: string,
        populasiSa2: number,
        populasiSp2: number,
        petikSa2: number,
        petikSp2: number,
        petikBerat2: number,
        suhu2: string,
        kelembapan2: string,
        tetasan: number,
        keterangan: string
    }) {
        if (!(await this.dataPopulasiPetikMenu.isVisible())) {
            await this.dataInputanMenu.click();
            await this.dataPopulasiPetikMenu.click();
            await this.page.waitForLoadState('networkidle');
        }
        await this.dataPopulasiPetikMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.filterInput.fill(data.namaRsb);
        await this.page.waitForLoadState('domcontentloaded');

        await expect(this.editPopulasiPetikButton(data.namaRsb)).toBeVisible({ timeout: 10000 });
        await this.editPopulasiPetikButton(data.namaRsb).click();

        await this.inapInput.fill(data.inap.toString());
        await this.kadarAirInput.fill(data.kadarAir);
        await this.kelembapanLuarInput.fill(data.kelembapanLuar);
        await this.suhuLuarInput.fill(data.suhuLuar);
        await this.populasiSa1Input.fill(data.populasiSa1.toString());
        await this.populasiSp1Input.fill(data.populasiSp1.toString());
        await this.petikSa1Input.fill(data.petikSa1.toString());
        await this.petikSp1Input.fill(data.petikSp1.toString());
        await this.petikBerat1Input.fill(data.petikBerat1.toString());
        await this.suhu1Input.fill(data.suhu1);
        await this.kelembapan1Input.fill(data.kelembapan1);

        await this.populasiSa2Input.fill(data.populasiSa2.toString());
        await this.populasiSp2Input.fill(data.populasiSp2.toString());
        await this.petikSa2Input.fill(data.petikSa2.toString());
        await this.petikSp2Input.fill(data.petikSp2.toString());
        await this.petikBerat2Input.fill(data.petikBerat2.toString());
        await this.suhu2Input.fill(data.suhu2);
        await this.kelembapan2Input.fill(data.kelembapan2);

        await this.tetasanInput.fill(data.tetasan.toString());

        await this.keteranganInput.fill(data.keterangan);

        await this.simpanButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async editInputPopulasiPetikReset(data: {
        namaRsb: string,
        rsb: string,
        inap: number,
        kadarAir: string,
        kelembapanLuar: string,
        suhuLuar: string,
        populasiSa1: number,
        populasiSp1: number,
        petikSa1: number,
        petikSp1: number,
        petikBerat1: number,
        suhu1: string,
        kelembapan1: string,
        populasiSa2: number,
        populasiSp2: number,
        petikSa2: number,
        petikSp2: number,
        petikBerat2: number,
        suhu2: string,
        kelembapan2: string,
        tetasan: number,
        keterangan: string
    }) {
        if (!(await this.dataPopulasiPetikMenu.isVisible())) {
            await this.dataInputanMenu.click();
            await this.dataPopulasiPetikMenu.click();
            await this.page.waitForLoadState('networkidle');
        }
        await this.dataPopulasiPetikMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.filterInput.fill(data.namaRsb);
        await this.page.waitForLoadState('domcontentloaded');

        await expect(this.editPopulasiPetikButton(data.namaRsb)).toBeVisible({ timeout: 10000 });
        await this.editPopulasiPetikButton(data.namaRsb).click();

        await this.inapInput.fill(data.inap.toString());
        await this.kadarAirInput.fill(data.kadarAir);
        await this.kelembapanLuarInput.fill(data.kelembapanLuar);
        await this.suhuLuarInput.fill(data.suhuLuar);
        await this.populasiSa1Input.fill(data.populasiSa1.toString());
        await this.populasiSp1Input.fill(data.populasiSp1.toString());
        await this.petikSa1Input.fill(data.petikSa1.toString());
        await this.petikSp1Input.fill(data.petikSp1.toString());
        await this.petikBerat1Input.fill(data.petikBerat1.toString());
        await this.suhu1Input.fill(data.suhu1);
        await this.kelembapan1Input.fill(data.kelembapan1);

        await this.populasiSa2Input.fill(data.populasiSa2.toString());
        await this.populasiSp2Input.fill(data.populasiSp2.toString());
        await this.petikSa2Input.fill(data.petikSa2.toString());
        await this.petikSp2Input.fill(data.petikSp2.toString());
        await this.petikBerat2Input.fill(data.petikBerat2.toString());
        await this.suhu2Input.fill(data.suhu2);
        await this.kelembapan2Input.fill(data.kelembapan2);

        await this.tetasanInput.fill(data.tetasan.toString());

        await this.keteranganInput.fill(data.keterangan);

        await this.resetButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async inputPopulasiPetikReset(data: {
        rsb: string,
        inap: number,
        kadarAir: string,
        kelembapanLuar: string,
        suhuLuar: string,
        populasiSa1: number,
        populasiSp1: number,
        petikSa1: number,
        petikSp1: number,
        petikBerat1: number,
        suhu1: string,
        kelembapan1: string,
        populasiSa2: number,
        populasiSp2: number,
        petikSa2: number,
        petikSp2: number,
        petikBerat2: number,
        suhu2: string,
        kelembapan2: string,
        tetasan: number,
        keterangan: string
    }) {
        await this.dataInputanMenu.click();
        await this.inputPopulasiPetikMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.pilihRsbDropdown.click();
        await this.selectDropDownItem(data.rsb, true).click();
        await this.inapInput.fill(data.inap.toString());
        await this.kadarAirInput.fill(data.kadarAir);
        await this.kelembapanLuarInput.fill(data.kelembapanLuar);
        await this.suhuLuarInput.fill(data.suhuLuar);
        await this.populasiSa1Input.fill(data.populasiSa1.toString());
        await this.populasiSp1Input.fill(data.populasiSp1.toString());
        await this.petikSa1Input.fill(data.petikSa1.toString());
        await this.petikSp1Input.fill(data.petikSp1.toString());
        await this.petikBerat1Input.fill(data.petikBerat1.toString());
        await this.suhu1Input.fill(data.suhu1);
        await this.kelembapan1Input.fill(data.kelembapan1);

        await this.populasiSa2Input.fill(data.populasiSa2.toString());
        await this.populasiSp2Input.fill(data.populasiSp2.toString());
        await this.petikSa2Input.fill(data.petikSa2.toString());
        await this.petikSp2Input.fill(data.petikSp2.toString());
        await this.petikBerat2Input.fill(data.petikBerat2.toString());
        await this.suhu2Input.fill(data.suhu2);
        await this.kelembapan2Input.fill(data.kelembapan2);

        await this.tetasanInput.fill(data.tetasan.toString());

        await this.keteranganInput.fill(data.keterangan);

        await this.resetButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async inputPopulasiPetikFailed(data: {
        rsb: string,
        inap: number,
        kadarAir: string,
        kelembapanLuar: string,
        suhuLuar: string,
        populasiSa1: number,
        populasiSp1: number,
        petikSa1: number,
        petikSp1: number,
        petikBerat1: number,
        suhu1: string,
        kelembapan1: string,
        populasiSa2: number,
        populasiSp2: number,
        petikSa2: number,
        petikSp2: number,
        petikBerat2: number,
        suhu2: string,
        kelembapan2: string,
        tetasan: number,
        rampasan: number,
        keterangan: string
    }, option: {
        rsbKosong?: boolean,
        tetasanKosong?: boolean,
        rampasanKosong?: boolean
    }) {
        await this.dataInputanMenu.click();
        await this.inputPopulasiPetikMenu.click();
        await this.page.waitForLoadState('networkidle');
        if (!(option.rsbKosong)) {
            await this.pilihRsbDropdown.click();
            await this.selectDropDownItem(data.rsb, true).click();
        }
        await this.inapInput.fill(data.inap.toString());
        await this.kadarAirInput.fill(data.kadarAir);
        await this.kelembapanLuarInput.fill(data.kelembapanLuar);

        if (option.tetasanKosong) {
            await this.tetasanInput.fill(`${data.tetasan}`);
            await this.suhuLuarInput.fill(data.suhuLuar);
        } else if (option.rampasanKosong) {
            await this.rampasanInput.fill(`${data.rampasan}`);
            await this.suhuLuarInput.fill(data.suhuLuar);
        } else {
            await this.simpanButton.click();
        }
        await this.page.waitForLoadState('networkidle');
    }

    async inputBijiSampling(jumlah: string) {

        const jumlahKolom = await this.allBijiInput.count();

        for (let i = 0; i < jumlahKolom; i++) {
            await this.allBijiInput.nth(i).fill(jumlah);
        }
    }

    async inputDataSampling(value: string, rsb: string) {
        await this.dataPopulasiPetikMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.filterInput.fill(rsb);
        await this.filterInput.press('Enter');
        await this.page.waitForLoadState('domcontentloaded');
        await this.prosesSamplingButton(rsb).click();
        await this.page.waitForLoadState('networkidle');
        await this.inputBijiSampling(value);
        await this.kadarAirInput.fill(value);
        await this.updateButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async rekapRsb() {
        await this.laporanMenu.click();
        await this.rekapRsbMenu.click();
        await this.page.waitForLoadState('networkidle');
    }

    async rekapSurveyRsb(wilayah: string, subWilayah: string, rsb: string) {
        await this.laporanMenu.click();
        await this.rekapSurveyRsbMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.pilihWilayahDropDown.click();

        const responsePromiseWilayah = this.page.waitForResponse(
            (res) => res.request().resourceType() === 'xhr' || res.request().resourceType() === 'fetch',
            { timeout: 5000 }
        ).catch(() => {});  
        
        await this.selectDropDownItem(wilayah, true).click();
        await responsePromiseWilayah;
        await this.page.waitForTimeout(100);
        
        await this.pilihSubWil2Dropdown.click();

        const responsePromiseSubwil = this.page.waitForResponse(
            (res) => res.request().resourceType() === 'xhr' || res.request().resourceType() === 'fetch',
            { timeout: 5000 }
        ).catch(() => {});

        await this.selectDropDownItem(subWilayah).click();
        await responsePromiseSubwil;
        await this.page.waitForTimeout(100);
        
        await this.pilihRsbDropdown.click();
        await this.selectDropDownItem(rsb, true).click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    async rekapOmzet(wilayah: string, subwil: string) {
        await this.laporanMenu.click();
        await this.rekapOmzetMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.pilihWilayahDropDown.click();

        const responsePromiseWilayah = this.page.waitForResponse(
            (res) => res.request().resourceType() === 'xhr' || res.request().resourceType() === 'fetch',
            { timeout: 5000 }
        ).catch(() => {});

        await this.selectDropDownItem(wilayah, true).click();
        await responsePromiseWilayah;
        await this.page.waitForTimeout(100);

        await this.pilihSubWil2Dropdown.click();
        await this.selectDropDownItem(subwil).click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    async filterWilyahIzinMasuk(wilayah: string) {
        await this.filterWilayahDropdown.click();
        await this.selectDropDownItem(wilayah).click();
    }

    async searchIzinMasuk(keterangan: string) {
        if (!(await this.rsbMenu.isVisible())) {
            await this.dataIzinMasukMenu.click();
        }
        await this.rsbMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.searchInput.fill(keterangan);
        await this.searchInput.press('Enter');
    }

    async filterSubwilIzinMasuk(wilayahSubwil: string, dataToEmpty: {
        tidakDitemukan?: string,
        dataKosong?: string
    }) {
        if (!(await this.rsbMenu.isVisible())) {
            await this.dataIzinMasukMenu.click();
        }
        await this.rsbMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.filterWilayahSubwilDropdown.click();
        if (dataToEmpty.tidakDitemukan) {
            await this.dropdownSearchInput.fill(dataToEmpty.tidakDitemukan);
        } else if (dataToEmpty.dataKosong) {
            await this.selectDropDownItem(dataToEmpty.dataKosong, true).click();
            await this.page.waitForLoadState('networkidle');
        } else {
            await this.selectDropDownItem(wilayahSubwil, true).click();
            await this.page.waitForLoadState('networkidle');
        }
    }

    async filterStatusIzinMasuk(status: string, negative?: string
    ) {
        if (!(await this.rsbMenu.isVisible())) {
            await this.dataIzinMasukMenu.click();
        }
        await this.rsbMenu.click();
        await this.page.waitForLoadState('networkidle');
        if (negative) {
            await this.filterWilayahSubwilDropdown.click();
            await this.selectDropDownItem(negative, true).click();
            await this.page.waitForLoadState('networkidle');
        }
        await this.filterStatusDropdown.click();
        await this.dropdownSearchInput.fill(status);
        await this.dropdownSearchInput.press('Enter');
        await this.page.waitForLoadState('networkidle');
    }

    async gantiStatusIzinMasuk(nama: string, keterangan: string, status: string, keteranganStatus: string, batal?: boolean) {
        await this.searchIzinMasuk(keterangan);
        await this.page.waitForLoadState('domcontentloaded');
        await this.gantiStatusButton(nama).first().click();
        await this.selectStatusDropdown.click();
        await this.selectDropDownItem(status, true).click();
        await this.keteranganInput.fill(keteranganStatus);
        if (batal) {
            await this.cancelDeleteButton.click();
        } else {
            await this.prosesButton.click();
            await this.page.waitForLoadState('networkidle');
        }
    }

    async riwayatStatus(keterangan: string, nama: string) {
        await this.searchIzinMasuk(keterangan);
        await this.page.waitForLoadState('domcontentloaded');
        await this.riwayatStatusButton(nama).first().click();
    }

    async searchRiwayatStatus(keteranganStatus: string) {
        await this.riwayatStatusFilterInput.fill(keteranganStatus);
        await this.riwayatStatusFilterInput.press('Enter');
    }

    async tambahIzinMasuk(keterangan: string, tipe: string, nama: string, dataToFill: {
        rsb?: string,
        alasan?: string,
        tanggal?: boolean,
        batal?: boolean

    }) {
        if (!(await this.rsbMenu.isVisible())) {
            await this.dataIzinMasukMenu.click();
        }
        await this.rsbMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.addButton.click();
        await this.page.waitForLoadState('networkidle');
        if (dataToFill.rsb) {
            await this.pilihRsbDropdown.click();
            await this.selectDropDownItem(dataToFill.rsb, true).click();
        }
        if (dataToFill.alasan) {
            await this.pilihAlasanDropdown.click();
            await this.selectDropDownItem(dataToFill.alasan).click();
        }
        if (dataToFill.tanggal) {
            await this.tanggalInput.click();
            await this.page.getByRole('button', { name: /Today/i }).click();
        }
        await this.keteranganTambahIzinInput.fill(keterangan);
        await this.tipeDropdown.click();
        await this.selectDropDownItem(tipe).click();
        await this.namaTambahIzinInput.fill(nama);
        if (dataToFill.batal) {
            await this.kembaliButton.click();
            await this.page.waitForLoadState('networkidle');
        } else {
            await this.simpanButton.click();
            await this.page.waitForLoadState('networkidle');
        }
    }

    async tambahIzinRsbFailed(rsb: string, alasan: string, keterangan: string, tipe: string, nama: string, dataToEmpty: string) {
        if (!(await this.rsbMenu.isVisible())) {
            await this.dataIzinMasukMenu.click();
        }
        await this.rsbMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.addButton.click();
        await this.page.waitForLoadState('networkidle');

        if (dataToEmpty !== 'RSB') {
            await this.pilihRsbDropdown.click();
            await this.selectDropDownItem(rsb, true).click();
        }
        if (dataToEmpty !== 'Alasan') {
            await this.pilihAlasanDropdown.click();
            await this.selectDropDownItem(alasan).click();
        }
        if (dataToEmpty !== 'Tanggal') {
            await this.tanggalInput.click();
            await this.page.getByRole('button', { name: /Today/i }).click();
        }
        await this.keteranganTambahIzinInput.fill(keterangan);
        await this.tipeDropdown.click();
        await this.selectDropDownItem(tipe).click();
        await this.namaTambahIzinInput.fill(nama);
        await this.simpanButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async deleteIzinMasuk(keterangan: string, nama: string, batal?: boolean) {
        await this.searchIzinMasuk(keterangan);
        await this.page.waitForLoadState('domcontentloaded');
        await this.deleteApiKeyArduinoButton(nama).click();
        if (batal) {
            await this.cancelDeleteButton.click();
        } else {
            await this.confirmDeleteButton.click();
        }
        await this.page.waitForLoadState('domcontentloaded');
    }

    async tambahIzinMasukGudang(keterangan: string, tipe: string, nama: string, dataToFill: {
        gudang?: string,
        alasan?: string,
        tanggal?: boolean,
        batal?: boolean

    }) {
        if (!(await this.gudangMenu.isVisible())) {
            await this.dataIzinMasukMenu.click();
        }
        await this.gudangMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.addButton.click();
        await this.page.waitForLoadState('networkidle');
        if (dataToFill.gudang) {
            await this.pilihGudangDropdown.click();
            await this.selectDropDownItem(dataToFill.gudang, true).click();
        }
        if (dataToFill.alasan) {
            await this.pilihAlasanDropdown.click();
            await this.selectDropDownItem(dataToFill.alasan).click();
        }
        if (dataToFill.tanggal) {
            await this.tanggalInput.click();
            await this.page.getByRole('button', { name: /Today/i }).click();
        }
        await this.keteranganTambahIzinInput.fill(keterangan);
        await this.tipeDropdown.click();
        await this.selectDropDownItem(tipe).click();
        await this.namaTambahIzinInput.fill(nama);
        if (dataToFill.batal) {
            await this.kembaliButton.click();
            await this.page.waitForLoadState('networkidle');
        } else {
            await this.simpanButton.click();
            await this.page.waitForLoadState('networkidle');
        }
    }

    async searchIzinMasukGudang(keterangan: string) {
        if (!(await this.gudangMenu.isVisible())) {
            await this.dataIzinMasukMenu.click();
        }
        await this.gudangMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.searchInput.fill(keterangan);
        await this.searchInput.press('Enter');
    }

    async tambahIzinGudangFailed(gudang: string, alasan: string, keterangan: string, tipe: string, nama: string, dataToEmpty: string) {
        if (!(await this.gudangMenu.isVisible())) {
            await this.dataIzinMasukMenu.click();
        }
        await this.gudangMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.addButton.click();
        await this.page.waitForLoadState('networkidle');

        if (dataToEmpty !== 'Gudang') {
            await this.pilihGudangDropdown.click();
            await this.selectDropDownItem(gudang, true).click();
        }
        if (dataToEmpty !== 'Alasan') {
            await this.pilihAlasanDropdown.click();
            await this.selectDropDownItem(alasan).click();
        }
        if (dataToEmpty !== 'Tanggal') {
            await this.tanggalInput.click();
            await this.page.getByRole('button', { name: /Today/i }).click();
        }
        await this.keteranganTambahIzinInput.fill(keterangan);
        await this.tipeDropdown.click();
        await this.selectDropDownItem(tipe).click();
        await this.namaTambahIzinInput.fill(nama);
        await this.simpanButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async filterWilayahIzinMasukGudang(wilayah: string, dataToEmpty: {
        tidakDitemukan?: string,
        dataKosong?: string
    }) {
        if (!(await this.gudangMenu.isVisible())) {
            await this.dataIzinMasukMenu.click();
        }
        await this.gudangMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.filterWilayahDropdown.click();
        if (dataToEmpty.tidakDitemukan) {
            await this.dropdownSearchInput.fill(dataToEmpty.tidakDitemukan);
        } else if (dataToEmpty.dataKosong) {
            await this.selectDropDownItem(dataToEmpty.dataKosong, true).click();
            await this.page.waitForLoadState('networkidle');
        } else {
            await this.selectDropDownItem(wilayah, true).click();
            await this.page.waitForLoadState('networkidle');
        }
    }

    async filterStatusIzinMasukGudang(status: string, negative?: string) {
        if (!(await this.gudangMenu.isVisible())) {
            await this.dataIzinMasukMenu.click();
        }
        await this.gudangMenu.click();
        await this.page.waitForLoadState('networkidle');
        if (negative) {
            await this.filterWilayahDropdown.click();
            await this.selectDropDownItem(negative, true).click();
            await this.page.waitForLoadState('networkidle');
        }
        await this.filterStatusDropdown.click();
        await this.dropdownSearchInput.fill(status);
        await this.dropdownSearchInput.press('Enter');
        await this.page.waitForLoadState('networkidle');
    }

    async gantiStatusIzinMasukGudang(nama: string, keterangan: string, status: string, keteranganStatus: string, batal?: boolean) {
        await this.searchIzinMasukGudang(keterangan);
        await this.page.waitForLoadState('domcontentloaded');
        await this.gantiStatusButton(nama).first().click();
        await this.selectStatusDropdown.click();
        await this.selectDropDownItem(status, true).click();
        await this.keteranganInput.fill(keteranganStatus);
        if (batal) {
            await this.cancelDeleteButton.click();
        } else {
            await this.prosesButton.click();
            await this.page.waitForLoadState('networkidle');
        }
    }

    async riwayatStatusGudang(keterangan: string, nama: string) {
        await this.searchIzinMasukGudang(keterangan);
        await this.page.waitForLoadState('domcontentloaded');
        await this.riwayatStatusButton(nama).first().click();
    }

    async deleteIzinMasukGudang(keterangan: string, nama: string, batal?: boolean) {
        await this.searchIzinMasukGudang(keterangan);
        await this.page.waitForLoadState('domcontentloaded');
        await this.deleteApiKeyArduinoButton(nama).click();
        if (batal) {
            await this.cancelDeleteButton.click();
        } else {
            await this.confirmDeleteButton.click();
        }
        await this.page.waitForLoadState('domcontentloaded');
    }

    async inputSurvey(data: {
        rsb: string,
        inap: number,
        kadarAir: string,
        kelembapanLuar: string,
        suhuLuar: string,
        populasiSa1: number,
        populasiSp1: number,
        petikSa1: number,
        petikSp1: number,
        petikBerat1: number,
        suhu1: string,
        kelembapan1: string,
        populasiSa2: number,
        populasiSp2: number,
        petikSa2: number,
        petikSp2: number,
        petikBerat2: number,
        suhu2: string,
        kelembapan2: string,
        tetasan: number,
        keterangan: string
    }, option: {
        reset?: boolean
    }) {
        await this.auditorMenu.click();
        await this.inputSurveyMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.pilihRsbDropdown.click();
        await this.selectDropDownItem(data.rsb, true).click();
        await this.inapInput.fill(data.inap.toString());
        await this.kadarAirInput.fill(data.kadarAir);
        await this.kelembapanLuarInput.fill(data.kelembapanLuar);
        await this.suhuLuarInput.fill(data.suhuLuar);
        await this.populasiSa1Input.fill(data.populasiSa1.toString());
        await this.populasiSp1Input.fill(data.populasiSp1.toString());
        await this.petikSa1Input.fill(data.petikSa1.toString());
        await this.petikSp1Input.fill(data.petikSp1.toString());
        await this.petikBerat1Input.fill(data.petikBerat1.toString());
        await this.suhu1Input.fill(data.suhu1);
        await this.kelembapan1Input.fill(data.kelembapan1);

        await this.populasiSa2Input.fill(data.populasiSa2.toString());
        await this.populasiSp2Input.fill(data.populasiSp2.toString());
        await this.petikSa2Input.fill(data.petikSa2.toString());
        await this.petikSp2Input.fill(data.petikSp2.toString());
        await this.petikBerat2Input.fill(data.petikBerat2.toString());
        await this.suhu2Input.fill(data.suhu2);
        await this.kelembapan2Input.fill(data.kelembapan2);
        await this.tetasanInput.fill(data.tetasan.toString());
        if (option.reset) {
            await this.resetButton.click();
        } else {
            await this.simpanButton.click();
        }
        await this.page.waitForLoadState('networkidle');
    }

    async inputSurveyFailed(data: {
        rsb: string,
        inap: number,
        kadarAir: string,
        kelembapanLuar: string,
        suhuLuar: string,
        tetasan: number,
        rampasan: number
    }, option: {
        rsbKosong?: boolean,
        tetasan?: boolean,
        rampasan?: boolean
    }) {
        await this.auditorMenu.click();
        await this.inputSurveyMenu.click();
        await this.page.waitForLoadState('networkidle');
        if (!(option.rsbKosong)) {
            await this.pilihRsbDropdown.click();
            await this.selectDropDownItem(data.rsb, true).click();
        }
        await this.inapInput.fill(data.inap.toString());
        await this.kadarAirInput.fill(data.kadarAir);
        await this.kelembapanLuarInput.fill(data.kelembapanLuar);
        if (option.tetasan) {
            await this.tetasanInput.fill(`${data.tetasan}`);
            await this.suhuLuarInput.fill(data.suhuLuar);
        } else if (option.rampasan) {
            await this.rampasanInput.fill(`${data.rampasan}`);
            await this.suhuLuarInput.fill(data.suhuLuar);
        } else {
            await this.simpanButton.click();
        }
        await this.page.waitForLoadState('networkidle');
    }

    async searchDataSurvey(keyword: string) {
        await this.dataSurveyMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.filterInput.fill(keyword);
        await this.filterInput.press('Enter');
        await this.page.waitForLoadState('domcontentloaded');
    }

    async detailDataAudit(keyword: string, rsb: string) {
        await this.auditorMenu.click();
        await this.dataSurveyMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.searchDataSurvey(keyword);
        await this.detailDataButton(rsb).click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    async deleteDataSurvey(keyword: string, rsb: string, option: {
        batal?: true
    }) {
        await this.dataSurveyMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.filterInput.fill(keyword);
        await this.filterInput.press('Enter');
        await this.page.waitForLoadState('domcontentloaded');
        await this.deleteApiKeyArduinoButton(rsb).click();
        if (option.batal) {
            await this.cancelDeleteButton.click();
        } else {
            await this.confirmDeleteButton.click();
        }
        await this.page.waitForLoadState('networkidle');
    }

    async inputSuhuKelembapan(nilaiSuhu: string, nilaiKelembapan: string) {
        const jumlahSuhu = await this.suhuInput.count();

        for (let i = 0; i < jumlahSuhu; i++) {
            await this.suhuInput.nth(i).fill(nilaiSuhu);
        }

        const jumlahKel = await this.kelembapanInput.count();

        for (let i = 0; i < jumlahKel; i++) {
            await this.kelembapanInput.nth(i).fill(nilaiKelembapan);
        }

        console.log(`mengisi ${jumlahSuhu} kolom Suhu dan ${jumlahKel} kolom Kelembapan.`);
    }

    async addSettingSuhu(subwil: string, rsb: string, suhu: string, kelembapan: string) {
        if (!(await this.settingSuhuMenu.isVisible())) {
            await this.masterMenu.click();
        }
        await this.settingSuhuMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.pilihSubWilayahDropdown.click();

        const responsePromiseSubwil = this.page.waitForResponse(
            (res) => res.request().resourceType() === 'xhr' || res.request().resourceType() === 'fetch',
            { timeout: 5000 }
        ).catch(() => {});

        await this.selectDropDownItem(subwil, true).click();
        await responsePromiseSubwil;
        await this.page.waitForTimeout(100);

        await this.pilihRsbDropdown2.click();
        await this.selectDropDownItem(rsb).click();
        await this.page.waitForLoadState('domcontentloaded');
        await this.inputSuhuKelembapan(suhu, kelembapan);
        await this.simpanButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async addSettingSuhuCancel(subwil: string, rsb: string) {
        if (!(await this.settingSuhuMenu.isVisible())) {
            await this.masterMenu.click();
        }
        await this.settingSuhuMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.pilihSubWilayahDropdown.click();

        const responsePromiseSubwil = this.page.waitForResponse(
            (res) => res.request().resourceType() === 'xhr' || res.request().resourceType() === 'fetch',
            { timeout: 5000 }
        ).catch(() => {});

        await this.selectDropDownItem(subwil, true).click();
        await responsePromiseSubwil;
        await this.page.waitForTimeout(100);

        await this.pilihRsbDropdown2.click();
        await this.selectDropDownItem(rsb).click();
        await this.page.waitForLoadState('domcontentloaded');
        await this.resetButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async fiterRsbSettingSuhu(rsb: string) {
        if (!(await this.settingSuhuMenu.isVisible())) {
            await this.masterMenu.click();
        }
        await this.settingSuhuMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.pilihRsbDropdown3.click();
        await this.selectDropDownItem(rsb).click();
        await this.page.waitForLoadState('networkidle');
    }

    async searchSettingSuhu(rsb: string, jam: string) {
        await this.fiterRsbSettingSuhu(rsb);
        await this.filterInput.fill(jam);
        await this.filterInput.press('Enter');
        await this.page.waitForLoadState('domcontentloaded');
    }

    async editSettingSuhu(rsb: string, suhu: string, kelembapan: string) {
        await this.fiterRsbSettingSuhu(rsb);
        await this.editSettingSuhuButton(rsb).first().click();
        await expect(this.inputSuhuEdit).toBeVisible({ timeout: 10000 });
        await this.inputSuhuEdit.fill(suhu);
        await this.inputKelembapanEdit.fill(kelembapan);
        await this.prosesButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async addAlasan(alasan: string) {
        if (!(await this.daftarAlasanIzinMenu.isVisible())) {
            await this.masterMenu.click();
        }
        await this.daftarAlasanIzinMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.namaAlasanInput.fill(alasan);
        await this.simpanButton.click()
        await this.page.waitForLoadState('networkidle');
    }

    async searchAlasanIzin(keyword: string) {
        if (!(await this.daftarAlasanIzinMenu.isVisible())) {
            await this.masterMenu.click();
        }
        await this.daftarAlasanIzinMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.filterInput.fill(keyword);
        await this.filterInput.press('Enter');
        await this.page.waitForLoadState('domcontentloaded');
    }

    async editAlasanIzin(alasan: string, newAlasan: string) {
        await this.editApiKeyArduinoButton(alasan).click();
        await this.namaAlasanInput.fill(newAlasan);
        await this.updateButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async deleteAlasanIzin(alasan: string) {
        await this.deleteApiKeyArduinoButton(alasan).click();
        await this.confirmDeleteButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async addAlasanCancel(alasan: string) {
        if (!(await this.daftarAlasanIzinMenu.isVisible())) {
            await this.masterMenu.click();
        }
        await this.daftarAlasanIzinMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.namaAlasanInput.fill(alasan);
        await this.resetButton.click()
        await this.page.waitForLoadState('networkidle');
    }

    async editAlasanIzinCancel(alasan: string, newAlasan: string) {
        await this.editApiKeyArduinoButton(alasan).click();
        await this.namaAlasanInput.fill(newAlasan);
        await this.resetButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async deleteAlasanIzinCancel(alasan: string) {
        await this.deleteApiKeyArduinoButton(alasan).click();
        await this.cancelDeleteButton.click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    async searchDataPopulasiPetik(keyword: string) {
        if (!(await this.dataPopulasiPetikMenu.isVisible())) {
            await this.dataInputanMenu.click();
            await this.dataPopulasiPetikMenu.click();
            await this.page.waitForLoadState('networkidle');
        }
        await this.dataPopulasiPetikMenu.click()
        await this.page.waitForLoadState('networkidle');
        await this.filterInput.fill(keyword);
        await this.page.waitForLoadState('domcontentloaded');
    }

    async prosesDataAdmin(rsb: string) {
        await this.dataAdminButton(rsb).click();
        await this.page.waitForLoadState('domcontentloaded');
        await this.prosesDataAdminButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async DeleteProsesDataAdmin(rsb: string) {
        await this.dataAdminButton(rsb).click();
        await this.page.waitForLoadState('domcontentloaded');

        this.page.once('dialog', async dialog => {
            expect(dialog.message()).toContain('Hapus data petik admin?');

            await dialog.accept();
        });

        await this.confirmDeleteButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async detailDataInput(rsb: string) {
        await this.detailDataInputanButton(rsb).click();
        await expect(this.page.locator('.modal-content table tbody').last().locator('tr')).toHaveCount(3, { timeout: 10000 });
    }

    async deleteDataPopulasiPetik(rsb: string) {
        await this.deleteApiKeyArduinoButton(rsb).click();
        await this.confirmDeleteButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async deleteDataPopulasiPetikCancel(rsb: string) {
        await this.deleteApiKeyArduinoButton(rsb).click();
        await expect(this.page.locator('#delform')).toBeVisible({timeout: 10000});
        await this.cancelDeleteButton.click();
        await expect(this.page.locator('#delform')).toBeHidden({timeout: 10000});
        await this.page.waitForLoadState('domcontentloaded');
    }

    async filterRsbDataSampling(rsb: string) {
        if (!(await this.dataSamplingMenu.isVisible())) {
            await this.dataInputanMenu.click();
            await this.dataSamplingMenu.click();
            await this.page.waitForLoadState('networkidle');
        }
        await this.dataSamplingMenu.click()
        await this.page.waitForLoadState('networkidle');
        await this.filterRsbDataSamplingDropDown.click();
        await this.selectDropDownItem(rsb, true).click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    async inputBijiGradingAdmin(jumlah: string) {

        const jumlahKolom = await this.allBijiInput.count();

        for (let i = 0; i < jumlahKolom; i++) {
            await this.allBijiInput.nth(i).fill(jumlah);
        }
    }

    async inputDataGradingAdmin(value: string, user: string, subwilRsb: string) {
        await this.filterRsbDataSampling(subwilRsb);
        await this.page.waitForLoadState('domcontentloaded');
        await this.prosesSamplingAdminButton(user).click();
        await this.page.waitForLoadState('networkidle');
        await this.inputBijiGradingAdmin(value);
        await this.updateButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async hitungRekapSurveySubwil(rsb: string): Promise<{
        jumlahRow: number,
        totalPopulasi: number,
        totalPetikan: number,
        totalBeratGram: number
    }> {
        if (!(await this.dataPopulasiPetikMenu.isVisible())) {
            await this.dataInputanMenu.click();
            await this.dataPopulasiPetikMenu.click();
            await this.page.waitForLoadState('networkidle');
        }
        await this.dataPopulasiPetikMenu.click()
        await this.page.waitForLoadState('networkidle');

        const tanggalAkhir = (await this.tanggalInputAkhir.inputValue()).trim();
        const idxSpasiPertama = tanggalAkhir.indexOf(' ');
        const tanggalAwal = idxSpasiPertama > -1
            ? `1 ${tanggalAkhir.slice(idxSpasiPertama + 1)}`
            : tanggalAkhir;
        console.log(`[hitungRekapSurveySubwil] rentang tanggal: "${tanggalAwal}" s/d "${tanggalAkhir}"`);

        await this.tanggalInputAwal.evaluate((el, value) => {
            const input = el as HTMLInputElement;
            input.value = value;
            input.dispatchEvent(new Event('input', { bubbles: true }));
            input.dispatchEvent(new Event('change', { bubbles: true }));
            input.blur();
        }, tanggalAwal);

        await this.tanggalInputAkhir.click();
        await this.page.getByRole('button', { name: 'Today' }).click();

        await this.page.waitForLoadState('domcontentloaded');
        await this.filterInput.fill(rsb);
        await this.filterInput.press('Enter');
        await expect(this.page.getByRole('gridcell', { name: rsb }).first()).toBeVisible({ timeout: 10000 });

        const parseIntCell = async (row: Locator, idx: number): Promise<number> => {
            const text = ((await row.locator('td').nth(idx).textContent()) ?? '0').replace(/[^\d-]/g, '');
            return Number(text || '0');
        };

        const headers = this.dataPopulasiPetikTable().locator('thead th');
        const jumlahHeader = await headers.count();

        let idxRsb = -1;
        let idxPopulasi = -1;
        let idxPetikan = -1;
        let idxBeratGram = -1;
        for (let i = 0; i < jumlahHeader; i++) {
            const textHeader = ((await headers.nth(i).textContent()) ?? '').trim();
            if (textHeader === 'RSB') {
                idxRsb = i;
            }
            if (textHeader === 'Populasi') {
                idxPopulasi = i;
            }
            if (textHeader === 'Petikan') {
                idxPetikan = i;
            }
            if (textHeader === 'Berat (Gr)') {
                idxBeratGram = i;
            }
        }

        if (idxRsb === -1 || idxPopulasi === -1 || idxPetikan === -1 || idxBeratGram === -1) {
            throw new Error(`[hitungRekapSurveySubwil] Kolom tidak ditemukan. idxRsb=${idxRsb}, idxPopulasi=${idxPopulasi}, idxPetikan=${idxPetikan}, idxBeratGram=${idxBeratGram}`);
        }

        console.log(`[hitungRekapSurveySubwil] index kolom -> RSB: ${idxRsb}, Populasi: ${idxPopulasi}, Petikan: ${idxPetikan}, Berat(Gr): ${idxBeratGram}`);

        let jumlahRow = 0;
        let totalPopulasi = 0;
        let totalPetikan = 0;
        let totalBeratGram = 0;
        let nomorHalaman = 1;

        while (true) {
            const rows = this.dataPopulasiPetikRows();
            const jumlahBaris = await rows.count();
            console.log(`[hitungRekapSurveySubwil] proses halaman ke-${nomorHalaman}, jumlah row halaman ini: ${jumlahBaris}`);

            for (let i = 0; i < jumlahBaris; i++) {
                const row = rows.nth(i);
                const cells = row.locator('td');
                const jumlahCell = await cells.count();

                if (jumlahCell <= Math.max(idxRsb, idxPopulasi, idxPetikan, idxBeratGram)) {
                    continue;
                }

                const rsbText = ((await cells.nth(idxRsb).textContent()) ?? '').trim();
                if (!rsbText.includes(rsb)) {
                    continue;
                }

                jumlahRow += 1;
                const populasiValue = await parseIntCell(row, idxPopulasi);
                const petikanValue = await parseIntCell(row, idxPetikan);
                const beratGramValue = await parseIntCell(row, idxBeratGram);
                totalPopulasi += populasiValue;
                totalPetikan += petikanValue;
                totalBeratGram += beratGramValue;
                console.log(`[hitungRekapSurveySubwil] match row #${i + 1} (halaman ${nomorHalaman}) | RSB: "${rsbText}" | Populasi: ${populasiValue} | Petikan: ${petikanValue} | Berat(Gr): ${beratGramValue} | total sementara -> Populasi: ${totalPopulasi}, Petikan: ${totalPetikan}, Berat(Gr): ${totalBeratGram}`);
            }

            const tombolNext = this.dataPopulasiPetikNextPageButton();
            const nextVisible = await tombolNext.isVisible().catch(() => false);
            if (!nextVisible) {
                break;
            }

            const nextClass = (await tombolNext.getAttribute('class')) ?? '';
            if (nextClass.includes('disabled')) {
                break;
            }

            await tombolNext.click();
            await this.page.waitForTimeout(500);
            nomorHalaman += 1;
        }

        console.log(`[hitungRekapSurveySubwil] selesai -> jumlahRow: ${jumlahRow}, totalPopulasi: ${totalPopulasi}, totalPetikan: ${totalPetikan}, totalBeratGram: ${totalBeratGram}`);
        return {
            jumlahRow,
            totalPopulasi,
            totalPetikan,
            totalBeratGram
        };

    }

    async rekapSurveySubwilayah(wilayah: string, subwil: string) {
        await this.laporanMenu.click();
        await this.rekapSurveySubwilMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.pilihWilayahDropDown.click();

        const responsePromiseWilayah = this.page.waitForResponse(
            (res) => res.request().resourceType() === 'xhr' || res.request().resourceType() === 'fetch',
            { timeout: 5000 }
        ).catch(() => {});

        await this.selectDropDownItem(wilayah).click();
        await responsePromiseWilayah;
        await this.page.waitForTimeout(100);

        await this.pilihSubWilayahDropDown.click();
        await this.selectDropDownItem(subwil).click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    async rekapAuditorTahun(user: string) {
        await this.laporanMenu.click();
        await this.rekapSurveyAuditorTahun.click();
        await this.page.waitForLoadState('networkidle');
        await this.userDropDown.click();
        await this.selectDropDownItem(user, true).click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    async gantiPassword(user: string, passwordLama: string, passwordBaru: string, konfirmasiPassword: string) {
        await this.profileMenu(user).click();
        await expect(this.gantiPasswordMenu).toBeVisible({ timeout: 10000 });
        await this.gantiPasswordMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.passwordLamaInput.fill(passwordLama);
        await this.passwordBaruInput.fill(passwordBaru);
        await this.konfirmasiPasswordInput.fill(konfirmasiPassword);
        await this.submitButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async gantiPasswordFailed(user: string, passwordLama: string, passwordBaru: string, konfirmasiPassword: string, option: {
        kosong?: string
    }) {
        await this.profileMenu(user).click();
        await expect(this.gantiPasswordMenu).toBeVisible({ timeout: 10000 });
        await this.gantiPasswordMenu.click();
        await this.page.waitForLoadState('networkidle');
        if (option.kosong == 'Password Lama') {
            await this.passwordBaruInput.fill(passwordBaru);
            await this.konfirmasiPasswordInput.fill(konfirmasiPassword);
        } else if (option.kosong == 'Konfirmasi Password') {
            await this.passwordLamaInput.fill(passwordLama);
            await this.passwordBaruInput.fill(passwordBaru);
        } else {
            await this.passwordLamaInput.fill(passwordLama);
            await this.passwordBaruInput.fill(passwordBaru);
            await this.konfirmasiPasswordInput.fill(konfirmasiPassword);
        }
        await this.submitButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async logout(user: string) {
        await this.profileMenu(user).click();
        await this.logoutButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async inputGrading(rsb: string, noKartu: string) {
        await this.dataGradingDropDownMenu.click();
        await this.dataGradingMenu.click();
        const panelFilterTanggalGrading = this.page.locator('div:has(h4:has-text("Date - Grading RSB"))').first();
        const tanggalAwalGradingInput = panelFilterTanggalGrading
            .locator('div:has-text("Dari Tanggal") input[type="text"]')
            .first();
        const tanggalAkhirGradingInput = panelFilterTanggalGrading
            .locator('div:has-text("Sampai Tanggal") input[type="text"]')
            .first();

        await expect(tanggalAwalGradingInput).toBeVisible({ timeout: 10000 });
        await tanggalAwalGradingInput.evaluate((el, value) => {
            const input = el as HTMLInputElement;
            input.value = value;
            input.dispatchEvent(new Event('input', { bubbles: true }));
            input.dispatchEvent(new Event('change', { bubbles: true }));
        }, '2024-01-01');
        await tanggalAkhirGradingInput.click();
        await this.filterButton.click();

        await this.page.waitForLoadState('networkidle');
        if(await this.deleteApiKeyArduinoButton(noKartu).isVisible()) {
            await this.deleteApiKeyArduinoButton(noKartu).click();
            await expect(this.page.locator('#delform')).toBeVisible({timeout: 10000});
            await this.confirmDeleteButton.click();
            await this.page.waitForLoadState('networkidle');
            await expect(this.page.locator('#delform')).toBeHidden({timeout: 10000});
        }

        if(!(await this.inputGradingMenu.isVisible())) {
            await this.dataGradingDropDownMenu.click();
            await this.inputGradingMenu.click();
            await this.page.waitForLoadState('networkidle');
        }
        await this.inputGradingMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.pilihRsbGradingDropdown.click();
        await this.selectDropDownItem(rsb).click();
        await this.noKartuInput.fill(noKartu);

        this.page.once('dialog', async dialog => {
            expect(dialog.message()).toContain('Jalankan Cek Grade');
            await dialog.accept();
        });

        const responsePromise = this.page.waitForResponse(
            (res) => res.request().resourceType() === 'xhr' || res.request().resourceType() === 'fetch',
            { timeout: 15000 }
        ).catch(() => { });

        await this.cekApiButton.click();

        await responsePromise;
        await this.page.waitForTimeout(100);

        await this.tanggalGradeInput.click();
        await this.page.getByRole('button', { name: 'Today' }).click();
        await this.simpanButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async inputGradingUsedCard(rsb: string, noKartu: string) {
        if(!(await this.inputGradingMenu.isVisible())) {
            await this.dataGradingDropDownMenu.click();
            await this.inputGradingMenu.click();
            await this.page.waitForLoadState('networkidle');
        }
        await this.inputGradingMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.pilihRsbGradingDropdown.click();
        await this.selectDropDownItem(rsb).click();
        await this.noKartuInput.fill(noKartu);

        this.page.once('dialog', async dialog => {
            expect(dialog.message()).toContain('Jalankan Cek Grade');
            await dialog.accept();
        });

        const responsePromise = this.page.waitForResponse(
            (res) => res.request().resourceType() === 'xhr' || res.request().resourceType() === 'fetch',
            { timeout: 15000 }
        ).catch(() => { });

        await this.cekApiButton.click();

        await responsePromise;
        await this.page.waitForTimeout(100);
        await this.simpanButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async inputGradingFailed(rsb: string, noKartu: string) {
        await this.dataGradingDropDownMenu.click();
        await this.inputGradingMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.pilihRsbGradingDropdown.click();
        await this.selectDropDownItem(rsb).click();
        await this.noKartuInput.fill(noKartu);

        this.page.once('dialog', async dialog => {
            expect(dialog.message()).toContain('Jalankan Cek Grade');
            await dialog.accept();
        });

        await this.cekApiButton.click();
    }

    async editDataGrading(noKartu: string) {
        if (!(await this.dataGradingMenu.isVisible())) {
            await this.dataGradingDropDownMenu.click();
        }
        await this.dataGradingMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.editButton(noKartu).click();
        await this.page.waitForLoadState('networkidle');
        await this.tanggalTimbangInput.click();
        await this.page.getByRole('button', { name: 'Today' }).click();
        await this.updateButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async deleteDataGrading(noKartu: string) {
        if (!(await this.dataGradingMenu.isVisible())) {
            await this.dataGradingDropDownMenu.click()
        }
        await this.dataGradingMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.deleteApiKeyArduinoButton(noKartu).click();
        await this.confirmDeleteButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async deleteDataGradingCancel(noKartu: string) {
        if (!(await this.dataGradingMenu.isVisible())) {
            await this.dataGradingDropDownMenu.click()
        }
        await this.dataGradingMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.deleteApiKeyArduinoButton(noKartu).click();
        await this.cancelDeleteButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async tambahGradeMasterV2(data: {
        nama: string,
        grup: string,
        bentuk: string,
        warna: string,
        bulu: string,
        hargaBeli: string,
        hargaJual: string
    }) {
        if (!(await this.masterGradeV2Menu.isVisible())) {
            await this.dataGradingDropDownMenu.click();
        }
        await this.masterGradeV2Menu.click();
        await this.page.waitForLoadState('networkidle');

        await this.namaGradeInput.fill(data.nama);
        await this.groupGradeInput.fill(data.grup);
        await this.bentukInput.fill(data.bentuk);
        await this.warnaInput.fill(data.warna);
        await this.buluInput.fill(data.bulu);
        await this.hargaBeliInput.fill(data.hargaBeli);
        await this.hargaJualInput.fill(data.hargaJual);

        await this.simpanButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async tambahGradeMasterV2Reset(data: {
        nama: string,
        grup: string,
        bentuk: string,
        warna: string,
        bulu: string,
        hargaBeli: string,
        hargaJual: string
    }) {
        if (!(await this.masterGradeV2Menu.isVisible())) {
            await this.dataGradingDropDownMenu.click();
        }

        await this.masterGradeV2Menu.click();
        await this.page.waitForLoadState('networkidle');

        await this.namaGradeInput.fill(data.nama);
        await this.groupGradeInput.fill(data.grup);
        await this.bentukInput.fill(data.bentuk);
        await this.warnaInput.fill(data.warna);
        await this.buluInput.fill(data.bulu);
        await this.hargaBeliInput.fill(data.hargaBeli);
        await this.hargaJualInput.fill(data.hargaJual);

        await this.resetButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async searchMasterGradeV2(keyword: string) {
        if (!(await this.masterGradeV2Menu.isVisible())) {
            await this.dataGradingDropDownMenu.click();
        }
        await this.masterGradeV2Menu.click();
        await this.page.waitForLoadState('networkidle');

        await this.filterInput.fill(keyword);
        await this.page.waitForLoadState('domcontentloaded');
    }

    async editMasterGradeV2(data: {
        nama: string,
        grup: string,
        bentuk: string,
        warna: string,
        bulu: string,
        hargaBeli: string,
        hargaJual: string
    }) {
        await this.editApiKeyArduinoButton(data.nama).click();
        await this.page.waitForLoadState('domcontentloaded');

        await this.namaGradeInput.fill(data.nama);
        await this.groupGradeInput.fill(data.grup);
        await this.bentukInput.fill(data.bentuk);
        await this.warnaInput.fill(data.warna);
        await this.buluInput.fill(data.bulu);
        await this.hargaBeliInput.fill(data.hargaBeli);
        await this.hargaJualInput.fill(data.hargaJual);

        await this.updateButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async editMasterGradeV2Cancel(data: {
        nama: string,
        grup: string,
        bentuk: string,
        warna: string,
        bulu: string,
        hargaBeli: string,
        hargaJual: string
    }) {
        await this.editApiKeyArduinoButton(data.nama).click();
        await this.page.waitForLoadState('domcontentloaded');

        await this.namaGradeInput.fill(data.nama);
        await this.groupGradeInput.fill(data.grup);
        await this.bentukInput.fill(data.bentuk);
        await this.warnaInput.fill(data.warna);
        await this.buluInput.fill(data.bulu);
        await this.hargaBeliInput.fill(data.hargaBeli);
        await this.hargaJualInput.fill(data.hargaJual);

        await this.resetButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async deleteMasterGradeV2(keyword: string) {
        await this.deleteApiKeyArduinoButton(keyword).click();
        await this.confirmDeleteButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async deleteMasterGradeV2Cancel(keyword: string) {
        await this.deleteApiKeyArduinoButton(keyword).click();
        await this.cancelDeleteButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async filterGrupMasterGrade(grup: string) {
        if (!(await this.masterGradeMenu.isVisible())) {
            await this.dataGradingDropDownMenu.click();
        }
        await this.masterGradeMenu.click();
        await this.page.waitForLoadState('networkidle');

        await this.filterGrup.click();
        await this.selectDropDownItem(grup).click();
        await this.page.waitForLoadState('networkidle');
    }

    async searchMasterGrade(keyword: string) {
        if (!(await this.masterGradeMenu.isVisible())) {
            await this.dataGradingDropDownMenu.click();
        }
        await this.masterGradeMenu.click();
        await this.page.waitForLoadState('networkidle');

        await this.filterInput.fill(keyword);
        await this.page.waitForLoadState('networkidle');
    }

    async updateDataMasterGrade() {
        if (!(await this.masterGradeMenu.isVisible())) {
            await this.dataGradingDropDownMenu.click();
        }
        await this.masterGradeMenu.click();
        await this.page.waitForLoadState('networkidle');

        this.page.once('dialog', async dialog => {
            expect(dialog.message()).toContain('Update Data Grade?');
            await dialog.accept();
        });

        await this.updateDataButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async filterWilayahTargetRsb(wilayah: string) {
        await this.settingTargetRsbMenu.click();
        await this.page.waitForLoadState('networkidle');

        await this.filterWilayahTargetRsbInput.click();
        await this.selectDropDownItem(wilayah, true).click();
        await this.filterButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async filterSubwilTargetRsb(wilayah: string, subwil: string) {
        await this.settingTargetRsbMenu.click();
        await this.page.waitForLoadState('networkidle');

        await this.filterWilayahTargetRsbInput.click();

        const responsePromise = this.page.waitForResponse(
            (res) => res.request().resourceType() === 'xhr' || res.request().resourceType() === 'fetch',
            { timeout: 10000 }
        ).catch(() => { });

        await this.selectDropDownItem(wilayah, true).click();

        await responsePromise;
        await this.page.waitForTimeout(100);

        await this.filterSubwilayahTargetRsbInput.click();
        await this.selectDropDownItem(subwil).click();
        await this.filterButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async resetFilterTargetRsb(wilayah: string, subwil: string) {
        await this.settingTargetRsbMenu.click();
        await this.page.waitForLoadState('networkidle');

        await this.filterWilayahTargetRsbInput.click();

        const responsePromise = this.page.waitForResponse(
            (res) => res.request().resourceType() === 'xhr' || res.request().resourceType() === 'fetch',
            { timeout: 10000 }
        ).catch(() => { });

        await this.selectDropDownItem(wilayah, true).click();

        await responsePromise;
        await this.page.waitForTimeout(100);

        await this.filterSubwilayahTargetRsbInput.click();
        await this.selectDropDownItem(subwil).click();
        await this.resetButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async addSettingTargetRsb(wilayah: string, subwil: string, rsb: string, targetPetikPop: string, realPop: string) {
        await this.filterSubwilTargetRsb(wilayah, subwil);

        await expect(this.targetPetikPopInput(rsb)).toBeVisible({ timeout: 10000 });

        await this.targetPetikPopInput(rsb).fill(targetPetikPop);
        await this.populasiSebenarnyaInput(rsb).fill(realPop);

        await this.simpanSemuaButton.click();

        await this.page.waitForLoadState('networkidle');
    }

    async searchLog(keyword: string) {
        await this.logLoginLogoutmenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.filterInput.fill(keyword);
        await this.page.waitForLoadState('domcontentloaded');
    }

    async accessLogMenu() {
        await this.logLoginLogoutmenu.click();
        await this.page.waitForLoadState('networkidle');
    }

    async statistikSuhuKelembapan(rsb: string, periode: string) {
        await this.statistikMenu.click();
        await this.statistikSuhuKelembapanMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.pilihRsbDropdown2.click();
        await this.selectDropDownItem(rsb).click();
        await this.page.waitForLoadState('networkidle');
        await this.pilihPeriode.click();
        await this.selectDropDownItem(periode).click()
        await this.page.waitForLoadState('networkidle');
    }

    async hitungPopulasiPetik() {
        if (!(await this.dataPopulasiPetikMenu.isVisible())) {
            await this.dataInputanMenu.click();
            await this.dataPopulasiPetikMenu.click();
            await this.page.waitForLoadState('networkidle');
        }
        await this.dataPopulasiPetikMenu.click();
        await this.page.waitForLoadState('networkidle');

        const parseNumber = (raw: string | null | undefined): number => {
            const text = (raw ?? '').replace(/[^\d-]/g, '');
            return Number(text || '0');
        };

        const gotoFirstTablePage = async () => {
            const prevButton = this.page
                .locator('#DataTables_Table_0_wrapper .dataTables_paginate a.paginate_button.previous')
                .first();

            while (true) {
                const visible = await prevButton.isVisible().catch(() => false);
                if (!visible) {
                    break;
                }

                const className = (await prevButton.getAttribute('class')) ?? '';
                if (className.includes('disabled')) {
                    break;
                }

                await prevButton.click();
                await this.page.waitForTimeout(300);
            }
        };

        const nextTablePage = async (): Promise<boolean> => {
            const currentPageButton = this.page
                .locator('#DataTables_Table_0_wrapper .dataTables_paginate span a.paginate_button.current')
                .first();
            const currentPageBefore = ((await currentPageButton.textContent()) ?? '').trim();

            const nextButton = this.page
                .locator('#DataTables_Table_0_wrapper .dataTables_paginate a.paginate_button.next')
                .last();
            const visible = await nextButton.isVisible().catch(() => false);
            if (!visible) {
                return false;
            }

            const className = (await nextButton.getAttribute('class')) ?? '';
            if (className.includes('disabled')) {
                return false;
            }

            await nextButton.click();
            await expect.poll(async () => {
                const currentAfter = ((await currentPageButton.textContent()) ?? '').trim();
                return currentAfter;
            }, { timeout: 10000 }).not.toBe(currentPageBefore);
            return true;
        };

        const tanggalAkhir = (await this.tanggalInputAkhir.inputValue()).trim();
        const idxSpasiPertama = tanggalAkhir.indexOf(' ');
        const tanggalAwal = idxSpasiPertama > -1
            ? `1 ${tanggalAkhir.slice(idxSpasiPertama + 1)}`
            : tanggalAkhir;

        await this.tanggalInputAwal.evaluate((el, value) => {
            const input = el as HTMLInputElement;
            input.value = value;
            input.dispatchEvent(new Event('input', { bubbles: true }));
            input.dispatchEvent(new Event('change', { bubbles: true }));
            input.blur();
        }, tanggalAwal);

        await this.tanggalInputAkhir.click();
        await this.page.getByRole('button', { name: 'Today' }).click();
        await this.page.waitForLoadState('domcontentloaded');

        const headers = this.dataPopulasiPetikTable().locator('thead th');
        const jumlahHeader = await headers.count();
        let idxRsb = -1;
        let idxPopulasi = -1;
        let idxPetikan = -1;
        let idxBeratGram = -1;

        for (let i = 0; i < jumlahHeader; i++) {
            const textHeader = ((await headers.nth(i).textContent()) ?? '').trim();
            if (textHeader === 'RSB') {
                idxRsb = i;
            }
            if (textHeader === 'Populasi') {
                idxPopulasi = i;
            }
            if (textHeader === 'Petikan') {
                idxPetikan = i;
            }
            if (textHeader === 'Berat (Gr)') {
                idxBeratGram = i;
            }
        }

        if (idxRsb === -1 || idxPopulasi === -1 || idxPetikan === -1 || idxBeratGram === -1) {
            throw new Error(`[hitungPopulasiPetik] Kolom tidak ditemukan. idxRsb=${idxRsb}, idxPopulasi=${idxPopulasi}, idxPetikan=${idxPetikan}, idxBeratGram=${idxBeratGram}`);
        }

        await gotoFirstTablePage();

        let totalPetikanKolom = 0;
        let totalBeratGram = 0;
        const editEntries: Array<{ rsb: string, href: string }> = [];

        while (true) {
            const rows = this.dataPopulasiPetikRows();
            const jumlahBaris = await rows.count();

            for (let i = 0; i < jumlahBaris; i++) {
                const row = rows.nth(i);
                const cells = row.locator('td');
                const jumlahCell = await cells.count();

                if (jumlahCell <= Math.max(idxRsb, idxPopulasi, idxPetikan, idxBeratGram)) {
                    continue;
                }

                const rsb = ((await cells.nth(idxRsb).textContent()) ?? '').trim();
                if (!rsb || rsb.includes('No matching records found')) {
                    continue;
                }

                totalPetikanKolom += parseNumber(await cells.nth(idxPetikan).textContent());
                totalBeratGram += parseNumber(await cells.nth(idxBeratGram).textContent());

                const editLink = row.locator('a[href*="/updatepopulasipetik/"]').first();
                const href = await editLink.getAttribute('href');
                if (href) {
                    editEntries.push({ rsb, href });
                }
            }

            const hasNext = await nextTablePage();
            if (!hasNext) {
                break;
            }
        }

        await gotoFirstTablePage();
        const headerPopulasi = this.page
            .getByRole('columnheader', { name: /Populasi: activate to sort column/i })
            .first();
        await expect(headerPopulasi).toBeVisible({ timeout: 10000 });

        for (let i = 0; i < 3; i++) {
            const className = (await headerPopulasi.getAttribute('class')) ?? '';
            const ariaSort = (await headerPopulasi.getAttribute('aria-sort')) ?? '';
            if (className.includes('sorting_desc') || ariaSort === 'descending') {
                break;
            }
            await headerPopulasi.scrollIntoViewIfNeeded();
            await headerPopulasi.click({ force: true });
            await this.page.waitForLoadState('domcontentloaded');
        }

        let populasiTerbesar = 0;
        const jumlahBarisHalamanPertama = await this.dataPopulasiPetikRows().count();
        if (jumlahBarisHalamanPertama > 0) {
            populasiTerbesar = parseNumber(
                await this.dataPopulasiPetikRows().first().locator('td').nth(idxPopulasi).textContent()
            );
        }

        let inapTerbesar = 0;
        let totalTetasan = 0;
        let totalRampasan = 0;
        const totalEntries = editEntries.length;
        const startedAt = Date.now();
        console.log(`[hitungPopulasiPetik] mulai ambil inap/tetasan/rampasan via request edit. total data: ${totalEntries}`);

        for (let i = 0; i < totalEntries; i++) {
            const entry = editEntries[i];
            const editHrefRaw = entry.href;
            const editHref = editHrefRaw.startsWith('http')
                ? editHrefRaw
                : new URL(editHrefRaw, this.page.url()).toString();

            if (i === 0 || (i + 1) % 10 === 0 || i === totalEntries - 1) {
                const elapsedSeconds = ((Date.now() - startedAt) / 1000).toFixed(1);
                console.log(`[hitungPopulasiPetik] progress request edit ${i + 1}/${totalEntries} | elapsed ${elapsedSeconds}s | rsb: "${entry.rsb}"`);
            }

            const response = await this.page.request.get(editHref);
            if (!response.ok()) {
                console.log(`[hitungPopulasiPetik] warning response tidak ok pada index ${i + 1}: ${response.status()} -> ${editHref}`);
                continue;
            }

            const html = await response.text();
            const inapMatchDirect = html.match(/name=["']inap["'][^>]*value=["']([^"']*)["']/i);
            const inapMatchReverse = html.match(/value=["']([^"']*)["'][^>]*name=["']inap["']/i);
            const inapRaw = inapMatchDirect?.[1] ?? inapMatchReverse?.[1] ?? '0';
            const nilaiInap = parseNumber(inapRaw);
            if (nilaiInap > inapTerbesar) {
                inapTerbesar = nilaiInap;
            }
            const tetasanMatchDirect = html.match(/name=["']tetasan["'][^>]*value=["']([^"']*)["']/i)
                ?? html.match(/id=["']datatetasan["'][^>]*value=["']([^"']*)["']/i);
            const tetasanMatchReverse = html.match(/value=["']([^"']*)["'][^>]*name=["']tetasan["']/i)
                ?? html.match(/value=["']([^"']*)["'][^>]*id=["']datatetasan["']/i);
            const rampasanMatchDirect = html.match(/name=["']rampasan["'][^>]*value=["']([^"']*)["']/i)
                ?? html.match(/id=["']datarampasan["'][^>]*value=["']([^"']*)["']/i);
            const rampasanMatchReverse = html.match(/value=["']([^"']*)["'][^>]*name=["']rampasan["']/i)
                ?? html.match(/value=["']([^"']*)["'][^>]*id=["']datarampasan["']/i);

            totalTetasan += parseNumber(tetasanMatchDirect?.[1] ?? tetasanMatchReverse?.[1] ?? '0');
            totalRampasan += parseNumber(rampasanMatchDirect?.[1] ?? rampasanMatchReverse?.[1] ?? '0');
        }
        const elapsedDoneSeconds = ((Date.now() - startedAt) / 1000).toFixed(1);
        console.log(`[hitungPopulasiPetik] selesai ambil inap/tetasan/rampasan via request edit. durasi: ${elapsedDoneSeconds}s`);
        const totalPetikan = totalTetasan + totalRampasan;

        this.hitungPopulasiPetikResult = {
            tanggalAwal,
            tanggalAkhir,
            jumlahRsb: editEntries.length,
            inapTerbesar,
            totalPetikanKolom,
            populasiTerbesar,
            totalPetikan,
            totalBeratGram,
            totalRampasan,
            totalTetasan,
            totalTetasanRampasan: totalTetasan + totalRampasan
        };

        console.log('[hitungPopulasiPetik] hasil hitung:', this.hitungPopulasiPetikResult);
        return;
    }

    async statistikPopulasiPetik(periode: string) {
        await this.statistikMenu.click();
        await this.statistikSuhuKelembapanMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.statistikPopPetikMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.pilihPeriode.click();
        await this.selectDropDownItem(periode).click();
        await this.submitFilterButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async hitungDataBiaya() {
        await this.dataBiayaMenu.click();
        await this.page.waitForLoadState('networkidle');

        const now = new Date();
        const currentMonth = now.getMonth() + 1;
        const currentYear = now.getFullYear();

        const table = this.page.locator('#DataTables_Table_0');
        await expect(table).toBeVisible({ timeout: 15000 });

        const dateCandidates = ['tanggal', 'tgl', 'createdat', 'waktu'];
        const amountCandidates = ['jumlah', 'jumlahnominal', 'nominal', 'biaya', 'total'];
        const idxTanggal = await this.findHeaderIndexByCandidates(table, dateCandidates);
        const idxJumlah = await this.findHeaderIndexByCandidates(table, amountCandidates);

        if (idxTanggal === -1 || idxJumlah === -1) {
            throw new Error(`[hitungDataBiaya] Kolom tanggal/jumlah tidak ditemukan. idxTanggal=${idxTanggal}, idxJumlah=${idxJumlah}`);
        }

        const wrapperSelector = '#DataTables_Table_0_wrapper';
        const tanggalHeader = table.locator('thead th').nth(idxTanggal);
        for (let i = 0; i < 3; i++) {
            const className = (await tanggalHeader.getAttribute('class')) ?? '';
            const ariaSort = (await tanggalHeader.getAttribute('aria-sort')) ?? '';
            if (className.includes('sorting_desc') || ariaSort === 'descending') {
                break;
            }
            await tanggalHeader.scrollIntoViewIfNeeded();
            await tanggalHeader.click({ force: true });
            await this.page.waitForLoadState('domcontentloaded');
        }

        await this.gotoFirstDataTablePage(wrapperSelector);

        let totalBiaya = 0;
        let jumlahBarisBulanAktif = 0;
        let foundCurrentMonthData = false;

        while (true) {
            const rows = table.locator('tbody tr');
            const rowCount = await rows.count();
            let pageHasCurrentMonthData = false;
            let pageHasOlderData = false;

            for (let i = 0; i < rowCount; i++) {
                const row = rows.nth(i);
                const cells = row.locator('td');
                const cellCount = await cells.count();

                if (cellCount <= Math.max(idxTanggal, idxJumlah)) {
                    continue;
                }

                const tanggalText = (await cells.nth(idxTanggal).textContent()) ?? '';
                if (tanggalText.toLowerCase().includes('no matching records found')) {
                    continue;
                }

                const dateParts = this.parseDateMonthYear(tanggalText);
                if (!dateParts) {
                    continue;
                }

                if (dateParts.month !== currentMonth || dateParts.year !== currentYear) {
                    const rowKey = (dateParts.year * 100) + dateParts.month;
                    const currentKey = (currentYear * 100) + currentMonth;
                    if (rowKey < currentKey) {
                        pageHasOlderData = true;
                    }
                    continue;
                }

                const jumlahText = await cells.nth(idxJumlah).textContent();
                totalBiaya += this.parseNominalCurrency(jumlahText);
                jumlahBarisBulanAktif += 1;
                pageHasCurrentMonthData = true;
                foundCurrentMonthData = true;
            }

            if (foundCurrentMonthData && !pageHasCurrentMonthData && pageHasOlderData) {
                break;
            }

            const hasNextPage = await this.gotoNextDataTablePage(wrapperSelector);
            if (!hasNextPage) {
                break;
            }
        }

        this.hitungDataBiayaResult = {
            bulan: currentMonth,
            tahun: currentYear,
            totalBiaya,
            jumlahBarisBulanAktif
        };

        console.log('[hitungDataBiaya] hasil hitung:', this.hitungDataBiayaResult);
    }

    async statistikBiaya() {
        await this.statistikMenu.click();
        await this.statistikBiayaMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.pilihPeriode.click();

        await this.selectDropDownItem('Bulanan').click();

        const tanggalAkhir = (await this.tanggalInputAkhir.inputValue()).trim();
        const idxSpasiPertama = tanggalAkhir.indexOf(' ');
        const tanggalAwal = idxSpasiPertama > -1
            ? `1 ${tanggalAkhir.slice(idxSpasiPertama + 1)}`
            : tanggalAkhir;

        await this.tanggalInputAwal.evaluate((el, value) => {
            const input = el as HTMLInputElement;
            input.value = value;
            input.dispatchEvent(new Event('input', { bubbles: true }));
            input.dispatchEvent(new Event('change', { bubbles: true }));
            input.blur();
        }, tanggalAwal);

        await this.tanggalInputAkhir.click();
        await this.page.getByRole('button', { name: 'Today' }).click();

        const submitVisible = await this.submitFilterButton.isVisible().catch(() => false);
        if (submitVisible) {
            await this.submitFilterButton.click();
        }

        await this.page.waitForLoadState('networkidle');
    }

    async hitungGrafikPopulasi(rsb: string) {
        await this.dataInputanMenu.click();
        await this.dataPopulasiPetikMenu.click();
        await this.page.waitForLoadState('networkidle');

        const now = new Date();
        const currentYear = now.getFullYear();
        const rawTanggalAkhir = (await this.tanggalInputAkhir.inputValue()).trim();

        const tanggalAwalTahun = (() => {
            if (/^\d{4}[-/]\d{1,2}[-/]\d{1,2}$/.test(rawTanggalAkhir)) {
                return `${currentYear}-01-01`;
            }

            const dmyMatch = rawTanggalAkhir.match(/^(\d{1,2})([-/])(\d{1,2})\2(\d{2,4})$/);
            if (dmyMatch) {
                const separator = dmyMatch[2];
                return `01${separator}01${separator}${currentYear}`;
            }

            const monthNameFormat = rawTanggalAkhir.match(/^\d{1,2}\s+([a-zA-Z]+)\s+\d{4}$/);
            if (monthNameFormat) {
                const sampleMonth = monthNameFormat[1].toLowerCase();
                const englishMonths = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
                if (englishMonths.includes(sampleMonth)) {
                    return `1 January ${currentYear}`;
                }
                return `1 Januari ${currentYear}`;
            }

            return `1 Januari ${currentYear}`;
        })();

        await this.tanggalInputAwal.evaluate((el, value) => {
            const input = el as HTMLInputElement;
            input.value = value;
            input.dispatchEvent(new Event('input', { bubbles: true }));
            input.dispatchEvent(new Event('change', { bubbles: true }));
            input.blur();
        }, tanggalAwalTahun);

        await this.tanggalInputAkhir.click();
        await this.page.getByRole('button', { name: 'Today' }).click();
        await this.page.waitForLoadState('domcontentloaded');

        await this.filterInput.fill(rsb);
        await this.filterInput.press('Enter');
        await this.page.waitForLoadState('domcontentloaded');

        const table = this.dataPopulasiPetikTable();
        await expect(table).toBeVisible({ timeout: 15000 });

        const dateCandidates = ['tanggal', 'tgl', 'createdat', 'waktu'];
        const populasiCandidates = ['populasi', 'totalpopulasi'];
        const rsbCandidates = ['rsb', 'nama rsb', 'rumah burung'];
        const idxTanggal = await this.findHeaderIndexByCandidates(table, dateCandidates);
        const idxPopulasi = await this.findHeaderIndexByCandidates(table, populasiCandidates);
        const idxRsb = await this.findHeaderIndexByCandidates(table, rsbCandidates);

        if (idxTanggal === -1 || idxPopulasi === -1 || idxRsb === -1) {
            throw new Error(`[hitungGrafikPopulasi] Kolom tanggal/populasi/rsb tidak ditemukan. idxTanggal=${idxTanggal}, idxPopulasi=${idxPopulasi}, idxRsb=${idxRsb}`);
        }

        const parseNumber = (raw: string | null | undefined): number => {
            const text = (raw ?? '').replace(/[^\d-]/g, '');
            return Number(text || '0');
        };

        const wrapperSelector = '#DataTables_Table_0_wrapper';
        await this.gotoFirstDataTablePage(wrapperSelector);

        const totalPerBulan = Array.from({ length: 13 }, () => 0);
        while (true) {
            const rows = table.locator('tbody tr');
            const rowCount = await rows.count();

            for (let i = 0; i < rowCount; i++) {
                const row = rows.nth(i);
                const cells = row.locator('td');
                const cellCount = await cells.count();

                if (cellCount <= Math.max(idxTanggal, idxPopulasi, idxRsb)) {
                    continue;
                }

                const firstCellText = (await cells.nth(0).textContent()) ?? '';
                if (firstCellText.toLowerCase().includes('no matching records found')) {
                    continue;
                }

                const rsbText = (await cells.nth(idxRsb).textContent()) ?? '';
                if (rsbText.trim().toLowerCase() !== rsb.trim().toLowerCase()) {
                    continue;
                }

                const tanggalText = (await cells.nth(idxTanggal).textContent()) ?? '';

                const dateParts = this.parseDateMonthYear(tanggalText);
                if (!dateParts || dateParts.year !== currentYear || dateParts.month < 1 || dateParts.month > 12) {
                    continue;
                }

                const populasiValue = parseNumber(await cells.nth(idxPopulasi).textContent());
                totalPerBulan[dateParts.month] += populasiValue;
            }

            const hasNextPage = await this.gotoNextDataTablePage(wrapperSelector);
            if (!hasNextPage) {
                break;
            }
        }

        const namaBulan = ['-', 'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
        const sumRange = (startMonth: number, endMonth: number): number => {
            let total = 0;
            for (let m = startMonth; m <= endMonth; m++) {
                total += totalPerBulan[m];
            }
            return total;
        };

        const peakInRange = (startMonth: number, endMonth: number): { bulan: string, total: number } => {
            let maxValue = 0;
            let monthIndex = -1;
            for (let m = startMonth; m <= endMonth; m++) {
                if (totalPerBulan[m] > maxValue) {
                    maxValue = totalPerBulan[m];
                    monthIndex = m;
                }
            }
            if (monthIndex === -1 || maxValue === 0) {
                return { bulan: '-', total: 0 };
            }
            return { bulan: namaBulan[monthIndex], total: maxValue };
        };

        this.hitungGrafikPopulasiResult = {
            tahun: currentYear,
            tanggalAwal: tanggalAwalTahun,
            tanggalAkhir: (await this.tanggalInputAkhir.inputValue()).trim(),
            totalJanuariMaret: sumRange(1, 3),
            totalAprilJuni: sumRange(4, 6),
            totalJuliSeptember: sumRange(7, 9),
            totalOktoberDesember: sumRange(10, 12),
            puncakJanuariMaret: peakInRange(1, 3),
            puncakAprilJuni: peakInRange(4, 6),
            puncakJuliSeptember: peakInRange(7, 9),
            puncakOktoberDesember: peakInRange(10, 12)
        };

        console.log('[hitungGrafikPopulasi] hasil hitung:', this.hitungGrafikPopulasiResult);

    }

    async statistikGrafikPopulasi(subwil: string, rsb: string) {
        await this.statistikMenu.click();
        await this.statistikGrafikPopulasiMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.pilihSubWilayahDropDown.click();

        const responsePromise = this.page.waitForResponse(
            (res) => res.request().resourceType() === 'xhr' || res.request().resourceType() === 'fetch',
            { timeout: 10000 }
        ).catch(() => { });

        await this.selectDropDownItem(subwil, true).click();

        await responsePromise;
        await this.page.waitForTimeout(100);

        await this.pilihRsbDropdown2.click();
        await this.selectDropDownItem(rsb, true).click();

        await this.page.waitForLoadState('networkidle');

    }

    async addVersion(aplikasi: string, versi: string, url: string) {
        await this.searchVersion(versi);
        if(await this.deleteApiKeyArduinoButton(versi).isVisible()) {
            await this.deleteApiKeyArduinoButton(versi).click();
            await expect(this.page.locator('#delform')).toBeVisible({timeout: 10000});
            await this.confirmDeleteButton.click();
            await this.page.waitForLoadState('networkidle');
            await expect(this.page.locator('#delform')).toBeHidden({timeout: 10000});
        }

        await this.appVersionMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.pilihAplikasiDropdown.click();
        await this.selectDropDownItem(aplikasi).click();
        await this.versiInput.fill(versi);
        await this.urlInput.fill(url);
        await this.simpanButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async addVersionFailed(aplikasi: string, versi: string, url: string) {
        await this.appVersionMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.pilihAplikasiDropdown.click();
        await this.selectDropDownItem(aplikasi).click();
        await this.versiInput.fill(versi);
        await this.urlInput.fill(url);
        await this.resetButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async searchVersion(versi: string) {
        await this.appVersionMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.filterInput.fill(versi);
        await this.page.waitForLoadState('domcontentloaded');
    }
    
    async deleteVersion(versi: string) {
        await this.searchVersion(versi);
        await this.deleteApiKeyArduinoButton(versi).click();
        await expect(this.page.locator('#delform')).toBeVisible({timeout: 10000});
        await this.confirmDeleteButton.click();
        await this.page.waitForLoadState('networkidle');
        await expect(this.page.locator('#delform')).toBeHidden({timeout: 10000});
    }

    async deleteVersionFailed(versi: string) {
        await this.searchVersion(versi);
        await this.deleteApiKeyArduinoButton(versi).click();
        await this.cancelDeleteButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async editVersion(versi: string, aplikasi: string, versiEdit: string, urlEdit: string) {
        await this.searchVersion(versi);
        await this.editApiKeyArduinoButton(versi).click();
        await this.pilihAplikasiDropdown.click();
        await this.selectDropDownItem(aplikasi).click();
        await this.versiInput.fill(versiEdit);
        await this.urlInput.fill(urlEdit);
        await this.updateButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async editVersionFailed(versi: string, aplikasi: string, versiEdit: string, urlEdit: string) {
        await this.searchVersion(versi);
        await this.editApiKeyArduinoButton(versi).click();
        await this.pilihAplikasiDropdown.click();
        await this.selectDropDownItem(aplikasi).click();
        await this.versiInput.fill(versiEdit);
        await this.urlInput.fill(urlEdit);
        await this.resetButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async searchDeviceRsb(keyword: string) {
        await this.deviceRsbMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.filterInput.fill(keyword);
        await expect(this.page.getByRole('gridcell', {name: keyword})).toBeVisible({timeout: 10000});
    }

    async searchDeviceRsbFailed(keyword: string) {
        await this.deviceRsbMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.filterInput.fill(keyword);
    }

    async editDeviceRsb(keyword: string, deviceId: string, deviceCctv: string, deviceSuhuKelembapan: string) {
        await this.searchDeviceRsb(keyword);
        await this.editDeviceRsbButton(keyword).click();
        await expect(this.page.locator('#editDeviceForm')).toBeVisible({timeout: 10000});
        await this.editDeviceIdInput.fill(deviceId);
        await this.editDeviceCctvInput.fill(deviceCctv);
        await this.editDeviceSuhuKelembapanInput.fill(deviceSuhuKelembapan);
        await this.simpanButton.click();
        await expect(this.page.locator('#editDeviceForm')).toBeHidden({timeout: 10000});
    }

    async editDeviceRsbCancel (keyword: string, deviceId: string, deviceCctv: string, deviceSuhuKelembapan: string) {
        await this.searchDeviceRsb(keyword);
        await this.editDeviceRsbButton(keyword).click();
        await expect(this.page.locator('#editDeviceForm')).toBeVisible({timeout: 10000});
        await this.editDeviceIdInput.fill(deviceId);
        await this.editDeviceCctvInput.fill(deviceCctv);
        await this.editDeviceSuhuKelembapanInput.fill(deviceSuhuKelembapan);
        await this.batalButton.click();
    }

    async infoDeviceInvalid(keyword: string) {
        await this.searchDeviceRsb(keyword);
        await this.infoDeviceRsbButton(keyword).click();
        await expect(this.page.locator('#deviceRsbDetailModal')).toBeVisible({timeout: 10000});
    }

    async infoDevice(keyword: string) {
        await this.searchDeviceRsb(keyword);
        await this.infoDeviceRsbButton(keyword).click();
        await expect(this.page.locator('#deviceRsbDetailModal')).toBeVisible({timeout: 10000});
    }











    // Verifications

    async verifyLogin() {
        await expect(this.page.getByRole('heading', { name: 'Dashboard' })).toBeVisible({ timeout: 120000 });
    }

    async verifyLoginFailed() {
        await expect(this.errorAllert).toBeVisible({ timeout: 120000 });
        await expect(this.page.getByText('Invalid Username or Password')).toBeVisible({ timeout: 10000 });
    }

    async verifyLoginFailedOtp() {
        await expect(this.page.getByText('Kode OTP Tidak Sesuai.')).toBeVisible({ timeout: 10000 });
    }

    async verifyFilterWilayahDashboard(namaRSB: string) {
        await expect(this.rsbNameDashboard(namaRSB)).toBeVisible({ timeout: 10000 });
    }

    async verifyFilterWilayahDashboardFailed() {
        await expect(this.page.getByRole('treeitem', { name: 'No results found' })).toBeVisible({ timeout: 10000 });
    }

    async verifyAddApiKeyArduino() {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('API Key Telah Ditambahkan.')).toBeVisible({ timeout: 10000 });
        await this.succesAllert.hover();
        await this.closeAllertIcon.click();
        await expect(this.succesAllert).toBeHidden({ timeout: 10000 });
    }

    async verifyDeleteApiKeyArduino() {
        await this.confirmDeleteButton.click();
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('API Key Telah Dihapus.')).toBeVisible({ timeout: 10000 });
    }

    async verifyCancelDeleteApiKey(apiName: string) {
        await this.cancelDeleteButton.click();
        await expect(this.apiNameSearchResult(apiName, true)).toBeVisible({ timeout: 10000 });
    }

    async verifyEditApiKeyArduino(apiName: string, check: {
        apiName?: string,
        clientId?: string,
        clientSecret?: string
    }) {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        if (check.apiName) {
            await this.searchApiKey(check.apiName);
            await this.editApiKeyArduinoButton(check.apiName).first().click();
        } else {
            await this.searchApiKey(apiName);
            await this.editApiKeyArduinoButton(apiName).first().click();
        }

        if (check.apiName) {
            await expect(this.apiKeyNameInput).toHaveValue(check.apiName);
        }
        if (check.clientId) {
            await expect(this.apiKeyClientIdInput).toHaveValue(check.clientId);
        }
        if (check.clientSecret) {
            await expect(this.apiKeyClientSecretInput).toHaveValue(check.clientSecret);
        }
    }

    async verifyCancelEditApiKeyArduino(apiName: string, check: {
        apiName?: string,
        clientId?: string,
        clientSecret?: string
    }) {
        await this.page.waitForLoadState('networkidle');
        await this.searchApiKey(apiName);
        await this.editApiKeyArduinoButton(apiName).first().click();
        if (check.apiName) {
            await expect(this.apiKeyNameInput).toHaveValue(check.apiName);
        }
        if (check.clientId) {
            await expect(this.apiKeyClientIdInput).toHaveValue(check.clientId);
        }
        if (check.clientSecret) {
            await expect(this.apiKeyClientSecretInput).toHaveValue(check.clientSecret);
        }
    }

    async verifySearchApiKey(namaApi: string) {
        await expect(this.apiNameSearchResult(namaApi).first()).toBeVisible({ timeout: 10000 });
    }

    async verifySearchApiKeyFailed() {
        await expect(this.page.getByRole('gridcell', { name: /No matching records found/i })).toBeVisible({ timeout: 10000 });
    }

    async verifyClientIdEmpty() {
        await expect(this.errorAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('The client id field is required..')).toBeVisible({ timeout: 10000 });
    }

    async verifyClientSecretEmpty() {
        await expect(this.errorAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('The client secret field is required..')).toBeVisible({ timeout: 10000 });
    }

    async verifyApiKeyFailed(dataToCheck: string) {
        if (dataToCheck == 'Client ID') {
            await expect(this.errorAllert).toBeVisible({ timeout: 10000 });
            await expect(this.page.getByText('The client id field is required..')).toBeVisible({ timeout: 10000 });
        }
        if (dataToCheck == 'Client Secret') {
            await expect(this.errorAllert).toBeVisible({ timeout: 10000 });
            await expect(this.page.getByText('The client secret field is required..')).toBeVisible({ timeout: 10000 });
        }
    }

    async verifySearchUser(userName: string) {
        await expect(this.userSearchResult(userName).first()).toBeVisible({ timeout: 10000 });
    }

    async verifySearchUserFailed() {
        await expect(this.userSearchResult('No matching records found').first()).toBeVisible({ timeout: 10000 });
    }

    async verifyAddUser(userName: string, roleToCheck: {
        superAdmin?: boolean,
        adminHq?: boolean,
        ketuaLapangan?: boolean,
        auditor?: boolean,
        engineer?: boolean
    }) {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('User saved!.')).toBeVisible({ timeout: 10000 });
        await this.searchUser(userName);
        if (roleToCheck.superAdmin) {
            await expect(this.addUserRoleVerify(userName, 'Super Admin')).toBeVisible({ timeout: 10000 });
        }
        if (roleToCheck.adminHq) {
            await expect(this.addUserRoleVerify(userName, 'Admin HQ')).toBeVisible({ timeout: 10000 });
        }
        if (roleToCheck.ketuaLapangan) {
            await expect(this.addUserRoleVerify(userName, 'Ketua Lapangan')).toBeVisible({ timeout: 10000 });
        }
        if (roleToCheck.auditor) {
            await expect(this.addUserRoleVerify(userName, 'Auditor')).toBeVisible({ timeout: 10000 });
        }
        if (roleToCheck.engineer) {
            await expect(this.addUserRoleVerify(userName, 'Engineer')).toBeVisible({ timeout: 10000 });
        }

    }

    async verifyAddUserUsernameUsed() {
        await expect(this.errorAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Username sudah digunakan!.')).toBeVisible({ timeout: 10000 });
    }

    async verifyAddUserFailed(check: {
        invalidEmail?: boolean,
        usernameUsed?: boolean
    }) {
        if (check.invalidEmail) {
            await expect(this.page.getByText('Please enter a valid email address.')).toBeVisible({ timeout: 10000 });
        } else if (check.usernameUsed) {
            await expect(this.errorAllert).toBeVisible({ timeout: 10000 });
            await expect(this.page.getByText('Username sudah digunakan!.')).toBeVisible({ timeout: 10000 });
        } else {
            await expect(this.page.getByText('Mohon Diisi.')).toBeVisible({ timeout: 10000 });
        }
    }

    async verifyRiwayatSaldoAda(saldo: string) {
        await expect(this.page.getByRole('gridcell', { name: saldo }).first()).toBeVisible({ timeout: 10000 });
        await this.page.getByRole('button', { name: /Close/i }).click();
    }

    async verifyRiwayatSaldoKosong() {
        await expect(this.page.getByRole('gridcell', { name: 'No data available in table' })).toBeVisible({ timeout: 10000 });
        await this.page.getByRole('button', { name: /Close/i }).click();
    }

    async verifyAddMutasiSaldo(saldo: string) {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Saldo User Berhasil Ditambah!.')).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByRole('gridcell', { name: saldo }).first()).toBeVisible({ timeout: 10000 });
    }

    async verifyAddMutasiSaldoFailed() {
        await expect(this.succesAllert).toBeHidden({ timeout: 10000 });
        await expect(this.errorAllert).toBeHidden({ timeout: 10000 });
    }

    async verifySearchMutasiSaldo(saldo: string) {
        await expect(this.page.getByRole('gridcell', { name: saldo }).first()).toBeVisible({ timeout: 10000 });
    }

    async verifySearchMutasiSaldoFailed() {
        await expect(this.page.getByRole('gridcell', { name: 'No matching records found' })).toBeVisible({ timeout: 10000 });
    }

    async verifySearchRiwayatSaldo(namaBiaya: string) {
        await expect(this.page.getByRole('gridcell', { name: namaBiaya })).toBeVisible({ timeout: 10000 });
        await this.page.getByRole('button', { name: /Close/i }).click();
    }

    async verifySearchRiwayatSaldoFailed() {
        await expect(this.page.getByRole('gridcell', { name: 'No matching records found' })).toBeVisible({ timeout: 10000 });
        await this.page.getByRole('button', { name: /Close/i }).click();
    }

    async verifyDeleteMutasiSaldo() {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Mutasi berhasil dihapus!.')).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByRole('gridcell', { name: /Log Saldo dihapus/i }).first()).toBeHidden({ timeout: 10000 });
    }

    async verifyDeleteMutasiSaldoFailed(saldo: string) {
        await expect(this.page.getByRole('gridcell', { name: saldo }).first()).toBeVisible({ timeout: 10000 });
    }

    async verifyFilterUserMutasiSaldo(nama: string) {
        await expect(this.page.getByRole('combobox', { name: nama })).toBeVisible({ timeout: 10000 });
    }

    async verifyFilterUserMutasiSaldoFailed() {
        await expect(this.page.getByRole('treeitem', { name: 'No results found' })).toBeVisible({ timeout: 10000 });
    }

    async verifyFilterUserMutasiSaldoKosong() {
        await expect(this.page.getByRole('gridcell', { name: /No data available in table/i })).toBeVisible({ timeout: 10000 });
    }

    async verifyEditUser(nama: string, check: {
        username?: string,
        password?: string,
        nama?: string,
        email?: string,
        role?: string
    }) {
        await this.page.waitForLoadState('networkidle');
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('User updated!.')).toBeVisible({ timeout: 10000 });
        if (check.username) {
            await this.searchUser(nama);
            await this.editUserButton(nama).click();
            await expect(this.addUserUsernameInput).toHaveValue(check.username);
        }
        if (check.password) {
            await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
            await expect(this.page.getByText('User updated!.')).toBeVisible({ timeout: 10000 });
        }
        if (check.nama) {
            await this.searchUser(nama);
            await this.editUserButton(nama).click();
            await expect(this.addUserNameInput).toHaveValue(check.nama);
        }
        if (check.email) {
            await this.searchUser(nama);
            await this.editUserButton(nama).click();
            await expect(this.addUserEmailInput).toHaveValue(check.email);
        }
        if (check.role) {
            await this.searchUser(nama);
            await this.editUserButton(nama).click();
            if (check.role == 'Super Admin') {
                await expect(this.page.getByRole('combobox', { name: 'Super Admin' })).toBeVisible({ timeout: 10000 });
            }
            if (check.role == 'Admin HQ') {
                await expect(this.page.getByRole('combobox', { name: 'Admin HQ' })).toBeVisible({ timeout: 10000 });
            }
            if (check.role == 'Ketua Lapangan') {
                await expect(this.page.getByRole('combobox', { name: 'Ketua Lapangan' })).toBeVisible({ timeout: 10000 });
            }
            if (check.role == 'Auditor') {
                await expect(this.page.getByRole('combobox', { name: 'Auditor' })).toBeVisible({ timeout: 10000 });
            }
            if (check.role == 'Engineer') {
                await expect(this.page.getByRole('combobox', { name: 'Engineer' })).toBeVisible({ timeout: 10000 });
            }
        }
    }

    async verifyEditUserCancel(nama: string, check: {
        username?: string,
        password?: string,
        nama?: string,
        email?: string,
        role?: string
    }) {
        await this.page.waitForLoadState('networkidle');
        if (check.username) {
            await this.searchUser(nama);
            await this.editUserButton(nama).click();
            await expect(this.addUserUsernameInput).toHaveValue(check.username);
        }
        if (check.password) {
            await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
            await expect(this.page.getByText('User updated!.')).toBeVisible({ timeout: 10000 });
        }
        if (check.nama) {
            await this.searchUser(nama);
            await this.editUserButton(nama).click();
            await expect(this.addUserNameInput).toHaveValue(check.nama);
        }
        if (check.email) {
            await this.searchUser(nama);
            await this.editUserButton(nama).click();
            await expect(this.addUserEmailInput).toHaveValue(check.email);
        }
        if (check.role) {
            await this.searchUser(nama);
            await this.editUserButton(nama).click();
            if (check.role == 'Super Admin') {
                await expect(this.page.getByRole('combobox', { name: 'Super Admin' })).toBeVisible({ timeout: 10000 });
            }
            if (check.role == 'Admin HQ') {
                await expect(this.page.getByRole('combobox', { name: 'Admin HQ' })).toBeVisible({ timeout: 10000 });
            }
            if (check.role == 'Ketua Lapangan') {
                await expect(this.page.getByRole('combobox', { name: 'Ketua Lapangan' })).toBeVisible({ timeout: 10000 });
            }
            if (check.role == 'Auditor') {
                await expect(this.page.getByRole('combobox', { name: 'Auditor' })).toBeVisible({ timeout: 10000 });
            }
            if (check.role == 'Engineer') {
                await expect(this.page.getByRole('combobox', { name: 'Engineer' })).toBeVisible({ timeout: 10000 });
            }
        }
    }

    async verifyDeleteUser(name: string) {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('User deleted!.')).toBeVisible({ timeout: 10000 });
        await this.searchUser(name);
        await expect(this.page.getByRole('gridcell', { name: 'No matching records found' })).toBeVisible({ timeout: 10000 });
    }

    async verifyDeleteUserFailed(name: string) {
        await expect(this.page.getByRole('gridcell', { name: name })).toBeVisible({ timeout: 10000 });
    }

    async verifyFilterUserSetRsbOwner(userName: string) {
        await expect(this.page.getByRole('combobox', { name: userName })).toBeVisible({ timeout: 10000 });
    }

    async verifyFilterUserSetRsbOwnerFailed() {
        await expect(this.page.getByRole('treeitem', { name: 'No results found' })).toBeVisible({ timeout: 10000 });
    }

    async verifySetRsbOwner() {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Set RSB Owner Berhasil!.')).toBeVisible({ timeout: 10000 });
    }

    async verifyFilterUserSetRsbKetua(userName: string) {
        await expect(this.page.getByRole('combobox', { name: userName })).toBeVisible({ timeout: 10000 });
    }

    async verifyFilterUserSetRsbKetuaFailed() {
        await expect(this.page.getByRole('treeitem', { name: 'No results found' })).toBeVisible({ timeout: 10000 });
    }

    async verifySetRsbKetua() {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Set RSB Ketua Berhasil!.')).toBeVisible({ timeout: 10000 });
    }

    async verifyDaftarWilayah(namaWilayah: string, option: {
        backdate?: boolean
    }) {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Wilayah berhasil ditambah.')).toBeVisible({ timeout: 10000 });
        await this.filterInput.fill(namaWilayah);
        if (option.backdate) {
            await expect(this.backdateStatus(namaWilayah, 'Boleh')).toBeVisible({ timeout: 10000 });
        } else {
            await expect(this.page.getByRole('gridcell', { name: namaWilayah, exact: true })).toBeVisible({ timeout: 10000 });
        }
    }

    async verifyDaftarWilayahCancel(namaWilayah: string) {
        await expect(this.namaWilayahInput).toHaveValue('', { timeout: 10000 });
        await this.filterInput.fill(namaWilayah);
        await expect(this.page.getByRole('gridcell', { name: 'No matching records found' })).toBeVisible({ timeout: 10000 });
    }

    async verifyDaftarWilayahWilayahKosong() {
        await expect(this.errorAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Isi Nama!.')).toBeVisible({ timeout: 10000 });
    }

    async verifyDaftarWilayahWilayahDigunakan() {
        await expect(this.errorAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Nama sudah ada!.')).toBeVisible({ timeout: 10000 });
    }

    async verifySearchWilayah(wilayah: string) {
        await expect(this.page.getByRole('gridcell', { name: wilayah }).first()).toBeVisible({ timeout: 10000 });
    }

    async verifySearchWilayahFailed() {
        await expect(this.page.getByRole('gridcell', { name: 'No matching records found' })).toBeVisible({ timeout: 10000 });
    }

    async verifySearchGrupRsbFailed() {
        await expect(this.page.getByRole('gridcell', { name: 'No matching records found' })).toBeVisible({ timeout: 10000 });
    }

    async verifySearchGudangFailed() {
        await expect(this.page.getByRole('gridcell', { name: 'No matching records found' })).toBeVisible({ timeout: 10000 });
    }

    async verifySearchRsbFailed() {
        await expect(this.page.getByRole('gridcell', { name: 'No matching records found' })).toBeVisible({ timeout: 10000 });
    }

    async verifySearchSubwilFailed() {
        await expect(this.page.getByRole('gridcell', { name: 'No matching records found' })).toBeVisible({ timeout: 10000 });
    }

    async verifyEditWilayah(newWilayah: string, backdate: string) {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Wilayah berhasil diupdate.')).toBeVisible({ timeout: 10000 });
        await this.searchWilayah(newWilayah);

        const idxWilayah = await this.getColumnIndexByName('Nama');
        const idxBackdate = await this.getColumnIndexByName('Boleh Backdate?');

        const targetKolom = this.page.locator('tbody tr').filter({ hasText: newWilayah }).first();

        await expect(targetKolom.locator('td').nth(idxWilayah)).toContainText(newWilayah, { timeout: 10000 });
        await expect(targetKolom.locator('td').nth(idxBackdate)).toContainText(backdate, { timeout: 10000 });
    }

    async verifyEditWilayahBatal(wilayah: string) {
        await expect(this.namaWilayahInput).toHaveValue('', { timeout: 10000 });
        await this.searchWilayah(wilayah);
        await expect(this.page.getByRole('gridcell', { name: wilayah, exact: true })).toBeVisible({ timeout: 10000 });
    }

    async verifyEditWilayahWilayahDigunakan() {
        await expect(this.errorAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Nama sudah ada!.')).toBeVisible({ timeout: 10000 });
    }

    async verifyEditWilayahGagal(wilayah: string, backdate: string) {
        await expect(this.errorAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Isi Nama!.')).toBeVisible({ timeout: 10000 });
        await this.searchWilayah(wilayah);

        const idxWilayah = await this.getColumnIndexByName('Nama');
        const idxBackdate = await this.getColumnIndexByName('Boleh Backdate?');

        const targetKolom = this.page.locator('tbody tr').filter({ hasText: wilayah }).first();

        await expect(targetKolom.locator('td').nth(idxWilayah)).toContainText(wilayah, { timeout: 10000 });
        await expect(targetKolom.locator('td').nth(idxBackdate)).toContainText(backdate, { timeout: 10000 });
    }

    async verifyHapusWilayah(wilayah: string) {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Wilayah berhasil dihapus.')).toBeVisible({ timeout: 10000 });
        await this.searchWilayah(wilayah);
        await this.page.waitForLoadState('domcontentloaded');
        await expect(this.page.getByRole('gridcell', { name: wilayah, exact: true })).toBeHidden({ timeout: 10000 });
    }

    async verifyHapusWilayahCancel(wilayah: string) {
        await this.searchWilayah(wilayah);
        await expect(this.page.getByRole('gridcell', { name: wilayah, exact: true })).toBeVisible({ timeout: 10000 });
    }

    async verifyDaftarGudang(namaGudang: string) {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Gudang Berhasil Ditambahkan!.')).toBeVisible({ timeout: 10000 });
        await this.filterInput.fill(namaGudang);
        await expect(this.page.getByRole('gridcell', { name: namaGudang })).toBeVisible({ timeout: 10000 });
    }

    async verifyDaftarGudangCancel(namaGudang: string) {
        await expect(this.page.getByRole('combobox', { name: 'Pilih Wilayah' })).toBeVisible({ timeout: 10000 });
        await expect(this.namaGudangInput).toHaveValue('', { timeout: 10000 });
        await this.filterInput.fill(namaGudang);
        await expect(this.page.getByRole('gridcell', { name: 'No matching records found' })).toBeVisible({ timeout: 10000 });
    }

    async verifySearchGudang(gudang: string) {
        await expect(this.page.getByRole('gridcell', { name: gudang }).first()).toBeVisible({ timeout: 10000 });
    }

    async verifyDaftarGudangGudangDigunakan() {
        await expect(this.errorAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Nama Telah digunakan di Wilayah tesebut!.')).toBeVisible({ timeout: 10000 });
    }

    async verifyDaftarGudangGagal() {
        await expect(this.errorAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Pilih Wilayah!.')).toBeVisible({ timeout: 10000 });
    }

    async verifyEditGudang(namaWilayah: string, namaGudang: string) {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Gudang Berhasil Diupdate!.')).toBeVisible({ timeout: 10000 });
        await this.searchGudang(namaGudang);

        const idxWilayah = await this.getColumnIndexByName('Wilayah');
        const idxNama = await this.getColumnIndexByName('Nama');

        const targetRow = this.page.locator('tbody tr').filter({ hasText: namaGudang }).first();

        await expect(targetRow.locator('td').nth(idxWilayah)).toContainText(namaWilayah, { timeout: 10000 });
        await expect(targetRow.locator('td').nth(idxNama)).toContainText(namaGudang, { timeout: 10000 });
    }

    async verifyEditGudangGagal() {
        await expect(this.errorAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('The nama has already been taken..')).toBeVisible({ timeout: 10000 });
    }

    async verifyEditGudangCancel(namaWilayah: string, namaGudang: string) {
        await expect(this.pilihWilayahDropDown).toContainText('Pilih Wilayah', { timeout: 10000 });
        await expect(this.namaGudangInput).toHaveValue('', { timeout: 10000 });

        await this.searchGudang(namaGudang);

        const idxWilayah = await this.getColumnIndexByName('Wilayah');
        const idxNama = await this.getColumnIndexByName('Nama');

        const targetRow = this.page.locator('tbody tr').filter({ hasText: namaGudang }).first();

        await expect(targetRow.locator('td').nth(idxWilayah)).toContainText(namaWilayah, { timeout: 10000 });
        await expect(targetRow.locator('td').nth(idxNama)).toContainText(namaGudang, { timeout: 10000 });
    }

    async verifyDeleteGudang(gudang: string) {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Gudang Berhasil Dihapus!.')).toBeVisible({ timeout: 10000 });
        await this.searchGudang(gudang);
        await this.page.waitForLoadState('domcontentloaded');
        await expect(this.page.getByRole('gridcell', { name: gudang, exact: true })).toBeHidden({ timeout: 10000 });
    }

    async verifyDeleteGudangCancel(gudang: string) {
        await this.searchGudang(gudang);
        await expect(this.page.getByRole('gridcell', { name: gudang, exact: true })).toBeVisible({ timeout: 10000 });
    }

    async verifyDaftarSubWil(namaSubWil: string) {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Sub Wilayah berhasil ditambah.')).toBeVisible({ timeout: 10000 });
        await this.filterInput.fill(namaSubWil);
        await expect(this.page.getByRole('gridcell', { name: namaSubWil })).toBeVisible({ timeout: 10000 });
    }

    async verifyDaftarSubWilCancel(namaSubWil: string) {
        await expect(this.page.getByRole('combobox', { name: 'Pilih Wilayah' })).toBeVisible({ timeout: 10000 });
        await expect(this.namaSubWilayahInput).toHaveValue('', { timeout: 10000 });
        await expect(this.pilihKetuaInput).toHaveValue('', { timeout: 10000 });
        await this.filterInput.fill(namaSubWil);
        await expect(this.page.getByRole('gridcell', { name: 'No matching records found' })).toBeVisible({ timeout: 10000 });
    }

    async verifySearchSubwil(subWil: string) {
        await expect(this.page.getByRole('gridcell', { name: subWil }).first()).toBeVisible({ timeout: 10000 });
    }

    async verifyDaftarSubwilSubwilDigunakan() {
        await expect(this.errorAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Nama sudah ada!.')).toBeVisible({ timeout: 10000 });
    }

    async verifyDaftarSubWilFailed() {
        await expect(this.errorAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Isi Wilayah!.')).toBeVisible({ timeout: 10000 });
    }

    async verifyEditSubwil(wilayah: string, subwil: string, ketua: string) {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Sub Wilayah berhasil diupdate.')).toBeVisible({ timeout: 10000 });
        await this.searchSubwil(subwil);

        const idxWilayah = await this.getColumnIndexByName('Wilayah');
        const idxSubwil = await this.getColumnIndexByName('Nama');
        const idxKetua = await this.getColumnIndexByName('Ketua');

        const targetKolom = this.page.locator('tbody tr').filter({ hasText: subwil });

        await expect(targetKolom.locator('td').nth(idxWilayah)).toContainText(wilayah, { timeout: 10000 });
        await expect(targetKolom.locator('td').nth(idxSubwil)).toContainText(subwil, { timeout: 10000 });
        await expect(targetKolom.locator('td').nth(idxKetua)).toContainText(ketua, { timeout: 10000 });
    }

    async verifyEditSubwilSubwilDigunakan() {
        await expect(this.errorAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Nama sudah ada!.')).toBeVisible({ timeout: 10000 });
    }

    async verifyEditSubwilCancel(wilayah: string, subwil: string, ketua: string) {
        await expect(this.pilihWilayahDropDown).toContainText('Pilih Wilayah', { timeout: 10000 });
        await expect(this.namaSubWilayahInput).toHaveValue('', { timeout: 10000 });
        await expect(this.pilihKetuaInput).toHaveValue('', { timeout: 10000 });

        await this.searchSubwil(subwil);

        const idxWilayah = await this.getColumnIndexByName('Wilayah');
        const idxSubwil = await this.getColumnIndexByName('Nama');
        const idxKetua = await this.getColumnIndexByName('Ketua');

        const targetKolom = this.page.locator('tbody tr').filter({ hasText: subwil });

        await expect(targetKolom.locator('td').nth(idxWilayah)).toContainText(wilayah, { timeout: 10000 });
        await expect(targetKolom.locator('td').nth(idxSubwil)).toContainText(subwil, { timeout: 10000 });
        await expect(targetKolom.locator('td').nth(idxKetua)).toContainText(ketua, { timeout: 10000 });
    }
    async verifyDeleteSubwil(subwil: string) {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Sub Wilayah berhasil dihapus.')).toBeVisible({ timeout: 10000 });
        await this.searchSubwil(subwil);
        await this.page.waitForLoadState('domcontentloaded');
        await expect(this.page.getByRole('gridcell', { name: subwil, exact: true })).toBeHidden({ timeout: 10000 });
    }

    async verifyDeleteSubwilCancel(subwil: string) {
        await expect(this.page.locator('#delform').getByRole('heading', {name: 'Hapus Data'})).toBeHidden({timeout: 10000});
        await this.searchSubwil(subwil);
        await expect(this.page.getByRole('gridcell', { name: subwil, exact: true })).toBeVisible({ timeout: 10000 });
    }

    async verifyDaftarGrupRsb(namaGrup: string) {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Grup RSB berhasil ditambah.')).toBeVisible({ timeout: 10000 });
        await this.filterInput.fill(namaGrup);
        await expect(this.page.getByRole('gridcell', { name: namaGrup })).toBeVisible({ timeout: 10000 });
    }

    async verifyDaftarGrupRsbCancel(namaGrup: string) {
        await expect(this.page.getByRole('combobox', { name: 'Pilih Sub Wilayah' })).toBeVisible({ timeout: 10000 });
        await expect(this.namaGrupInput).toHaveValue('', { timeout: 10000 });
        await this.filterInput.fill(namaGrup);
        await expect(this.page.getByRole('gridcell', { name: 'No matching records found' })).toBeVisible({ timeout: 10000 });
    }

    async verifySearchGrupRsb(grupRsb: string) {
        await expect(this.page.getByRole('gridcell', { name: grupRsb }).first()).toBeVisible({ timeout: 10000 });
    }

    async verifyDaftarGrupRsbDigunakan() {
        await expect(this.errorAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Nama sudah ada!.')).toBeVisible({ timeout: 10000 });
    }

    async verifyDaftarGrupRsbFailed(namaGrup: string) {
        await expect(this.errorAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Isi Sub Wilayah!.')).toBeVisible({ timeout: 10000 });
        await this.filterInput.fill(namaGrup);
        await expect(this.page.getByRole('gridcell', { name: 'No matching records found' })).toBeVisible({ timeout: 10000 });
    }
    async verifyEditGrupRsb(subwil: string, grupRsb: string) {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Grup RSB berhasil diupdate.')).toBeVisible({ timeout: 10000 });
        await this.searchGrupRsb(grupRsb);

        const idxSubwil = await this.getColumnIndexByName('Sub Wilayah');
        const idxGrupRsb = await this.getColumnIndexByName('Nama');

        const targetRow = this.page.locator('tbody tr').filter({ hasText: grupRsb }).first();

        await expect(targetRow.locator('td').nth(idxSubwil)).toContainText(subwil, { timeout: 10000 });
        await expect(targetRow.locator('td').nth(idxGrupRsb)).toContainText(grupRsb, { timeout: 10000 });
    }

    async verifyEditGrupRsbDigunakan() {
        await expect(this.errorAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Nama sudah ada!.')).toBeVisible({ timeout: 10000 });
    }

    async verifyEditGrupRsbCancel(subwil: string, grupRsb: string) {
        await expect(this.subWilayahDropDown).toContainText('Pilih Sub Wilayah', { timeout: 10000 });
        await expect(this.namaGrupInput).toHaveValue('', { timeout: 10000 });

        await this.searchGrupRsb(grupRsb);

        const idxSubwil = await this.getColumnIndexByName('Sub Wilayah');
        const idxGrupRsb = await this.getColumnIndexByName('Nama');

        const targetRow = this.page.locator('tbody tr').filter({ hasText: grupRsb }).first();

        await expect(targetRow.locator('td').nth(idxSubwil)).toContainText(subwil, { timeout: 10000 });
        await expect(targetRow.locator('td').nth(idxGrupRsb)).toContainText(grupRsb, { timeout: 10000 });
    }
    async verifyHapusGrupRsb(grupRsb: string) {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Grup RSB berhasil dihapus.')).toBeVisible({ timeout: 10000 });
        await this.searchGrupRsb(grupRsb);
        await this.page.waitForLoadState('domcontentloaded');
        await expect(this.page.getByRole('gridcell', { name: grupRsb, exact: true })).toBeHidden({ timeout: 10000 });
    }

    async verifyHapusGrupRsbCancel(grupRsb: string) {
        await this.searchGrupRsb(grupRsb);
        await expect(this.page.getByRole('gridcell', { name: grupRsb, exact: true })).toBeVisible({ timeout: 10000 });
    }

    async verifyDaftarRsb(namaRsb: string) {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('RSB berhasil ditambah.')).toBeVisible({ timeout: 10000 });
        await this.daftarRsbMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.filterInput.fill(namaRsb);
        await expect(this.page.getByRole('gridcell', { name: namaRsb })).toBeVisible({ timeout: 10000 });
    }

    async verifyDaftarRsbCancel() {
        await expect(this.page).toHaveURL(/rsbs/);
    }

    async verifySearchRsb(rsb: string) {
        await expect(this.page.getByRole('gridcell', { name: rsb }).first()).toBeVisible({ timeout: 10000 });
    }

    async verifyDaftarRsbDigunakan() {
        await expect(this.errorAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Nama sudah ada!.')).toBeVisible({ timeout: 10000 });
    }

    async verifyDaftarRsbRbiDigunakan() {
        await expect(this.errorAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Kode RBI tersebut sudah digunakan!.')).toBeVisible({ timeout: 10000 });
    }

    async verifyDaftarRsbFailed(namaRsb: string, dataToCheck: {
        subwilkosong?: boolean,
        grupKosong?: boolean
    }) {
        if (dataToCheck.subwilkosong) {
            await expect(this.errorAllert.first()).toBeVisible({ timeout: 10000 });
            await expect(this.page.getByText('Isi Sub Wilayah!.')).toBeVisible({ timeout: 10000 });
            await expect(this.errorAllert.last()).toBeVisible({ timeout: 10000 });
            await expect(this.page.getByText('Isi Grup RSB!.')).toBeVisible({ timeout: 10000 });
        }
        if (dataToCheck.grupKosong) {
            await expect(this.errorAllert).toBeVisible({ timeout: 10000 });
            await expect(this.page.getByText('Isi Grup RSB!.')).toBeVisible({ timeout: 10000 });
        }
        await this.daftarRsbMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.filterInput.fill(namaRsb);
        await this.page.waitForLoadState('domcontentloaded');
        await expect(this.page.getByRole('gridcell', { name: 'No matching records found' })).toBeVisible({ timeout: 10000 });
    }

    async verifyEditRsb(newSubwil: string, newGrup: string, newRsb: string, newLantai: string, newZonaWaktu: string) {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('RSB berhasil diupdate.')).toBeVisible({ timeout: 10000 });
        await this.searchRsb(newRsb);

        const idxSubwil = await this.getColumnIndexByName('Sub Wilayah');
        const idxGrupRsb = await this.getColumnIndexByName('Grup');
        const idxRsb = await this.getColumnIndexByName('Nama');
        const idxTotalLantai = await this.getColumnIndexByName('Total Lantai');
        const idxZonaWaktu = await this.getColumnIndexByName('Zona Waktu');

        const targetKolom = this.page.locator('tbody tr').filter({ hasText: newRsb }).first();

        await expect(targetKolom.locator('td').nth(idxSubwil)).toContainText(newSubwil, { timeout: 10000 });
        await expect(targetKolom.locator('td').nth(idxGrupRsb)).toContainText(newGrup, { timeout: 10000 });
        await expect(targetKolom.locator('td').nth(idxRsb)).toContainText(newRsb, { timeout: 10000 });
        await expect(targetKolom.locator('td').nth(idxTotalLantai)).toContainText(newLantai, { timeout: 10000 });
        await expect(targetKolom.locator('td').nth(idxZonaWaktu)).toContainText(newZonaWaktu, { timeout: 10000 });
    }

    async verifyEditRsbDigunakan() {
        await expect(this.errorAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Nama sudah ada!.')).toBeVisible({ timeout: 10000 });
    }

    async verifyEditRsbRbiDigunakan() {
        await expect(this.errorAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Kode RBI tersebut sudah digunakan!.')).toBeVisible({ timeout: 10000 });
    }

    async verifyEditRsbCancel(newSubwil: string, newGrup: string, newRsb: string, newLantai: string, newZonaWaktu: string) {
        await this.searchRsb(newRsb);

        const idxSubwil = await this.getColumnIndexByName('Sub Wilayah');
        const idxGrupRsb = await this.getColumnIndexByName('Grup');
        const idxRsb = await this.getColumnIndexByName('Nama');
        const idxTotalLantai = await this.getColumnIndexByName('Total Lantai');
        const idxZonaWaktu = await this.getColumnIndexByName('Zona Waktu');

        const targetKolom = this.page.locator('tbody tr').filter({ hasText: newRsb }).first();

        await expect(targetKolom.locator('td').nth(idxSubwil)).toContainText(newSubwil, { timeout: 10000 });
        await expect(targetKolom.locator('td').nth(idxGrupRsb)).toContainText(newGrup, { timeout: 10000 });
        await expect(targetKolom.locator('td').nth(idxRsb)).toContainText(newRsb, { timeout: 10000 });
        await expect(targetKolom.locator('td').nth(idxTotalLantai)).toContainText(newLantai, { timeout: 10000 });
        await expect(targetKolom.locator('td').nth(idxZonaWaktu)).toContainText(newZonaWaktu, { timeout: 10000 });
    }

    async verifyDeleteRsb(rsb: string) {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('RSB berhasil dihapus.')).toBeVisible({ timeout: 10000 });
        await this.searchRsb(rsb);
        await this.page.waitForLoadState('domcontentloaded');
        await expect(this.page.getByRole('gridcell', { name: rsb, exact: true })).toBeHidden({ timeout: 10000 });
    }

    async verifyDeleteRsbCancel(rsb: string) {
        await expect(this.page.locator('#delform').getByRole('heading', {name: 'Hapus Data?'})).toBeHidden({timeout: 10000});
        await this.searchRsb(rsb);
        await expect(this.page.getByRole('gridcell', { name: rsb, exact: true })).toBeVisible({ timeout: 10000 });
    }

    async verifyInputPopulasiPetik(rsb: string) {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Tambah Petik Populasi Berhasil.')).toBeVisible({ timeout: 10000 });
        await this.dataPopulasiPetikMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.filterInput.fill(rsb);
        await this.filterInput.press('Enter');
        await expect(this.page.getByRole('gridcell', { name: rsb })).toBeVisible({ timeout: 10000 });
    }

    async verifyInputPopulasiPetikRsbKosong() {
        await expect(this.errorAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Pilih RSB!.')).toBeVisible({ timeout: 10000 });
    }

    async verifyInputPopulasiPetikFailed(dataToCheck: {
        rampasan?: boolean,
        tetasan?: boolean
    }) {
        if (dataToCheck.tetasan) {
            await expect(this.errorAllert).toBeVisible({ timeout: 10000 });
            await expect(this.page.getByText('Total Petik SA 0. Tidak bisa isi tetasan rampasan!')).toBeVisible({ timeout: 10000 });
            await expect(this.tetasanInput).toHaveValue('', { timeout: 10000 });
        }
        if (dataToCheck.rampasan) {
            await expect(this.errorAllert).toBeVisible({ timeout: 10000 });
            await expect(this.page.getByText('Total Petik SA 0. Tidak bisa isi tetasan rampasan!')).toBeVisible({ timeout: 10000 });
            await expect(this.rampasanInput).toHaveValue('', { timeout: 10000 });
        }
    }

    async verifyInputDataSampling(value: string) {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Proses Sampling Berhasil!.')).toBeVisible({ timeout: 10000 });

        const jumlahKolom = await this.allBijiInput.count();

        for (let i = 0; i < jumlahKolom; i++) {
            await expect(this.allBijiInput.nth(i)).toHaveValue(value);

        }
    }

    async verifyMonitoringSuhuKelembapan(namaLantai: string, expectedSuhu: string, expectedKelembapan: string) {
        await expect(this.suhuMonitoringText(namaLantai)).toContainText(expectedSuhu, { timeout: 10000 });
        await expect(this.kelembapanMonitoringText(namaLantai)).toContainText(expectedKelembapan, { timeout: 10000 });
        console.log(`${namaLantai} Suhu ${expectedSuhu}, Kelembapan ${expectedKelembapan}`);
    }

    async verifyAddDataBiaya(namaBiaya: string) {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Biaya berhasil ditambah.')).toBeVisible({ timeout: 10000 });
        await this.searchDataBiaya(namaBiaya);
        await expect(this.page.getByRole('gridcell', { name: namaBiaya }).first()).toBeVisible({ timeout: 10000 });
    }

    async verifyAddDataBiayaFailed(dataToCheck: {
        subWil?: boolean,
        user?: boolean
    }) {
        await expect(this.errorAllert).toBeVisible({ timeout: 10000 });

        if (dataToCheck.subWil) {
            await expect(this.page.getByText('Isi Subwilayah!.')).toBeVisible({ timeout: 10000 });
        }
        if (dataToCheck.user) {
            await expect(this.page.getByText('Isi User!.')).toBeVisible({ timeout: 10000 });
        }
    }

    async verifySearchDataBiaya(namaBiaya: string) {
        await expect(this.page.getByRole('gridcell', { name: namaBiaya }).first()).toBeVisible({ timeout: 10000 });
    }

    async verifySearchDataBiayaFailed() {
        await expect(this.page.getByRole('gridcell', { name: 'No matching records found' })).toBeVisible({ timeout: 10000 });
    }

    async verifyEditDataBiaya(namaBiaya: string, dataToCheck: {
        subWilayah?: string,
        user?: string,
        namaBiaya?: string,
        keterangan?: string,
        jumlah?: string
    }) {
        if (dataToCheck.namaBiaya) {
            await this.searchDataBiaya(dataToCheck.namaBiaya);
            await this.editApiKeyArduinoButton(dataToCheck.namaBiaya).click();
        } else {
            await this.searchDataBiaya(namaBiaya);
            await this.editApiKeyArduinoButton(namaBiaya).click();
        }

        if (dataToCheck.subWilayah) {
            await expect(this.page.getByRole('combobox', { name: dataToCheck.subWilayah })).toBeVisible({ timeout: 10000 });
        }
        if (dataToCheck.user) {
            await expect(this.page.getByRole('combobox', { name: dataToCheck.user, exact: true })).toBeVisible({ timeout: 10000 });
        }
        if (dataToCheck.namaBiaya) {
            await expect(this.namaInput).toHaveValue(dataToCheck.namaBiaya, { timeout: 10000 });
        }
        if (dataToCheck.keterangan) {
            await expect(this.keteranganInput).toHaveValue(dataToCheck.keterangan, { timeout: 10000 });
        }
        if (dataToCheck.jumlah) {
            await expect(this.jumlahInput).toHaveValue(dataToCheck.jumlah, { timeout: 10000 });
        }
    }

    async verifyDeleteDataBiaya(namaBiaya: string) {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Biaya berhasil dihapus.')).toBeVisible({ timeout: 10000 });
        await this.searchDataBiaya(namaBiaya);
        await expect(this.page.getByRole('gridcell', { name: 'No matching records found' })).toBeVisible({ timeout: 10000 });
    }

    async verifyDeleteDataBiayaFailed(namaBiaya: string) {
        await this.searchDataBiaya(namaBiaya);
        await expect(this.page.getByRole('gridcell', { name: namaBiaya })).toBeVisible({ timeout: 10000 });
    }

    async verifyRekapRsb(wilayah: string, subwil: string, expectedTotal: string) {
        await expect(this.rekapRsbWilayah(wilayah)).toBeVisible({ timeout: 10000 });
        console.log(`${wilayah}`);
        await expect(this.rekapRsbSubwil(subwil)).toBeVisible({ timeout: 10000 });
        console.log(`${subwil}`);
        await expect(this.rekapRsbJumlah(wilayah)).toContainText(expectedTotal, { timeout: 10000 });
    }

    async verifyRekapSurveyRsb(data: {
        inap: string,
        populasiSa: string,
        populasiSp: string,
        populasiTotal: string,
        petikSa: string,
        petikSp: string,
        petikTotal: string,
        petikGram: string,
        beratKpg: string,
        sisaSa: string,
        sisaSp: string,
        sisaTotal: string,
        tetasanPersen: string,
        tetasanKpg: string,
        rampasanPersen: string,
        rampasanKpg: string

    }) {

        console.log(`Inap : ${data.inap}`);
        console.log(`Populasi SA : ${data.populasiSa}`);
        console.log(`Populasi SP : ${data.populasiSp}`);
        console.log(`Populasi Total : ${data.populasiTotal}`);
        console.log(`Petik SA : ${data.petikSa}`);
        console.log(`Petik SP : ${data.petikSp}`);
        console.log(`Petik Total : ${data.petikTotal}`);
        console.log(`Petik Gram : ${data.petikGram}`);
        console.log(`Berat Kpg : ${data.beratKpg}`);
        console.log(`Sisa SA : ${data.sisaSa}`);
        console.log(`Sisa SP : ${data.sisaSp}`);
        console.log(`Sisa Total : ${data.sisaTotal}`);
        console.log(`Tetasan Persen : ${data.tetasanPersen}`);
        console.log(`Tetasan Kpg : ${data.tetasanKpg}`);
        console.log(`Rampasan Persen : ${data.rampasanPersen}`);
        console.log(`Rampasan Kpg : ${data.rampasanKpg}`);

        await expect(this.rekapSurveyRsbInap(2)).toContainText(data.inap, { timeout: 10000 });
        await expect(this.rekapSurveyRsbInap(3)).toContainText(data.populasiSa, { timeout: 10000 });
        await expect(this.rekapSurveyRsbInap(4)).toContainText(data.populasiSp, { timeout: 10000 });
        await expect(this.rekapSurveyRsbInap(5)).toContainText(data.populasiTotal, { timeout: 10000 });
        await expect(this.rekapSurveyRsbInap(6)).toContainText(data.petikSa, { timeout: 10000 });
        await expect(this.rekapSurveyRsbInap(7)).toContainText(data.petikSp, { timeout: 10000 });
        await expect(this.rekapSurveyRsbInap(8)).toContainText(data.petikTotal, { timeout: 10000 });
        await expect(this.rekapSurveyRsbInap(9)).toContainText(data.petikGram, { timeout: 10000 });
        await expect(this.rekapSurveyRsbInap(10)).toContainText(data.beratKpg, { timeout: 10000 });
        await expect(this.rekapSurveyRsbInap(11)).toContainText(data.sisaSa, { timeout: 10000 });
        await expect(this.rekapSurveyRsbInap(12)).toContainText(data.sisaSp, { timeout: 10000 });
        await expect(this.rekapSurveyRsbInap(13)).toContainText(data.sisaTotal, { timeout: 10000 });
        await expect(this.rekapSurveyRsbInap(14)).toContainText(data.tetasanPersen, { timeout: 10000 });
        await expect(this.rekapSurveyRsbInap(15)).toContainText(data.tetasanKpg, { timeout: 10000 });
        await expect(this.rekapSurveyRsbInap(16)).toContainText(data.rampasanPersen, { timeout: 10000 });
        await expect(this.rekapSurveyRsbInap(17)).toContainText(data.rampasanKpg, { timeout: 10000 });
    }

    async verifyRekapOmzet(rsb: string, totalGram: string) {
        const namaBulan = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
        const bulanIni = namaBulan[new Date().getMonth()];
        await expect(this.rekapOmzetBulanGram(rsb)).toHaveText(totalGram, { timeout: 10000 });
        console.log(`Bulan ${bulanIni} : ${totalGram} Gram`);
        await expect(this.rekapOmzetGram(rsb)).toHaveText(totalGram, { timeout: 10000 });
        console.log(`Total Omzet RSB : ${totalGram}`);
    }

    async verifySearchIzinMasuk(keterangan: string, gagal?: boolean) {
        if (gagal) {
            await expect(this.page.getByRole('gridcell', { name: /No matching records found/i })).toBeVisible({ timeout: 10000 });
        } else {
            await expect(this.page.getByRole('gridcell', { name: keterangan }).first()).toBeVisible({ timeout: 10000 });
        }
    }

    async verifyFilterWilayahIzinMasuk(wilayah: string, dataToCheck: {
        tidakDitemukan?: boolean,
        dataKosong?: boolean
    }) {
        const jumlahKolom = await this.rowData.count();

        if (dataToCheck.tidakDitemukan) {
            await expect(this.page.getByRole('treeitem', { name: /No results found/i })).toBeVisible({ timeout: 10000 });
        } else if (dataToCheck.dataKosong) {
            await expect(this.page.getByRole('cell', { name: /Data Kosong/i })).toBeVisible({ timeout: 10000 });
        } else {
            for (let i = 0; i < jumlahKolom; i++) {
                await expect(this.rowData.nth(i)).toContainText(wilayah);
                console.log(`${i + 1} ${wilayah}`);
            }
        }
    }

    async verifyFilterStatusIzinMasuk(status: string, dataToEmpty: {
        dataKosong?: boolean,
        tidakDitemukan?: boolean
    }) {
        if (dataToEmpty.dataKosong) {
            await expect(this.page.getByRole('cell', { name: /Data Kosong/i })).toBeVisible({ timeout: 10000 });
        } else if (dataToEmpty.tidakDitemukan) {
            await expect(this.page.getByRole('treeitem', { name: /No results found/i })).toBeVisible({ timeout: 10000 });
        } else {
            const jumlahKolom = await this.rowData.count();

            for (let i = 0; i < jumlahKolom; i++) {
                await expect(this.rowData.nth(i)).toContainText(status);
                console.log(`${i + 1} ${status}`);
            }
        }
    }

    async verifyTambahIzinMasuk(rsb: string, keterangan: string, tipe: string) {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Tambah Izin Berhasil!.')).toBeVisible({ timeout: 10000 });
        await this.rsbMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.filterInput.fill(keterangan);
        await this.filterInput.press('Enter');
        await this.page.waitForLoadState('domcontentloaded');
        await expect(this.page.getByRole('gridcell', { name: rsb }).first()).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByRole('gridcell', { name: keterangan, exact: true }).first()).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByRole('gridcell', { name: tipe }).first()).toBeVisible({ timeout: 10000 });
    }

    async verifyTambahIzinMasukBatal(rsb: string, keterangan: string, tipe: string) {
        await this.filterInput.fill(keterangan);
        await this.filterInput.press('Enter');
        await this.page.waitForLoadState('domcontentloaded');
        await expect(this.page.getByRole('gridcell', { name: /No matching records found/i }).first()).toBeVisible({ timeout: 10000 });
    }

    async verifyTambahIzinMasukGagal(dataToCheck: string) {
        await expect(this.errorAllert).toBeVisible({ timeout: 10000 });

        if (dataToCheck == "RSB") {
            await expect(this.page.getByText('Isi RSB!.')).toBeVisible({ timeout: 10000 });
        }
        if (dataToCheck == "Gudang") {
            await expect(this.page.getByText('Isi Gudang!.')).toBeVisible({ timeout: 10000 });
        }
        if (dataToCheck == "Alasan") {
            await expect(this.page.getByText('Isi Alasan!.')).toBeVisible({ timeout: 10000 });
        }
        if (dataToCheck == "Tanggal") {
            await expect(this.page.getByText('Isi Tanggal.')).toBeVisible({ timeout: 10000 });
        }
    }

    async verifyGantiStatusIzinMasuk(status: string, keterangan: string, nama: string, batal?: boolean) {
        if (!(batal)) {
            await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
            await expect(this.page.getByText('Ganti Status Proses Berhasil!.')).toBeVisible({ timeout: 10000 });
        } else {
            await this.filterStatusDropdown.click();
            await this.selectDropDownItem(status, true).click();
            await this.page.waitForLoadState('networkidle');

            await this.searchInput.fill(keterangan);
            await this.searchInput.press('Enter');

            await expect(this.page.getByRole('gridcell', { name: nama })).toBeVisible({ timeout: 10000 });
        }

    }

    async verifyRiwayatStatusIzinMasuk(keteranganStatus: string, dataToCheck: {
        kosong?: boolean,
        gagal?: boolean
    }) {
        if (dataToCheck.kosong) {
            await expect(this.page.getByRole('gridcell', { name: /No data available in table/i })).toBeVisible({ timeout: 10000 });
        } else if (dataToCheck.gagal) {
            await expect(this.page.getByRole('gridcell', { name: /No matching records found/i })).toBeVisible({ timeout: 10000 });
        } else {
            await expect(this.page.getByRole('gridcell', { name: keteranganStatus })).toBeVisible({ timeout: 10000 });
        }
    }

    async verifyDeleteIzinMasuk(keteranganNama: string, batal?: boolean) {
        if (!(batal)) {
            await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
            await expect(this.page.getByText('Hapus Izin Berhasil!.')).toBeVisible({ timeout: 10000 });
            await this.filterInput.fill(keteranganNama);
            await expect(this.page.getByRole('gridcell', { name: 'No matching records found' })).toBeVisible({ timeout: 10000 });
        } else {
            await this.filterInput.fill(keteranganNama);
            await expect(this.page.getByRole('gridcell', { name: keteranganNama })).toBeVisible({ timeout: 10000 });
        }
    }

    async verifyTambahIzinMasukGudang(gudang: string, keterangan: string, tipe: string) {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Tambah Izin Berhasil!.')).toBeVisible({ timeout: 10000 });
        await this.gudangMenu.click();
        await this.page.waitForLoadState('networkidle');
        await this.filterInput.fill(keterangan);
        await this.filterInput.press('Enter');
        await this.page.waitForLoadState('domcontentloaded');
        await expect(this.page.getByRole('gridcell', { name: gudang }).first()).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByRole('gridcell', { name: keterangan, exact: true }).first()).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByRole('gridcell', { name: tipe }).first()).toBeVisible({ timeout: 10000 });
    }

    async verifyInputSurvey(rsb: string, inap: string) {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Tambah Survey Berhasil.')).toBeVisible({ timeout: 10000 });
    }

    async verifyInputSurveyReset() {
        await expect(this.pilihRsbDropdown).toContainText('Pilih RSB', { timeout: 10000 });
        await expect(this.inapInput).toHaveValue('', { timeout: 10000 });
        await expect(this.suhuLuarInput).toHaveValue('', { timeout: 10000 });
        await expect(this.kadarAirInput).toHaveValue('', { timeout: 10000 });
        await expect(this.kelembapanLuarInput).toHaveValue('', { timeout: 10000 });
        await expect(this.tetasanInput).toHaveValue('', { timeout: 10000 });
        await expect(this.rampasanInput).toHaveValue('', { timeout: 10000 });
    }

    async verifyInputSurveyFailed(dataToCheck: {
        rsbKosong?: boolean,
        tetasan?: boolean,
        rampasan?: boolean
    }) {
        if (dataToCheck.rsbKosong) {
            await expect(this.errorAllert).toBeVisible({ timeout: 10000 });
            await expect(this.page.getByText('Pilih RSB!.')).toBeVisible({ timeout: 10000 })
        }
        if (dataToCheck.tetasan) {
            await expect(this.errorAllert).toBeVisible({ timeout: 10000 });
            await expect(this.page.getByText('Total Petik 0. Tidak bisa isi tetasan rampasan!')).toBeVisible({ timeout: 10000 });
            await expect(this.tetasanInput).toHaveValue('', { timeout: 10000 });
        }
        if (dataToCheck.rampasan) {
            await expect(this.errorAllert).toBeVisible({ timeout: 10000 });
            await expect(this.page.getByText('Total Petik 0. Tidak bisa isi tetasan rampasan!')).toBeVisible({ timeout: 10000 });
            await expect(this.rampasanInput).toHaveValue('', { timeout: 10000 });
        }
    }

    async verifySearchDataSurvey(rsb: string, inap: string) {
        await expect(this.page.getByRole('gridcell', { name: rsb }).last()).toBeVisible({ timeout: 10000 });
        
        const rows = this.page.locator('#DataTables_Table_0 tbody tr:not(.odd > td.dataTables_empty)');
        const count = await rows.count();
        
        expect(count).toBeGreaterThan(0);

        for (let i = 0; i < count; i++) {
            const rowText = await rows.nth(i).innerText();
            expect(rowText).toContain(rsb);
            expect(rowText).toContain(inap);
        }
    }

    async verifySearchDataSurveyInvalid() {
        await expect(this.page.getByRole('gridcell', { name: 'No matching records found' })).toBeVisible({ timeout: 10000 });
    }

    async verifyDataAudit(data: {
        inap: number,
        kelembapanLuar: string,
        suhuLuar: string,
        populasiSa1: number,
        populasiSp1: number,
        petikSa1: number,
        petikSp1: number,
        petikBerat1: number,
        suhu1: string,
        kelembapan1: string,
        populasiSa2: number,
        populasiSp2: number,
        petikSa2: number,
        petikSp2: number,
        petikBerat2: number,
        suhu2: string,
        kelembapan2: string
    }) {
        const detailRows = this.page.locator('tbody#rowbody tr');
        await expect(detailRows).toHaveCount(3, { timeout: 10000 });

        const formatTwoDecimal = (value: number): string => value.toFixed(2);
        const formatOneDecimalString = (value: string): string => Number(value).toFixed(1);

        const verifyFloorRow = async (floorName: string, rowIndex: number, floorData: {
            populasiSa: number,
            populasiSp: number,
            petikSa: number,
            petikSp: number,
            petikBerat: number,
            suhu: string,
            kelembapan: string
        }) => {
            const populasiTotal = floorData.populasiSa + floorData.populasiSp;
            const petikTotal = floorData.petikSa + floorData.petikSp;
            const sisaSa = floorData.populasiSa - floorData.petikSa;
            const sisaSp = floorData.populasiSp - floorData.petikSp;
            const sisaTotal = populasiTotal - petikTotal;
            const beratPerKpg = floorData.petikSa === 0 ? 0 : floorData.petikBerat / floorData.petikSa;
            const suhuKelembapan = `${formatOneDecimalString(floorData.suhu)} & ${formatOneDecimalString(floorData.kelembapan)}%`;

            const row = detailRows.nth(rowIndex);
            const cells = row.locator('td');

            await expect(cells.nth(0)).toContainText(floorName, { timeout: 10000 });
            await expect(cells.nth(1)).toContainText(String(floorData.populasiSa), { timeout: 10000 });
            await expect(cells.nth(2)).toContainText(String(floorData.populasiSp), { timeout: 10000 });
            await expect(cells.nth(3)).toContainText(String(populasiTotal), { timeout: 10000 });
            await expect(cells.nth(4)).toContainText(String(floorData.petikSa), { timeout: 10000 });
            await expect(cells.nth(5)).toContainText(String(floorData.petikSp), { timeout: 10000 });
            await expect(cells.nth(6)).toContainText(String(petikTotal), { timeout: 10000 });
            await expect(cells.nth(7)).toContainText(formatTwoDecimal(floorData.petikBerat), { timeout: 10000 });
            await expect(cells.nth(8)).toContainText(formatTwoDecimal(beratPerKpg), { timeout: 10000 });
            await expect(cells.nth(9)).toContainText(String(sisaSa), { timeout: 10000 });
            await expect(cells.nth(10)).toContainText(String(sisaSp), { timeout: 10000 });
            await expect(cells.nth(11)).toContainText(String(sisaTotal), { timeout: 10000 });
            await expect(cells.nth(13)).toContainText(suhuKelembapan, { timeout: 10000 });
        };

        const luarRow = detailRows.nth(0);
        await expect(luarRow.locator('td').nth(0)).toContainText('LUAR', { timeout: 10000 });
        await expect(luarRow.locator('td').nth(3)).toContainText('0', { timeout: 10000 });
        await expect(luarRow.locator('td').nth(6)).toContainText('0', { timeout: 10000 });
        await expect(luarRow.locator('td').nth(7)).toContainText('0.00', { timeout: 10000 });
        await expect(luarRow.locator('td').nth(11)).toContainText('0', { timeout: 10000 });
        await expect(luarRow.locator('td').nth(13)).toContainText(`${formatOneDecimalString(data.suhuLuar)} & ${formatOneDecimalString(data.kelembapanLuar)}%`, { timeout: 10000 });

        await verifyFloorRow('Lantai 1', 1, {
            populasiSa: data.populasiSa1,
            populasiSp: data.populasiSp1,
            petikSa: data.petikSa1,
            petikSp: data.petikSp1,
            petikBerat: data.petikBerat1,
            suhu: data.suhu1,
            kelembapan: data.kelembapan1
        });

        await verifyFloorRow('Lantai 2', 2, {
            populasiSa: data.populasiSa2,
            populasiSp: data.populasiSp2,
            petikSa: data.petikSa2,
            petikSp: data.petikSp2,
            petikBerat: data.petikBerat2,
            suhu: data.suhu2,
            kelembapan: data.kelembapan2
        });
    }

    async verifyDeleteDataSurvey(rsb: string, inap: string, option: {
        batal?: boolean
    }) {
        if (!(option.batal)) {
            await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
            await expect(this.page.getByText('Hapus Survey Berhasil.')).toBeVisible({ timeout: 10000 });
        }
        await this.filterInput.fill(`${rsb} ${inap}`);
        await this.page.waitForLoadState('domcontentloaded');
        if (option.batal) {
            await expect(this.page.getByRole('gridcell', { name: rsb }).last()).toBeVisible({ timeout: 10000 });
            await expect(this.page.getByRole('gridcell', { name: inap }).last()).toBeVisible({ timeout: 10000 });
        } else {
            await expect(this.page.getByRole('gridcell', { name: 'No matching records found' })).toBeVisible({ timeout: 10000 });
        }
    }

    async verifyAddSettingSuhu() {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Tambah Setting Suhu Normal Berhasil.')).toBeVisible({ timeout: 10000 });
    }

    async verifyAddSettingSuhuCancel() {
        await expect(this.pilihSubWilayahDropdown).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByRole('combobox', { name: 'Pilih RSB', exact: true })).toBeVisible({ timeout: 10000 });
        await expect(this.suhuInput).toBeHidden({ timeout: 10000 });
        await expect(this.kelembapanInput).toBeHidden({ timeout: 10000 });
    }

    async verifyFilterRsbSettingSuhu(rsb: string) {
        const jumlahKolom = await this.rowData.count();

        for (let i = 0; i < jumlahKolom; i++) {
            await expect(this.rowData.nth(i)).toContainText(rsb, { timeout: 10000 });
            console.log(`${i + 1} ${rsb}`);
        }
    }

    async verifySearchRsbSettingSuhu(keyword: string) {
        const jumlahKolom = await this.rowData.count();

        for (let i = 0; i < jumlahKolom; i++) {
            await expect(this.rowData.nth(i)).toContainText(keyword, { timeout: 10000 });
            console.log(`${i + 1} ${keyword}`);
        }
    }

    async verifySearchRsbSettingSuhuFailed() {
        await expect(this.page.getByRole('gridcell', { name: 'No matching records found' })).toBeVisible({ timeout: 10000 });
    }

    async verifyEditSettingSuhu() {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Update Setting Suhu Berhasil.')).toBeVisible({ timeout: 10000 });
    }

    async verifyTambahAlasan() {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Alasan berhasil ditambah.')).toBeVisible({ timeout: 10000 });
    }

    async verifySearchAlasanIzin(alasan: string) {
        await expect(this.page.getByRole('gridcell', { name: alasan }).first()).toBeVisible({ timeout: 10000 });
    }

    async verifyEditAlasanIzin() {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Alasan berhasil diupdate.')).toBeVisible({ timeout: 10000 });
    }

    async verifyDeleteAlasanIzin() {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Alasan berhasil dihapus.')).toBeVisible({ timeout: 10000 });
    }

    async verifyAddAlasanIzinCancel() {
        await expect(this.namaAlasanInput).toHaveValue('', { timeout: 10000 });
    }

    async verifySearchAlasanIzinGagal() {
        await expect(this.page.getByRole('gridcell', { name: 'No matching records found' })).toBeVisible({ timeout: 10000 });
    }

    async verifyEditAlasanIzinCancel() {
        await expect(this.namaAlasanInput).toHaveValue('', { timeout: 10000 });
    }

    async verifyDeleteAlasanIzinCancel(alasan: string) {
        await this.filterInput.fill(alasan);
        await expect(this.page.getByRole('gridcell', { name: alasan }).first()).toBeVisible({ timeout: 10000 });
    }

    async verifyInputPopulasiPetikReset() {
        await expect(this.pilihRsbDropdown).toContainText('Pilih RSB', { timeout: 10000 });
        await expect(this.inapInput).toHaveValue('', { timeout: 10000 });
        await expect(this.suhuLuarInput).toHaveValue('', { timeout: 10000 });
        await expect(this.kadarAirInput).toHaveValue('', { timeout: 10000 });
        await expect(this.kelembapanLuarInput).toHaveValue('', { timeout: 10000 });
        await expect(this.keteranganInput).toHaveValue('', { timeout: 10000 });
        await expect(this.tetasanInput).toHaveValue('', { timeout: 10000 });
        await expect(this.rampasanInput).toHaveValue('', { timeout: 10000 });
    }

    async verifySearchDataPopulasiPetik(keyword: string) {
        await expect(this.page.getByRole('gridcell', { name: keyword, exact: true})).toBeVisible({ timeout: 10000 })
    }

    async verifyProsesDataAdmin() {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Proses Petik Populasi Admin Berhasil.')).toBeVisible({ timeout: 10000 });
    }

    async verifyDeleteProsesDataAdmin() {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Petik Populasi Admin Berhasil Dihapus!.')).toBeVisible({ timeout: 10000 });
    }

    async verifyDetailDataInput(data: {
        suhu: string,
        kelembapan: string,

        popSa1: string,
        popSp1: string,
        popTotalKpg1: string,
        petSa1: string,
        petSp1: string,
        petTotalKpg1: string,
        petGram1: string,
        petBeratKpg1: string,
        sisaSa1: string,
        sisaSp1: string,
        sisaTotal1: string,
        suhu1: string,
        kelembapan1: string,

        popSa2: string,
        popSp2: string,
        popTotalKpg2: string,
        petSa2: string,
        petSp2: string,
        petTotalKpg2: string,
        petGram2: string,
        petBeratKpg2: string,
        sisaSa2: string,
        sisaSp2: string,
        sisaTotal2: string,
        suhu2: string,
        kelembapan2: string,
    }) {
        await expect(this.kolomDataInput(0, 13)).toContainText(data.suhu, { timeout: 10000 });
        await expect(this.kolomDataInput(0, 14)).toContainText(data.kelembapan, { timeout: 10000 });

        await expect(this.kolomDataInput(1, 1)).toContainText(data.popSa1, { timeout: 10000 });
        await expect(this.kolomDataInput(1, 2)).toContainText(data.popSp1, { timeout: 10000 });
        await expect(this.kolomDataInput(1, 3)).toContainText(data.popTotalKpg1, { timeout: 10000 });
        await expect(this.kolomDataInput(1, 4)).toContainText(data.petSa1, { timeout: 10000 });
        await expect(this.kolomDataInput(1, 5)).toContainText(data.petSp1, { timeout: 10000 });
        await expect(this.kolomDataInput(1, 6)).toContainText(data.petTotalKpg1, { timeout: 10000 });
        await expect(this.kolomDataInput(1, 7)).toContainText(data.petGram1, { timeout: 10000 });
        await expect(this.kolomDataInput(1, 8)).toContainText(data.petBeratKpg1, { timeout: 10000 });
        await expect(this.kolomDataInput(1, 9)).toContainText(data.sisaSa1, { timeout: 10000 });
        await expect(this.kolomDataInput(1, 10)).toContainText(data.sisaSp1, { timeout: 10000 });
        await expect(this.kolomDataInput(1, 11)).toContainText(data.sisaTotal1, { timeout: 10000 });
        await expect(this.kolomDataInput(1, 13)).toContainText(data.suhu1, { timeout: 10000 });
        await expect(this.kolomDataInput(1, 14)).toContainText(data.kelembapan1, { timeout: 10000 });

        await expect(this.kolomDataInput(2, 1)).toContainText(data.popSa2, { timeout: 10000 });
        await expect(this.kolomDataInput(2, 2)).toContainText(data.popSp2, { timeout: 10000 });
        await expect(this.kolomDataInput(2, 3)).toContainText(data.popTotalKpg2, { timeout: 10000 });
        await expect(this.kolomDataInput(2, 4)).toContainText(data.petSa2, { timeout: 10000 });
        await expect(this.kolomDataInput(2, 5)).toContainText(data.petSp2, { timeout: 10000 });
        await expect(this.kolomDataInput(2, 6)).toContainText(data.petTotalKpg2, { timeout: 10000 });
        await expect(this.kolomDataInput(2, 7)).toContainText(data.petGram2, { timeout: 10000 });
        await expect(this.kolomDataInput(2, 8)).toContainText(data.petBeratKpg2, { timeout: 10000 });
        await expect(this.kolomDataInput(2, 9)).toContainText(data.sisaSa2, { timeout: 10000 });
        await expect(this.kolomDataInput(2, 10)).toContainText(data.sisaSp2, { timeout: 10000 });
        await expect(this.kolomDataInput(2, 11)).toContainText(data.sisaTotal2, { timeout: 10000 });
        await expect(this.kolomDataInput(2, 13)).toContainText(data.suhu2, { timeout: 10000 });
        await expect(this.kolomDataInput(2, 14)).toContainText(data.kelembapan2, { timeout: 10000 });
    }

    async verifyEditPopulasiPetik() {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Update Petik Populasi Berhasil.')).toBeVisible({ timeout: 10000 });
    }

    async verifyDeleteDataPopulasiPetik() {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Hapus Petik Populasi Berhasil.')).toBeVisible({ timeout: 10000 })
    }

    async verifyDeleteDataPopulasiPetikCancel(rsb: string) {
        await expect(this.page.getByRole('gridcell', { name: rsb, exact: true })).toBeVisible({ timeout: 10000 });
    }

    async verifySearchDataPopulasiPetikFailed() {
        await expect(this.page.getByRole('gridcell', { name: 'No matching records found' })).toBeVisible({ timeout: 10000 });
    }

    async verifyEditInputPopulasiPetikReset(data: {
        rsb: string,
        inap: number,
        kadarAir: string,
        kelembapanLuar: string,
        suhuLuar: string,
        populasiSa1: number,
        populasiSp1: number,
        petikSa1: number,
        petikSp1: number,
        petikBerat1: number,
        suhu1: string,
        kelembapan1: string,
        populasiSa2: number,
        populasiSp2: number,
        petikSa2: number,
        petikSp2: number,
        petikBerat2: number,
        suhu2: string,
        kelembapan2: string,
        tetasan: number,
        keterangan: string
    }) {
        await expect(this.inapInput).toHaveValue(data.inap.toString(), { timeout: 10000 });
        await expect(this.kadarAirInput).toHaveValue(`${data.kadarAir}.00`, { timeout: 10000 });
        await expect(this.kelembapanLuarInput).toHaveValue(`${data.kelembapanLuar}.00`, { timeout: 10000 });
        await expect(this.suhuLuarInput).toHaveValue(`${data.suhuLuar}.00`, { timeout: 10000 });
        await expect(this.populasiSa1Input).toHaveValue(data.populasiSa1.toString(), { timeout: 10000 });
        await expect(this.populasiSp1Input).toHaveValue(data.populasiSp1.toString(), { timeout: 10000 });
        await expect(this.petikSa1Input).toHaveValue(data.petikSa1.toString(), { timeout: 10000 });
        await expect(this.petikSp1Input).toHaveValue(data.petikSp1.toString(), { timeout: 10000 });
        await expect(this.petikBerat1Input).toHaveValue(`${data.petikBerat1.toString()}.000`, { timeout: 10000 });
        await expect(this.suhu1Input).toHaveValue(`${data.suhu1}.00`, { timeout: 10000 });
        await expect(this.kelembapan1Input).toHaveValue(`${data.kelembapan1}.00`, { timeout: 10000 });
        await expect(this.populasiSa2Input).toHaveValue(data.populasiSa2.toString(), { timeout: 10000 });
        await expect(this.populasiSp2Input).toHaveValue(data.populasiSp2.toString(), { timeout: 10000 });
        await expect(this.petikSa2Input).toHaveValue(data.petikSa2.toString(), { timeout: 10000 });
        await expect(this.petikSp2Input).toHaveValue(data.petikSp2.toString(), { timeout: 10000 });
        await expect(this.petikBerat2Input).toHaveValue(`${data.petikBerat2.toString()}.000`, { timeout: 10000 });
        await expect(this.suhu2Input).toHaveValue(`${data.suhu2}.00`, { timeout: 10000 });
        await expect(this.kelembapan2Input).toHaveValue(`${data.kelembapan2}.00`, { timeout: 10000 });
        await expect(this.tetasanInput).toHaveValue(data.tetasan.toString(), { timeout: 10000 });
        await expect(this.keteranganInput).toHaveValue(data.keterangan, { timeout: 10000 }); ``
    }

    async verifyFilterRsbDataSampling(rsb: string, user: string) {
        await expect(this.filterRsbDataSamplingDropDown).toContainText(rsb, { timeout: 10000 });
        await expect(this.page.getByRole('gridcell', { name: user }).first()).toBeVisible({ timeout: 10000 });
    }

    async verifyInputDataGradingAdmin(value: string) {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('sampling berhasil diupdate.')).toBeVisible({ timeout: 10000 });

        const jumlahKolom = await this.allBijiInput.count();

        for (let i = 0; i < jumlahKolom; i++) {
            await expect(this.allBijiInput.nth(i)).toHaveValue(value);

        }
    }

    async verifyRekapSurveySubwilayah(rsb: string, data: {
        totalPopulasi: number,
        totalPetikan: number,
        totalBeratGram: number
    }) {
        const rowRsb = this.rekapSurveySubwilRow(rsb);
        await expect(rowRsb).toBeVisible({ timeout: 10000 });

        const cells = rowRsb.locator('td');
        const parseIntCell = async (idx: number): Promise<number> => {
            const text = ((await cells.nth(idx).textContent()) ?? '0').replace(/[^\d-]/g, '');
            return Number(text || '0');
        };
        const parseFloatCell = async (idx: number): Promise<number> => {
            const raw = ((await cells.nth(idx).textContent()) ?? '0').trim().replace(',', '.');
            const normalized = raw.replace(/[^\d.-]/g, '');
            return Number(normalized || '0');
        };

        const actualPop = await parseIntCell(5);
        const actualKpg = await parseIntCell(6);
        const actualGram = await parseIntCell(7);
        const actualBeratKpg = await parseFloatCell(8);

        const expectedBeratKpg = data.totalPetikan === 0
            ? 0
            : Number((data.totalBeratGram / data.totalPetikan).toFixed(2));

        console.log(`[verifyRekapSurveySubwilayah] RSB: "${rsb}"`);
        console.log(`[verifyRekapSurveySubwilayah] actual -> pop: ${actualPop}, kpg: ${actualKpg}, gram: ${actualGram}, berat/kpg: ${actualBeratKpg}`);
        console.log(`[verifyRekapSurveySubwilayah] expected -> pop: ${data.totalPopulasi}, kpg: ${data.totalPetikan}, gram: ${data.totalBeratGram}, berat/kpg: ${expectedBeratKpg}`);

        expect(actualPop).toBe(data.totalPopulasi);
        expect(actualKpg).toBe(data.totalPetikan);
        expect(actualGram).toBe(data.totalBeratGram);
        expect(actualBeratKpg).toBeCloseTo(expectedBeratKpg, 2);
    }

    async verifyRekapAuditorTahun(data: {
        rsb: string,
        inap: number,
        kelembapanLuar: string,
        suhuLuar: string,
        populasiSa1: number,
        populasiSp1: number,
        petikSa1: number,
        petikSp1: number,
        petikBerat1: number,
        suhu1: string,
        kelembapan1: string,
        populasiSa2: number,
        populasiSp2: number,
        petikSa2: number,
        petikSp2: number,
        petikBerat2: number,
        suhu2: string,
        kelembapan2: string,
        tetasan: number
    }) {
        const tabelRekapAuditor = this.rekapAuditorTahunTable();
        await expect(tabelRekapAuditor).toBeVisible({ timeout: 10000 });

        const rows = this.rekapAuditorTahunRows();
        const jumlahBaris = await rows.count();
        expect(jumlahBaris).toBeGreaterThan(0);

        const rowTerakhir = this.rekapAuditorTahunLastRow();
        await expect(rowTerakhir).not.toContainText('No matching records found', { timeout: 10000 });

        const parseNumberCell = async (idx: number): Promise<number> => {
            const text = ((await this.rekapAuditorTahunCell(rowTerakhir, idx).textContent()) ?? '0').replace(/[^\d-]/g, '');
            return Number(text || '0');
        };
        const parseFloatCell = async (idx: number): Promise<number> => {
            const raw = ((await this.rekapAuditorTahunCell(rowTerakhir, idx).textContent()) ?? '0').trim().replace(',', '.');
            const normalized = raw.replace(/[^\d.-]/g, '');
            return Number(normalized || '0');
        };
        const cellText = async (idx: number): Promise<string> =>
            ((await this.rekapAuditorTahunCell(rowTerakhir, idx).textContent()) ?? '').trim();

        const totalPopulasiSa = data.populasiSa1 + data.populasiSa2;
        const totalPopulasiSp = data.populasiSp1 + data.populasiSp2;
        const totalPopulasi = totalPopulasiSa + totalPopulasiSp;
        const totalPetikSa = data.petikSa1 + data.petikSa2;
        const totalPetikSp = data.petikSp1 + data.petikSp2;
        const totalPetik = totalPetikSa + totalPetikSp;
        const totalPetikGram = data.petikBerat1 + data.petikBerat2;
        const rampasan = totalPetikSa - data.tetasan;
        const beratKpg = totalPetikSa === 0 ? 0 : Number((totalPetikGram / totalPetikSa).toFixed(2));
        const sisaSa = totalPopulasiSa - totalPetikSa;
        const sisaSp = totalPopulasiSp - totalPetikSp;
        const sisaTotal = totalPopulasi - totalPetik;
        const tetasanPersen = totalPetikSa === 0 ? 0 : Number(((data.tetasan / totalPetikSa) * 100).toFixed(2));
        const rampasanPersen = totalPetikSa === 0 ? 0 : Number(((rampasan / totalPetikSa) * 100).toFixed(2));
        const namaRsb = data.rsb.includes(' - ') ? data.rsb.split(' - ').pop()!.trim() : data.rsb;

        console.log(`[verifyRekapAuditorTahun] Jumlah baris saat ini: ${jumlahBaris}`);

        const rsbText = await cellText(2);
        console.log(`[verifyRekapAuditorTahun] RSB -> actual="${rsbText}" | expected contains="${namaRsb}"`);
        expect(rsbText.includes(namaRsb), `RSB pada baris terakhir. actual="${rsbText}" expected memuat "${namaRsb}"`).toBeTruthy();

        const assertNumberCell = async (label: string, idx: number, expectedValue: number) => {
            const actualValue = await parseNumberCell(idx);
            console.log(`[verifyRekapAuditorTahun] ${label} -> actual=${actualValue} | expected=${expectedValue}`);
            expect(actualValue, label).toBe(expectedValue);
        };
        const assertFloatCell = async (label: string, idx: number, expectedValue: number) => {
            const actualValue = await parseFloatCell(idx);
            console.log(`[verifyRekapAuditorTahun] ${label} -> actual=${actualValue} | expected=${expectedValue}`);
            expect(actualValue, label).toBeCloseTo(expectedValue, 2);
        };

        await assertNumberCell('Inap', 4, data.inap);
        await assertNumberCell('Populasi SA', 5, totalPopulasiSa);
        await assertNumberCell('Populasi SP', 6, totalPopulasiSp);
        await assertNumberCell('Populasi Total', 7, totalPopulasi);
        await assertNumberCell('Petik SA', 8, totalPetikSa);
        await assertNumberCell('Petik SP', 9, totalPetikSp);
        await assertNumberCell('Petik Total', 10, totalPetik);
        await assertNumberCell('Gram', 11, totalPetikGram);
        await assertFloatCell('Berat/KPG', 12, beratKpg);
        await assertNumberCell('Sisa SA', 13, sisaSa);
        await assertNumberCell('Sisa SP', 14, sisaSp);
        await assertNumberCell('Sisa Total', 15, sisaTotal);
        await assertFloatCell('Tetasan %', 16, tetasanPersen);
        await assertNumberCell('Tetasan KPG', 17, data.tetasan);
        await assertFloatCell('Rampasan %', 18, rampasanPersen);
        await assertNumberCell('Rampasan KPG', 19, rampasan);

        const formatSuhuKelembapan = (suhu: string, kelembapan: string): string =>
            `${Number(suhu).toFixed(2)} & ${Number(kelembapan).toFixed(2)}`;
        const suhuLuarExpected = formatSuhuKelembapan(data.suhuLuar, data.kelembapanLuar);
        const suhuLt1Expected = formatSuhuKelembapan(data.suhu1, data.kelembapan1);
        const suhuLt2Expected = formatSuhuKelembapan(data.suhu2, data.kelembapan2);
        console.log(`[verifyRekapAuditorTahun] Suhu&Kelembapan Luar -> actual="${await cellText(20)}" | expected contains="${suhuLuarExpected}"`);
        console.log(`[verifyRekapAuditorTahun] Suhu&Kelembapan LT1 -> actual="${await cellText(21)}" | expected contains="${suhuLt1Expected}"`);
        console.log(`[verifyRekapAuditorTahun] Suhu&Kelembapan LT2 -> actual="${await cellText(22)}" | expected contains="${suhuLt2Expected}"`);
        await expect(this.rekapAuditorTahunCell(rowTerakhir, 20)).toContainText(suhuLuarExpected, { timeout: 10000 });
        await expect(this.rekapAuditorTahunCell(rowTerakhir, 21)).toContainText(suhuLt1Expected, { timeout: 10000 });
        await expect(this.rekapAuditorTahunCell(rowTerakhir, 22)).toContainText(suhuLt2Expected, { timeout: 10000 });
    }

    async verifyGantiPassword(username: string, passwordBaru: string, otp: string) {
        await expect(this.page).toHaveURL(/login/);
        await expect(this.page.getByRole('heading', { name: 'Login' })).toBeVisible({ timeout: 10000 });
        await this.login(username, passwordBaru, otp);
    }

    async verifyLogout() {
        await expect(this.page).toHaveURL(/login/);
        await expect(this.page.getByText('Anda telah Logout.')).toBeVisible({ timeout: 10000 });
    }

    async verifyGantiPasswordInvalid(option: {
        kosong?: boolean,
        passwordlamaInvalid?: boolean,
        konfirmasiPasswordInvalid?: boolean
    }) {
        if (option.kosong) {
            await expect(this.page.getByText('This field is required.')).toBeVisible({ timeout: 10000 });
        }
        if (option.passwordlamaInvalid) {
            await expect(this.errorAllert).toBeVisible({ timeout: 10000 });
            await expect(this.page.getByText('Password lama salah.')).toBeVisible({ timeout: 10000 });
        }
        if (option.konfirmasiPasswordInvalid) {
            await expect(this.page.getByText('Please enter the same value again.').first()).toBeVisible({ timeout: 10000 });
        }
    }

    async verifyDeleteDataGrading() {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Hapus Grading Berhasil!.')).toBeVisible({ timeout: 10000 });
    }

    async verifyDeleteDataGradingCancel(rsb: string, noKartu: string) {
        await expect(this.page.locator('tr', { hasText: rsb }).getByRole('gridcell', { name: noKartu })).toBeVisible({ timeout: 10000 });
    }

    async verifyInputGrading() {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Tambah Grading Berhasil!.')).toBeVisible({ timeout: 10000 });
    }

    async verifyInputGradingFailed(dataToCheck: {
        kartuTerpakai?: boolean,
        kartuInvalid?: boolean
    }) {
        if (dataToCheck.kartuTerpakai) {
            await expect(this.errorAllert).toBeVisible({ timeout: 10000 });
            await expect(this.page.getByText('The no kartu has already been taken..')).toBeVisible({ timeout: 10000 });
        }
        if (dataToCheck.kartuInvalid) {
            await expect(this.errorAllert).toBeVisible({ timeout: 10000 });
            await expect(this.page.getByText('Kartu tidak ditemukan')).toBeVisible({ timeout: 10000 });
        }
    }

    async verifyEditDataGrading() {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Update Grading Berhasil!.')).toBeVisible({ timeout: 10000 });
    }

    async verifyTambahGradeMasterV2() {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Grade berhasil ditambahkan!.')).toBeVisible({ timeout: 10000 });
    }

    async verifyTambahGradeMasterV2Reset() {
        await expect(this.namaGradeInput).toHaveValue('', { timeout: 10000 });
        await expect(this.groupGradeInput).toHaveValue('', { timeout: 10000 });
        await expect(this.bentukInput).toHaveValue('', { timeout: 10000 });
        await expect(this.warnaInput).toHaveValue('', { timeout: 10000 });
        await expect(this.buluInput).toHaveValue('', { timeout: 10000 });
        await expect(this.hargaBeliInput).toHaveValue('', { timeout: 10000 });
        await expect(this.hargaJualInput).toHaveValue('', { timeout: 10000 });
    }

    async verifySearchMasterGradeV2(keyword: string) {
        await expect(this.page.getByRole('gridcell', { name: keyword })).toBeVisible({ timeout: 10000 });
    }

    async verifySearchMasterGradeV2Failed() {
        await expect(this.page.getByRole('gridcell', { name: 'No matching records found' })).toBeVisible({ timeout: 10000 });
    }

    async verifyEditMasterGradeV2() {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Grade berhasil diupdate!.')).toBeVisible({ timeout: 10000 });
    }

    async verifyEditMasterGradeV2Cancel() {
        await expect(this.namaGradeInput).toHaveValue('', { timeout: 10000 });
        await expect(this.groupGradeInput).toHaveValue('', { timeout: 10000 });
        await expect(this.bentukInput).toHaveValue('', { timeout: 10000 });
        await expect(this.warnaInput).toHaveValue('', { timeout: 10000 });
        await expect(this.buluInput).toHaveValue('', { timeout: 10000 });
        await expect(this.hargaBeliInput).toHaveValue('', { timeout: 10000 });
        await expect(this.hargaJualInput).toHaveValue('', { timeout: 10000 });
    }

    async verifyDeleteMasterGradeV2() {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Grade berhasil dihapus!.')).toBeVisible({ timeout: 10000 });
    }

    async verifyDeleteMasterGradeV2Cancel(masterGrade: string) {
        await this.searchMasterGradeV2(masterGrade);
        await expect(this.page.getByRole('gridcell', { name: masterGrade })).toBeVisible({ timeout: 10000 });
    }

    async verifyFilterGrupMasterGrade(grup: string) {
        const idxGrup = await this.getColumnIndexByName('Grup');

        const rows = this.page.locator('tbody tr');
        await expect(rows.first()).toBeVisible({ timeout: 10000 });

        const count = await rows.count();
        console.log(`Filter Grup '${grup}': Menemukan ${count} baris di tabel.`);

        for (let i = 0; i < count; i++) {
            const cellText = await rows.nth(i).locator('td').nth(idxGrup).textContent();
            const textToLog = cellText ? cellText.trim() : 'KOSONG';

            if (cellText && !cellText.trim().toLowerCase().includes('data')) {
                console.log(`Baris ${i + 1}: Ditemukan Grup -> '${textToLog}'`);
                await expect(rows.nth(i).locator('td').nth(idxGrup)).toContainText(grup, { timeout: 5000 });
            } else {
                console.log(`Baris ${i + 1} dilewati (pesan tabel bawaan datatables): '${textToLog}'`);
            }
        }
    }

    async verifySearchMasterGrade(keyword: string) {
        await expect(this.page.getByRole('gridcell', { name: keyword })).toBeVisible({ timeout: 10000 });
    }

    async verifySearchMasterGradeFailed() {
        await expect(this.page.getByRole('gridcell', { name: 'No matching records found' })).toBeVisible({ timeout: 10000 });
    }

    async verifyUpdateDataMasterGrade() {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Grade berhasil diupdate.')).toBeVisible({ timeout: 10000 });
    }

    async verifyFilterWilayahTargetRsb(wilayah: string) {
        const idxWilayah = await this.getColumnIndexByName('Wilayah - Subwilayah');

        const rows = this.page.locator('tbody tr');
        await expect(rows.first()).toBeVisible({ timeout: 10000 });

        const count = await rows.count();
        console.log(`Total baris ditemukan di tabel: ${count}`);

        for (let i = 0; i < count; i++) {
            const cellText = await rows.nth(i).locator('td').nth(idxWilayah).textContent();
            console.log(`Baris ke-${i + 1} | Kolom Wilayah : "${cellText?.trim()}" | mengandung: "${wilayah}"`);
            expect(cellText).toContain(wilayah);
        }
    }

    async verifyFilterSubwilTargetRsb(subwil: string) {
        const idxWilayah = await this.getColumnIndexByName('Wilayah - Subwilayah');

        const rows = this.page.locator('tbody tr');
        await expect(rows.first()).toBeVisible({ timeout: 10000 });

        const count = await rows.count();
        console.log(`Total baris ditemukan di tabel: ${count}`);

        for (let i = 0; i < count; i++) {
            const cellText = await rows.nth(i).locator('td').nth(idxWilayah).textContent();
            console.log(`Baris ke-${i + 1} | Kolom Subwilayah : "${cellText?.trim()}" | mengandung: "${subwil}"`);
            expect(cellText).toContain(subwil);
        }
    }

    async verifyResetFilterTargetRsb() {
        const wilayahText = await this.filterWilayahTargetRsbInput.textContent();
        const subwilayahText = await this.filterSubwilayahTargetRsbInput.textContent();

        expect(wilayahText?.trim()).toBe('-- Pilih --');
        expect(subwilayahText?.trim()).toBe('-- Pilih --');
    }

    async verifyAddSettingTargetRsb() {
        await expect(this.succesAllert).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText('Data target berhasil disimpan')).toBeVisible({ timeout: 10000 });
    }

    async verifySearchLog(user: string) {
        const table = this.page.locator('#DataTables_Table_0');
        const rows = table.locator('tbody tr');
        await expect(rows.first()).toBeVisible({ timeout: 10000 });

        const count = await rows.count();
        console.log(`Total baris ditemukan di tabel: ${count}`);

        for (let i = 0; i < count; i++) {
            const rowText = await rows.nth(i).textContent();
            console.log(`Baris ke-${i + 1} | Isi baris: "${rowText?.trim()}" | Expected: "${user}"`);
            expect(rowText?.toLowerCase()).toContain(user.toLowerCase());
        }
    }

    async verifySearchLogFailed() {
        await expect(this.page.getByRole('gridcell', {name: 'No matching records found'})).toBeVisible({timeout: 10000});
    }

    async verifyLogLogin(user: string) {
        const table = this.page.locator('#DataTables_Table_0');
        const rows = table.locator('tbody tr');
        await expect(rows.first()).toBeVisible({ timeout: 10000 });

        const headers = table.locator('thead th');
        const headerCount = await headers.count();
        let idxUser = -1;
        let idxAktivitas = -1;
        let idxWaktu= -1;

        for (let i = 0; i < headerCount; i++) {
            const text = await headers.nth(i).textContent();
            if (text?.trim() === 'User') idxUser = i;
            if (text?.trim() === 'Aktivitas') idxAktivitas = i;
            if (text?.trim() === 'Waktu') idxWaktu = i;
        }

        const firstRow = rows.first();
        const cellUser = await firstRow.locator('td').nth(idxUser).textContent();
        const cellAktivitas = await firstRow.locator('td').nth(idxAktivitas).textContent();
        const cellWaktu = await firstRow.locator('td').nth(idxWaktu).textContent();

        console.log(`Row pertama | User: "${cellUser?.trim()}" | Aktivitas: "${cellAktivitas?.trim()}" | Waktu: "${cellWaktu?.trim()}"`);
        expect(cellUser?.trim().toLowerCase()).toBe(user.toLowerCase());
        expect(cellAktivitas?.trim()).toContain('Melakukan Login');
    }

    async verifyLogLogout(user: string) {
        const table = this.page.locator('#DataTables_Table_0');
        const rows = table.locator('tbody tr');
        await expect(rows.first()).toBeVisible({ timeout: 10000 });

        const headers = table.locator('thead th');
        const headerCount = await headers.count();
        let idxUser = -1;
        let idxAktivitas = -1;
        let idxWaktu= -1;

        for (let i = 0; i < headerCount; i++) {
            const text = await headers.nth(i).textContent();
            if (text?.trim() === 'User') idxUser = i;
            if (text?.trim() === 'Aktivitas') idxAktivitas = i;
            if (text?.trim() === 'Waktu') idxWaktu = i;
        }

        const firstRow = rows.nth(1);
        const cellUser = await firstRow.locator('td').nth(idxUser).textContent();
        const cellAktivitas = await firstRow.locator('td').nth(idxAktivitas).textContent();
        const cellWaktu = await firstRow.locator('td').nth(idxWaktu).textContent();

        console.log(`Row kedua | User: "${cellUser?.trim()}" | Aktivitas: "${cellAktivitas?.trim()}" | Waktu: "${cellWaktu?.trim()}"`);
        expect(cellUser?.trim().toLowerCase()).toBe(user.toLowerCase());
        expect(cellAktivitas?.trim()).toContain('Melakukan Logout');
    }

    async verifyLogAddUser(user: string, username: string) {
        const table = this.page.locator('#DataTables_Table_0');
        const rows = table.locator('tbody tr');
        await expect(rows.first()).toBeVisible({ timeout: 10000 });

        const headers = table.locator('thead th');
        const headerCount = await headers.count();
        let idxUser = -1;
        let idxAktivitas = -1;
        let idxWaktu= -1;

        for (let i = 0; i < headerCount; i++) {
            const text = await headers.nth(i).textContent();
            if (text?.trim() === 'User') idxUser = i;
            if (text?.trim() === 'Aktivitas') idxAktivitas = i;
            if (text?.trim() === 'Waktu') idxWaktu = i;
        }

        const firstRow = rows.first();
        const cellUser = await firstRow.locator('td').nth(idxUser).textContent();
        const cellAktivitas = await firstRow.locator('td').nth(idxAktivitas).textContent();
        const cellWaktu = await firstRow.locator('td').nth(idxWaktu).textContent();

        console.log(`Row pertama | User: "${cellUser?.trim()}" | Aktivitas: "${cellAktivitas?.trim()}" | Waktu: "${cellWaktu?.trim()}"`);
        expect(cellUser?.trim().toLowerCase()).toBe(user.toLowerCase());
        expect(cellAktivitas?.trim()).toContain(`Menambah User ${username}`);
    }

    async verifyLogDeleteUser(user: string, username: string) {
        const table = this.page.locator('#DataTables_Table_0');
        const rows = table.locator('tbody tr');
        await expect(rows.first()).toBeVisible({ timeout: 10000 });

        const headers = table.locator('thead th');
        const headerCount = await headers.count();
        let idxUser = -1;
        let idxAktivitas = -1;
        let idxWaktu= -1;

        for (let i = 0; i < headerCount; i++) {
            const text = await headers.nth(i).textContent();
            if (text?.trim() === 'User') idxUser = i;
            if (text?.trim() === 'Aktivitas') idxAktivitas = i;
            if (text?.trim() === 'Waktu') idxWaktu = i;
        }

        const firstRow = rows.first();
        const cellUser = await firstRow.locator('td').nth(idxUser).textContent();
        const cellAktivitas = await firstRow.locator('td').nth(idxAktivitas).textContent();
        const cellWaktu = await firstRow.locator('td').nth(idxWaktu).textContent();

        console.log(`Row pertama | User: "${cellUser?.trim()}" | Aktivitas: "${cellAktivitas?.trim()}" | Waktu: "${cellWaktu?.trim()}"`);
        expect(cellUser?.trim().toLowerCase()).toBe(user.toLowerCase());
        expect(cellAktivitas?.trim()).toContain(`Menghapus User ${username}`);
    }

    async verifyLogChangePassword(user: string) {
        const table = this.page.locator('#DataTables_Table_0');
        const rows = table.locator('tbody tr');
        await expect(rows.first()).toBeVisible({ timeout: 10000 });

        const headers = table.locator('thead th');
        const headerCount = await headers.count();
        let idxUser = -1;
        let idxAktivitas = -1;
        let idxWaktu= -1;

        for (let i = 0; i < headerCount; i++) {
            const text = await headers.nth(i).textContent();
            if (text?.trim() === 'User') idxUser = i;
            if (text?.trim() === 'Aktivitas') idxAktivitas = i;
            if (text?.trim() === 'Waktu') idxWaktu = i;
        }

        const firstRow = rows.nth(1);
        const cellUser = await firstRow.locator('td').nth(idxUser).textContent();
        const cellAktivitas = await firstRow.locator('td').nth(idxAktivitas).textContent();
        const cellWaktu = await firstRow.locator('td').nth(idxWaktu).textContent();

        console.log(`Row kedua | User: "${cellUser?.trim()}" | Aktivitas: "${cellAktivitas?.trim()}" | Waktu: "${cellWaktu?.trim()}"`);
        expect(cellUser?.trim().toLowerCase()).toBe(user.toLowerCase());
        expect(cellAktivitas?.trim()).toContain('Mengganti Password');
    }

    async verifyStatistikSuhu(suhu: string) {
        const chartData = await this.page.evaluate(() => {
            const echarts = (window as any).echarts;
            const chartDom = document.getElementById('columns_basic');
            if (!chartDom || !echarts) return null;

            const instance = echarts.getInstanceByDom(chartDom);
            if (!instance) return null;

            const option = instance.getOption();
            return {
                series: option.series?.map((s: any) => ({
                    name: s.name,
                    data: s.data
                }))
            };
        });

        expect(chartData).not.toBeNull();

        const allValues: string[] = chartData!.series.flatMap((s: any) => s.data as string[]);
        const suhuFormatted = parseFloat(suhu).toString();

        const matchFound = allValues.some(
            (val: string) => parseFloat(val).toString() === suhuFormatted && parseFloat(val) !== 0
        );

        console.log(`Expected suhu: "${suhu}" (formatted: "${suhuFormatted}")`);
        console.log(`Semua nilai di chart: [${allValues.filter((v: string) => parseFloat(v) !== 0).join(', ')}]`);
        expect(matchFound, `Suhu "${suhu}" tidak ditemukan di grafik statistik`).toBeTruthy();
    }

    async verifyStatistikKelembapan(kelembapan: string, data: string) {
        await this.pilihData.click();
        await this.selectDropDownItem(data).click();
        await this.page.waitForLoadState('networkidle');
        
        const chartData = await this.page.evaluate(() => {
            const echarts = (window as any).echarts;
            const chartDom = document.getElementById('columns_basic');
            if (!chartDom || !echarts) return null;

            const instance = echarts.getInstanceByDom(chartDom);
            if (!instance) return null;

            const option = instance.getOption();
            return {
                series: option.series?.map((s: any) => ({
                    name: s.name,
                    data: s.data
                }))
            };
        });

        expect(chartData).not.toBeNull();

        const allValues: string[] = chartData!.series.flatMap((s: any) => s.data as string[]);
        const kelembapanFormatted = parseFloat(kelembapan).toString();

        const matchFound = allValues.some(
            (val: string) => parseFloat(val).toString() === kelembapanFormatted && parseFloat(val) !== 0
        );

        console.log(`Expected kelembapan: "${kelembapan}" (formatted: "${kelembapanFormatted}")`);
        console.log(`Semua nilai di chart: [${allValues.filter((v: string) => parseFloat(v) !== 0).join(', ')}]`);
        expect(matchFound, `kelembapan "${kelembapan}" tidak ditemukan di grafik statistik`).toBeTruthy();
    }

    async verifyStatistikPopulasiPetik() {
        const expected = this.hitungPopulasiPetikResult;
        expect(expected.jumlahRsb).toBeGreaterThan(0);

        const chartMetrics = await this.page.evaluate(() => {
            const toNumber = (val: unknown): number => {
                if (typeof val === 'number') return val;
                if (typeof val === 'string') {
                    const cleaned = val.replace(/[^\d.-]/g, '');
                    return Number(cleaned || '0');
                }
                if (val && typeof val === 'object' && 'value' in (val as Record<string, unknown>)) {
                    return toNumber((val as Record<string, unknown>).value);
                }
                return 0;
            };

            const normalize = (val: unknown): string =>
                String(val ?? '').toLowerCase().replace(/[^a-z0-9]/g, '');

            const addMetric = (map: Record<string, number>, keyRaw: unknown, valueRaw: unknown) => {
                const key = normalize(keyRaw);
                if (!key) return;
                map[key] = (map[key] ?? 0) + toNumber(valueRaw);
            };

            const echarts = (window as any).echarts;
            if (!echarts) return { chartCount: 0, bySeries: {} as Record<string, number>, byCategory: {} as Record<string, number> };

            const chartOptions: any[] = [];
            const allElements = Array.from(document.querySelectorAll('*'));
            for (const el of allElements) {
                const instance = echarts.getInstanceByDom(el as HTMLElement);
                if (!instance) continue;
                const option = instance.getOption?.();
                if (!option) continue;
                chartOptions.push(option);
            }

            const bySeries: Record<string, number> = {};
            const byCategory: Record<string, number> = {};
            for (const option of chartOptions) {
                const xAxisLabels = option?.xAxis?.[0]?.data;
                const hasXAxis = Array.isArray(xAxisLabels) && xAxisLabels.length > 0;
                const seriesList = Array.isArray(option?.series) ? option.series : [];

                for (const series of seriesList) {
                    const seriesName = series?.name ?? '';
                    const seriesData = Array.isArray(series?.data) ? series.data : [];

                    if (hasXAxis && seriesData.length === xAxisLabels.length) {
                        if (seriesData.length > 0) {
                            addMetric(bySeries, seriesName, seriesData[seriesData.length - 1]);
                        }
                        for (let i = 0; i < xAxisLabels.length; i++) {
                            addMetric(byCategory, xAxisLabels[i], seriesData[i]);
                        }
                        continue;
                    }

                    for (const point of seriesData) {
                        if (point && typeof point === 'object' && 'name' in point) {
                            addMetric(bySeries, (point as Record<string, unknown>).name, point);
                        } else {
                            addMetric(bySeries, seriesName, point);
                        }
                    }
                }
            }

            return {
                chartCount: chartOptions.length,
                bySeries,
                byCategory
            };
        });

        expect(chartMetrics.chartCount).toBeGreaterThan(0);

        const metricsBySeries = chartMetrics.bySeries as Record<string, number>;
        const metricsByCategory = chartMetrics.byCategory as Record<string, number>;
        const metricKeysSeries = Object.keys(metricsBySeries);
        const metricKeysCategory = Object.keys(metricsByCategory);
        const findMetric = (candidates: string[]): number | null => {
            for (const [key, value] of Object.entries(metricsBySeries)) {
                if (candidates.some((c) => key.includes(c))) {
                    return Math.round(Number(value));
                }
            }
            return null;
        };

        const actualPetikan = findMetric(['petikan', 'petik']);
        const actualTetasan = findMetric(['tetasan']);
        const actualRampasan = findMetric(['rampasan']);

        expect(actualPetikan, `[verifyStatistikPopulasiPetik] metric Petikan tidak ditemukan. seriesKeys: ${metricKeysSeries.join(', ')} | categoryKeys: ${metricKeysCategory.join(', ')}`).not.toBeNull();
        expect(actualTetasan, `[verifyStatistikPopulasiPetik] metric Tetasan tidak ditemukan. seriesKeys: ${metricKeysSeries.join(', ')} | categoryKeys: ${metricKeysCategory.join(', ')}`).not.toBeNull();
        expect(actualRampasan, `[verifyStatistikPopulasiPetik] metric Rampasan tidak ditemukan. seriesKeys: ${metricKeysSeries.join(', ')} | categoryKeys: ${metricKeysCategory.join(', ')}`).not.toBeNull();

        console.log(`[verifyStatistikPopulasiPetik] expected -> petikan(stat): ${expected.totalPetikan}, tetasan: ${expected.totalTetasan}, rampasan: ${expected.totalRampasan}, petikanKolom: ${expected.totalPetikanKolom}`);
        console.log(`[verifyStatistikPopulasiPetik] actual chart -> petikan: ${actualPetikan}, tetasan: ${actualTetasan}, rampasan: ${actualRampasan}`);

        expect(actualPetikan).toBe(expected.totalPetikan);
        expect(actualTetasan).toBe(expected.totalTetasan);
        expect(actualRampasan).toBe(expected.totalRampasan);
    }

    async verifikasiStatistikBiaya() {
        const expected = this.hitungDataBiayaResult;
        const currentMonth = new Date().getMonth() + 1;
        const currentYear = new Date().getFullYear();

        expect(expected.bulan).toBe(currentMonth);
        expect(expected.tahun).toBe(currentYear);

        const chartMetrics = await this.page.evaluate(() => {
            const toNumber = (val: unknown): number => {
                if (typeof val === 'number') return val;
                if (typeof val === 'string') {
                    const cleaned = val.replace(/[^\d.,-]/g, '').replace(/,/g, '.');
                    const parsed = Number(cleaned);
                    if (Number.isFinite(parsed)) return parsed;
                    const digitsOnly = val.replace(/[^\d-]/g, '');
                    return Number(digitsOnly || '0');
                }
                if (val && typeof val === 'object' && 'value' in (val as Record<string, unknown>)) {
                    return toNumber((val as Record<string, unknown>).value);
                }
                return 0;
            };

            const normalize = (val: unknown): string =>
                String(val ?? '').toLowerCase().replace(/[^a-z0-9]/g, '');

            const addMetric = (map: Record<string, number>, keyRaw: unknown, valueRaw: unknown) => {
                const key = normalize(keyRaw);
                if (!key) return;
                map[key] = (map[key] ?? 0) + toNumber(valueRaw);
            };

            const echarts = (window as any).echarts;
            if (!echarts) {
                return { chartCount: 0, bySeries: {} as Record<string, number>, byCategory: {} as Record<string, number> };
            }

            const chartOptions: any[] = [];
            const allElements = Array.from(document.querySelectorAll('*'));
            for (const el of allElements) {
                const instance = echarts.getInstanceByDom(el as HTMLElement);
                if (!instance) continue;
                const option = instance.getOption?.();
                if (!option) continue;
                chartOptions.push(option);
            }

            const bySeries: Record<string, number> = {};
            const byCategory: Record<string, number> = {};

            for (const option of chartOptions) {
                const xAxisLabels = option?.xAxis?.[0]?.data;
                const hasXAxis = Array.isArray(xAxisLabels) && xAxisLabels.length > 0;
                const seriesList = Array.isArray(option?.series) ? option.series : [];

                for (const series of seriesList) {
                    const seriesName = series?.name ?? '';
                    const seriesData = Array.isArray(series?.data) ? series.data : [];

                    if (hasXAxis && seriesData.length === xAxisLabels.length) {
                        for (let i = 0; i < xAxisLabels.length; i++) {
                            addMetric(byCategory, xAxisLabels[i], seriesData[i]);
                        }
                    }

                    for (const point of seriesData) {
                        if (point && typeof point === 'object' && 'name' in point) {
                            addMetric(bySeries, (point as Record<string, unknown>).name, point);
                        } else {
                            addMetric(bySeries, seriesName, point);
                        }
                    }
                }
            }

            return {
                chartCount: chartOptions.length,
                bySeries,
                byCategory
            };
        });

        expect(chartMetrics.chartCount).toBeGreaterThan(0);

        const bySeries = chartMetrics.bySeries as Record<string, number>;
        const byCategory = chartMetrics.byCategory as Record<string, number>;
        const seriesKeys = Object.keys(bySeries);
        const categoryKeys = Object.keys(byCategory);

        const monthNameCandidatesMap: Record<number, string[]> = {
            1: ['jan', 'januari', 'january'],
            2: ['feb', 'februari', 'february'],
            3: ['mar', 'maret', 'march'],
            4: ['apr', 'april'],
            5: ['mei', 'may'],
            6: ['jun', 'juni', 'june'],
            7: ['jul', 'juli', 'july'],
            8: ['agu', 'agustus', 'aug', 'august'],
            9: ['sep', 'sept', 'september'],
            10: ['okt', 'oktober', 'oct', 'october'],
            11: ['nov', 'november'],
            12: ['des', 'desember', 'dec', 'december']
        };

        const seriesCandidates = ['pengeluaran', 'biaya', 'expense'];
        const monthCandidates = monthNameCandidatesMap[currentMonth] ?? [];
        const findByKey = (source: Record<string, number>, candidates: string[]): number | null => {
            for (const [key, value] of Object.entries(source)) {
                if (candidates.some((candidate) => key.includes(candidate))) {
                    return Math.round(Number(value));
                }
            }
            return null;
        };

        let actualValue = findByKey(bySeries, seriesCandidates);
        if (actualValue === null) {
            actualValue = findByKey(byCategory, monthCandidates);
        }

        expect(
            actualValue,
            `[verifikasiStatistikBiaya] nilai biaya pengeluaran tidak ditemukan. seriesKeys: ${seriesKeys.join(', ')} | categoryKeys: ${categoryKeys.join(', ')}`
        ).not.toBeNull();

        let expectedForCompare = Math.round(expected.totalBiaya);
        if (actualValue !== null && expectedForCompare !== actualValue) {
            const expectedDiv100 = Math.round(expectedForCompare / 100);
            if (expectedForCompare % 100 === 0 && expectedDiv100 === actualValue) {
                expectedForCompare = expectedDiv100;
            }
        }

        console.log(`[verifikasiStatistikBiaya] expected totalBiaya: ${expected.totalBiaya} | expectedCompare: ${expectedForCompare} | actualChart: ${actualValue}`);
        expect(actualValue).toBe(expectedForCompare);
    }

    async verifyGrafikPopulasi() {
        const expected = this.hitungGrafikPopulasiResult;
        
        const chartData = await this.page.evaluate(() => {
            const echarts = (window as any).echarts;
            if (!echarts) return null;
            
            const els = Array.from(document.querySelectorAll('*'));
            for (const el of els) {
                const inst = echarts.getInstanceByDom(el as HTMLElement);
                if (inst && inst.getOption) {
                    const opt = inst.getOption();
                    const xAxis = opt.xAxis?.[0]?.data;
                    const series = opt.series?.map((s:any) => ({ name: s.name, data: s.data }));
                    if (xAxis && series) {
                        return { xAxis, series };
                    }
                }
            }
            return null;
        });

        expect(chartData, '[verifyGrafikPopulasi] ECharts instance tidak ditemukan').not.toBeNull();
        
        let populasiSeriesData: any[] = [];
        if (chartData?.series?.length) {
            const tempSeries = chartData.series.find((s: any) => s.name?.toLowerCase().includes('populasi')) || chartData.series[0];
            populasiSeriesData = tempSeries.data || [];
        }

        const parseVal = (val: any) => Number(String(val).replace(/[^\d.-]/g, '')) || 0;

        const actualJanMar = parseVal(populasiSeriesData[0]);
        const actualAprJun = parseVal(populasiSeriesData[1]);
        const actualJulSep = parseVal(populasiSeriesData[2]);
        const actualOctDec = parseVal(populasiSeriesData[3]);

        console.log(`[verifyGrafikPopulasi] expected Peak -> Jan-Mar: ${expected.puncakJanuariMaret.total}, Apr-Jun: ${expected.puncakAprilJuni.total}, Jul-Sep: ${expected.puncakJuliSeptember.total}, Oct-Dec: ${expected.puncakOktoberDesember.total}`);
        console.log(`[verifyGrafikPopulasi] actual chart -> Jan-Mar: ${actualJanMar}, Apr-Jun: ${actualAprJun}, Jul-Sep: ${actualJulSep}, Oct-Dec: ${actualOctDec}`);

        expect(actualJanMar).toBe(expected.puncakJanuariMaret.total);
        expect(actualAprJun).toBe(expected.puncakAprilJuni.total);
        expect(actualJulSep).toBe(expected.puncakJuliSeptember.total);
        expect(actualOctDec).toBe(expected.puncakOktoberDesember.total);
    }

    async verifyAddVersion() {
        await expect(this.succesAllert).toBeVisible({timeout: 10000});
        await expect(this.page.getByText('Tambah versi berhasil!.')).toBeVisible({timeout: 10000});
    }

    async verifySearchVersion(versi: string) {
        await expect(this.page.getByRole('gridcell', {name: versi}).first()).toBeVisible({timeout: 10000});
    }

    async verifyEditVersion() {
        await expect(this.succesAllert).toBeVisible({timeout: 10000});
        await expect(this.page.getByText('Versi berhasil diupdate!.')).toBeVisible({timeout: 10000});
    }

    async verifyDeleteVersion() {
        await expect(this.succesAllert).toBeVisible({timeout: 10000});
        await expect(this.page.getByText('Versi berhasil dihapus!.')).toBeVisible({timeout: 10000});
    }
    
    async verifyDeleteVersionFailed(versi: string) {
        await expect(this.page.locator('#delform')).toBeHidden({timeout: 10000});
        await this.searchVersion(versi);
        await expect(this.page.getByRole('gridcell', {name: versi, exact: true})).toBeVisible({timeout: 10000});
    }

    async verifyAddVersionFailed() {
        await expect(this.page.getByRole('combobox', {name: 'Lapangan'})).toBeVisible({timeout: 10000});
        await expect(this.versiInput).toHaveValue('', {timeout: 10000});
        await expect(this.urlInput).toHaveValue('', {timeout: 10000});
    }

    async verifySearchVersionFailed() {
        await expect(this.page.getByRole('gridcell', {name: 'No matching records found'})).toBeVisible({timeout: 10000});
    }

    async verifyEditVersionFailed(versi: string) {
        await expect(this.page.getByRole('combobox', {name: 'Lapangan'})).toBeVisible({timeout: 10000});
        await expect(this.versiInput).toHaveValue('', {timeout: 10000});
        await expect(this.urlInput).toHaveValue('', {timeout: 10000});

        await this.searchVersion(versi);
        await expect(this.page.getByRole('gridcell', {name: 'No matching records found'})).toBeVisible({timeout: 10000});
    }

    async verifySearchDeviceRsb(keyword: string) {
        await expect(this.page.getByRole('gridcell', {name: keyword, exact: true})).toBeVisible({timeout: 10000});
    }

    async verifyEditDeviceRsb() {
        await expect(this.succesAllert).toBeVisible({timeout: 10000});
        await expect(this.page.getByText('Device ID berhasil diperbarui.')).toBeVisible({timeout: 10000});
    }

    async verifySearchDeviceRsbFailed() {
        await expect(this.page.getByRole('gridcell', {name: 'No matching records found'})).toBeVisible({timeout: 10000});
    }

    async verifyEditDeviceRsbCancel(keyword: string, deviceId: string, deviceCctv: string, deviceSuhuKelembapan: string) {
        await expect(this.page.locator('#editDeviceForm')).toBeHidden({timeout: 10000});
        
        const row = this.page.locator('tbody').getByRole('row').filter({ has: this.page.getByRole('gridcell', { name: keyword, exact: true }) }).first();
        await expect(row).not.toContainText(deviceId);
        await expect(row).not.toContainText(deviceCctv);
        await expect(row).not.toContainText(deviceSuhuKelembapan);
    }

    async verifyInfoDeviceInvalid() {
        await expect(this.page.locator('#deviceRsbDetailModal').getByRole('heading', {name: 'Informasi Device - Belum ada data masuk!'})).toBeVisible({timeout: 10000});
    }

    async verifyInfoDevice(deviceId: string) {
        await expect(this.page.locator('#deviceRsbDetailModal')).toBeVisible({timeout: 10000});
        await expect(this.page.locator('#deviceRsbDetailModal')).toContainText(deviceId, {timeout: 10000});
    }

}
