import React from 'react';
import { BlogPostCard } from './BlogPostCard';
import { getPayload } from 'payload';
import config from '@/payload.config';

export const BlogList = async () => {
  const payload = await getPayload({ config });
  
  const { docs: posts } = await payload.find({
    collection: 'posts',
    sort: '-date',
    depth: 1, // To populate author and image
  });

  // If no posts in DB, fall back to mock data or empty state
  if (posts.length === 0) {
    return (
      <div className="flex-1 text-center py-20">
        <h3 className="text-2xl font-bold">No posts found</h3>
        <p className="text-gray-500">Run the seed script to populate data.</p>
      </div>
    );
  }

  return (
    <div className="flex-1">
      {posts.map((post: any) => (
        <BlogPostCard 
          key={post.id} 
          id={post.id}
          title={post.title}
          excerpt={post.subtitle || ''}
          author={{
            name: post.author || 'Anonymous',
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${post.author || 'Anon'}`
          }}
          date={post.date ? new Date(post.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : ''}
          image={post.coverImage?.url || "https://images.unsplash.com/photo-1556761223-4c4282c73f77?q=80&w=600&auto=format&fit=crop"}
        />
      ))}
    </div>
  );
};
