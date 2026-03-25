import { useState } from 'react';
import { Trash2, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { BlogComment } from '../../types/blog';

interface CommentSectionProps {
    comments: BlogComment[];
    currentUserId?: string;
    currentUserName?: string;
    onAddComment: (content: string) => Promise<void>;
    onDeleteComment: (commentId: string) => void;
    canDeleteComment?: (comment: BlogComment) => boolean;
    isLoggedIn: boolean;
}

export function CommentSection({
    comments,
    currentUserId,
    currentUserName,
    onAddComment,
    onDeleteComment,
    canDeleteComment,
    isLoggedIn
}: CommentSectionProps) {
    const [newComment, setNewComment] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newComment.trim() || isSubmitting) return;

        setIsSubmitting(true);
        try {
            await onAddComment(newComment.trim());
            setNewComment('');
        } finally {
            setIsSubmitting(false);
        }
    };

    const formatDate = (timestamp: number) => {
        const date = new Date(timestamp);
        const now = new Date();
        const diffMs = now.getTime() - date.getTime();
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMs / 3600000);
        const diffDays = Math.floor(diffMs / 86400000);

        if (diffMins < 1) return 'Just now';
        if (diffMins < 60) return `${diffMins}m ago`;
        if (diffHours < 24) return `${diffHours}h ago`;
        if (diffDays < 7) return `${diffDays}d ago`;
        return date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
    };

    return (
        <div className="mt-6">
            <h4 className="text-lg font-merriweather font-semibold text-gray-900 mb-4">
                Comments {comments.length > 0 && <span className="text-gray-500 text-sm font-normal">({comments.length})</span>}
            </h4>

            {isLoggedIn ? (
                <form onSubmit={handleSubmit} className="mb-6">
                    <div className="flex gap-3 items-start">
                        <div className="w-8 h-8 rounded-full bg-primary-50 flex items-center justify-center flex-shrink-0 mt-1">
                            <span className="text-xs text-primary-700 font-bold">
                                {currentUserName?.charAt(0)?.toUpperCase() || '?'}
                            </span>
                        </div>
                        <div className="flex-1 relative">
                            <textarea
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                                placeholder="Write a comment..."
                                rows={2}
                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 font-spectral text-sm resize-none focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all"
                            />
                            <button
                                type="submit"
                                disabled={!newComment.trim() || isSubmitting}
                                className="absolute bottom-3 right-3 p-1.5 rounded-lg bg-primary-600 text-white hover:bg-primary-500 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                            >
                                <Send size={14} />
                            </button>
                        </div>
                    </div>
                </form>
            ) : (
                <div className="mb-6 p-4 bg-gray-50 rounded-xl border border-gray-100 text-center">
                    <p className="text-gray-500 text-sm font-spectral">Log in to join the conversation</p>
                </div>
            )}

            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-1 custom-scrollbar">
                <AnimatePresence mode="popLayout">
                    {comments.length === 0 ? (
                        <p className="text-gray-500 text-sm text-center py-4 font-spectral italic">
                            No comments yet. Be the first to share your thoughts!
                        </p>
                    ) : (
                        comments.map((comment) => (
                            <motion.div
                                key={comment.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.25 }}
                                className="flex gap-3 group"
                            >
                                <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                                    <span className="text-xs text-gray-600 font-bold">
                                        {comment.authorName?.charAt(0)?.toUpperCase() || '?'}
                                    </span>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-sm font-medium text-gray-900">{comment.authorName}</span>
                                        <span className="text-xs text-gray-400">·</span>
                                        <span className="text-xs text-gray-500">{formatDate(comment.createdAt)}</span>
                                        {(canDeleteComment ? canDeleteComment(comment) : currentUserId === comment.authorId) && (
                                            <button
                                                onClick={() => onDeleteComment(comment.id!)}
                                                className="ml-auto opacity-0 group-hover:opacity-100 p-1 rounded text-gray-600 hover:text-red-400 transition-all"
                                                title="Delete comment"
                                            >
                                                <Trash2 size={12} />
                                            </button>
                                        )}
                                    </div>
                                    <p className="text-gray-700 text-sm font-spectral leading-relaxed break-words">
                                        {comment.content}
                                    </p>
                                </div>
                            </motion.div>
                        ))
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
