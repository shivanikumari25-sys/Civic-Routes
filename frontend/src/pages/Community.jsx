
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Community.css";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function Community() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [activeTab, setActiveTab] = useState("All Posts");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "General Discussion",
    location: "",
  });

  const tabs = [
    "All Posts",
    "Discussions",
    "Announcements",
    "Questions",
  ];

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const response = await fetch(`${API_URL}/community`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Unable to load community posts.");
      }

      const data = await response.json();

      setPosts(
        Array.isArray(data)
          ? data
          : data.posts || data.data || []
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Create a community post
  const handleCreatePost = async (e) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.description.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      const token = localStorage.getItem("token");

      const response = await fetch(`${API_URL}/community`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to create post.");
      }

      setFormData({
        title: "",
        description: "",
        category: "General Discussion",
        location: "",
      });

      setShowForm(false);
      await fetchPosts();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  // Like / Unlike a post
  const handleLike = async (postId) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/community/${postId}/like`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Unable to like post.");
      }

      await fetchPosts();
    } catch (err) {
      setError(err.message);
    }
  };

  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      (post.title || "").toLowerCase().includes(search.toLowerCase()) ||
      (post.description || "").toLowerCase().includes(search.toLowerCase());

    const matchesTab =
      activeTab === "All Posts" ||
      (post.type || post.category || "").toLowerCase() ===
        activeTab.toLowerCase().replace(" ", " ");

    return matchesSearch && matchesTab;
  });

  const getPostCategory = (post) =>
    post.type || post.category || "Discussion";

  const getAuthor = (post) =>
    post.userId?.name ||
    post.author?.name ||
    post.createdBy?.name ||
    "Community Member";

  const getInitial = (name) =>
    name.charAt(0).toUpperCase();

  if (loading) {
    return (
      <div className="community-loading">
        <div className="community-spinner"></div>
        <p>Loading community...</p>
      </div>
    );
  }

  return (
    <div className="community-page">

      {/* Header */}
      <div className="community-header">
        <div>
          <h1>Community</h1>
          <p>
            Connect with citizens and work together to improve your city.
          </p>
        </div>

        <button
          className="create-post-btn"
          onClick={() => setShowForm(!showForm)}
        >
          + Create Post
        </button>
      </div>

      {error && (
        <div className="community-error">
          {error}
          <button onClick={() => setError("")}>✕</button>
        </div>
      )}

      {/* Welcome Banner */}
      <div className="community-banner">
        <div>
          <span className="community-banner-label">
            TOGETHER FOR A BETTER CITY
          </span>

          <h2>Make Your Community Better!</h2>

          <p>
            Share ideas, report local concerns and help create
            cleaner, safer and smarter neighborhoods.
          </p>

          <button
            onClick={() => setShowForm(true)}
            className="banner-btn"
          >
            Start a Discussion
          </button>
        </div>

        <div className="community-banner-icon">
          🏙️
        </div>
      </div>

      {/* Community Statistics */}
      <div className="community-stats">

        <div className="community-stat-card">
          <span>👥</span>
          <div>
            <p>Community Posts</p>
            <h3>{posts.length}</h3>
          </div>
        </div>

        <div className="community-stat-card">
          <span>💬</span>
          <div>
            <p>Discussions</p>
            <h3>
              {posts.filter(
                (p) => getPostCategory(p).toLowerCase() === "discussion" ||
                  getPostCategory(p).toLowerCase() === "discussions"
              ).length}
            </h3>
          </div>
        </div>

        <div className="community-stat-card">
          <span>📢</span>
          <div>
            <p>Announcements</p>
            <h3>
              {posts.filter(
                (p) => getPostCategory(p).toLowerCase() === "announcement" ||
                  getPostCategory(p).toLowerCase() === "announcements"
              ).length}
            </h3>
          </div>
        </div>

        <div className="community-stat-card">
          <span>❓</span>
          <div>
            <p>Questions</p>
            <h3>
              {posts.filter(
                (p) => getPostCategory(p).toLowerCase() === "question" ||
                  getPostCategory(p).toLowerCase() === "questions"
              ).length}
            </h3>
          </div>
        </div>

      </div>

      {/* Create Post Form */}
      {showForm && (
        <div className="community-form-card">

          <div className="community-form-header">
            <div>
              <h2>Create Community Post</h2>
              <p>Share your thoughts with the community.</p>
            </div>

            <button
              className="close-form-btn"
              onClick={() => setShowForm(false)}
            >
              ✕
            </button>
          </div>

          <form onSubmit={handleCreatePost}>

            <div className="community-form-field">
              <label>Post Title *</label>
              <input
                type="text"
                name="title"
                placeholder="Enter post title"
                value={formData.title}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="community-form-field">
              <label>Description *</label>
              <textarea
                name="description"
                rows="4"
                placeholder="Write something about your community..."
                value={formData.description}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="community-form-grid">

              <div className="community-form-field">
                <label>Post Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                >
                  <option>General Discussion</option>
                  <option>Discussion</option>
                  <option>Announcement</option>
                  <option>Question</option>
                </select>
              </div>

              <div className="community-form-field">
                <label>Location</label>
                <input
                  type="text"
                  name="location"
                  placeholder="Enter your area"
                  value={formData.location}
                  onChange={handleInputChange}
                />
              </div>

            </div>

            <div className="community-form-actions">
              <button
                type="button"
                className="cancel-post-btn"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="submit-post-btn"
                disabled={submitting}
              >
                {submitting ? "Publishing..." : "Publish Post"}
              </button>
            </div>

          </form>
        </div>
      )}

      {/* Main Content */}
      <div className="community-main">

        <div className="community-feed">

          <div className="community-feed-header">
            <div>
              <h2>Community Feed</h2>
              <p>Latest updates from your community.</p>
            </div>

            <input
              type="search"
              placeholder="Search posts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Tabs */}
          <div className="community-tabs">
            {tabs.map((tab) => (
              <button
                key={tab}
                className={activeTab === tab ? "active" : ""}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Posts */}
          {filteredPosts.length > 0 ? (
            <div className="community-post-list">

              {filteredPosts.map((post) => {
                const author = getAuthor(post);

                return (
                  <article
                    className="community-post-card"
                    key={post._id}
                  >

                    <div className="post-author-row">

                      <div className="post-avatar">
                        {getInitial(author)}
                      </div>

                      <div className="post-author-info">
                        <h4>{author}</h4>
                        <span>
                          {post.createdAt
                            ? new Date(post.createdAt).toLocaleString()
                            : "Recently"}
                        </span>
                      </div>

                      <span className="post-category-badge">
                        {getPostCategory(post)}
                      </span>

                    </div>

                    <h3>{post.title}</h3>

                    <p className="post-description">
                      {post.description}
                    </p>

                    {post.location && (
                      <div className="post-location">
                        📍 {post.location}
                      </div>
                    )}

                    <div className="post-actions">

                      <button
                        onClick={() => handleLike(post._id)}
                        className="post-like-btn"
                      >
                        ❤️ {post.likes?.length || post.likesCount || 0} Likes
                      </button>

                      <span className="post-comments">
                        💬 {post.comments?.length || 0} Comments
                      </span>

                      <Link
                        to={`/community/${post._id}`}
                        className="post-view-link"
                      >
                        View Discussion →
                      </Link>

                    </div>

                  </article>
                );
              })}

            </div>
          ) : (
            <div className="community-empty">
              <span>💬</span>
              <h3>No Posts Found</h3>
              <p>Be the first to start a community discussion.</p>

              <button onClick={() => setShowForm(true)}>
                Create First Post
              </button>
            </div>
          )}

        </div>

        {/* Right Sidebar */}
        <aside className="community-sidebar">

          <div className="community-sidebar-card">
            <h3>Community Guidelines</h3>

            <ul>
              <li>🤝 Respect every community member.</li>
              <li>💬 Share useful and meaningful information.</li>
              <li>🚫 Avoid abusive or inappropriate language.</li>
              <li>📍 Share accurate location details.</li>
              <li>🌱 Help make your city cleaner and safer.</li>
            </ul>
          </div>

          <div className="community-sidebar-card">
            <h3>Quick Actions</h3>

            <Link to="/report-issue">
              📢 Report a Civic Issue
            </Link>

            <Link to="/nearby-issues">
              📍 Explore Nearby Issues
            </Link>

            <Link to="/my-issues">
              📋 Track My Complaints
            </Link>
          </div>

          <div className="community-help-card">
            <span>🌍</span>
            <h3>Small Actions, Big Changes!</h3>
            <p>
              Every citizen can help build a better and cleaner city.
            </p>
          </div>

        </aside>

      </div>

    </div>
  );
}

export default Community;
