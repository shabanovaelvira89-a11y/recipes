import React from 'react';
import Image from 'next/image';

interface BaseBlock {
  id: string;
  blockType: string;
}

interface HeadingBlock extends BaseBlock {
  blockType: 'heading';
  text: string;
}

interface ParagraphBlock extends BaseBlock {
  blockType: 'paragraph';
  text: string;
}

interface ImageBlock extends BaseBlock {
  blockType: 'image';
  image: any; // Media object
  caption?: string;
}

interface QuoteBlock extends BaseBlock {
  blockType: 'quote';
  text: string;
  author?: string;
}

type Block = HeadingBlock | ParagraphBlock | ImageBlock | QuoteBlock;

interface RenderBlocksProps {
  blocks: Block[];
}

export const RenderBlocks: React.FC<RenderBlocksProps> = ({ blocks }) => {
  return (
    <div className="space-y-8 text-gray-800 text-lg leading-relaxed">
      {blocks.map((block, index) => {
        switch (block.blockType) {
          case 'heading':
            return (
              <h2 key={block.id || index} className="text-3xl font-bold text-gray-900 mt-12 mb-6">
                {block.text}
              </h2>
            );
          
          case 'paragraph':
            return (
              <p key={block.id || index} className="whitespace-pre-wrap">
                {block.text}
              </p>
            );
            
          case 'image':
            const imageUrl = block.image?.url;
            const altText = block.image?.alt || block.caption || 'Изображение поста';
            if (!imageUrl) return null;
            
            return (
              <figure key={block.id || index} className="my-12">
                <div className="relative w-full overflow-hidden rounded-[24px] bg-gray-100">
                  <img
                    src={imageUrl}
                    alt={altText}
                    className="w-full h-auto object-cover rounded-[24px]"
                    loading="lazy"
                  />
                </div>
                {block.caption && (
                  <figcaption className="text-center text-gray-500 text-sm mt-4 italic">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );

          case 'quote':
            return (
              <blockquote key={block.id || index} className="my-12 border-l-4 border-black pl-8 py-6 pr-6 bg-gradient-to-r from-gray-50 to-white rounded-r-[24px]">
                <p className="text-2xl italic font-semibold text-gray-900 leading-relaxed">
                  “{block.text}”
                </p>
                {block.author && (
                  <footer className="mt-4 text-base font-bold text-gray-500 uppercase tracking-wider">
                    — {block.author}
                  </footer>
                )}
              </blockquote>
            );

          default:
            console.warn(`Unknown block type: ${(block as any).blockType}`);
            return null;
        }
      })}
    </div>
  );
};
