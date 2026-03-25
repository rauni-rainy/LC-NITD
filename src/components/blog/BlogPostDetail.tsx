import { useState, useEffect } from 'react';
import { X, Heart, Share2, Trash2, ArrowLeft, Calendar, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { blogService } from '../../services/blogService';
import { CommentSection } from './CommentSection';
import type { BlogPost } from '../../types/blog';
import type { BlogComment } from '../../types/blog';

interface BlogPostDetailProps {
    post: BlogPost;
    currentUserId?: string;
    currentUserName?: string;
    currentUserRole?: string;
    isLoggedIn: boolean;
    onClose: () => void;
    onLike: (postId: string) => void;
    onDelete?: (postId: string) => void;
    onShare: (post: BlogPost) => void;
    onPostUpdate: () => void;
}

export function BlogPostDetail({
    post,
    currentUserId,
    currentUserName,
    currentUserRole,
    isLoggedIn,
    onClose,
    onLike,
    onDelete,
    onShare,
    onPostUpdate
}: BlogPostDetailProps) {
    const [comments, setComments] = useState<BlogComment[]>([]);
    const [isLoadingComments, setIsLoadingComments] = useState(true);
    const [isLiking, setIsLiking] = useState(false);

    const isLiked = currentUserId ? post.likedBy?.includes(currentUserId) : false;
    const isAuthor = currentUserId === post.authorId;
    const isPostHolder = !!currentUserRole && currentUserRole !== 'student' && currentUserRole !== 'LCite';

    useEffect(() => {
        loadComments();
    }, [post.id]);

    const loadComments = async () => {
        if (!post.id) return;
        setIsLoadingComments(true);
        try {
            const data = await blogService.getComments(post.id);
            setComments(data);
        } catch (error) {
            console.error('Error loading comments:', error);
        } finally {
            setIsLoadingComments(false);
        }
    };

    const handleLike = async () => {
        if (!currentUserId || isLiking) return;
        setIsLiking(true);
        await onLike(post.id!);
        setIsLiking(false);
    };

    const handleAddComment = async (content: string) => {
        if (!post.id || !currentUserId || !currentUserName) return;
        await blogService.addComment(post.id, {
            authorId: currentUserId,
            authorName: currentUserName
                ? currentUserName
                : currentUserId,
            content
        });
        await loadComments();
        onPostUpdate();
    };

    const handleDeleteComment = async (commentId: string) => {
        if (!post.id) return;
        await blogService.deleteComment(post.id, commentId);
        setComments(prev => prev.filter(c => c.id !== commentId));
        onPostUpdate();
    };

    const canDeleteComment = (comment: BlogComment) => {
        if (!currentUserId) return false;
        return currentUserId === comment.authorId || isPostHolder;
    };

    const formatDate = (timestamp: number) => {
        return new Date(timestamp).toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const renderContent = (content: string) => {
        return content.split('\n').map((paragraph: string, index: number) => {
            if (!paragraph.trim()) return <br key={index} />;
            return (
                <p key={index} className="text-gray-700 font-spectral leading-relaxed text-base mb-3">
                    {paragraph}
                </p>
            );
        });
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto"
                onClick={onClose}
            >
                <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm" />

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 40 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                    className="relative w-full max-w-3xl mx-4 my-8 sm:my-16"
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
                        {/* Gradient header bar */}
                        <div className="h-1.5 bg-gradient-to-r from-primary-400 via-primary-500 to-primary-600" />

                        {/* Top bar */}
                        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                            <button
                                onClick={onClose}
                                className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors"
                            >
                                <ArrowLeft size={18} />
                                <span className="text-sm font-medium">Back</span>
                            </button>
                            <div className="flex items-center gap-2">
                                {isAuthor && onDelete && (
                                    <button
                                        onClick={() => onDelete(post.id!)}
                                        className="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                                        title="Delete post"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                )}
                                <button
                                    onClick={onClose}
                                    className="p-2 rounded-lg text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-colors"
                                >
                                    <X size={18} />
                                </button>
                            </div>
                        </div>

                        <div className="px-6 sm:px-10 py-8">
                            <h1 className="text-2xl sm:text-3xl font-merriweather font-bold text-gray-900 mb-4 leading-tight">
                                {post.title}
                            </h1>

                            <div className="flex items-center gap-3 mb-8 pb-6 border-b border-gray-100">
                                <div className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center">
                                    <User size={18} className="text-primary-600" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-900">{post.authorName}</p>
                                    <div className="flex items-center gap-1 text-xs text-gray-500">
                                        <Calendar size={11} />
                                        <span>{formatDate(post.createdAt)}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Post body */}
                            <div className="mb-8">
                                {renderContent(post.content)}
                            </div>

                            {/* Actions bar */}
                            <div className="flex items-center gap-4 py-4 border-t border-b border-gray-100 mb-6">
                                <button
                                    onClick={handleLike}
                                    disabled={isLiking || !isLoggedIn}
                                    className="flex items-center gap-2 px-4 py-2 rounded-xl transition-all hover:bg-gray-50"
                                >
                                    <motion.div
                                        whileTap={{ scale: 1.4 }}
                                        transition={{ type: 'spring', stiffness: 500 }}
                                    >
                                        <Heart
                                            size={20}
                                            className={`transition-colors ${isLiked
                                                ? 'text-red-500 fill-red-500'
                                                : 'text-gray-400 hover:text-red-500'
                                                }`}
                                        />
                                    </motion.div>
                                    <span className={`text-sm ${isLiked ? 'text-red-500' : 'text-gray-600'}`}>
                                        {post.likeCount || 0} {post.likeCount === 1 ? 'Like' : 'Likes'}
                                    </span>
                                </button>

                                <button
                                    onClick={() => onShare(post)}
                                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-gray-500 hover:text-primary-600 hover:bg-gray-50 transition-all"
                                >
                                    <Share2 size={18} />
                                    <span className="text-sm">Share</span>
                                </button>
                            </div>

                            {isLoadingComments ? (
                                <div className="flex justify-center py-8">
                                    <div className="w-6 h-6 border-2 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
                                </div>
                            ) : (
                                <CommentSection
                                    comments={comments}
                                    currentUserId={currentUserId}
                                    currentUserName={currentUserName}
                                    onAddComment={handleAddComment}
                                    onDeleteComment={handleDeleteComment}
                                    canDeleteComment={canDeleteComment}
                                    isLoggedIn={isLoggedIn}
                                />
                            )}
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
