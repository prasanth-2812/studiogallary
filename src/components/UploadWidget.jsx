import React, { useEffect, useRef } from 'react';

const UploadWidget = ({ onUpload, albumId }) => {
    const cloudinaryRef = useRef();
    const widgetRef = useRef();

    useEffect(() => {
        cloudinaryRef.current = window.cloudinary;
        widgetRef.current = cloudinaryRef.current.createUploadWidget(
            {
                cloudName: 'dl0vnawrx', // User should replace this
                uploadPreset: 'photo_studio_upload', // User should replace this
                multiple: true,
                maxFiles: 10,
                cropping: false,
                styles: {
                    palette: {
                        window: '#FFFFFF',
                        windowBorder: '#000000',
                        tabIcon: '#000000',
                        menuIcons: '#000000',
                        textDark: '#000000',
                        textLight: '#FFFFFF',
                        link: '#000000',
                        action: '#000000',
                        inactiveTabIcon: '#CCCCCC',
                        error: '#F44235',
                        inProgress: '#2196F3',
                        complete: '#4CAF50',
                        sourceBg: '#F5F5F7'
                    }
                }
            },
            (error, result) => {
                if (!error && result && result.event === "success") {
                    onUpload({
                        url: result.info.secure_url,
                        title: result.info.original_filename
                    });
                }
            }
        );
    }, [onUpload]);

    return (
        <button
            onClick={() => widgetRef.current.open()}
            className="btn-primary flex items-center text-xs uppercase tracking-widest font-bold"
        >
            Upload Photos
        </button>
    );
};

export default UploadWidget;
