// src/utils/validation.js
// Form validation utilities

/**
 * Validates the Login form fields.
 * @param {Object} fields - { email, password }
 * @returns {Object} errors - object with field keys and error messages
 */
export function validateLogin({ email, password }) {
    const errors = {};

    if (!email.trim()) {
        errors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        errors.email = 'Please enter a valid email address.';
    }

    if (!password) {
        errors.password = 'Password is required.';
    } else if (password.length < 6) {
        errors.password = 'Password must be at least 6 characters.';
    }

    return errors;
}

/**
 * Validates the DPR Form fields.
 * @param {Object} fields - { projectId, date, weather, description, workerCount, photos }
 * @returns {Object} errors
 */
export function validateDPR({ projectId, date, weather, description, workerCount, photos }) {
    const errors = {};

    if (!projectId) {
        errors.projectId = 'Please select a project.';
    }

    if (!date) {
        errors.date = 'Date is required.';
    }

    if (!weather) {
        errors.weather = 'Please select the weather condition.';
    }

    if (!description || description.trim().length === 0) {
        errors.description = 'Work description is required.';
    } else if (description.trim().length < 20) {
        errors.description = 'Description must be at least 20 characters.';
    }

    if (workerCount === '' || workerCount === null || workerCount === undefined) {
        errors.workerCount = 'Worker count is required.';
    } else if (Number(workerCount) < 1) {
        errors.workerCount = 'Worker count must be at least 1.';
    } else if (Number(workerCount) > 1000) {
        errors.workerCount = 'Worker count cannot exceed 1000.';
    }

    if (!photos || photos.length === 0) {
        errors.photos = 'Please upload at least 1 photo.';
    } else if (photos.length > 3) {
        errors.photos = 'You can upload a maximum of 3 photos.';
    }

    return errors;
}
