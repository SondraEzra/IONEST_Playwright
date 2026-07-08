import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const now = new Date();
const date = `${now.toISOString().split('T')[0]}-${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
const apiName = dataRumahBurung.namaApiKey + randomNum + date;
const clientId = dataRumahBurung.clientId;
const clientSecret = dataRumahBurung.clientSecret;

test('Hapus Api Key Arduino', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.addApiKeyArduino(apiName, clientId, clientSecret);
    await pageRumahBurung.verifyAddApiKeyArduino();
    await pageRumahBurung.deleteApiKeyArduino(apiName);
    await pageRumahBurung.verifyDeleteApiKeyArduino();
});