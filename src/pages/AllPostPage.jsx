import React, { useEffect, useState } from 'react';
import Service from '../appwrite/config';
import PostCard from '../components/PostCard';
import PageWrapper from '../components/container/Pagewrapper';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts } from '../Features/postSlice';
function PostCardSkeleton() {
  return (
    <div className="bg-white rounded-lg shadow p-4 animate-pulse space-y-4">
      <div className="h-40 bg-gray-200 rounded-md w-full"></div>
      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
      <div className="h-3 bg-gray-200 rounded w-1/2"></div>
    </div>
  );
}

function AllPostPage() {
  const dispatch = useDispatch();
  const { posts, loading } = useSelector((state) => state.posts);

  useEffect(() => {
    if (posts.length === 0) {
      dispatch(fetchPosts())
    }
  }, [dispatch, posts.length]);
  console.log(posts)

  return (
    <div className="min-h-screen w-full bg-gray-50">
      <PageWrapper>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {loading ? (
            Array.from({ length: 8 }).map((_, i) => <PostCardSkeleton key={i} />)
          ) : posts && posts.length > 0 ? (
            posts.map((p) => <PostCard key={p.$id} {...p} />)
          ) : (
            <div className="w-full col-span-full">
              <div className="flex flex-col items-center justify-center gap-4 py-10">
                <p className="text-center text-gray-500 text-lg">
                  No posts found. Please login to view your feed.
                </p>
                <a
                  href="/login"
                  className="px-5 py-2 rounded-2xl bg-blue-600 text-white hover:bg-blue-700 transition duration-200 shadow-md"
                >
                  Login
                </a>
              </div>
            </div>
          )}
        </div>
      </PageWrapper>
    </div>
  );

}

export default AllPostPage;
