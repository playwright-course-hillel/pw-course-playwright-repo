import { test, expect } from '@playwright/test';

let email: string;

test.describe("Sign up verification", () => {

    test.beforeEach(async ({ page }) => {
        email = `aqa-test+${Date.now()}@gmail.com`

        await page.goto('/');
        await page.getByRole('button', { name: 'Sign up' }).click();
    })

    test.describe('Sign up process', () => {

        test('Verify possibility to sign up with valid data', async ({ page }) => {
            await page.locator('//input[@id="signupName"]').fill('Name');
            await page.locator('//input[@id="signupLastName"]').fill('LastName');
            await page.locator('//input[@id="signupEmail"]').fill(email);
            await page.locator('//input[@id="signupPassword"]').fill('123456Qwerty');
            await page.locator('//input[@id="signupRepeatPassword"]').fill('123456Qwerty');
            await page.getByRole('button', { name: 'Register' }).click();

            await expect(page.getByRole('heading', { name: 'Garage' })).toHaveText('Garage');
        })

        test('Verify it is impossible to sign up with an existing email', async ({ page }) => {
            await page.locator('//input[@id="signupName"]').fill('Name');
            await page.locator('//input[@id="signupLastName"]').fill('LastName');
            await page.locator('//input[@id="signupEmail"]').fill(email);
            await page.locator('//input[@id="signupPassword"]').fill('123456Qwerty');
            await page.locator('//input[@id="signupRepeatPassword"]').fill('123456Qwerty');
            await page.getByRole('button', { name: 'Register' }).click();

            await expect(page.getByRole('heading', { name: 'Garage' })).toBeVisible();
            await page.locator('//a[@class="btn btn-link text-danger btn-sidebar sidebar_btn"]').click();
            await page.getByRole('button', { name: 'Sign up' }).click();

            await page.locator('//input[@id="signupName"]').fill('Name');
            await page.locator('//input[@id="signupLastName"]').fill('LastName');
            await page.locator('//input[@id="signupEmail"]').fill(email);
            await page.locator('//input[@id="signupPassword"]').fill('123456Qwerty');
            await page.locator('//input[@id="signupRepeatPassword"]').fill('123456Qwerty');
            await page.getByRole('button', { name: 'Register' }).click();

            await expect(page.locator('//form[@class="ng-dirty ng-touched ng-valid"]//p')).toHaveText('User already exists');
            await expect(page.getByRole('heading', { name: 'Garage' })).toHaveCount(0);
            await expect(page.locator('//button[@id="userNavDropdown"]')).toHaveCount(0);
        })
    })

    test.describe('Modal dialog', () => {

        test('Verify possibility of closing "Registration" dialog', async ({ page }) => {
            await page.getByRole('button', { name: 'Close' }).click();
            await expect(page.locator('//div[@class="modal-content"]')).not.toBeVisible();
        })
    })

    test.describe('Name field validation', () => {

        test('Verify error message when entering 1 character in the "Name" field', async ({ page }) => {
            const nameField = page.locator('//input[@id="signupName"]');
            await nameField.fill('N');
            await nameField.blur();
            await expect(nameField).toHaveCSS('border-color', 'rgb(220, 53, 69)');
            await expect(page.locator('//div[@class="invalid-feedback"]//p')).toHaveText('Name has to be from 2 to 20 characters long');
        })

        test('Verify error message when entering 21 character in the "Name" field', async ({ page }) => {
            const nameField = page.locator('//input[@id="signupName"]');
            await nameField.fill('NameNameNameNameNameN');
            await nameField.blur();
            await expect(nameField).toHaveCSS('border-color', 'rgb(220, 53, 69)');
            await expect(page.locator('//div[@class="invalid-feedback"]//p')).toHaveText('Name has to be from 2 to 20 characters long');
        })

        test('Verify error message when  "Name" field is empty', async ({ page }) => {
            const nameField = page.locator('//input[@id="signupName"]');
            await nameField.focus();
            await nameField.blur();
            await expect(nameField).toHaveCSS('border-color', 'rgb(220, 53, 69)');
            await expect(page.locator('//div[@class="invalid-feedback"]//p')).toHaveText('Name is required');
        })

        test('Verify error message when entering Cyrillic in the  "Name" field', async ({ page }) => {
            const nameField = page.locator('//input[@id="signupName"]');
            await nameField.fill('Юзер');
            await nameField.blur();
            await expect(nameField).toHaveCSS('border-color', 'rgb(220, 53, 69)');
            await expect(page.locator('//div[@class="invalid-feedback"]//p')).toHaveText('Name is invalid');
        })

        test('Verify error message when entering symbols in the  "Name" field', async ({ page }) => {
            const nameField = page.locator('//input[@id="signupName"]');
            await nameField.fill('!@$%^&*');
            await nameField.blur();
            await expect(nameField).toHaveCSS('border-color', 'rgb(220, 53, 69)');
            await expect(page.locator('//div[@class="invalid-feedback"]//p')).toHaveText('Name is invalid');
        })

        test('Verify error message when entering spaces in the "Name" field', async ({ page }) => {
            const nameField = page.locator('//input[@id="signupName"]');
            await nameField.fill('    ');
            await nameField.blur();
            await expect(nameField).toHaveCSS('border-color', 'rgb(220, 53, 69)');
            await expect(page.locator('//div[@class="invalid-feedback"]//p')).toHaveText('Name is invalid');
        })
    })

    test.describe('Last name field validation', () => {

        test('Verify error message when entering 1 character in the "Last name" field', async ({ page }) => {
            const lastNameField = page.locator('//input[@id="signupLastName"]');
            await lastNameField.fill('L');
            await lastNameField.blur();
            await expect(lastNameField).toHaveCSS('border-color', 'rgb(220, 53, 69)');
            await expect(page.locator('//div[@class="invalid-feedback"]')).toHaveText('Last name has to be from 2 to 20 characters long');
        })

        test('Verify error message when entering 21 character in the "Last name" field', async ({ page }) => {
            const lastNameField = page.locator('//input[@id="signupLastName"]');
            await lastNameField.fill('LastnameLastnameLastL');
            await lastNameField.blur();
            await expect(lastNameField).toHaveCSS('border-color', 'rgb(220, 53, 69)');
            await expect(page.locator('//div[@class="invalid-feedback"]')).toHaveText('Last name has to be from 2 to 20 characters long');
        })

        test('Verify error message when "Last name" field is empty', async ({ page }) => {
            const lastNameField = page.locator('//input[@id="signupLastName"]');
            await lastNameField.focus();
            await lastNameField.blur();
            await expect(lastNameField).toHaveCSS('border-color', 'rgb(220, 53, 69)');
            await expect(page.locator('//div[@class="invalid-feedback"]')).toHaveText('Last name is required');
        })

        test('Verify error message when entering Cyrillic in the "Last name" field', async ({ page }) => {
            const lastNameField = page.locator('//input[@id="signupLastName"]');
            await lastNameField.fill('Прізвище');
            await lastNameField.blur();
            await expect(lastNameField).toHaveCSS('border-color', 'rgb(220, 53, 69)');
            await expect(page.locator('//div[@class="invalid-feedback"]')).toHaveText('Last name is invalid');
        })

        test('Verify error message when entering spaces in the "Last name" field', async ({ page }) => {
            const lastNameField = page.locator('//input[@id="signupLastName"]');
            await lastNameField.fill('   ');
            await lastNameField.blur();
            await expect(lastNameField).toHaveCSS('border-color', 'rgb(220, 53, 69)');
            await expect(page.locator('//div[@class="invalid-feedback"]')).toHaveText('Last name is invalid');
        })

        test('Verify error message when entering symbols in the "Last name" field', async ({ page }) => {
            const lastNameField = page.locator('//input[@id="signupLastName"]');
            await lastNameField.fill('!@$%^&*');
            await lastNameField.blur();
            await expect(lastNameField).toHaveCSS('border-color', 'rgb(220, 53, 69)');
            await expect(page.locator('//div[@class="invalid-feedback"]')).toHaveText('Last name is invalid');
        })
    })

    test.describe('Email field validation', () => {

        test('Verify that email can not start from @ symbol', async ({ page }) => {
            const emailField = page.locator('//input[@id="signupEmail"]');
            await emailField.fill('@testgmail.com');
            await emailField.blur();
            await expect(emailField).toHaveCSS('border-color', 'rgb(220, 53, 69)');
            await expect(page.locator('//div[@class="invalid-feedback"]')).toHaveText('Email is incorrect');
        })

        test('Verify that email can not end with @ symbol', async ({ page }) => {
            const emailField = page.locator('//input[@id="signupEmail"]');
            await emailField.fill('testgmail.com@');
            await emailField.blur();
            await expect(emailField).toHaveCSS('border-color', 'rgb(220, 53, 69)');
            await expect(page.locator('//div[@class="invalid-feedback"]')).toHaveText('Email is incorrect');
        })

        test('Verify that domain can not be without dots', async ({ page }) => {
            const emailField = page.locator('//input[@id="signupEmail"]');
            await emailField.fill('test@gmailcom');
            await emailField.blur();
            await expect(emailField).toHaveCSS('border-color', 'rgb(220, 53, 69)');
            await expect(page.locator('//div[@class="invalid-feedback"]')).toHaveText('Email is incorrect');
        })

        test('Verify that domain parts can not contain characters other than letters, digits, and optional hyphens', async ({ page }) => {
            const emailField = page.locator('//input[@id="signupEmail"]');
            await emailField.fill('test@gma#!il.com');
            await emailField.blur();
            await expect(emailField).toHaveCSS('border-color', 'rgb(220, 53, 69)');
            await expect(page.locator('//div[@class="invalid-feedback"]')).toHaveText('Email is incorrect');
        })

        test('Verify that top-level domain can not have 1 letter', async ({ page }) => {
            const emailField = page.locator('//input[@id="signupEmail"]');
            await emailField.fill('test@gmail.c');
            await emailField.blur();
            await expect(emailField).toHaveCSS('border-color', 'rgb(220, 53, 69)');
            await expect(page.locator('//div[@class="invalid-feedback"]')).toHaveText('Email is incorrect');
        })

        test('Verify that email can not contain spaces in the domain part', async ({ page }) => {
            const emailField = page.locator('//input[@id="signupEmail"]');
            await emailField.fill('test@ gmail.com');
            await emailField.blur();
            await expect(emailField).toHaveCSS('border-color', 'rgb(220, 53, 69)');
            await expect(page.locator('//div[@class="invalid-feedback"]')).toHaveText('Email is incorrect');
        })

        test('Verify error message when  "Email" field is empty', async ({ page }) => {
            const emailField = page.locator('//input[@id="signupEmail"]');
            await emailField.focus();
            await emailField.blur();
            await expect(emailField).toHaveCSS('border-color', 'rgb(220, 53, 69)');
            await expect(page.locator('//div[@class="invalid-feedback"]')).toHaveText('Email required');
        })

    })

    test.describe('Password field validation', () => {

        test('Verify error message with 7 characters  in  "Password" field', async ({ page }) => {
            const passwordField = page.locator('//input[@id="signupPassword"]');
            await passwordField.fill('Ab12345');
            await passwordField.blur();
            await expect(passwordField).toHaveCSS('border-color', 'rgb(220, 53, 69)');
            await expect(page.locator('//div[@class="invalid-feedback"]')).toHaveText('Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter');
        })

        test('Verify error message with 16 characters  in  "Password" field', async ({ page }) => {
            const passwordField = page.locator('//input[@id="signupPassword"]');
            await passwordField.fill('Ab12345678901234');
            await passwordField.blur();
            await expect(passwordField).toHaveCSS('border-color', 'rgb(220, 53, 69)');
            await expect(page.locator('//div[@class="invalid-feedback"]')).toHaveText('Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter');
        })

        test('Verify error  message when password has valid length but lacks a capital letter', async ({ page }) => {
            const passwordField = page.locator('//input[@id="signupPassword"]');
            await passwordField.fill('b1234567');
            await passwordField.blur();
            await expect(passwordField).toHaveCSS('border-color', 'rgb(220, 53, 69)');
            await expect(page.locator('//div[@class="invalid-feedback"]')).toHaveText('Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter');
        })

        test('Verify error  message when password has valid length but lacks a small letter', async ({ page }) => {
            const passwordField = page.locator('//input[@id="signupPassword"]');
            await passwordField.fill('B1234567');
            await passwordField.blur();
            await expect(passwordField).toHaveCSS('border-color', 'rgb(220, 53, 69)');
            await expect(page.locator('//div[@class="invalid-feedback"]')).toHaveText('Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter');
        })

        test('Verify error message when password has valid length but lacks a digit', async ({ page }) => {
            const passwordField = page.locator('//input[@id="signupPassword"]');
            await passwordField.fill('Aaaaaaaaa');
            await passwordField.blur();
            await expect(passwordField).toHaveCSS('border-color', 'rgb(220, 53, 69)');
            await expect(page.locator('//div[@class="invalid-feedback"]')).toHaveText('Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter');
        })

        test('Verify error message when "Password" field is empty', async ({ page }) => {
            const passwordField = page.locator('//input[@id="signupPassword"]');
            await passwordField.focus();
            await passwordField.blur();
            await expect(passwordField).toHaveCSS('border-color', 'rgb(220, 53, 69)');
            await expect(page.locator('//div[@class="invalid-feedback"]')).toHaveText('Password required');
        })
    })

    test.describe('Re-enter password field validation', () => {

        test('Verify error message when "Re-enter password" field is empty', async ({ page }) => {
            const passwordField = page.locator('//input[@id="signupPassword"]');
            const repeatPasswordField = page.locator('//input[@id="signupRepeatPassword"]');
            await passwordField.fill('Ab123456');
            await repeatPasswordField.focus();
            await repeatPasswordField.blur();
            await expect(repeatPasswordField).toHaveCSS('border-color', 'rgb(220, 53, 69)');
            await expect(page.locator('//div[@class="invalid-feedback"]')).toHaveText('Re-enter password required');
        })

        test('Verify error message  when passwords do not match', async ({ page }) => {
            const passwordField = page.locator('//input[@id="signupPassword"]');
            const repeatPasswordField = page.locator('//input[@id="signupRepeatPassword"]');
            await passwordField.fill('Ab123456');
            await repeatPasswordField.fill('Ab123457');
            await repeatPasswordField.blur();
            await expect(repeatPasswordField).toHaveCSS('border-color', 'rgb(220, 53, 69)');
            await expect(page.locator('//div[@class="invalid-feedback"]')).toHaveText('Passwords do not match');
        })
    })

    test.describe('Register button state', () => {

        test('Verify "Register" button is enabled when all fields are valid', async ({ page }) => {
            await page.locator('//input[@id="signupName"]').fill('Name');
            await page.locator('//input[@id="signupLastName"]').fill('LastName');
            await page.locator('//input[@id="signupEmail"]').fill(email);
            await page.locator('//input[@id="signupPassword"]').fill('123456Qwerty');
            await page.locator('//input[@id="signupRepeatPassword"]').fill('123456Qwerty');
            await expect(page.getByRole('button', { name: 'Register' })).toBeEnabled();
        })

        test('Verify "Register" button is disabled initially when all fields are empty', async ({ page }) => {
            await expect(page.getByRole('button', { name: 'Register' })).toBeDisabled();
        })

        test('"Register" button is disabled when the "Last name" data is incorrect', async ({ page }) => {
            await page.locator('//input[@id="signupName"]').fill('Name');
            await page.locator('//input[@id="signupLastName"]').fill('L');
            await page.locator('//input[@id="signupEmail"]').fill(email);
            await page.locator('//input[@id="signupPassword"]').fill('123456Qwerty');
            await page.locator('//input[@id="signupRepeatPassword"]').fill('123456Qwerty');
            await expect(page.getByRole('button', { name: 'Register' })).toBeDisabled();
        })

        test('"Register" button is disabled when the "Name" data is incorrect', async ({ page }) => {
            await page.locator('//input[@id="signupName"]').fill('Тест');
            await page.locator('//input[@id="signupLastName"]').fill('LastName');
            await page.locator('//input[@id="signupEmail"]').fill(email);
            await page.locator('//input[@id="signupPassword"]').fill('123456Qwerty');
            await page.locator('//input[@id="signupRepeatPassword"]').fill('123456Qwerty');
            await expect(page.getByRole('button', { name: 'Register' })).toBeDisabled();
        })

        test('"Register" button is disabled when the "Email" data is incorrect', async ({ page }) => {
            await page.locator('//input[@id="signupName"]').fill('Name');
            await page.locator('//input[@id="signupLastName"]').fill('LastName');
            await page.locator('//input[@id="signupEmail"]').fill('test@@gmail.com');
            await page.locator('//input[@id="signupPassword"]').fill('123456Qwerty');
            await page.locator('//input[@id="signupRepeatPassword"]').fill('123456Qwerty');
            await expect(page.getByRole('button', { name: 'Register' })).toBeDisabled();
        })

        test('"Register" button is disabled when the "Password" and "Re-enter password" data is incorrect', async ({ page }) => {
            await page.locator('//input[@id="signupName"]').fill('Name');
            await page.locator('//input[@id="signupLastName"]').fill('LastName');
            await page.locator('//input[@id="signupEmail"]').fill(email);
            await page.locator('//input[@id="signupPassword"]').fill('Ab12345');
            await page.locator('//input[@id="signupRepeatPassword"]').fill('Ab1234');
            await page.locator('//input[@id="signupRepeatPassword"]').blur();
            await expect(page.getByRole('button', { name: 'Register' })).toBeDisabled();
        })

        test('Verify that "Register" button becomes enabled after correcting invalid data', async ({ page }) => {
            const emailField = page.locator('//input[@id="signupEmail"]');
            await page.locator('//input[@id="signupName"]').fill('Name');
            await page.locator('//input[@id="signupLastName"]').fill('LastName');
            await emailField.fill('test@@gmail.com');
            await page.locator('//input[@id="signupPassword"]').fill('123456Qwerty');
            await page.locator('//input[@id="signupRepeatPassword"]').fill('123456Qwerty');
            await expect(page.getByRole('button', { name: 'Register' })).toBeDisabled();
            await emailField.fill('test@gmail.com');
            await expect(page.getByRole('button', { name: 'Register' })).toBeEnabled();
        })
    })
})