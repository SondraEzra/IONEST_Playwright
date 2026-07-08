// tests/Ionest/dashboard.spec.ts
import { test, expect } from '@playwright/test';
import { PageRumahBurung } from '../pages/PageRumahBurung';

test('Test', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);
    
    await pageRumahBurung.goto();
    await page.pause();
    await expect(page).toHaveURL(/dashboard/);
});