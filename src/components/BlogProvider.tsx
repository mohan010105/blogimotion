import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Blog {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  author: {
    id: string;
    name: string;
    avatar?: string;
  };
  categories: string[];
  tags: string[];
  createdAt: string;
  updatedAt: string;
  likes: string[]; // user IDs who liked
  comments: Comment[];
  coverImage?: string;
  readTime: number;
}

export interface Comment {
  id: string;
  content: string;
  author: {
    id: string;
    name: string;
    avatar?: string;
  };
  createdAt: string;
  likes: string[];
}

interface BlogContextType {
  blogs: Blog[];
  createBlog: (blog: Omit<Blog, 'id' | 'createdAt' | 'updatedAt' | 'likes' | 'comments'>) => void;
  updateBlog: (id: string, updates: Partial<Blog>) => void;
  deleteBlog: (id: string) => void;
  likeBlog: (blogId: string, userId: string) => void;
  addComment: (blogId: string, comment: Omit<Comment, 'id' | 'createdAt' | 'likes'>) => void;
  likeComment: (blogId: string, commentId: string, userId: string) => void;
  categories: string[];
  addCategory: (category: string) => void;
}

const BlogContext = createContext<BlogContextType | null>(null);

export const useBlog = () => {
  const context = useContext(BlogContext);
  if (!context) {
    throw new Error('useBlog must be used within a BlogProvider');
  }
  return context;
};

interface BlogProviderProps {
  children: ReactNode;
}

const generateMockBlogs = (): Blog[] => [
  {
    id: '1',
    title: 'Getting Started with React and TypeScript',
    content: `
      <h2>Introduction</h2>
      <p>React with TypeScript is a powerful combination that provides type safety and better developer experience. In this comprehensive guide, we'll explore how to set up and work with React and TypeScript effectively.</p>
      
      <h3>Why TypeScript?</h3>
      <p>TypeScript brings static typing to JavaScript, which helps catch errors at compile time rather than runtime. This is especially beneficial in large-scale applications where maintaining code quality becomes crucial.</p>
      
      <h3>Setting Up Your Project</h3>
      <p>To get started with React and TypeScript, you can use Create React App with the TypeScript template:</p>
      <pre><code>npx create-react-app my-app --template typescript</code></pre>
      
      <h3>Best Practices</h3>
      <ul>
        <li>Use proper TypeScript interfaces for props</li>
        <li>Leverage type inference when possible</li>
        <li>Keep components focused and reusable</li>
        <li>Use generic types for flexible components</li>
      </ul>
      
      <p>React and TypeScript together create a robust foundation for building modern web applications. The combination provides excellent tooling support, better refactoring capabilities, and improved code documentation.</p>
    `,
    excerpt: 'Learn how to effectively combine React with TypeScript for better type safety and developer experience.',
    author: {
      id: 'author1',
      name: 'Sarah Johnson',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah'
    },
    categories: ['Web Development', 'Frontend'],
    tags: ['React', 'TypeScript', 'JavaScript', 'Frontend'],
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
    likes: ['user1', 'user2'],
    comments: [
      {
        id: 'comment1',
        content: 'Great article! Really helped me understand TypeScript with React.',
        author: {
          id: 'user1',
          name: 'John Doe',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John'
        },
        createdAt: '2024-01-15T11:00:00Z',
        likes: ['author1']
      }
    ],
    coverImage: 'https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=800&q=80',
    readTime: 8
  },
  {
    id: '2',
    title: 'Building Scalable Node.js APIs',
    content: `
      <h2>Building Robust APIs</h2>
      <p>Creating scalable Node.js APIs requires careful planning and architecture. This guide covers essential patterns and practices for building production-ready APIs.</p>
      
      <h3>Project Structure</h3>
      <p>A well-organized project structure is crucial for maintainability:</p>
      <pre><code>
src/
  controllers/
  models/
  routes/
  middleware/
  utils/
  config/
      </code></pre>
      
      <h3>Essential Middleware</h3>
      <ul>
        <li>Authentication and authorization</li>
        <li>Request validation</li>
        <li>Error handling</li>
        <li>Rate limiting</li>
        <li>Logging</li>
      </ul>
      
      <h3>Database Integration</h3>
      <p>Choose the right database for your needs and implement proper connection pooling, query optimization, and migration strategies.</p>
      
      <p>Remember to always validate input data, implement proper error handling, and use environment variables for configuration.</p>
    `,
    excerpt: 'Learn essential patterns and practices for building production-ready Node.js APIs.',
    author: {
      id: 'author2',
      name: 'Mike Chen',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike'
    },
    categories: ['Backend', 'API Development'],
    tags: ['Node.js', 'API', 'Backend', 'Express'],
    createdAt: '2024-01-14T14:30:00Z',
    updatedAt: '2024-01-14T14:30:00Z',
    likes: ['user3'],
    comments: [],
    coverImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80',
    readTime: 12
  },
  {
    id: '3',
    title: 'Modern CSS Techniques and Best Practices',
    content: `
      <h2>Modern CSS in 2024</h2>
      <p>CSS has evolved significantly over the years. Modern CSS techniques allow us to create more maintainable and performant stylesheets.</p>
      
      <h3>CSS Grid and Flexbox</h3>
      <p>These layout methods have revolutionized how we approach web layout:</p>
      <ul>
        <li>CSS Grid for two-dimensional layouts</li>
        <li>Flexbox for one-dimensional layouts</li>
        <li>Combining both for complex designs</li>
      </ul>
      
      <h3>Custom Properties (CSS Variables)</h3>
      <p>CSS custom properties enable dynamic styling and better theme management:</p>
      <pre><code>
:root {
  --primary-color: #007bff;
  --secondary-color: #6c757d;
}

.button {
  background-color: var(--primary-color);
}
      </code></pre>
      
      <h3>Modern CSS Features</h3>
      <ul>
        <li>Container queries</li>
        <li>CSS logical properties</li>
        <li>CSS nesting</li>
        <li>New color functions</li>
      </ul>
      
      <p>Embrace these modern CSS features to write cleaner, more maintainable stylesheets that adapt to different devices and user preferences.</p>
    `,
    excerpt: 'Explore modern CSS techniques including Grid, Flexbox, custom properties, and cutting-edge features.',
    author: {
      id: 'author3',
      name: 'Emma Davis',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma'
    },
    categories: ['Frontend', 'CSS'],
    tags: ['CSS', 'Frontend', 'Web Design', 'Layout'],
    createdAt: '2024-01-13T09:15:00Z',
    updatedAt: '2024-01-13T09:15:00Z',
    likes: ['user1', 'user3'],
    comments: [
      {
        id: 'comment2',
        content: 'CSS Grid has been a game-changer for my layouts!',
        author: {
          id: 'user3',
          name: 'Alice Smith',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice'
        },
        createdAt: '2024-01-13T10:00:00Z',
        likes: []
      }
    ],
    coverImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
    readTime: 6
  }
];

export const BlogProvider = ({ children }: BlogProviderProps) => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [categories, setCategories] = useState<string[]>([
    'Web Development',
    'Frontend',
    'Backend',
    'API Development',
    'CSS',
    'JavaScript',
    'React',
    'Node.js'
  ]);

  useEffect(() => {
    const storedBlogs = localStorage.getItem('blogs');
    if (storedBlogs) {
      setBlogs(JSON.parse(storedBlogs));
    } else {
      const mockBlogs = generateMockBlogs();
      setBlogs(mockBlogs);
      localStorage.setItem('blogs', JSON.stringify(mockBlogs));
    }

    const storedCategories = localStorage.getItem('categories');
    if (storedCategories) {
      setCategories(JSON.parse(storedCategories));
    }
  }, []);

  const saveBlogs = (updatedBlogs: Blog[]) => {
    setBlogs(updatedBlogs);
    localStorage.setItem('blogs', JSON.stringify(updatedBlogs));
  };

  const createBlog = (blog: Omit<Blog, 'id' | 'createdAt' | 'updatedAt' | 'likes' | 'comments'>) => {
    const newBlog: Blog = {
      ...blog,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      likes: [],
      comments: []
    };
    
    const updatedBlogs = [newBlog, ...blogs];
    saveBlogs(updatedBlogs);
  };

  const updateBlog = (id: string, updates: Partial<Blog>) => {
    const updatedBlogs = blogs.map(blog =>
      blog.id === id
        ? { ...blog, ...updates, updatedAt: new Date().toISOString() }
        : blog
    );
    saveBlogs(updatedBlogs);
  };

  const deleteBlog = (id: string) => {
    const updatedBlogs = blogs.filter(blog => blog.id !== id);
    saveBlogs(updatedBlogs);
  };

  const likeBlog = (blogId: string, userId: string) => {
    const updatedBlogs = blogs.map(blog => {
      if (blog.id === blogId) {
        const likes = blog.likes.includes(userId)
          ? blog.likes.filter(id => id !== userId)
          : [...blog.likes, userId];
        return { ...blog, likes };
      }
      return blog;
    });
    saveBlogs(updatedBlogs);
  };

  const addComment = (blogId: string, comment: Omit<Comment, 'id' | 'createdAt' | 'likes'>) => {
    const newComment: Comment = {
      ...comment,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      likes: []
    };

    const updatedBlogs = blogs.map(blog =>
      blog.id === blogId
        ? { ...blog, comments: [...blog.comments, newComment] }
        : blog
    );
    saveBlogs(updatedBlogs);
  };

  const likeComment = (blogId: string, commentId: string, userId: string) => {
    const updatedBlogs = blogs.map(blog => {
      if (blog.id === blogId) {
        const updatedComments = blog.comments.map(comment => {
          if (comment.id === commentId) {
            const likes = comment.likes.includes(userId)
              ? comment.likes.filter(id => id !== userId)
              : [...comment.likes, userId];
            return { ...comment, likes };
          }
          return comment;
        });
        return { ...blog, comments: updatedComments };
      }
      return blog;
    });
    saveBlogs(updatedBlogs);
  };

  const addCategory = (category: string) => {
    if (!categories.includes(category)) {
      const updatedCategories = [...categories, category];
      setCategories(updatedCategories);
      localStorage.setItem('categories', JSON.stringify(updatedCategories));
    }
  };

  return (
    <BlogContext.Provider value={{
      blogs,
      createBlog,
      updateBlog,
      deleteBlog,
      likeBlog,
      addComment,
      likeComment,
      categories,
      addCategory
    }}>
      {children}
    </BlogContext.Provider>
  );
};