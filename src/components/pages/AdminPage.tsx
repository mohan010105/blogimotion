import { motion } from 'motion/react';
import { useAuth } from '../AuthProvider';
import { useBlog } from '../BlogProvider';
import { useState } from 'react';
import { Trash2, Edit, Users, FileText, TrendingUp, Eye } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface AdminPageProps {
  onPageChange: (page: string) => void;
  onSelectBlog: (blogId: string) => void;
}

const AdminPage = ({ onPageChange, onSelectBlog }: AdminPageProps) => {
  const { user } = useAuth();
  const { blogs, deleteBlog } = useBlog();
  const [selectedTab, setSelectedTab] = useState('overview');

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen pt-20 px-8 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-4xl text-white mb-4">Access Denied</h1>
          <p className="text-white/70 mb-6">Admin access required.</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => onPageChange('home')}
            className="px-6 py-3 bg-white/20 rounded-lg text-white hover:bg-white/30 transition-all duration-300"
          >
            Go Home
          </motion.button>
        </motion.div>
      </div>
    );
  }

  const totalBlogs = blogs.length;
  const totalLikes = blogs.reduce((sum, blog) => sum + blog.likes.length, 0);
  const totalComments = blogs.reduce((sum, blog) => sum + blog.comments.length, 0);
  const uniqueAuthors = new Set(blogs.map(blog => blog.author.id)).size;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const handleDeleteBlog = (blogId: string) => {
    if (window.confirm('Are you sure you want to delete this blog post?')) {
      deleteBlog(blogId);
    }
  };

  const OverviewTab = () => (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
        >
          <div className="flex items-center gap-3 mb-2">
            <FileText className="text-blue-400" size={24} />
            <span className="text-white/70">Total Posts</span>
          </div>
          <div className="text-3xl text-white">{totalBlogs}</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
        >
          <div className="flex items-center gap-3 mb-2">
            <Users className="text-green-400" size={24} />
            <span className="text-white/70">Authors</span>
          </div>
          <div className="text-3xl text-white">{uniqueAuthors}</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
        >
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="text-red-400" size={24} />
            <span className="text-white/70">Total Likes</span>
          </div>
          <div className="text-3xl text-white">{totalLikes}</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
        >
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="text-purple-400" size={24} />
            <span className="text-white/70">Comments</span>
          </div>
          <div className="text-3xl text-white">{totalComments}</div>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
      >
        <h3 className="text-xl text-white mb-4">Recent Posts</h3>
        <div className="space-y-4">
          {blogs.slice(0, 5).map((blog, index) => (
            <div
              key={blog.id}
              className="flex items-center gap-4 p-4 bg-white/5 rounded-lg border border-white/10"
            >
              {blog.coverImage && (
                <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                  <ImageWithFallback
                    src={blog.coverImage}
                    alt={blog.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="flex-1">
                <h4 className="text-white text-sm line-clamp-1">{blog.title}</h4>
                <p className="text-white/60 text-xs">By {blog.author.name}</p>
                <p className="text-white/60 text-xs">{formatDate(blog.createdAt)}</p>
              </div>
              <div className="flex items-center gap-2 text-white/60 text-xs">
                <span>❤️ {blog.likes.length}</span>
                <span>💬 {blog.comments.length}</span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );

  const ManagePostsTab = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
    >
      <h3 className="text-xl text-white mb-6">Manage Posts</h3>
      <div className="space-y-4">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="flex items-center gap-4 p-4 bg-white/5 rounded-lg border border-white/10 hover:border-white/20 transition-all duration-300"
          >
            {blog.coverImage && (
              <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                <ImageWithFallback
                  src={blog.coverImage}
                  alt={blog.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            
            <div className="flex-1">
              <h4 className="text-white mb-1 line-clamp-1">{blog.title}</h4>
              <p className="text-white/60 text-sm mb-2">By {blog.author.name}</p>
              <div className="flex items-center gap-4 text-white/60 text-xs">
                <span>{formatDate(blog.createdAt)}</span>
                <span>❤️ {blog.likes.length}</span>
                <span>💬 {blog.comments.length}</span>
                <span>🕒 {blog.readTime} min read</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onSelectBlog(blog.id)}
                className="p-2 bg-blue-500/20 border border-blue-500/30 rounded-lg text-blue-300 hover:bg-blue-500/30 transition-all duration-300"
                title="View Post"
              >
                <Eye size={16} />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleDeleteBlog(blog.id)}
                className="p-2 bg-red-500/20 border border-red-500/30 rounded-lg text-red-300 hover:bg-red-500/30 transition-all duration-300"
                title="Delete Post"
              >
                <Trash2 size={16} />
              </motion.button>
            </div>
          </div>
        ))}

        {blogs.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📝</div>
            <h3 className="text-xl text-white mb-2">No posts yet</h3>
            <p className="text-white/70">Posts will appear here once users start writing.</p>
          </div>
        )}
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen pt-20 px-8 pb-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl text-white mb-2">Admin Dashboard</h1>
          <p className="text-white/70">Manage your blogging platform</p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex gap-4 mb-8"
        >
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'posts', label: 'Manage Posts' },
          ].map((tab) => (
            <motion.button
              key={tab.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedTab(tab.id)}
              className={`px-6 py-3 rounded-lg transition-all duration-300 ${
                selectedTab === tab.id
                  ? 'bg-white/20 text-white border border-white/30'
                  : 'bg-white/10 text-white/70 hover:text-white hover:bg-white/15 border border-white/10'
              }`}
            >
              {tab.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Tab Content */}
        {selectedTab === 'overview' && <OverviewTab />}
        {selectedTab === 'posts' && <ManagePostsTab />}
      </div>
    </div>
  );
};

export default AdminPage;