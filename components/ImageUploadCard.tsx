import React, { useRef } from 'react';
import { PlusIcon } from './Icons';

interface ImageUploadCardProps {
    onFilesSelected: (files: FileList | null) => void;
    t: (key: string) => string;
}

const ImageUploadCard: React.FC<ImageUploadCardProps> = ({ onFilesSelected, t }) => {
    const inputRef = useRef<HTMLInputElement>(null);

    const handleClick = () => {
        inputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        onFilesSelected(event.target.files);
        // Reset the input value to allow uploading the same file again
        if(event.target) {
            event.target.value = '';
        }
    };

    return (
        <>
            <input
                type="file"
                ref={inputRef}
                onChange={handleFileChange}
                className="hidden"
                accept="image/*"
                multiple
                aria-hidden="true"
            />
            <button
                type="button"
                onClick={handleClick}
                className="w-full h-32 flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-700/50 border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 hover:border-orange-500 dark:hover:border-orange-500 hover:text-orange-600 dark:hover:text-orange-400 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
                aria-label={t('add_photo')}
            >
                <PlusIcon className="w-10 h-10 mb-2" />
                <span className="text-sm font-semibold">{t('add_photo')}</span>
            </button>
        </>
    );
};

export default ImageUploadCard;