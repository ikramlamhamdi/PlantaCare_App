import React, { useState } from 'react';
import { Heart, MessageCircle, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Post } from '../types';
interface PostCardProps {
  post: Post;
  onAddComment: (postId: string, text: string) => void;
}
export function PostCard({ post, onAddComment }: PostCardProps) {
  const [isLiked, setIsLiked] = useState(post.isLiked || false);
  const [likes, setLikes] = useState(post.likes);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(isLiked ? likes - 1 : likes + 1);
  };
  const handleSendComment = () => {
    const text = commentText.trim();
    if (!text) return;
    onAddComment(post.id, text);
    setCommentText('');
  };
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendComment();
    }
  };
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md mb-4">
      <div className="flex items-center gap-3 p-4">
        <img
          src={post.user.avatar}
          alt={post.user.name}
          className="w-10 h-10 rounded-full object-cover" />
        
        <div className="flex-1">
          <h4 className="font-semibold text-gray-800">{post.user.name}</h4>
          <p className="text-xs text-gray-500">{post.timestamp}</p>
        </div>
      </div>

      <div className="px-4 pb-3">
        <p className="text-gray-700">{post.content}</p>
      </div>

      {post.image &&
      <div className="w-full max-h-96 bg-gray-100 overflow-hidden">
          <img
          src={post.image}
          alt="Post"
          className="w-full h-full object-cover" />
        
        </div>
      }

      <div className="flex items-center gap-6 px-4 py-3 border-t border-gray-100">
        <button
          onClick={handleLike}
          className="flex items-center gap-2 text-gray-600 hover:text-red-500 transition-colors">
          
          <motion.div
            whileTap={{
              scale: 1.3
            }}>
            
            <Heart
              className={`w-5 h-5 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
            
          </motion.div>
          <span className="text-sm font-medium">{likes}</span>
        </button>
        <button
          onClick={() => setShowComments(!showComments)}
          className="flex items-center gap-2 text-gray-600 hover:text-primary transition-colors">
          
          <MessageCircle className="w-5 h-5" />
          <span className="text-sm font-medium">
            {post.commentsList.length}
          </span>
        </button>
      </div>

      <AnimatePresence>
        {showComments &&
        <motion.div
          initial={{
            height: 0,
            opacity: 0
          }}
          animate={{
            height: 'auto',
            opacity: 1
          }}
          exit={{
            height: 0,
            opacity: 0
          }}
          className="border-t border-gray-100 bg-gray-50 overflow-hidden">
          
            <div className="px-4 py-3 space-y-3">
              {post.commentsList.length === 0 ?
            <p className="text-xs text-gray-400 text-center py-2">
                  Be the first to comment
                </p> :

            post.commentsList.map((c) =>
            <div key={c.id} className="flex gap-2">
                    <img
                src={c.avatar}
                alt={c.user}
                className="w-8 h-8 rounded-full object-cover shrink-0" />
              
                    <div className="flex-1 bg-white rounded-2xl px-3 py-2">
                      <div className="flex items-baseline gap-2">
                        <span className="font-semibold text-xs text-gray-800">
                          {c.user}
                        </span>
                        <span className="text-[10px] text-gray-400">
                          {c.timestamp}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700">{c.text}</p>
                    </div>
                  </div>
            )
            }
              <div className="flex gap-2 pt-2">
                <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Add a comment..."
                className="flex-1 px-4 py-2 rounded-full border border-gray-200 focus:outline-none focus:border-primary text-sm bg-white" />
              
                <button
                onClick={handleSendComment}
                disabled={!commentText.trim()}
                className="p-2 bg-primary hover:bg-primary-dark disabled:bg-gray-300 text-white rounded-full transition-colors"
                aria-label="Send comment">
                
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </div>);

}