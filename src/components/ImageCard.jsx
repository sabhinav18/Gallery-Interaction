import React from 'react';
import { useImageInteractions, addReaction, removeReaction } from '../hooks/useRealtime';
import { useUserStore } from '../store/userStore';
import { Heart, MessageCircle } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../lib/utils';

export default function ImageCard({ image }) {
  const { user } = useUserStore();
  const location = useLocation();
  const { data } = useImageInteractions(image.id);
  
  const reactions = data?.reactions || [];
  const comments = data?.comments || [];
  
 
  const myLike = reactions.find(r => r.userId === user.id && r.emoji === '❤️');
  const likeCount = reactions.filter(r => r.emoji === '❤️').length;
  
  const handleLike = (e) => {
    e.preventDefault(); 
    e.stopPropagation();
    
    if (myLike) {
        removeReaction(myLike.id);
    } else {
        addReaction(image.id, user, '❤️');
    }
  };

  return (
    <Link 
      to={`/image/${image.id}`} 
      state={{ backgroundLocation: location, image }}
      className="group relative block aspect-[3/4] overflow-hidden rounded-xl bg-gray-100"
    >
      <img
        src={image.urls.regular}
        alt={image.alt_description}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />
      
      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      {/* Interactions Overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
        <div className="flex items-center gap-4 text-white">
          <button 
            onClick={handleLike}
            className="flex items-center gap-1.5 hover:text-red-400 transition-colors"
          >
            <Heart 
              className={cn("w-5 h-5", myLike ? "fill-red-500 text-red-500" : "text-white")} 
            />
            <span className="text-sm font-medium">{likeCount > 0 ? likeCount : ''}</span>
          </button>
          
          <div className="flex items-center gap-1.5">
            <MessageCircle className="w-5 h-5 text-white" />
            <span className="text-sm font-medium">{comments.length > 0 ? comments.length : ''}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-1">
            {/* Show top 3 emojis */}
            {[...new Set(reactions.map(r => r.emoji))].slice(0, 3).filter(e => e !== '❤️').map(emoji => (
                <span key={emoji} className="text-lg shadow-sm">{emoji}</span>
            ))}
        </div>
      </div>
      
      {/* User Info Overlay (Top) */}
      <div className="absolute top-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="flex items-center gap-2">
            <img 
                src={image.user.profile_image.medium} 
                alt={image.user.name} 
                className="w-8 h-8 rounded-full border border-white/20"
            />
            <span className="text-white text-xs font-medium truncate">{image.user.name}</span>
        </div>
      </div>
    </Link>
  );
}
