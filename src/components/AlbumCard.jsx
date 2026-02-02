import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AlbumCard = ({ id, title, coverImage }) => {
    const navigate = useNavigate();

    return (
        <motion.div
            whileHover={{ y: -10 }}
            layout
            className="group cursor-pointer"
            onClick={() => navigate(`/album/${id}`)}
        >
            <div className="relative aspect-[3/4] overflow-hidden bg-accent-gray mb-4">
                <img
                    src={coverImage || 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=800&auto=format&fit=crop'}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
                <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <span className="text-secondary text-[10px] uppercase tracking-widest font-medium">View Album</span>
                    <ArrowRight className="w-4 h-4 text-secondary" />
                </div>
            </div>
            <h3 className="text-lg font-serif font-medium tracking-tight group-hover:italic transition-all duration-300">{title}</h3>
            <p className="text-[10px] uppercase tracking-[0.2em] text-primary/40 mt-1">Collection</p>
        </motion.div>
    );
};

export default AlbumCard;
