import React from 'react'
import { useSelector } from 'react-redux'
import { FiUser, FiEdit, FiLogOut, FiSettings, FiFileText } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import LogoutButton from "../components/Header/LogoutButton.jsx"
function AdminPanel() {
  const user = useSelector((state) => state.auth.userData);
  const { posts, loading } = useSelector((state) => state.posts);

  // Filter posts by current user
  console.log("posts", posts)
  const userPosts = posts.filter((post) => post.userId === user?.$id);
  console.log("userPosts", userPosts)

  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-slate-100 py-10">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 relative">
        {/* Avatar */}
        <div className="flex flex-col items-center mb-6">
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center text-white text-4xl font-bold shadow-lg mb-2">
            {user?.name ? user.name[0].toUpperCase() : <FiUser size={48} />}
          </div>
          <h2 className="text-2xl font-bold text-gray-800">{user?.name || "Admin"}</h2>
          <p className="text-gray-500 text-sm">{user?.email}</p>
        </div>
        {/* Actions */}
        <div className="space-y-3 mt-6">
          
          
          <LogoutButton
            className="w-full flex items-center gap-3 px-4 py-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 font-medium transition"
            textColor="text-red-600"
            bgColor="bg-red-50"
            hoverColor="hover:bg-red-100"
          >
            <FiLogOut /> Logout
          </LogoutButton>


        </div>
        {/* User's Posts */}
        <div className="mt-10">
          <h3 className="text-lg font-semibold text-gray-700 mb-2 flex items-center gap-2">
            <FiFileText /> Your Posts
          </h3>
          {userPosts.length === 0 ? (
            <div className="text-gray-400 text-sm">No posts yet.</div>
          ) : (
            <ul className="space-y-2 max-h-48 overflow-y-auto">
              {userPosts.map((post) => (
                <li
                  key={post.$id}
                  className="p-0 rounded bg-gray-50 hover:bg-blue-50 border border-gray-100 transition"
                >
                  <Link
                    to={`/post/${post.$id}`}
                    className="block p-3 rounded transition hover:bg-blue-50"
                  >
                    <div className="font-medium text-gray-800 truncate">{post.title}</div>
                    <div className="text-xs text-gray-400">{new Date(post.$createdAt).toLocaleDateString()}</div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
        {/* Admin Info */}
        <div className="mt-8 text-xs text-gray-400 text-center">
          <span>Member since: </span>
          <span className="font-semibold">{user?.$createdAt ? new Date(user.$createdAt).toLocaleDateString() : "N/A"}</span>
        </div>
      </div>
    </div>
  )
}

export default AdminPanel