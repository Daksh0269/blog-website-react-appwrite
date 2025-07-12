import React, { useState, useEffect } from "react";
import Service from "../appwrite/config";
import { useSelector } from "react-redux";
import { Edit, Trash2 } from "lucide-react";

function CommentSection({ postId }) {
  const [comments, setComments] = useState([]);
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [menuOpenId, setMenuOpenId] = useState(null);
  const [editId, setEditId] = useState(null);
  const [editContent, setEditContent] = useState("");
  const user = useSelector((state) => state.auth.userData);

  useEffect(() => {
    Service.getComments(postId).then((res) => {
      setComments(res.documents || []);
    });
  }, [postId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    setLoading(true);
    await Service.createComment({
      postId,
      userId: user.$id,
      content,
      username: user.name,
    });
    setContent("");
    Service.getComments(postId).then((res) => {
      setComments(res.documents || []);
      setLoading(false);
    });
  };

  const handleDelete = async (commentId) => {
    await Service.deleteComment(commentId);
    setComments(comments.filter((c) => c.$id !== commentId));
    setMenuOpenId(null);
  };

  const handleEdit = async (commentId) => {
    if (!editContent.trim()) return;
    await Service.updateComment(commentId, { content: editContent });
    setComments(comments.map((c) =>
      c.$id === commentId ? { ...c, content: editContent } : c
    ));
    setEditId(null);
    setMenuOpenId(null);
  };

  return (
    <div className="mt-12 max-w-4xl mx-auto">
      <h3 className="font-extrabold text-xl text-gray-900 mb-6">Comments</h3>

      <form onSubmit={handleSubmit} className="flex gap-3 mb-8">
        <input
          className="flex-1 border border-gray-300 rounded-lg px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-400 transition-all duration-200"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Add a comment..."
        />
        <button
          type="submit"
          className="bg-gray-900 text-white px-5 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-gray-800 transition-all duration-200"
          disabled={!user || loading}
        >
          Post
          {loading && (
            <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
                fill="none"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              />
            </svg>
          )}
        </button>
      </form>

      <ul className="space-y-5">
        {comments.map((c) => (
          <li key={c.$id} className="border-b border-gray-200 pb-4 group">
            <div className="flex justify-between items-start gap-4">
              {editId === c.$id ? (
                <div className="flex-1 flex gap-3 items-center">
                  <input
                    className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-400 transition-all duration-200"
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                  />
                  <button
                    className="text-gray-900 text-xs font-medium hover:text-gray-700 transition-colors duration-200"
                    onClick={() => handleEdit(c.$id)}
                  >
                    Save
                  </button>
                  <button
                    className="text-gray-500 text-xs font-medium hover:text-gray-700 transition-colors duration-200"
                    onClick={() => setEditId(null)}
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex-1">
                    <p className="text-sm text-gray-800 leading-relaxed">{c.content}</p>
                    <span className="text-xs text-gray-500">by {c.username}</span>
                  </div>
                  {user && user.$id === c.userId && (
                    <div className="relative">
                      <button
                        className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                        onClick={() =>
                          setMenuOpenId(menuOpenId === c.$id ? null : c.$id)
                        }
                        type="button"
                      >
                        <span className="text-lg text-gray-600">⋯</span>
                      </button>
                      {menuOpenId === c.$id && (
                        <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-200 rounded-lg shadow-lg z-20">
                          <button
                            className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2 transition-colors duration-200"
                            onClick={() => {
                              setEditId(c.$id);
                              setEditContent(c.content);
                              setMenuOpenId(null);
                            }}
                          >
                            <Edit className="h-4 w-4" />
                            Edit
                          </button>
                          <button
                            className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 flex items-center gap-2 transition-colors duration-200"
                            onClick={() => handleDelete(c.$id)}
                          >
                            <Trash2 className="h-4 w-4" />
                            Delete
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CommentSection;