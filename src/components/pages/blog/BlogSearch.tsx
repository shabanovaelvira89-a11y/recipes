import React from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export const BlogSearch = () => {
  return (
    <div className="container mx-auto px-4 mb-12">
      <div className="max-w-3xl mx-auto flex gap-0 border border-gray-200 rounded-2xl overflow-hidden focus-within:ring-2 focus-within:ring-black/5 transition-all">
        <Input 
          type="text" 
          placeholder="Search article, news or recipe..." 
          className="border-none h-16 px-6 focus-visible:ring-0 text-lg"
        />
        <Button className="h-16 px-10 rounded-none bg-black hover:bg-gray-800 text-white font-semibold">
          Search
        </Button>
      </div>
    </div>
  );
};
