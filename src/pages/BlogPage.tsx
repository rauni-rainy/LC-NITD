import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PenLine, BookOpen, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Header, Footer } from '../components/layout';
import { SEO } from '../components/SEO';
import { BlogPostCard, BlogPostDetail, CreatePostModal } from '../components/blog';
import { LoginModal } from '../components/auth';
import { blogService } from '../services/blogService';
import { useAuth } from '../context';
import type { BlogPost } from '../types/blog';

export function BlogPage() {
    const { user } = useAuth();
    const [searchParams, setSearchParams] = useSearchParams();
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [shareToast, setShareToast] = useState(false);
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

    const isPostHolder = !!user && user.role !== 'student' && user.role !== 'LCite';
    const canDeletePost = (post: BlogPost) => {
        if (!user) return false;
        return user.userId === post.authorId || isPostHolder;
    };

    const loadPosts = useCallback(async () => {
        try {
            const data = await blogService.getAllPosts();
            setPosts(data);
        } catch (error) {
            console.error('Error loading posts:', error);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        loadPosts();
    }, [loadPosts]);

    useEffect(() => {
        const postIdToOpen = searchParams.get('post');
        if (postIdToOpen && posts.length > 0) {
            const post = posts.find(p => p.id === postIdToOpen);
            if (post && selectedPost?.id !== postIdToOpen) {
                setSelectedPost(post);
            }
        }
    }, [searchParams, posts, selectedPost?.id]);

    const handleCreatePost = async (title: string, content: string) => {
        if (!user) return;
        await blogService.createPost({
            title,
            content,
            authorId: user.userId,
            authorName: user.name || user.userId
        });
        await loadPosts();
    };

    const handleLike = async (postId: string) => {
        if (!user) return;
        const isNowLiked = await blogService.toggleLike(postId, user.userId);

        setPosts(prev => prev.map(p => {
            if (p.id === postId) {
                return {
                    ...p,
                    likeCount: isNowLiked ? (p.likeCount || 0) + 1 : Math.max((p.likeCount || 0) - 1, 0),
                    likedBy: isNowLiked
                        ? [...(p.likedBy || []), user.userId]
                        : (p.likedBy || []).filter(id => id !== user.userId)
                };
            }
            return p;
        }));

        if (selectedPost?.id === postId) {
            setSelectedPost(prev => prev ? {
                ...prev,
                likeCount: isNowLiked ? (prev.likeCount || 0) + 1 : Math.max((prev.likeCount || 0) - 1, 0),
                likedBy: isNowLiked
                    ? [...(prev.likedBy || []), user.userId]
                    : (prev.likedBy || []).filter(id => id !== user.userId)
            } : null);
        }
    };

    const handleDelete = async (postId: string) => {
        if (!confirm('Are you sure you want to delete this post? This cannot be undone.')) return;
        await blogService.deletePost(postId);
        setPosts(prev => prev.filter(p => p.id !== postId));
        if (selectedPost?.id === postId) {
            handleCloseModal();
        }
    };

    const handleCloseModal = () => {
        setSelectedPost(null);
        if (searchParams.has('post')) {
            const newParams = new URLSearchParams(searchParams);
            newParams.delete('post');
            setSearchParams(newParams, { replace: true });
        }
    };

    const handleShare = async (post: BlogPost) => {
        const url = `${window.location.origin}${window.location.pathname}#/blog?post=${post.id}`;
        const text = `Check out "${post.title}" on The Literary Circle's Blog!`;

        if (navigator.share) {
            try {
                await navigator.share({ title: post.title, text, url });
            } catch {
            }
        } else {
            await navigator.clipboard.writeText(`${text}\n${url}`);
            setShareToast(true);
            setTimeout(() => setShareToast(false), 2500);
        }
    };

    const filteredPosts = posts.filter(post => {
        if (!searchQuery.trim()) return true;
        const q = searchQuery.toLowerCase();
        return (
            post.title.toLowerCase().includes(q) ||
            post.authorName.toLowerCase().includes(q) ||
            post.content.toLowerCase().includes(q)
        );
    });

    return (
        <div className="min-h-screen bg-gray-50 font-sans">
            <SEO
                title="Blog - The Literary Circle"
                description="Read and share stories, thoughts, and ideas with the Literary Circle community at NIT Durgapur."
                keywords={["Literary Circle Blog", "LC Blog", "NIT Durgapur Blog", "Student Blog", "Creative Writing"]}
            />
            <Header />

            <main className="pt-28 pb-16">
                <section className="container-main text-center mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >


                        <h1 className="text-4xl md:text-5xl font-merriweather font-bold text-gray-900 mb-4">
                            The Circle's Blog
                        </h1>
                        <p className="text-lg text-gray-600 font-spectral max-w-2xl mx-auto mb-8 leading-relaxed">
                            A space for the Circle to share stories, ideas, and reflections. Every voice matters.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-xl mx-auto">
                            <div className="relative flex-1 w-full">
                                <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search posts..."
                                    className="w-full pl-11 pr-10 py-3 rounded-xl border border-gray-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent text-gray-800 placeholder-gray-400 font-spectral transition-all"
                                />
                            </div>

                            {user ? (
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => setIsCreateModalOpen(true)}
                                    className="flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-xl shadow-lg hover:shadow-xl transition-all font-medium whitespace-nowrap"
                                >
                                    <PenLine size={18} />
                                    Write a Post
                                </motion.button>
                            ) : (
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => setIsLoginModalOpen(true)}
                                    className="flex items-center gap-2 px-6 py-3 bg-white border-2 border-primary-600 text-primary-600 hover:bg-primary-50 rounded-xl shadow-md transition-all font-medium whitespace-nowrap"
                                >
                                    <PenLine size={18} />
                                    Login to Post
                                </motion.button>
                            )}
                        </div>
                    </motion.div>
                </section>

                <section className="container-main">
                    {isLoading ? (
                        <div className="flex flex-col items-center justify-center py-20">
                            <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-600 border-t-transparent mb-4"></div>
                            <p className="text-gray-500 font-spectral">Loading posts...</p>
                        </div>
                    ) : filteredPosts.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center py-20"
                        >
                            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
                                <BookOpen size={28} className="text-gray-400" />
                            </div>
                            <h3 className="text-xl font-merriweather text-gray-900 mb-2">
                                {searchQuery ? 'No posts found' : 'No posts yet'}
                            </h3>
                            <p className="text-gray-500 font-spectral">
                                {searchQuery
                                    ? 'Try a different search term.'
                                    : user
                                        ? 'Be the first to share something with the Circle!'
                                        : 'Log in to start writing and engaging with posts.'}
                            </p>
                        </motion.div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredPosts.map((post, index) => (
                                <motion.div
                                    key={post.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay: index * 0.05 }}
                                >
                                    <BlogPostCard
                                        post={post}
                                        currentUserId={user?.userId}
                                        onLike={handleLike}
                                        onClick={setSelectedPost}
                                        onDelete={canDeletePost(post) ? handleDelete : undefined}
                                        onShare={handleShare}
                                    />
                                </motion.div>
                            ))}
                        </div>
                    )}
                </section>
            </main>

            <Footer />

            <AnimatePresence>
                {selectedPost && (
                    <BlogPostDetail
                        post={selectedPost}
                        currentUserId={user?.userId}
                        currentUserName={user?.name || user?.userId}
                        currentUserRole={user?.role}
                        isLoggedIn={!!user}
                        onClose={handleCloseModal}
                        onLike={handleLike}
                        onDelete={canDeletePost(selectedPost) ? handleDelete : undefined}
                        onShare={handleShare}
                        onPostUpdate={loadPosts}
                    />
                )}
            </AnimatePresence>

            <CreatePostModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                onSubmit={handleCreatePost}
            />

            <LoginModal
                isOpen={isLoginModalOpen}
                onClose={() => setIsLoginModalOpen(false)}
            />

            <AnimatePresence>
                {shareToast && (
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 50 }}
                        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] px-6 py-3 bg-white border border-gray-200 text-gray-900 rounded-xl shadow-2xl font-spectral text-sm"
                    >
                        ✓ Link copied to clipboard!
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
