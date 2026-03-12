// src/components/Toast.jsx
import { useEffect, useState } from 'react';

function CheckIcon() {
    return (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
    );
}

function XMarkIcon() {
    return (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
    );
}

/**
 * Auto-dismissing toast notification component.
 * Props:
 *   message   - string to display
 *   type      - 'success' | 'error'
 *   onClose   - callback when toast closes
 *   duration  - milliseconds (default 3000)
 */
export default function Toast({ message, type = 'success', onClose, duration = 3500 }) {
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setVisible(false);
            setTimeout(onClose, 300); // wait for exit animation
        }, duration);
        return () => clearTimeout(timer);
    }, [duration, onClose]);

    const styles = {
        success: {
            container: 'bg-emerald-600 text-white',
            icon: <CheckIcon />,
        },
        error: {
            container: 'bg-red-600 text-white',
            icon: <XMarkIcon />,
        },
    };

    const style = styles[type] || styles.success;

    return (
        <div
            className={`fixed bottom-6 right-6 z-[100] flex items-center gap-3 px-5 py-4 rounded-2xl shadow-2xl max-w-sm
        transition-all duration-300 ease-out
        ${style.container}
        ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            role="alert"
        >
            <span className="shrink-0">{style.icon}</span>
            <p className="text-sm font-medium flex-1">{message}</p>
            <button
                onClick={() => { setVisible(false); setTimeout(onClose, 300); }}
                className="shrink-0 opacity-80 hover:opacity-100 transition-opacity ml-2"
                aria-label="Close notification"
            >
                <XMarkIcon />
            </button>
        </div>
    );
}
