import React, { useMemo } from 'react';
import { useRealtimeFeed } from '../hooks/useRealtime';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '../lib/utils';

const FeedItem = ({ item }) => {
  const isComment = item.type === 'comment';
  
  return (
    <div className="p-3 border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors text-sm animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="flex items-center gap-2 mb-1">
        <div 
          className={cn("w-6 h-6 rounded-full flex items-center justify-center text-xs text-white font-bold", item.userColor)}
        >
          {item.userName.charAt(0)}
        </div>
        <span className="font-medium text-gray-900">{item.userName}</span>
        <span className="text-gray-400 text-xs ml-auto">
          {formatDistanceToNow(item.timestamp, { addSuffix: true })}
        </span>
      </div>
      
      <div className="pl-8">
        {isComment ? (
          <p className="text-gray-700">
            commented: <span className="text-gray-900">"{item.text}"</span>
          </p>
        ) : (
          <p className="text-gray-700">
            reacted with <span className="text-xl inline-block align-middle">{item.emoji}</span>
          </p>
        )}
      </div>
    </div>
  );
};

export default function Feed() {
  const { data, isLoading, error } = useRealtimeFeed();

  const activities = useMemo(() => {
    if (!data) return [];
    
    const reactions = (data.reactions || []).map(r => ({ ...r, type: 'reaction' }));
    const comments = (data.comments || []).map(c => ({ ...c, type: 'comment' }));
    
    return [...reactions, ...comments].sort((a, b) => b.timestamp - a.timestamp);
  }, [data]);

  if (isLoading) return <div className="p-4 text-center text-gray-500">Loading feed...</div>;
  if (error) return <div className="p-4 text-center text-red-500">Error loading feed</div>;

  return (
    <div className="h-full flex flex-col bg-white border-l border-gray-200 w-full max-w-sm">
      <div className="p-4 border-b border-gray-200 bg-gray-50">
        <h2 className="font-bold text-lg text-gray-800 flex items-center gap-2">
          <span>🔔</span> Live Activity
        </h2>
      </div>
      <div className="flex-1 overflow-y-auto">
        {activities.length === 0 ? (
          <div className="p-8 text-center text-gray-400">
            No activity yet. Be the first to interact!
          </div>
        ) : (
          activities.map((item) => (
            <FeedItem key={item.id} item={item} />
          ))
        )}
      </div>
    </div>
  );
}
