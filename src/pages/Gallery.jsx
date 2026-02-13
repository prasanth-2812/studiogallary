import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, X, Maximize2, ArrowLeft, Trash2 } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { getAlbumById, addImageToAlbum, updateAlbumTitle, updateAlbumCover, deleteImageFromAlbum } from '../utils/storage';
import UploadWidget from '../components/UploadWidget';
import { useAdmin } from '../context/AdminContext';
import { ImageIcon } from 'lucide-react';

const Gallery = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { isAdmin } = useAdmin();
    const [album, setAlbum] = useState(null);
    const [selectedImg, setSelectedImg] = useState(null);
    const [isEditingTitle, setIsEditingTitle] = useState(false);
    const [tempTitle, setTempTitle] = useState('');

    useEffect(() => {
        const data = getAlbumById(id);
        if (data) {
            setAlbum(data);
            setTempTitle(data.title);
        }
    }, [id]);

    if (!album) return null;

    const images = album.images.length > 0 ? album.images : [
        { id: 'default', url: album.coverImage, title: 'Cover Image' }
    ];

    const handleUploadSuccess = (image) => {
        addImageToAlbum(id, image);
        setAlbum(getAlbumById(id));
    };

    const handleTitleSave = () => {
        updateAlbumTitle(id, tempTitle);
        setAlbum({ ...album, title: tempTitle });
        setIsEditingTitle(false);
    };

    const handleSetCover = (imgUrl) => {
        updateAlbumCover(id, imgUrl);
        setAlbum({ ...album, coverImage: imgUrl });
        alert('Cover image updated!');
    };

    const handleDownload = (imgUrl, title) => {
        fetch(imgUrl)
            .then(response => response.blob())
            .then(blob => {
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `${title || 'lux-studio-photo'}.jpg`;
                document.body.appendChild(a);
                a.click();
                window.URL.revokeObjectURL(url);
                document.body.removeChild(a);
            })
            .catch(err => console.error('Download failed', err));
    };

    const handleDelete = (imgId) => {
        if (window.confirm('Are you sure you want to delete this image?')) {
            if (deleteImageFromAlbum(id, imgId)) {
                setAlbum(getAlbumById(id));
                if (selectedImg && selectedImg.id === imgId) {
                    setSelectedImg(null);
                }
            }
        }
    };

    return (
        <div className="py-12 bg-accent-light min-h-screen">
            <div className="container mx-auto px-4">
                {/* Gallery Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 space-y-4 md:space-y-0">
                    <div>
                        <button
                            onClick={() => navigate('/')}
                            className="flex items-center text-sm font-medium text-primary/60 hover:text-primary mb-4 transition-colors group"
                        >
                            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                            Back to Collections
                        </button>
                        {isEditingTitle && isAdmin ? (
                            <div className="flex items-center space-x-2">
                                <input
                                    type="text"
                                    value={tempTitle}
                                    onChange={(e) => setTempTitle(e.target.value)}
                                    className="text-4xl font-serif font-bold border-b border-primary outline-none bg-transparent"
                                    autoFocus
                                />
                                <button onClick={handleTitleSave} className="text-xs uppercase tracking-widest font-bold underline">Save</button>
                                <button onClick={() => setIsEditingTitle(false)} className="text-xs uppercase tracking-widest font-bold opacity-50">Cancel</button>
                            </div>
                        ) : (
                            <h1
                                className={`text-4xl font-serif font-bold ${isAdmin ? 'cursor-pointer hover:opacity-70 transition-opacity' : ''}`}
                                onClick={() => isAdmin && setIsEditingTitle(true)}
                            >
                                {album.title}
                            </h1>
                        )}
                    </div>

                    <div className="flex items-center space-x-4">
                        <span className="text-xs uppercase tracking-widest text-primary/40 font-medium">
                            {album.images.length} Photographs
                        </span>
                        {isAdmin && (
                            <>
                                <div className="h-4 w-[1px] bg-primary/20"></div>
                                <UploadWidget onUpload={handleUploadSuccess} albumId={id} />
                            </>
                        )}
                    </div>
                </div>

                {/* Photo Grid */}
                <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
                    {images.map((img) => (
                        <motion.div
                            key={img.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="relative group cursor-zoom-in break-inside-avoid"
                        >
                            <img
                                src={img.url}
                                alt={img.title}
                                className="w-full h-auto transition-all duration-700"
                            />

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6">
                                <div className="flex justify-end space-x-2">
                                    {isAdmin && (
                                        <>
                                            <button
                                                onClick={(e) => { e.stopPropagation(); handleDelete(img.id); }}
                                                className="p-2 bg-red-500/20 hover:bg-red-500/40 backdrop-blur-md rounded-full text-white transition-colors"
                                                title="Delete Image"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={(e) => { e.stopPropagation(); handleSetCover(img.url); }}
                                                className="p-2 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full text-secondary transition-colors"
                                                title="Set as Album Cover"
                                            >
                                                <ImageIcon className="w-4 h-4" />
                                            </button>
                                        </>
                                    )}
                                    <button
                                        onClick={(e) => { e.stopPropagation(); handleDownload(img.url, img.title); }}
                                        className="p-2 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full text-secondary transition-colors"
                                    >
                                        <Download className="w-4 h-4" />
                                    </button>
                                </div>
                                <div className="flex justify-between items-end">
                                    <span className="text-secondary text-xs font-serif italic">{img.title}</span>
                                    <button
                                        onClick={() => setSelectedImg(img)}
                                        className="p-2 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full text-secondary transition-colors"
                                    >
                                        <Maximize2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Lightbox */}
            <AnimatePresence>
                {selectedImg && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-12"
                        onClick={() => setSelectedImg(null)}
                    >
                        <button
                            className="absolute top-8 right-8 text-secondary hover:rotate-90 transition-transform duration-300"
                            onClick={() => setSelectedImg(null)}
                        >
                            <X className="w-8 h-8" />
                        </button>
                        <motion.img
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            src={selectedImg.url}
                            alt={selectedImg.title}
                            className="max-w-full max-h-full object-contain"
                        />
                        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center space-x-4">
                            <button
                                onClick={(e) => { e.stopPropagation(); handleDownload(selectedImg.url, selectedImg.title); }}
                                className="btn bg-white text-black flex items-center space-x-2 text-xs uppercase tracking-widest font-bold px-8"
                            >
                                <Download className="w-4 h-4" />
                                <span>Download High Res</span>
                            </button>
                            {isAdmin && (
                                <button
                                    onClick={(e) => { e.stopPropagation(); handleDelete(selectedImg.id); }}
                                    className="btn bg-red-600 text-white flex items-center space-x-2 text-xs uppercase tracking-widest font-bold px-8 hover:bg-red-700"
                                >
                                    <Trash2 className="w-4 h-4" />
                                    <span>Delete</span>
                                </button>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Gallery;
