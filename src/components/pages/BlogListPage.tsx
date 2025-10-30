import { motion } from 'motion/react';
import { useBlog } from '../BlogProvider';
import { useAuth } from '../AuthProvider';
import { useState, useMemo } from 'react';
import { Heart, MessageCircle, Clock, Filter, Tag } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface BlogListPageProps {
  onPageChange: (page: string) => void;
  onSelectBlog: (blogId: string) => void;
  searchQuery: string;
}

const BlogListPage = ({ onPageChange, onSelectBlog, searchQuery }: BlogListPageProps) => {
  const { blogs, likeBlog, categories } = useBlog();
  const { user } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [sortBy, setSortBy] = useState<'newest' | 'popular' | 'oldest'>('newest');

  const filteredAndSortedBlogs = useMemo(() => {
    let filtered = blogs;

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(blog =>
        blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
        blog.author.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter(blog =>
        blog.categories.includes(selectedCategory)
      );
    }

    // Sort blogs
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'oldest':
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case 'popular':
          return b.likes.length - a.likes.length;
        default:
          return 0;
      }
    });

    return sorted;
  }, [blogs, searchQuery, selectedCategory, sortBy]);

  const handleLike = (blogId: string) => {
    if (user) {
      likeBlog(blogId, user.id);
    } else {
      onPageChange('login');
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
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl text-white mb-4 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
            Discover Amazing Stories
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Explore our collection of insightful articles, tutorials, and stories from talented writers.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-4 mb-8 p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20"
        >
          <div className="flex items-center gap-2">
            <Filter className="text-white/70" size={18} />
            <span className="text-white">Filters:</span>
          </div>

          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-white/30"
          >
            <option value="">All Categories</option>
            {categories.map(category => (
              <option key={category} value={category} className="bg-gray-800">
                {category}
              </option>
            ))}
          </select>

          {/* Sort Filter */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'newest' | 'popular' | 'oldest')}
            className="px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-white/30"
          >
            <option value="newest" className="bg-gray-800">Newest First</option>
            <option value="popular" className="bg-gray-800">Most Popular</option>
            <option value="oldest" className="bg-gray-800">Oldest First</option>
          </select>

          <div className="ml-auto text-white/60 text-sm">
            {filteredAndSortedBlogs.length} {filteredAndSortedBlogs.length === 1 ? 'article' : 'articles'}
          </div>
        </motion.div>

        {/* Blog Grid */}
        {filteredAndSortedBlogs.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-center py-16"
          >
            <div className="text-6xl mb-4">📝</div>
            <h3 className="text-2xl text-white mb-2">No articles found</h3>
            <p className="text-white/70 mb-6">
              {searchQuery 
                ? `No articles match "${searchQuery}"`
                : "Try adjusting your filters or check back later for new content"
              }
            </p>
            {user && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => onPageChange('create')}
                className="px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg text-white hover:from-purple-600 hover:to-blue-600 transition-all duration-300"
              >
                Write First Article
              </motion.button>
            )}
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredAndSortedBlogs.map((blog, index) => (
              <motion.article
                key={blog.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ y: -5 }}
                className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 overflow-hidden cursor-pointer group hover:bg-white/15 hover:border-white/30 transition-all duration-300"
                onClick={() => onSelectBlog(blog.id)}
              >
                {/* Cover Image */}
                {blog.coverImage && (
                  <div className="aspect-video overflow-hidden">
                    <ImageWithFallback
                      src={blog.coverImage}
                      alt={blog.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}

                <div className="p-6">
                  {/* Categories */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {blog.categories.slice(0, 2).map(category => (
                      <span
                        key={category}
                        className="px-2 py-1 bg-white/20 rounded-full text-white/80 text-xs"
                      >
                        {category}
                      </span>
                    ))}
                  </div>

                  {/* Title */}
                  <h2 className="text-xl text-white mb-3 line-clamp-2 group-hover:text-blue-200 transition-colors">
                    {blog.title}
                  </h2>

                  {/* Excerpt */}
                  <p className="text-white/70 text-sm mb-4 line-clamp-3">
                    {blog.excerpt}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {blog.tags.slice(0, 3).map(tag => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 px-2 py-1 bg-white/10 rounded text-white/60 text-xs"
                      >
                        <Tag size={10} />
                        {tag}
                      </span>
                    ))}
                    {blog.tags.length > 3 && (
                      <span className="text-white/60 text-xs">+{blog.tags.length - 3} more</span>
                    )}
                  </div>

                  {/* Author and Date */}
                  <div className="flex items-center gap-3 mb-4">
                    <ImageWithFallback
                      src={blog.author.avatar || ''}
                      alt={blog.author.name}
                      className="w-8 h-8 rounded-full"
                    />
                    <div>
                      <p className="text-white text-sm">{blog.author.name}</p>
                      <p className="text-white/60 text-xs">{formatDate(blog.createdAt)}</p>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between text-white/60 text-sm">
                    <div className="flex items-center gap-4">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleLike(blog.id);
                        }}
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

                    <div className="flex items-center gap-1">
                      <Clock size={16} />
                      {blog.readTime} min read
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogListPage;