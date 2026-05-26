import React from 'react';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"

export const BlogPagination = () => {
  return (
    <div className="py-12 flex justify-center">
      <Pagination>
        <PaginationContent className="gap-2">
          <PaginationItem>
            <PaginationLink href="#" isActive className="h-14 w-14 rounded-2xl border-none bg-black text-white hover:bg-black hover:text-white">1</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" className="h-14 w-14 rounded-2xl border border-gray-100 hover:bg-gray-50 transition-colors">2</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" className="h-14 w-14 rounded-2xl border border-gray-100 hover:bg-gray-50 transition-colors">3</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" className="h-14 w-14 rounded-2xl border border-gray-100 hover:bg-gray-50 transition-colors">4</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" className="h-14 w-14 rounded-2xl border border-gray-100 hover:bg-gray-50 transition-colors">5</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" className="h-14 w-14 rounded-2xl border border-gray-100 hover:bg-gray-50 transition-colors px-0 flex items-center justify-center">
              <span className="sr-only">Next</span>
            </PaginationNext>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
};
