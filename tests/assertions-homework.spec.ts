import { test, expect } from '@playwright/test';

test.describe('Homework Assertions', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    })

    test('Task 1: Sign In button is visible', async ({ page }) => {
        const signIn = page.getByRole('button', { name: 'Sign In' });
        await expect(signIn).toBeVisible();
    });

    test('Task 2: Hero heading has exact text', async ({ page }) => {
        const hero = page.locator('h1');
        await expect(hero).toHaveText('Do more!');
    });

    test('Task 3: Images with alt="Instructions" count is 2', async ({ page }) => {
        const images = page.getByAltText('Instructions');
        await expect(images).toHaveCount(2);
    });
})

