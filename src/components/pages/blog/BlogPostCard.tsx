import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface BlogPostCardProps {
  id?: string | number;
  title: string;
  excerpt: string;
  author: {
    name: string;
    avatar: string;
  };
  date: string;
  image: string;
}

export const BlogPostCard = ({ id, title, excerpt, author, date, image }: BlogPostCardProps) => {
  const CardContent = (
    <div className="flex flex-col md:flex-row gap-8 mb-12 items-center md:items-start group">
      <div className="w-full md:w-[350px] aspect-[4/3] relative rounded-3xl overflow-hidden shrink-0">
        <Image 
          src={image} 
          alt={title} 
          fill 
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col justify-center py-2">
        <h2 className="text-2xl font-bold mb-4 text-black group-hover:text-black/70 transition-colors">
          {title}
        </h2>
        <p className="text-gray-500 mb-6 line-clamp-2">
          {excerpt}
        </p>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src={author.avatar} alt={author.name} />
              <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <span className="font-bold text-sm text-black">{author.name}</span>
          </div>
          <div className="w-px h-6 bg-black/10 mx-2" />
          <span className="text-gray-400 text-sm">{date}</span>
        </div>
      </div>
    </div>
  );

  if (id) {
    return (
      <Link href={`/blog/${id}`} className="block">
        {CardContent}
      </Link>
    );
  }

  return CardContent;
};
