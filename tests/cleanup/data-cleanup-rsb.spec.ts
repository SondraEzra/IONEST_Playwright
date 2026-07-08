import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../data/dataRumahBurung';
import { PageRumahBurung } from '../../pages/PageRumahBurung';

// Menghapus penumpukan sampah data (Test Data Pollution) supaya tidak membebani sistem

test('Penghapusan Test Data Pollution RSB', async ({ page }) => {
    test.setTimeout(3600000);
    const pageRumahBurung = new PageRumahBurung(page);
    const keyword = dataRumahBurung.namaRsb;

    await pageRumahBurung.goto();
    await pageRumahBurung.gotoDaftarRsb();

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
        const tombolEdit = barisTarget.locator('a.editbutton');
        const jumlahDataDitemukan = await tombolEdit.count();

        // Jika hasil filter kosong, berarti semua tumpukan data sudah bersih
        if (jumlahDataDitemukan === 0) {
            console.log(`Pembersihan selesai! Tidak ada lagi data RSB dengan nama "${keyword}".`);
            hasMoreData = false;
            break;
        }

        console.log(`Ditemukan ${jumlahDataDitemukan} data RSB pada halaman ini. Memulai penghapusan via API...`);

        // Array untuk menyimpan ID
        const daftarId: string[] = [];

        // Loop untuk mengambil ID
        for (let i = 0; i < jumlahDataDitemukan; i++) {
            const href = await tombolEdit.nth(i).getAttribute('href');
            if (href) {
                const match = href.match(/\/rsbs\/(\d+)\/edit/);
                if (match && match[1]) {
                    daftarId.push(match[1]);
                }
            }
        }

        // Post request DELETE ke API
        for (const id of daftarId) {
            const response = await page.request.post(`https://rsb.noretest.com/rsbs/${id}`, {
                form: {
                    _token: csrfToken,
                    _method: 'DELETE'
                }
            });
            expect(response.ok()).toBeTruthy();
            totalDeleted++;
            console.log(`[${totalDeleted}] Berhasil menghapus data RSB dengan ID: ${id}`);
        }

        // Refresh halaman
        await page.reload();
        await page.waitForLoadState('networkidle');
    }
});