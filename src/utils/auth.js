// src/utils/auth.js
// Mock authentication utility

const MOCK_EMAIL = 'test@test.com';
const MOCK_PASSWORD = '123456';

/**
 * Simulates a login API call.
 * Returns a resolved promise with user data on success,
 * or a rejected promise with an error message on failure.
 */
export function mockLogin(email, password) {
    return new Promise((resolve, reject) => {
        // Simulate network delay
        setTimeout(() => {
            if (
                email.trim().toLowerCase() === MOCK_EMAIL &&
                password === MOCK_PASSWORD
            ) {
                resolve({
                    id: 1,
                    name: 'Site Manager',
                    email: MOCK_EMAIL,
                    role: 'manager',
                });
            } else {
                reject(new Error('Invalid email or password. Please try again.'));
            }
        }, 800);
    });
}
