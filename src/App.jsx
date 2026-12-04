import { useEffect, useState } from 'react';
import {
  getBlogs, addBlog, updateBlog, deleteBlog
} from './api';
import {
  Search, BookOpen, Calendar, User, Plus,
  Edit, Trash2, Eye, X
} from 'lucide-react';
import './App.css';

const emptyForm = {
  title: '',
  author: '',
  category: 'Technology',
  content: '',
  image: '',
  video: '',
  date: new Date().toISOString().split('T')[0]
};

function App() {
  const [blogs, setBlogs] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const wordCount = form.content.trim()
    ? form.content.trim().split(/\s+/).length
    : 0;

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await getBlogs();
      setBlogs(response.data);
    } catch {
      setError('Failed to load blogs. Check JSON Server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (wordCount > 1000) {
      alert('Blog content cannot exceed 1000 words!');
      return;
    }

    try {
      if (editingId !== null) {
        await updateBlog(editingId, form);
        alert('Blog updated successfully!');
      } else {
        await addBlog(form);
        alert('Blog added successfully!');
      }

      setShowForm(false);
      setEditingId(null);
      setForm(emptyForm);
      await fetchBlogs();
    } catch {
      alert('Unable to save blog. Check JSON Server.');
    }
  };

  const handleEdit = (blog) => {
    setForm({
      title: blog.title || '',
      author: blog.author || '',
      category: blog.category || 'Technology',
      content: blog.content || '',
      image: blog.image || '',
      video: blog.video || '',
      date: blog.date || ''
    });
    setEditingId(blog.id);
    setSelectedBlog(null);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this blog?')) {
      return;
    }

    try {
      await deleteBlog(id);
      alert('Blog deleted successfully!');
      setSelectedBlog(null);
      await fetchBlogs();
    } catch {
      alert('Unable to delete blog.');
    }
  };

  const openAddForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(true);
  };

  const filteredBlogs = blogs.filter((blog) =>
    `${blog.title} ${blog.content} ${blog.category} ${blog.author}`
      .toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <nav className="navbar">
        <h2><BookOpen /> BlogSpace</h2>
        <button className="add-btn" onClick={openAddForm}>
          <Plus size={18} /> Add Blog
        </button>
      </nav>

      <main className="container">
        <section className="hero">
          <h1>Explore Stories & Ideas</h1>
          <p>Discover articles, thoughts and experiences.</p>

          <div className="search-box">
            <Search />
            <input
              placeholder="Search blogs by keyword..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </section>

        <div className="section-heading">
          <h2>Latest Blogs</h2>
          <span>{filteredBlogs.length} Blogs</span>
        </div>

        {loading && <p className="message">Loading blogs...</p>}
        {error && <p className="error">{error}</p>}

        {!loading && !error && blogs.length === 0 && (
          <p className="message">No blogs available. Add your first blog!</p>
        )}

        {!loading && !error && blogs.length > 0 &&
          filteredBlogs.length === 0 && (
            <p className="message">No blogs found.</p>
        )}

        <div className="blog-grid">
          {!loading && !error && filteredBlogs.map((blog) => (
            <article className="blog-card" key={blog.id}>
              {blog.image && (
                <img src={blog.image} alt={blog.title} />
              )}

              <div className="blog-content">
                <span className="category">{blog.category}</span>
                <h3>{blog.title}</h3>

                <p className="description">
                  {blog.content.length > 130
                    ? blog.content.substring(0, 130) + '...'
                    : blog.content}
                </p>

                <div className="blog-meta">
                  <span><User size={15} /> {blog.author}</span>
                  <span><Calendar size={15} /> {blog.date}</span>
                </div>

                <div className="card-actions">
                  <button onClick={() => setSelectedBlog(blog)}>
                    <Eye size={16} /> View
                  </button>
                  <button onClick={() => handleEdit(blog)}>
                    <Edit size={16} /> Edit
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(blog.id)}
                  >
                    <Trash2 size={16} /> Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>

      {showForm && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-heading">
              <h2>{editingId !== null ? 'Edit Blog' : 'Create New Blog'}</h2>
              <button className="close-btn"
                onClick={() => setShowForm(false)}>
                <X />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="blog-form">
              <label>Blog Title</label>
              <input name="title" value={form.title}
                onChange={handleChange} required />

              <label>Author Name</label>
              <input name="author" value={form.author}
                onChange={handleChange} required />

              <label>Category</label>
              <select name="category" value={form.category}
                onChange={handleChange}>
                <option>Technology</option>
                <option>Travel</option>
                <option>Food</option>
                <option>Lifestyle</option>
                <option>Education</option>
                <option>Other</option>
              </select>

              <label>Blog Content (Maximum 1000 words)</label>
              <textarea name="content" value={form.content}
                onChange={handleChange} rows="6" required />
              <small className={wordCount > 1000 ? 'word-error' : ''}>
                {wordCount} / 1000 words
              </small>

              <label>Image URL (Optional)</label>
              <input name="image" type="url" value={form.image}
                onChange={handleChange} />

              <label>Video URL (Optional)</label>
              <input name="video" type="url" value={form.video}
                onChange={handleChange} />

              <label>Date</label>
              <input name="date" type="date" value={form.date}
                onChange={handleChange} required />

              <button type="submit" className="submit-btn"
                disabled={wordCount > 1000}>
                {editingId !== null ? 'Update Blog' : 'Publish Blog'}
              </button>
            </form>
          </div>
        </div>
      )}

      {selectedBlog && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-heading">
              <h2>{selectedBlog.title}</h2>
              <button className="close-btn"
                onClick={() => setSelectedBlog(null)}>
                <X />
              </button>
            </div>

            <span className="category">{selectedBlog.category}</span>

            {selectedBlog.image && (
              <img className="detail-image"
                src={selectedBlog.image} alt={selectedBlog.title} />
            )}

            <p className="detail-content">{selectedBlog.content}</p>

            {selectedBlog.video && (
              <p className="video-link">
                <a href={selectedBlog.video}
                  target="_blank" rel="noreferrer">
                  Watch Blog Video
                </a>
              </p>
            )}

            <p className="detail-meta">
              By {selectedBlog.author} | {selectedBlog.date}
            </p>

            <div className="card-actions">
              <button onClick={() => handleEdit(selectedBlog)}>
                <Edit size={16} /> Edit
              </button>
              <button className="delete-btn"
                onClick={() => handleDelete(selectedBlog.id)}>
                <Trash2 size={16} /> Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;