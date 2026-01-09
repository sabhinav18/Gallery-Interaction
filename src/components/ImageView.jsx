import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useImageInteractions, addReaction, addComment, removeReaction } from '../hooks/useRealtime';
import { useUserStore } from '../store/userStore';
import { fetchImageById } from '../lib/api';
import { X, Send, Smile, Trash2 } from 'lucide-react';
import EmojiPicker from 'emoji-picker-react';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '../lib/utils';

export default function ImageView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useUserStore();
  
 
  const [image, setImage] = useState(location.state?.image || null);
  const [loadingImage, setLoadingImage] = useState(!location.state?.image);
  
  const { data, isLoading: interactionsLoading } = useImageInteractions(id);
  
  const [commentText, setCommentText] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const emojiPickerRef = useRef(null);

  useEffect(() => {
    if (!image) {
      fetchImageById(id).then(img => {
        setImage(img);
        setLoadingImage(false);
      });
    }
  }, [id, image]);


  useEffect(() => {
    function handleClickOutside(event) {
      if (emojiPickerRef.current && !emojiPickerRef.current.contains(event.target)) {
        setShowEmojiPicker(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleClose = () => {
    navigate(-1);
  };

  const handleSendComment = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    addComment(id, user, commentText.trim());
    setCommentText('');
  };

  const handleEmojiClick = (emojiData) => {
    addReaction(id, user, emojiData.emoji);
    setShowEmojiPicker(false);
  };

  const handleRemoveReaction = (reactionId) => {
      removeReaction(reactionId);
  }

  if (loadingImage) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 text-white">
        Loading...
      </div>
    );
  }

  if (!image) return null;

  const reactions = data?.reactions || [];
  const comments = data?.comments || [];


  const reactionsGrouped = reactions.reduce((acc, r) => {
    if (!acc[r.emoji]) acc[r.emoji] = [];
    acc[r.emoji].push(r);
    return acc;
  }, {});

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm" 
        onClick={handleClose}
      />
      
      <div className="relative w-full max-w-6xl h-full max-h-[90vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
        <button 
          onClick={handleClose}
          className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/70 text-white rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left: Image */}
        <div className="flex-1 bg-black flex items-center justify-center overflow-hidden">
          <img 
            src={image.urls.regular} 
            alt={image.alt_description} 
            className="max-w-full max-h-full object-contain"
          />
        </div>

        {/* Right: Interactions */}
        <div className="w-full md:w-[400px] lg:w-[450px] bg-white flex flex-col h-[50vh] md:h-full border-l border-gray-100">
          
          {/* Header */}
          <div className="p-4 border-b border-gray-100 flex items-center gap-3">
            <img 
                src={image.user.profile_image.medium} 
                alt={image.user.name} 
                className="w-10 h-10 rounded-full"
            />
            <div>
                <h3 className="font-semibold text-gray-900">{image.user.name}</h3>
                <p className="text-xs text-gray-500">@{image.user.username}</p>
            </div>
          </div>

          {/* Reactions Summary */}
          <div className="p-4 border-b border-gray-100 bg-gray-50/50">
            <div className="flex flex-wrap gap-2">
                {Object.entries(reactionsGrouped).map(([emoji, list]) => {
                    const myReaction = list.find(r => r.userId === user.id);
                    return (
                        <button 
                            key={emoji}
                            onClick={() => myReaction ? handleRemoveReaction(myReaction.id) : addReaction(id, user, emoji)}
                            className={cn(
                                "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all border",
                                myReaction 
                                    ? "bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100" 
                                    : "bg-white border-gray-200 text-gray-700 hover:bg-gray-50"
                            )}
                        >
                            <span className="text-base">{emoji}</span>
                            <span>{list.length}</span>
                        </button>
                    )
                })}
                <div className="relative" ref={emojiPickerRef}>
                    <button 
                        onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                        className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 transition-colors"
                    >
                        <Smile className="w-5 h-5" />
                    </button>
                    {showEmojiPicker && (
                        <div className="absolute top-10 left-0 z-20 shadow-xl">
                            <EmojiPicker 
                                onEmojiClick={handleEmojiClick} 
                                width={300} 
                                height={400}
                                previewConfig={{ showPreview: false }}
                            />
                        </div>
                    )}
                </div>
            </div>
          </div>

          {/* Comments List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {comments.length === 0 ? (
                <div className="text-center py-10 text-gray-400">
                    <p>No comments yet.</p>
                    <p className="text-sm">Be the first to share your thoughts!</p>
                </div>
            ) : (
                comments.sort((a, b) => a.timestamp - b.timestamp).map(comment => (
                    <div key={comment.id} className="flex gap-3">
                        <div 
                            className={cn("w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-xs text-white font-bold", comment.userColor)}
                        >
                            {comment.userName.charAt(0)}
                        </div>
                        <div className="flex-1">
                            <div className="bg-gray-100 rounded-2xl rounded-tl-none px-4 py-2">
                                <div className="flex items-baseline justify-between mb-1">
                                    <span className="font-semibold text-sm text-gray-900">{comment.userName}</span>
                                    <span className="text-[10px] text-gray-400 ml-2">
                                        {formatDistanceToNow(comment.timestamp, { addSuffix: true })}
                                    </span>
                                </div>
                                <p className="text-sm text-gray-700">{comment.text}</p>
                            </div>
                        </div>
                    </div>
                ))
            )}
          </div>

          {/* Comment Input */}
          <div className="p-4 border-t border-gray-100 bg-white">
            <form onSubmit={handleSendComment} className="flex items-center gap-2">
                <input 
                    type="text" 
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Add a comment..." 
                    className="flex-1 bg-gray-100 text-sm rounded-full px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all"
                />
                <button 
                    type="submit"
                    disabled={!commentText.trim()}
                    className="p-2.5 bg-black text-white rounded-full hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    <Send className="w-4 h-4" />
                </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
