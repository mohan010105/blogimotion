import { motion } from 'motion/react';
import { useAuth } from '../AuthProvider';
import { useBlog } from '../BlogProvider';
import { useState } from 'react';
import { Save, Eye, Image, Tag, FolderOpen, ArrowLeft } from 'lucide-react';
import { unsplash_tool } from '../../tools/unsplash';

interface CreateBlogPageProps {
  onPageChange: (page: string) => void;
}

const CreateBlogPage = ({ onPageChange }: CreateBlogPageProps) => {
  const { user } = useAuth();
  const { createBlog, categories, addCategory } = useBlog();
  const [isPreview, setIsPreview] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [imageQuery, setImageQuery] = useState('');
  const [isLoadingImage, setIsLoadingImage] = useState(false);
  
  const [blogData, setBlogData] = useState({
    title: '',
    content: '',
    excerpt: '',
    categories: [] as string[],
    tags: [] as string[],
    coverImage: '',
    readTime: 5,
  });

  const [newCategory, setNewCategory] = useState('');
  const [newTag, setNewTag] = useState('');

  if (!user) {
    return (
      <div className="min-h-screen pt-20 px-8 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-4xl text-white mb-4">Access Denied</h1>
          <p className="text-white/70 mb-6">Please log in to create articles.</p>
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

  const handleImageSearch = async () => {
    if (!imageQuery.trim()) return;
    
    setIsLoadingImage(true);
    try {
      // This would use the unsplash_tool in a real implementation
      // For now, we'll use a placeholder
      const placeholder = `https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80`;
      setBlogData({ ...blogData, coverImage: placeholder });
    } catch (error) {
      console.error('Error fetching image:', error);
    }
    setIsLoadingImage(false);
  };

  const addCategoryToPost = (category: string) => {
    if (!blogData.categories.includes(category)) {
      setBlogData({
        ...blogData,
        categories: [...blogData.categories, category]
      });
    }
  };

  const removeCategoryFromPost = (category: string) => {
    setBlogData({
      ...blogData,
      categories: blogData.categories.filter(c => c !== category)
    });
  };

  const addTagToPost = () => {
    if (newTag.trim() && !blogData.tags.includes(newTag.trim())) {
      setBlogData({
        ...blogData,
        tags: [...blogData.tags, newTag.trim()]
      });
      setNewTag('');
    }
  };

  const removeTag = (tag: string) => {
    setBlogData({
      ...blogData,
      tags: blogData.tags.filter(t => t !== tag)
    });
  };

  const handleCreateCategory = () => {
    if (newCategory.trim()) {
      addCategory(newCategory.trim());
      addCategoryToPost(newCategory.trim());
      setNewCategory('');
    }
  };

  const estimateReadTime = (content: string) => {
    const wordsPerMinute = 200;
    const wordCount = content.split(/\s+/).length;
    return Math.max(1, Math.ceil(wordCount / wordsPerMinute));
  };

  const handleContentChange = (content: string) => {
    setBlogData({
      ...blogData,
      content,
      readTime: estimateReadTime(content)
    });
  };

  const handleSubmit = async () => {
    if (!blogData.title.trim() || !blogData.content.trim()) {
      alert('Please fill in the title and content');
      return;
    }

    if (!blogData.excerpt.trim()) {
      setBlogData(prev => ({
        ...prev,
        excerpt: prev.content.replace(/<[^>]*>/g, '').substring(0, 200) + '...'
      }));
    }

    setIsLoading(true);
    
    createBlog({
      ...blogData,
      author: {
        id: user.id,
        name: user.name,
        avatar: user.avatar,
      },
      readTime: estimateReadTime(blogData.content)
    });

    setIsLoading(false);
    onPageChange('blogs');
  };

  const PreviewContent = () => (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
      {blogData.coverImage && (
        <div className="aspect-video rounded-xl overflow-hidden mb-6">
          <img 
            src={blogData.coverImage} 
            alt={blogData.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      
      <div className="flex flex-wrap gap-2 mb-4">
        {blogData.categories.map(category => (
          <span
            key={category}
            className="px-3 py-1 bg-white/20 rounded-full text-white/80 text-sm"
          >
            {category}
          </span>
        ))}
      </div>

      <h1 className="text-4xl text-white mb-4">{blogData.title || 'Untitled'}</h1>
      
      <div className="flex items-center gap-4 mb-6 text-white/60">
        <span>By {user.name}</span>
        <span>•</span>
        <span>{blogData.readTime} min read</span>
      </div>

      <div 
        className="prose prose-invert max-w-none text-white/90"
        dangerouslySetInnerHTML={{ __html: blogData.content || '<p>Start writing your content...</p>' }}
      />

      {blogData.tags.length > 0 && (
        <div className="mt-6 pt-6 border-t border-white/20">
          <h3 className="text-white mb-3">Tags</h3>
          <div className="flex flex-wrap gap-2">
            {blogData.tags.map(tag => (
              <span
                key={tag}
                className="px-3 py-1 bg-white/10 rounded-full text-white/70 text-sm"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen pt-20 px-8 pb-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => onPageChange('profile')}
              className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"
            >
              <ArrowLeft size={20} />
              Back
            </motion.button>
            <h1 className="text-3xl text-white">Create New Article</h1>
          </div>

          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => setIsPreview(!isPreview)}
              className="flex items-center gap-2 px-4 py-2 bg-white/20 rounded-lg text-white hover:bg-white/30 transition-all duration-300"
            >
              <Eye size={16} />
              {isPreview ? 'Edit' : 'Preview'}
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={handleSubmit}
              disabled={isLoading}
              className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg text-white hover:from-purple-600 hover:to-blue-600 transition-all duration-300 disabled:opacity-50"
            >
              <Save size={16} />
              {isLoading ? 'Publishing...' : 'Publish'}
            </motion.button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {isPreview ? (
              <PreviewContent />
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="space-y-6"
              >
                {/* Title */}
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                  <label className="block text-white mb-2">Title</label>
                  <input
                    type="text"
                    value={blogData.title}
                    onChange={(e) => setBlogData({ ...blogData, title: e.target.value })}
                    placeholder="Enter your article title..."
                    className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 text-lg"
                  />
                </div>

                {/* Cover Image */}
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                  <label className="block text-white mb-2">Cover Image</label>
                  <div className="flex gap-2 mb-4">
                    <input
                      type="text"
                      value={imageQuery}
                      onChange={(e) => setImageQuery(e.target.value)}
                      placeholder="Search for cover image..."
                      className="flex-1 p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30"
                    />
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      onClick={handleImageSearch}
                      disabled={isLoadingImage}
                      className="flex items-center gap-2 px-4 py-3 bg-white/20 rounded-lg text-white hover:bg-white/30 transition-all duration-300 disabled:opacity-50"
                    >
                      <Image size={16} />
                      {isLoadingImage ? 'Loading...' : 'Search'}
                    </motion.button>
                  </div>
                  
                  <input
                    type="text"
                    value={blogData.coverImage}
                    onChange={(e) => setBlogData({ ...blogData, coverImage: e.target.value })}
                    placeholder="Or paste image URL directly..."
                    className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30"
                  />
                  
                  {blogData.coverImage && (
                    <div className="mt-4 aspect-video rounded-lg overflow-hidden">
                      <img 
                        src={blogData.coverImage} 
                        alt="Cover preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                </div>

                {/* Excerpt */}
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                  <label className="block text-white mb-2">Excerpt</label>
                  <textarea
                    value={blogData.excerpt}
                    onChange={(e) => setBlogData({ ...blogData, excerpt: e.target.value })}
                    placeholder="Write a brief description of your article..."
                    className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 resize-none"
                    rows={3}
                  />
                </div>

                {/* Content */}
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                  <label className="block text-white mb-2">Content</label>
                  <textarea
                    value={blogData.content}
                    onChange={(e) => handleContentChange(e.target.value)}
                    placeholder="Start writing your article content... You can use HTML tags for formatting."
                    className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 resize-none"
                    rows={20}
                  />
                  <div className="mt-2 text-white/60 text-sm">
                    Estimated read time: {blogData.readTime} minutes
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Categories */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
            >
              <div className="flex items-center gap-2 mb-4">
                <FolderOpen size={18} className="text-white" />
                <h3 className="text-white">Categories</h3>
              </div>

              <div className="space-y-2 mb-4">
                {categories.map(category => (
                  <motion.button
                    key={category}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => addCategoryToPost(category)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-all duration-300 ${
                      blogData.categories.includes(category)
                        ? 'bg-white/30 text-white border border-white/30'
                        : 'bg-white/10 text-white/70 hover:bg-white/20 border border-white/10'
                    }`}
                  >
                    {category}
                  </motion.button>
                ))}
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  placeholder="New category..."
                  className="flex-1 p-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 text-sm"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={handleCreateCategory}
                  className="px-3 py-2 bg-white/20 rounded-lg text-white hover:bg-white/30 transition-all duration-300 text-sm"
                >
                  Add
                </motion.button>
              </div>

              {blogData.categories.length > 0 && (
                <div className="mt-4">
                  <h4 className="text-white/70 text-sm mb-2">Selected:</h4>
                  <div className="flex flex-wrap gap-2">
                    {blogData.categories.map(category => (
                      <span
                        key={category}
                        onClick={() => removeCategoryFromPost(category)}
                        className="px-2 py-1 bg-white/20 rounded-full text-white/80 text-xs cursor-pointer hover:bg-red-500/20 transition-colors"
                      >
                        {category} ×
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>

            {/* Tags */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
            >
              <div className="flex items-center gap-2 mb-4">
                <Tag size={18} className="text-white" />
                <h3 className="text-white">Tags</h3>
              </div>

              <div className="flex gap-2 mb-4">
                <input
                  type="text"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addTagToPost()}
                  placeholder="Add tag..."
                  className="flex-1 p-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 text-sm"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={addTagToPost}
                  className="px-3 py-2 bg-white/20 rounded-lg text-white hover:bg-white/30 transition-all duration-300 text-sm"
                >
                  Add
                </motion.button>
              </div>

              {blogData.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {blogData.tags.map(tag => (
                    <span
                      key={tag}
                      onClick={() => removeTag(tag)}
                      className="px-2 py-1 bg-white/20 rounded-full text-white/80 text-xs cursor-pointer hover:bg-red-500/20 transition-colors"
                    >
                      #{tag} ×
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateBlogPage;