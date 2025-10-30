import { motion } from 'motion/react';
import { useAuth } from '../AuthProvider';
import { useBlog } from '../BlogProvider';
import { useState } from 'react';
import { Edit, Save, X, User, Mail, Calendar, PenTool, Heart, MessageCircle } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ProfilePageProps {
  onPageChange: (page: string) => void;
  onSelectBlog?: (blogId: string) => void;
}

const ProfilePage = ({ onPageChange, onSelectBlog }: ProfilePageProps) => {
  const { user, updateProfile } = useAuth();
  const { blogs } = useBlog();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
  });

  if (!user) {
    return (
      <div className="min-h-screen pt-20 px-8 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-4xl text-white mb-4">Access Denied</h1>
          <p className="text-white/70 mb-6">Please log in to view your profile.</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => onPageChange('login')}
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg text-white hover:from-purple-600 hover:to-blue-600 transition-all duration-300"
          >
            Sign In
          </motion.button>
        </motion.div>
      </div>
    );
  }

  const userBlogs = blogs.filter(blog => blog.author.id === user.id);
  const totalLikes = userBlogs.reduce((sum, blog) => sum + blog.likes.length, 0);
  const totalComments = userBlogs.reduce((sum, blog) => sum + blog.comments.length, 0);

  const handleSave = () => {
    updateProfile(editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData({
      name: user.name,
      bio: user.bio || '',
    });
    setIsEditing(false);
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
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 mb-8"
        >
          <div className="flex flex-col md:flex-row gap-8 items-start">
            {/* Avatar and Basic Info */}
            <div className="flex flex-col items-center md:items-start">
              <ImageWithFallback
                src={user.avatar || ''}
                alt={user.name}
                className="w-32 h-32 rounded-full mb-4"
              />
              <span className={`px-3 py-1 rounded-full text-sm ${
                user.role === 'admin' 
                  ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                  : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
              }`}>
                {user.role === 'admin' ? 'Admin' : 'Writer'}
              </span>
            </div>

            {/* Profile Details */}
            <div className="flex-1">
              <div className="flex items-center justify-between mb-4">
                <div>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editData.name}
                      onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                      className="text-3xl bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-white/30"
                    />
                  ) : (
                    <h1 className="text-3xl text-white">{user.name}</h1>
                  )}
                  <div className="flex items-center gap-2 text-white/70 mt-2">
                    <Mail size={16} />
                    <span>{user.email}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  {isEditing ? (
                    <>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleSave}
                        className="flex items-center gap-2 px-4 py-2 bg-green-500/20 border border-green-500/30 rounded-lg text-green-300 hover:bg-green-500/30 transition-all duration-300"
                      >
                        <Save size={16} />
                        Save
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleCancel}
                        className="flex items-center gap-2 px-4 py-2 bg-red-500/20 border border-red-500/30 rounded-lg text-red-300 hover:bg-red-500/30 transition-all duration-300"
                      >
                        <X size={16} />
                        Cancel
                      </motion.button>
                    </>
                  ) : (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setIsEditing(true)}
                      className="flex items-center gap-2 px-4 py-2 bg-white/20 rounded-lg text-white hover:bg-white/30 transition-all duration-300"
                    >
                      <Edit size={16} />
                      Edit Profile
                    </motion.button>
                  )}
                </div>
              </div>

              {/* Bio */}
              <div className="mb-6">
                <h3 className="text-white mb-2">Bio</h3>
                {isEditing ? (
                  <textarea
                    value={editData.bio}
                    onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
                    placeholder="Tell us about yourself..."
                    className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 resize-none"
                    rows={3}
                  />
                ) : (
                  <p className="text-white/80">
                    {user.bio || "This user hasn't written a bio yet."}
                  </p>
                )}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 text-white/60 mb-1">
                    <PenTool size={16} />
                  </div>
                  <div className="text-2xl text-white">{userBlogs.length}</div>
                  <div className="text-white/60 text-sm">Articles</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 text-white/60 mb-1">
                    <Heart size={16} />
                  </div>
                  <div className="text-2xl text-white">{totalLikes}</div>
                  <div className="text-white/60 text-sm">Likes</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 text-white/60 mb-1">
                    <MessageCircle size={16} />
                  </div>
                  <div className="text-2xl text-white">{totalComments}</div>
                  <div className="text-white/60 text-sm">Comments</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* User's Articles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl text-white">My Articles</h2>
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => onPageChange('create')}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg text-white hover:from-purple-600 hover:to-blue-600 transition-all duration-300"
            >
              <PenTool size={16} />
              Write New Article
            </motion.button>
          </div>

          {userBlogs.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📝</div>
              <h3 className="text-xl text-white mb-2">No articles yet</h3>
              <p className="text-white/70 mb-6">Start writing your first article!</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => onPageChange('create')}
                className="px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg text-white hover:from-purple-600 hover:to-blue-600 transition-all duration-300"
              >
                Create Article
              </motion.button>
            </div>
          ) : (
            <div className="grid gap-6">
              {userBlogs.map((blog, index) => (
                <motion.article
                  key={blog.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  whileHover={{ y: -2 }}
                  className="bg-white/5 rounded-xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer"
                  onClick={() => {
                    if (onSelectBlog) {
                      onSelectBlog(blog.id);
                    }
                  }}
                >
                  <div className="flex gap-4">
                    {blog.coverImage && (
                      <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                        <ImageWithFallback
                          src={blog.coverImage}
                          alt={blog.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="flex-1">
                      <h3 className="text-lg text-white mb-2 line-clamp-2">{blog.title}</h3>
                      <p className="text-white/70 text-sm mb-3 line-clamp-2">{blog.excerpt}</p>
                      
                      <div className="flex items-center justify-between text-white/60 text-sm">
                        <div className="flex items-center gap-2">
                          <Calendar size={14} />
                          {formatDate(blog.createdAt)}
                        </div>
                        
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1">
                            <Heart size={14} />
                            {blog.likes.length}
                          </div>
                          <div className="flex items-center gap-1">
                            <MessageCircle size={14} />
                            {blog.comments.length}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default ProfilePage;