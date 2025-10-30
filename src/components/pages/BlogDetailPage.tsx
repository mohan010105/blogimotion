import { motion } from 'motion/react';
import { useBlog } from '../BlogProvider';
import { useAuth } from '../AuthProvider';
import { useState } from 'react';
import { Heart, MessageCircle, Clock, ArrowLeft, Send } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface BlogDetailPageProps {
  onPageChange: (page: string) => void;
  blogId: string;
}

const BlogDetailPage = ({ onPageChange, blogId }: BlogDetailPageProps) => {
  const { blogs, likeBlog, addComment } = useBlog();
  const { user } = useAuth();
  const [commentText, setCommentText] = useState('');

  const blog = blogs.find(b => b.id === blogId);

  if (!blog) {
    return (
      <div className="min-h-screen pt-20 px-8 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-4xl text-white mb-4">Blog Not Found</h1>
          <p className="text-white/70 mb-6">The blog post you're looking for doesn't exist.</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => onPageChange('blogs')}
            className="px-6 py-3 bg-white/20 rounded-lg text-white hover:bg-white/30 transition-all duration-300"
          >
            Back to Blogs
          </motion.button>
        </motion.div>
      </div>
    );
  }

  const handleLike = () => {
    if (user) {
      likeBlog(blog.id, user.id);
    } else {
      onPageChange('login');
    }
  };

  const handleComment = () => {
    if (!user) {
      onPageChange('login');
      return;
    }

    if (commentText.trim()) {
      addComment(blog.id, {
        content: commentText.trim(),
        author: {
          id: user.id,
          name: user.name,
          avatar: user.avatar,
        },
      });
      setCommentText('');
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen pt-20 px-8 pb-12">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.05 }}
          onClick={() => onPageChange('blogs')}
          className="flex items-center gap-2 text-white/70 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          Back to Blogs
        </motion.button>

        {/* Cover Image */}
        {blog.coverImage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="aspect-video rounded-2xl overflow-hidden mb-8"
          >
            <ImageWithFallback
              src={blog.coverImage}
              alt={blog.title}
              className="w-full h-full object-cover"
            />
          </motion.div>
        )}

        {/* Article Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          {/* Categories */}
          <div className="flex flex-wrap gap-2 mb-4">
            {blog.categories.map(category => (
              <span
                key={category}
                className="px-3 py-1 bg-white/20 rounded-full text-white/80 text-sm"
              >
                {category}
              </span>
            ))}
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl text-white mb-6 leading-tight">
            {blog.title}
          </h1>

          {/* Author and Meta */}
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <ImageWithFallback
                src={blog.author.avatar || ''}
                alt={blog.author.name}
                className="w-12 h-12 rounded-full"
              />
              <div>
                <p className="text-white">{blog.author.name}</p>
                <p className="text-white/60 text-sm">{formatDate(blog.createdAt)}</p>
              </div>
            </div>

            <div className="flex items-center gap-6 text-white/60">
              <div className="flex items-center gap-1">
                <Clock size={16} />
                {blog.readTime} min read
              </div>
              
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleLike}
                className={`flex items-center gap-1 transition-colors ${
                  user && blog.likes.includes(user.id)
                    ? 'text-red-400'
                    : 'hover:text-red-400'
                }`}
              >
                <Heart 
                  size={16} 
                  fill={user && blog.likes.includes(user.id) ? 'currentColor' : 'none'}
                />
                {blog.likes.length}
              </motion.button>

              <div className="flex items-center gap-1">
                <MessageCircle size={16} />
                {blog.comments.length}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Article Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 mb-8"
        >
          <div 
            className="prose prose-invert max-w-none text-white/90"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />
        </motion.div>

        {/* Tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <h3 className="text-white mb-3">Tags</h3>
          <div className="flex flex-wrap gap-2">
            {blog.tags.map(tag => (
              <span
                key={tag}
                className="px-3 py-1 bg-white/10 rounded-full text-white/70 text-sm hover:bg-white/20 transition-colors cursor-pointer"
              >
                #{tag}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Comments Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20"
        >
          <h3 className="text-2xl text-white mb-6">
            Comments ({blog.comments.length})
          </h3>

          {/* Comment Form */}
          {user ? (
            <div className="mb-8">
              <div className="flex gap-4">
                <ImageWithFallback
                  src={user.avatar || ''}
                  alt={user.name}
                  className="w-10 h-10 rounded-full flex-shrink-0"
                />
                <div className="flex-1">
                  <textarea
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Write a comment..."
                    className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 resize-none"
                    rows={3}
                  />
                  <div className="flex justify-end mt-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleComment}
                      disabled={!commentText.trim()}
                      className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg text-white hover:from-purple-600 hover:to-blue-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Send size={16} />
                      Post Comment
                    </motion.button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="mb-8 p-4 bg-white/5 rounded-lg border border-white/10 text-center">
              <p className="text-white/70 mb-4">Join the conversation</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => onPageChange('login')}
                className="px-4 py-2 bg-white/20 rounded-lg text-white hover:bg-white/30 transition-all duration-300"
              >
                Sign In to Comment
              </motion.button>
            </div>
          )}

          {/* Comments List */}
          <div className="space-y-6">
            {blog.comments.map((comment, index) => (
              <motion.div
                key={comment.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="flex gap-4"
              >
                <ImageWithFallback
                  src={comment.author.avatar || ''}
                  alt={comment.author.name}
                  className="w-10 h-10 rounded-full flex-shrink-0"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-white">{comment.author.name}</span>
                    <span className="text-white/60 text-sm">
                      {formatDate(comment.createdAt)}
                    </span>
                  </div>
                  <p className="text-white/90 mb-2">{comment.content}</p>
                  <div className="flex items-center gap-4">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="flex items-center gap-1 text-white/60 hover:text-red-400 transition-colors"
                    >
                      <Heart size={14} />
                      {comment.likes.length}
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}

            {blog.comments.length === 0 && (
              <div className="text-center py-8">
                <div className="text-4xl mb-2">💬</div>
                <p className="text-white/60">No comments yet. Be the first to comment!</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default BlogDetailPage;