import { test } from '@playwright/test';

test('Task: Count all buttons on the page', async ({ page }) => {
    await page.goto('/');

    const buttons = page.getByRole('button');
    const count = await buttons.count();
    console.log('Buttons count:', count);
});

test('Task: Filter buttons by text (hasText) and highlight', async ({ page }) => {
    await page.goto('/');

    const buttons = page.getByRole('button');
    const signIn = buttons.filter({ hasText: 'Sign In' });
    await signIn.highlight();
});
