import React from 'react';
import { useState, useEffect } from 'react';
import Service from '../appwrite/config';
import { useSelector, useDispatch } from 'react-redux';
import { useParams, useNavigate, Link } from 'react-router-dom';
import parse from 'html-react-parser';
import Container from '../components/container/Container';
import Button from '../components/Button';
import { X, ThumbsUp, ThumbsDown } from 'lucide-react';
import CommentSection from '../components/CommentSection';

function PostPage() {
  const [posts, setPosts] = useState(null);
  const [imageUrl, setImageUrl] = useState('');
  const [showImagePreview, setShowImagePreview] = useState(false);
  const [likes, setLikes] = useState([]);
  const [dislikes, setDislikes] = useState([]);
  const [isLoading, setIsLoading] = useState(true); // New loading state
  const userData = useSelector((state) => state.auth.userData);
  const { slug } = useParams();
  const navigate = useNavigate();
  const isAuthor = posts && userData ? posts.userId === userData.$id : false;
  const userId = userData?.$id;
  const hasLiked = userId && likes.includes(userId);
  const hasDisliked = userId && dislikes.includes(userId);

  useEffect(() => {
    if (posts) {
      setLikes(posts.likes || []);
      setDislikes(posts.dislikes || []);
    }
  }, [posts]);

  useEffect(() => {
    setIsLoading(true);
    if (slug) {
      Service.getPost(slug)
        .then((post) => {
          if (post) {
            setPosts(post);
          } else {
            navigate('/');
          }
        })
        .catch(() => navigate('/'))
        .finally(() => setIsLoading(false));
    }
  }, [slug, navigate]);

  useEffect(() => {
    async function fetchImageUrl() {
      if (posts && posts.featuredImage) {
        const url = await Service.getFileview(posts.featuredImage);
        setImageUrl(url);
      }
    }
    fetchImageUrl();
  }, [posts]);

  const handleLike = async () => {
    if (!userId || !posts) return;
    let updatedLikes = likes;
    let updatedDislikes = dislikes;
    if (hasLiked) {
      updatedLikes = likes.filter((id) => id !== userId);
      await Service.updatePost(posts.$id, { likes: updatedLikes });
    } else {
      updatedLikes = [...likes, userId];
      updatedDislikes = dislikes.filter((id) => id !== userId);
      await Service.updatePost(posts.$id, { likes: updatedLikes, dislikes: updatedDislikes });
    }
    setLikes(updatedLikes);
    setDislikes(updatedDislikes);
  };

  const handleDislike = async () => {
    if (!userId || !posts) return;
    let updatedLikes = likes;
    let updatedDislikes = dislikes;
    if (hasDisliked) {
      updatedDislikes = dislikes.filter((id) => id !== userId);
      await Service.updatePost(posts.$id, { dislikes: updatedDislikes });
    } else {
      updatedDislikes = [...dislikes, userId];
      updatedLikes = likes.filter((id) => id !== userId);
      await Service.updatePost(posts.$id, { dislikes: updatedDislikes, likes: updatedLikes });
    }
    setLikes(updatedLikes);
    setDislikes(updatedDislikes);
  };

  const deletePost = () => {
    if (posts.featuredImage) {
      Service.deleteFile(posts.featuredImage)
        .then(() => {
          Service.deletePost(posts.$id)
            .then(() => navigate('/'))
            .catch((error) => console.error('Failed to delete post:', error));
        })
        .catch((error) => console.error('Failed to delete file:', error));
    } else {
      Service.deletePost(posts.$id)
        .then(() => navigate('/'))
        .catch((error) => console.error('Failed to delete post:', error));
    }
  };

  return isLoading || !posts ? (
    <Container>
      <div className="max-w-4xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
        {/* Shimmer for Featured Image */}
        <div className="relative w-full mb-8 h-[450px] rounded-lg overflow-hidden bg-gray-200 animate-pulse">
          <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer" />
        </div>

        {/* Shimmer for Title and Author */}
        <div className="space-y-4">
          <div className="h-10 w-3/4 bg-gray-200 rounded-lg animate-pulse">
            <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer" />
          </div>
          <div className="h-6 w-1/4 bg-gray-200 rounded-lg animate-pulse">
            <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer" />
          </div>
        </div>

        {/* Shimmer for Post Content */}
        <div className="space-y-3 mt-6">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-4 w-full bg-gray-200 rounded-lg animate-pulse">
              <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer" />
            </div>
          ))}
        </div>

        {/* Shimmer for Like/Dislike Buttons */}
        <div className="flex items-center gap-4 mt-8">
          <div className="h-10 w-16 bg-gray-200 rounded-lg animate-pulse">
            <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer" />
          </div>
          <div className="h-10 w-16 bg-gray-200 rounded-lg animate-pulse">
            <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer" />
          </div>
        </div>

        {/* Shimmer for Comment Section */}
        <div className="mt-8 space-y-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-16 w-full bg-gray-200 rounded-lg animate-pulse">
              <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer" />
            </div>
          ))}
        </div>
      </div>
    </Container>
  ) : (
    <Container>
      <div className="max-w-4xl mx-auto p-6 bg-white rounded-2xl shadow-lg transition-shadow hover:shadow-xl">
        {/* Featured Image */}
        {imageUrl && (
          <div className="relative w-full mb-8 rounded-lg overflow-hidden">
            <button onClick={() => setShowImagePreview(true)}>
              <img
                src={imageUrl}
                alt={posts.title}
                className="w-full max-h-[450px] object-cover rounded-lg hover:brightness-95 transition-all duration-300"
              />
            </button>

            {isAuthor && (
              <div className="absolute top-4 right-4 flex gap-3">
                <Link to={`/edit-post/${posts.$id}`}>
                  <Button
                    bgColor="bg-green-600"
                    className="text-sm px-4 py-1.5 rounded-md hover:bg-green-700 transition-colors"
                  >
                    Edit
                  </Button>
                </Link>
                <Button
                  bgColor="bg-red-600"
                  className="text-sm px-4 py-1.5 rounded-md hover:bg-red-700 transition-colors"
                  onClick={deletePost}
                >
                  Delete
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Title and Author */}
        <h1 className="text-4xl font-extrabold text-gray-900 mb-3">{posts.title}</h1>
        <h2 className="text-xl font-medium text-gray-600 mb-6">By {posts.username}</h2>

        {/* Post Content */}
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
          {parse(posts.content)}
        </div>
      </div>

      {showImagePreview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md animate-fade-in"
          onClick={() => setShowImagePreview(false)}
        >
          <div
            className="relative w-full max-w-6xl mx-auto p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image */}
            <img
              src={imageUrl}
              alt="Full Preview"
              className="rounded-2xl mx-auto w-full max-h-[90vh] object-contain shadow-2xl border border-white/20"
            />

            {/* Lucide Close Icon */}
            <button
              onClick={() => setShowImagePreview(false)}
              className="absolute top-6 right-6 bg-white/95 text-gray-900 p-2.5 rounded-full hover:bg-red-600 hover:text-white transition-all duration-200 shadow-md"
              title="Close"
            >
              <X size={22} />
            </button>
          </div>
        </div>
      )}

      <div className="flex items-center gap-4 mt-8">
        <button
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
            hasLiked ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'
          } hover:bg-blue-200 hover:text-blue-800`}
          onClick={handleLike}
          disabled={!userId}
          title="Like"
        >
          <ThumbsUp size={20} /> {likes.length}
        </button>
        <button
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
            hasDisliked ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-600'
          } hover:bg-red-200 hover:text-red-800`}
          onClick={handleDislike}
          disabled={!userId}
          title="Dislike"
        >
          <ThumbsDown size={20} /> {dislikes.length}
        </button>
      </div>

      <CommentSection postId={posts.$id} />
    </Container>
  );
}

export default PostPage;