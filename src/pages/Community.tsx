import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlusIcon, X, Upload } from 'lucide-react';
import { PostCard } from '../components/PostCard';
import { MOCK_POSTS, PROFILE_AVATAR } from '../data';
import { Post } from '../types';
import { useToast } from '../contexts/ToastContext';

export function Community() {
  const [posts, setPosts] = useState<Post[]>(MOCK_POSTS);
  const [isNewPostOpen, setIsNewPostOpen] = useState(false);
  const [text, setText] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { showToast } = useToast();

  // --- LOGIQUE DES COMMENTAIRES (RÉACTIVÉE) ---
  const handleAddComment = (postId: string, commentText: string) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        return {
          ...post,
          comments: post.comments + 1,
          commentsList: [
            ...post.commentsList,
            {
              id: Date.now().toString(),
              user: 'Sarah', // Ton nom d'utilisateur
              avatar: PROFILE_AVATAR,
              text: commentText,
              timestamp: 'Just now'
            }
          ]
        };
      })
    );
  };

  // Gestion de l'importation depuis le PC
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCreatePost = () => {
    if (!text.trim()) return;

    const newPost: Post = {
      id: Date.now().toString(),
      user: { name: 'Sarah', avatar: PROFILE_AVATAR },
      timestamp: 'Just now',
      content: text,
      image: selectedImage || undefined,
      likes: 0,
      comments: 0,
      isLiked: false,
      commentsList: []
    };

    setPosts([newPost, ...posts]);
    setText('');
    setSelectedImage(null);
    setIsNewPostOpen(false);
    showToast('✅ Post publié !', 'success');
  };

  return (
    <div className="px-4 lg:px-8 py-2 relative min-h-screen bg-gray-50">
      <h2 className="text-2xl font-bold text-[#1a3c34]">Community</h2>
      <p className="text-gray-500 mb-5 text-sm">Partagez vos plantes avec la communauté</p>

      <div className="pb-24 max-w-2xl mx-auto">
        {posts.map((post) => (
          <PostCard 
            key={post.id} 
            post={post} 
            onAddComment={handleAddComment} // On repasse la fonction ici
          />
        ))}
      </div>

      <button
        onClick={() => setIsNewPostOpen(true)}
        className="fixed bottom-24 right-6 w-16 h-16 bg-[#2d5a4c] text-white rounded-full shadow-2xl flex items-center justify-center z-50 hover:bg-[#1a3c34] transition-all transform hover:scale-110"
      >
        <PlusIcon className="w-8 h-8" />
      </button>

      <AnimatePresence>
        {isNewPostOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl"
            >
              <div className="p-5 border-b flex justify-between items-center bg-white">
                <h3 className="text-xl font-bold text-[#1a3c34]">Nouveau Post</h3>
                <button onClick={() => setIsNewPostOpen(false)} className="p-2 hover:bg-gray-100 rounded-full"><X size={20}/></button>
              </div>
              
              <div className="p-6 space-y-4">
                <textarea
                  className="w-full h-24 p-4 border-none bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-[#2d5a4c] text-gray-700 resize-none"
                  placeholder="Raconte-nous quelque chose..."
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                />

                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="relative group cursor-pointer border-2 border-dashed border-gray-200 rounded-2xl p-4 flex flex-col items-center justify-center hover:border-[#2d5a4c] transition-all bg-gray-50 min-h-[150px]"
                >
                  <input type="file" hidden ref={fileInputRef} accept="image/*" onChange={handleImageChange} />
                  {selectedImage ? (
                    <img src={selectedImage} alt="Preview" className="w-full h-40 object-cover rounded-xl" />
                  ) : (
                    <div className="flex flex-col items-center">
                      <Upload className="text-[#2d5a4c] mb-2" size={24} />
                      <p className="text-sm font-medium text-gray-600">Choisir une photo du PC</p>
                    </div>
                  )}
                </div>

                <button
                  onClick={handleCreatePost}
                  disabled={!text.trim()}
                  className={`w-full py-4 rounded-2xl font-bold text-lg shadow-lg transition-all ${
                    text.trim() ? 'bg-[#2d5a4c] text-white hover:bg-[#1a3c34]' : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  Publier sur PlantaCare
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}