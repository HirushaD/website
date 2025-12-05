import { Calendar, Clock, Tag } from 'lucide-react';
import { useState } from 'react';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  tags: string[];
}

const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Building a Personal Website: Why and How',
    excerpt:
      'I decided to build my own personal website to have a central place for all my digital content. Here\'s why you should too.',
    content: `
      Having a personal website is more important than ever. It's your digital home, 
      a place where you control your narrative and showcase your work without relying 
      on third-party platforms.
      
      In this post, I'll share my journey of building this website, the technologies 
      I chose, and the lessons I learned along the way.
    `,
    date: 'Nov 28, 2024',
    readTime: '5 min read',
    tags: ['Web Development', 'Personal', 'Tutorial'],
  },
  {
    id: '2',
    title: 'Time Management for Developers',
    excerpt:
      'How I track and optimize my time to be more productive and maintain work-life balance.',
    content: `
      As developers, we often get lost in our work and lose track of time. I've been 
      experimenting with different time management techniques and tools.
      
      Here are my findings on what works best for deep work, meetings, and personal projects.
    `,
    date: 'Nov 15, 2024',
    readTime: '7 min read',
    tags: ['Productivity', 'Time Management', 'Tips'],
  },
  {
    id: '3',
    title: 'My Favorite React Patterns in 2024',
    excerpt:
      'A collection of React patterns and best practices I use in my daily development work.',
    content: `
      React has evolved significantly over the years. In this post, I share the patterns 
      and practices that have made my code cleaner, more maintainable, and easier to test.
      
      From custom hooks to component composition, these are the techniques I reach for 
      in every project.
    `,
    date: 'Oct 30, 2024',
    readTime: '10 min read',
    tags: ['React', 'JavaScript', 'Best Practices'],
  },
];

export function Blog() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  if (selectedPost) {
    return (
      <div className="space-y-6">
        <button
          onClick={() => setSelectedPost(null)}
          className="text-blue-600 hover:text-blue-800 transition-colors"
        >
          ← Back to all posts
        </button>

        <article className="bg-white rounded-lg shadow-sm p-8">
          <h1 className="text-gray-900 mb-4">{selectedPost.title}</h1>

          <div className="flex flex-wrap items-center gap-4 text-gray-600 mb-6">
            <div className="flex items-center gap-2">
              <Calendar size={16} />
              <span>{selectedPost.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} />
              <span>{selectedPost.readTime}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {selectedPost.tags.map((tag) => (
              <span
                key={tag}
                className="flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
              >
                <Tag size={14} />
                {tag}
              </span>
            ))}
          </div>

          <div className="prose max-w-none">
            {selectedPost.content.split('\n').map((paragraph, index) => (
              <p key={index} className="text-gray-600 mb-4">
                {paragraph.trim()}
              </p>
            ))}
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-lg shadow-sm p-8">
        <h1 className="text-gray-900 mb-2">Blog</h1>
        <p className="text-gray-600">
          Thoughts, tutorials, and insights on development, productivity, and life.
        </p>
      </div>

      <div className="space-y-6">
        {blogPosts.map((post) => (
          <article
            key={post.id}
            className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => setSelectedPost(post)}
          >
            <h2 className="text-gray-900 mb-3">{post.title}</h2>

            <div className="flex flex-wrap items-center gap-4 text-gray-600 text-sm mb-4">
              <div className="flex items-center gap-2">
                <Calendar size={16} />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} />
                <span>{post.readTime}</span>
              </div>
            </div>

            <p className="text-gray-600 mb-4">{post.excerpt}</p>

            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                >
                  <Tag size={14} />
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
        <p className="text-gray-700">
          📝 <span>Note:</span> This is currently using mock data. Blog posts can be persisted to a database 
          for real content management.
        </p>
      </div>
    </div>
  );
}