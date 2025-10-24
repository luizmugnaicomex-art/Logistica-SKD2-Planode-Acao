
import React, { useEffect } from 'react';

interface ImageModalProps {
    src: string | null;
    alt: string | null;
    onClose: () => void;
}

const ImageModal: React.FC<ImageModalProps> = ({ src, alt, onClose }) => {
    useEffect(() => {
        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, [onClose]);
    
    if (!src) return null;

    return (
        <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex justify-center items-center p-4 animate-fade-in"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label="Image viewer"
        >
            <div
                className="relative max-w-4xl max-h-[90vh] bg-white dark:bg-slate-900 p-2 rounded-lg shadow-2xl animate-modal-enter"
                onClick={(e) => e.stopPropagation()}
            >
                <img src={src} alt={alt ?? 'Enlarged view'} className="max-w-full max-h-[85vh] object-contain rounded" />
                <button
                    onClick={onClose}
                    className="absolute top-2 right-2 bg-white/50 dark:bg-black/50 rounded-full p-1 text-slate-800 dark:text-slate-200 hover:bg-white dark:hover:bg-black transition-colors"
                    aria-label="Close image viewer"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
            </div>
             <style>{`
                @keyframes fade-in {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                .animate-fade-in {
                    animation: fade-in 0.3s ease-out forwards;
                }
                @keyframes modal-enter {
                    from { opacity: 0; transform: scale(0.9); }
                    to { opacity: 1; transform: scale(1); }
                }
                .animate-modal-enter {
                    animation: modal-enter 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
            `}</style>
        </div>
    );
};

export default ImageModal;
