import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const now = new Date();
const date = `${now.toISOString().split('T')[0]}-${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
const randomNum = Math.floor(Math.random() * 10000);
const rsb = dataRumahBurung.rsb5;
const deviceId = `${dataRumahBurung.deviceId2}Edited`;
const deviceCctv = `0000cctv${randomNum}${date}`;
const deviceSuhuKelembapan = `0000suhukelembapan${randomNum}${date}`;

test('Batal mengubah data Device RSB yang sudah ada', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.editDeviceRsbCancel(rsb, deviceId, deviceCctv, deviceSuhuKelembapan);
    await pageRumahBurung.verifyEditDeviceRsbCancel(rsb, deviceId, deviceCctv, deviceSuhuKelembapan);
});