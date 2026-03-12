// src/components/PhotoUpload.jsx
import { useRef } from 'react';

function UploadIcon() {
    return (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
        </svg>
    );
}

function TrashIcon() {
    return (
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
    );
}

/**
 * Photo upload component with thumbnails.
 * Props:
 *   photos   - array of { file, preview } objects
 *   onChange - (photos) => void
 *   error    - string | null
 * Max 3 photos.
 */
export default function PhotoUpload({ photos, onChange, error }) {
    const inputRef = useRef(null);

    function handleFiles(e) {
        const files = Array.from(e.target.files);
        if (!files.length) return;

        const remaining = 3 - photos.length;
        const toAdd = files.slice(0, remaining).map((file) => ({
            file,
            preview: URL.createObjectURL(file),
        }));

        onChange([...photos, ...toAdd]);
        // reset input so same file can be re-selected if removed
        e.target.value = '';
    }

    function removePhoto(index) {
        const updated = photos.filter((_, i) => i !== index);
        onChange(updated);
    }

    const canAddMore = photos.length < 3;

    return (
        <div className="space-y-3">
            {/* Drop zone / upload area */}
            {canAddMore && (
                <div
                    className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer
            transition-all duration-200 group
            ${error
                            ? 'border-red-400 dark:border-red-500 bg-red-50 dark:bg-red-900/10'
                            : 'border-slate-300 dark:border-slate-600 hover:border-primary-400 dark:hover:border-primary-500 bg-slate-50 dark:bg-slate-800/50 hover:bg-primary-50 dark:hover:bg-primary-900/10'
                        }`}
                    onClick={() => inputRef.current?.click()}
                    onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
                    role="button"
                    tabIndex={0}
                    aria-label="Click to upload photos"
                >
                    <div className="text-slate-400 dark:text-slate-500 group-hover:text-primary-500 transition-colors flex justify-center mb-2">
                        <UploadIcon />
                    </div>
                    <p className="text-sm font-medium text-slate-600 dark:text-slate-400 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                        Click to upload photos
                    </p>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                        PNG, JPG, WEBP up to 10MB · {photos.length}/3 uploaded
                    </p>
                    <input
                        ref={inputRef}
                        id="photo-upload-input"
                        type="file"
                        accept="image/*"
                        multiple
                        className="hidden"
                        onChange={handleFiles}
                    />
                </div>
            )}

            {/* Thumbnails */}
            {photos.length > 0 && (
                <div className="grid grid-cols-3 gap-3">
                    {photos.map((photo, index) => (
                        <div key={index} className="relative group/thumb aspect-square rounded-xl overflow-hidden shadow-sm border border-slate-200 dark:border-slate-700">
                            <img
                                src={photo.preview}
                                alt={`Preview ${index + 1}`}
                                className="w-full h-full object-cover"
                            />
                            {/* Overlay */}
                            <div className="absolute inset-0 bg-black/0 group-hover/thumb:bg-black/40 transition-all duration-200 flex items-center justify-center">
                                <button
                                    type="button"
                                    onClick={() => removePhoto(index)}
                                    className="opacity-0 group-hover/thumb:opacity-100 transition-opacity duration-200 bg-red-500 hover:bg-red-600 text-white rounded-full p-1.5 shadow-lg"
                                    aria-label={`Remove photo ${index + 1}`}
                                >
                                    <TrashIcon />
                                </button>
                            </div>
                            {/* Index label */}
                            <div className="absolute bottom-1 left-1 bg-black/50 text-white text-xs font-medium px-1.5 py-0.5 rounded-md">
                                {index + 1}
                            </div>
                        </div>
                    ))}
                    {/* Add more slot shown when < 3 and at least 1 already uploaded */}
                    {canAddMore && photos.length > 0 && (
                        <button
                            type="button"
                            onClick={() => inputRef.current?.click()}
                            className="aspect-square rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-600 hover:border-primary-400 dark:hover:border-primary-500 flex flex-col items-center justify-center gap-1 text-slate-400 dark:text-slate-500 hover:text-primary-500 transition-all duration-200 bg-slate-50 dark:bg-slate-800/50"
                            aria-label="Add more photos"
                        >
                            <span className="text-2xl leading-none">+</span>
                            <span className="text-xs font-medium">Add</span>
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}
