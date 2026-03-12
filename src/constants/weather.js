// src/constants/weather.js
// Weather options for the DPR form

export const WEATHER_OPTIONS = [
    { value: '', label: 'Select Weather' },
    { value: 'Sunny', label: '☀️  Sunny' },
    { value: 'Cloudy', label: '☁️  Cloudy' },
    { value: 'Rainy', label: '🌧️  Rainy' },
    { value: 'Windy', label: '💨  Windy' },
    { value: 'Overcast', label: '🌥️  Overcast' },
];

export const STATUS_COLORS = {
    Active: {
        bg: 'bg-emerald-100 dark:bg-emerald-900/40',
        text: 'text-emerald-700 dark:text-emerald-300',
        dot: 'bg-emerald-500',
    },
    'On Hold': {
        bg: 'bg-amber-100 dark:bg-amber-900/40',
        text: 'text-amber-700 dark:text-amber-300',
        dot: 'bg-amber-500',
    },
    Completed: {
        bg: 'bg-blue-100 dark:bg-blue-900/40',
        text: 'text-blue-700 dark:text-blue-300',
        dot: 'bg-blue-500',
    },
};
