import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../data/dataRumahBurung';
import { PageRumahBurung } from '../../pages/PageRumahBurung';

// Menghapus penumpukan sampah data (Test Data Pollution) supaya tidak membebani sistem

test('Penghapusan Test Data Pollution Daftar Alasan Izin Masuk', async ({ page }) => {
    test.setTimeout(3600000);
    const pageRumahBurung = new PageRumahBurung(page);
    const keyword = dataRumahBurung.alasanIzin;

    await pageRumahBurung.goto();
    await pageRumahBurung.gotoDaftarDaftarAlasan();

    let hasMoreData = true; // Loop utama akan terus berjalan selama masih ada data yang ditemukan
    let totalDeleted = 0;
    while (hasMoreData) {
        await pageRumahBurung.searchInput.fill(keyword);
        await page.waitForTimeout(500); 

        // Mengambil CSRF token
        const csrfToken = await page.locator('input[name="_token"]').first().getAttribute('value');
        if (!csrfToken) {
            throw new Error('CSRF token tidak ditemukan di hidden input _token!');
        }

        const barisTarget = page.locator('tbody tr').filter({ hasText: keyword });
        const tombolEdit = barisTarget.locator('button.editbutton');
        const jumlahDataDitemukan = await tombolEdit.count();

        // Jika hasil filter kosong, berarti semua tumpukan data sudah bersih
        if (jumlahDataDitemukan === 0) {
            console.log(`Pembersihan selesai! Tidak ada lagi data Daftar Alasan Izin Masuk dengan nama "${keyword}".`);
            hasMoreData = false;
            break;
        }

        console.log(`Ditemukan ${jumlahDataDitemukan} data Daftar Alasan Izin Masuk pada halaman ini. Memulai penghapusan via API...`);

        // Array untuk menyimpan ID data
        const daftarId: string[] = [];

        // Loop untuk mengambil ID
        for (let i = 0; i < jumlahDataDitemukan; i++) {

            const datauri = await tombolEdit.nth(i).getAttribute('data-uri');
            
            const targetUrl = datauri;

            if (targetUrl) {
                const match = targetUrl.match(/\/alasans-update\/(\d+)/);
                if (match && match[1]) {
                    daftarId.push(match[1]);
                } else {
                    console.log(`[DEBUG] Gagal mengekstrak ID dari URL: ${targetUrl}`);
                }
            } else {
                console.log('[DEBUG] Atribut data-uri dan href tidak ditemukan pada tombol!');
            }
        }

        // Failsafe
        if (daftarId.length === 0) {
            console.log("CRITICAL ERROR: Tidak ada ID yang berhasil diekstrak. Menghentikan test agar tidak infinite loop.");
            break;
        }

        // Post request DELETE ke API
        for (const id of daftarId) {
            const response = await page.request.post(`https://rsb.noretest.com/alasans-hapus/${id}`, {
                form: {
                    _token: csrfToken,
                    _method: 'DELETE'
                }
            });
            expect(response.ok()).toBeTruthy();
            totalDeleted++;
            console.log(`[${totalDeleted}] Berhasil menghapus data Daftar Alasan Izin Masuk dengan ID: ${id}`);
        }

        // Refresh halaman
        await page.reload();
        await page.waitForLoadState('networkidle');
    }
});