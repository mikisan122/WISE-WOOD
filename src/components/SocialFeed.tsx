import React from 'react';
import { motion } from 'motion/react';
import { usePortfolio } from '../context/PortfolioContext';
import { Instagram, Heart, MessageCircle, ExternalLink } from 'lucide-react';

export default function SocialFeed() {
  const { instagramFeed, instagramUsername } = usePortfolio();

  return (
    <section id="social-feed" className="py-20 md:py-28 bg-brand-black/95 border-t border-white/5 relative overflow-hidden">
      {/* Background radial soft ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <Instagram size={14} className="text-brand-accent" />
              <span className="font-display text-[9px] tracking-[0.3em] uppercase text-brand-accent font-semibold">
                Sintonía Social
              </span>
            </div>
            <h3 className="font-display font-medium text-2xl md:text-4xl tracking-tight text-brand-white">
              Feed de Instagram <span className="font-bold text-brand-accent italic">{instagramUsername}</span>
            </h3>
            <p className="text-zinc-400 font-semibold text-xs md:text-sm mt-2 max-w-xl">
              Sigue de cerca nuestro día a día, detalles de obra en tiempo real y renders conceptuales recién salidos del taller.
            </p>
          </div>

          <a
            href={`https://instagram.com/${instagramUsername.replace('@', '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 border border-brand-accent bg-transparent hover:bg-brand-accent text-brand-white hover:text-brand-black px-6 py-3 text-[10px] uppercase tracking-widest font-semibold transition-all duration-500 rounded-none cursor-pointer"
          >
            <span>Seguir en Instagram</span>
            <ExternalLink size={11} />
          </a>
        </div>

        {/* Carousel / Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {instagramFeed.slice(0, 6).map((post, idx) => (
            <motion.a
              key={post.id}
              href={post.permalink}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group relative aspect-square overflow-hidden bg-brand-gray-dark border border-white/5 shadow-md flex"
            >
              {/* Post Image */}
              <img
                src={post.imageUrl}
                alt={post.caption}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transition-all duration-1000 scale-100 group-hover:scale-105"
              />

              {/* Cover overlay on hover */}
              <div className="absolute inset-0 bg-brand-black/85 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-between p-4 z-10">
                {/* Instagram logo top right */}
                <div className="flex justify-end">
                  <Instagram size={14} className="text-brand-accent" />
                </div>

                {/* Caption */}
                <div>
                  <p className="text-[10px] text-zinc-300 line-clamp-4 font-semibold leading-relaxed">
                    {post.caption}
                  </p>
                </div>
              </div>

              {/* Bottom line accent */}
              <div className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left z-20" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
