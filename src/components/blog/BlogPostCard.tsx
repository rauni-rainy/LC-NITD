import { useState } from 'react';
import { Heart, MessageCircle, Share2, Trash2, Calendar, User } from 'lucide-react';
import { motion } from 'framer-motion';
import type { BlogPost } from '../../types/blog';

interface BlogPostCardProps {
    post: BlogPost;
    currentUserId?: string;
    onLike: (postId: string) => void;
    onClick: (post: BlogPost) => void;
    onDelete?: (postId: string) => void;
    onShare: (post: BlogPost) => void;
}

export function BlogPostCard({ post, currentUserId, onLike, onClick, onDelete, onShare }: BlogPostCardProps) {
    const [isLiking, setIsLiking] = useState(false);
    const isLiked = currentUserId ? post.likedBy?.includes(currentUserId) : false;

    const handleLike = async (e: React.MouseEvent) => {
        e.stopPropagation();
        if (!currentUserId || isLiking) return;
        setIsLiking(true);
        await onLike(post.id!);
        setIsLiking(false);
    };

    const handleDelete = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (onDelete && post.id) onDelete(post.id);
    };

    const handleShare = (e: React.MouseEvent) => {
        e.stopPropagation();
        onShare(post);
    };

    const excerpt = post.content.length > 200
        ? post.content.substring(0, 200) + '...'
        : post.content;

    const formatDate = (timestamp: number) => {
        return new Date(timestamp).toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            onClick={() => onClick(post)}
            className="group cursor-pointer bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-lg hover:shadow-primary-500/5 transition-shadow duration-300"
        >
            <div className="h-1 bg-gradient-to-r from-primary-400 via-primary-500 to-primary-600" />

            <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-primary-50 flex items-center justify-center">
                            <User size={14} className="text-primary-600" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-900">{post.authorName}</p>
                            <div className="flex items-center gap-1 text-xs text-gray-500">
                                <Calendar size={10} />
                                <span>{formatDate(post.createdAt)}</span>
                            </div>
                        </div>
                    </div>
                    {onDelete && (
                        <button
                            onClick={handleDelete}
                            className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                            title="Delete post"
                        >
                            <Trash2 size={14} />
                        </button>
                    )}
                </div>

                <h3 className="text-xl font-merriweather font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors line-clamp-2">
                    {post.title}
                </h3>
                <p className="text-gray-600 font-spectral leading-relaxed text-sm mb-5 line-clamp-4">
                    {excerpt}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={handleLike}
                            disabled={isLiking}
                            className="flex items-center gap-1.5 group/like transition-colors"
                        >
                            <motion.div
                                whileTap={{ scale: 1.3 }}
                                transition={{ type: 'spring', stiffness: 400 }}
                            >
                                <Heart
                                    size={18}
                                    className={`transition-colors ${isLiked
                                        ? 'text-red-500 fill-red-500'
                                        : 'text-gray-400 group-hover/like:text-red-500'
                                        }`}
                                />
                            </motion.div>
                            <span className={`text-sm ${isLiked ? 'text-red-500' : 'text-gray-500'}`}>
                                {post.likeCount || 0}
                            </span>
                        </button>

                        <div className="flex items-center gap-1.5 text-gray-500">
                            <MessageCircle size={18} />
                            <span className="text-sm">{post.commentCount || 0}</span>
                        </div>
                    </div>

                    <button
                        onClick={handleShare}
                        className="p-2 rounded-lg text-gray-400 hover:text-primary-600 hover:bg-primary-50 transition-colors"
                        title="Share post"
                    >
                        <Share2 size={16} />
                    </button>
                </div>
            </div>
        </motion.div>
    );
}
