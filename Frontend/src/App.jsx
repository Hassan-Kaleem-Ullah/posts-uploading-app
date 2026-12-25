import axios from "axios";
import { useState, useEffect, useRef } from "react";

const App = () => {
  const [caption, setCaption] = useState("");
  const [image, setImage] = useState(null);
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const imageInputRef = useRef(null);
  const [noPosts, setNoPosts] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (!caption.trim() && !image) {
      setError("Please enter a caption and select an image.");
      return;
    }

    if (!caption.trim()) {
      setError("Please enter a caption.");
      return;
    }

    if (!image) {
      setError("Please select an image.");
      return;
    }

    setError("");

    setLoading(true);

    const formData = new FormData();

    formData.append("caption", caption);
    formData.append("image", image);

    try {
      await axios.post("/api/post/upload", formData);
      await getPosts();
      setLoading(false);
      setImage(null);
      setCaption("");
      imageInputRef.current.value = "";
    } catch (error) {
      console.error(error);
      setError(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  async function getPosts() {
    try {
      const response = await axios.get("/api/post/getPosts");
      setPosts(response.data.posts);
    } catch (error) {
      console.error(error);
      setError("Failed to fetch");
    }
  }

  useEffect(() => {
    getPosts();
  }, []);

  const deletePost = async (id) => {
    try {
      await axios.delete(`/api/post/${id}`);
      setPosts((prevPosts) => prevPosts.filter((post) => post._id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 flex justify-center px-4 py-10">
      <div className="w-full max-w-lg">
        {/* Main container */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 sm:p-6">
          {/* Upload form */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-3 mb-6"
          >
            {/* Profile avatar */}
            <div className="w-10 h-10 shrink-0 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-semibold">
              H
            </div>

            {/* Caption input */}
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="What's on your mind?"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                className="w-full h-11 rounded-full bg-slate-100 border border-transparent pl-4 pr-12 text-sm text-slate-800 placeholder:text-slate-400 outline-none focus:bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition"
              />

              {/* Image upload button */}
              <label
                htmlFor="image-upload"
                title="Choose an image"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-blue-600 hover:bg-blue-100 cursor-pointer transition"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="w-5 h-5"
                >
                  <rect x="3" y="3" width="18" height="18" rx="4" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <path d="m21 15-5-5L5 21" />
                </svg>
              </label>

              <input
                id="image-upload"
                ref={imageInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const selectedFile = e.target.files?.[0];

                  if (!selectedFile) return;

                  if (!selectedFile.type.startsWith("image/")) {
                    setError("Only image files are allowed.");
                    setImage(null);
                    e.target.value = "";
                    return;
                  }

                  setError("");
                  setImage(selectedFile);
                }}
                className="hidden"
              />
            </div>

            {/* Post button */}
            <button
              type="submit"
              disabled={loading}
              className="h-11 px-5 rounded-full bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 active:scale-95 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "..." : "Post"}
            </button>
          </form>

          {/* Posts */}
          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-4">Posts</h2>
            {/* Error */}
            {error && (
              <p className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                {error}
              </p>
            )}

            <div className="space-y-6">
              {posts.length > 0 ? (
                <div>
                  {posts.map((post) => (
                    <article
                      key={post._id}
                      className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                    >
                      <img
                        src={post.imageUrl}
                        alt={post.caption || "Uploaded post"}
                        className="w-full aspect-square object-cover"
                      />

                      <div className="p-4 flex justify-between">
                        <p className="text-sm leading-relaxed text-slate-700">
                          {post.caption}
                        </p>
                        <button
                          className="text-red-600 py-2 px-2 hover:bg-red-400 rounded transition-colors duration-300"
                          onClick={() => {
                            deletePost(post._id);
                          }}
                        >
                          Delete
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="text-center text-slate-400 text-lg font-medium py-12">
                  No Posts Yet
                </p>
              )}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};

export default App;
