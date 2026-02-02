import React from 'react';
import AlbumCard from '../components/AlbumCard';
import { motion } from 'framer-motion';
import { getAlbums } from '../utils/storage';

const Home = () => {
    const albums = getAlbums();

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <div className="py-20">
            <div className="container mx-auto px-4">
                <header className="mb-20 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                    >
                        <h1 className="text-5xl md:text-7xl font-bold mb-6">Gallery</h1>
                        <div className="w-24 h-[1px] bg-primary mx-auto mb-6"></div>
                        <p className="text-xs uppercase tracking-[0.4em] text-primary/40">Professional Photo Studio • Established 2026</p>
                    </motion.div>
                </header>

                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-8 gap-y-16"
                >
                    {albums.map((album) => (
                        <motion.div key={album.id} variants={item}>
                            <AlbumCard {...album} />
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
};

export default Home;
