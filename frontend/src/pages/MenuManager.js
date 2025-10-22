import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import './MenuManager.css';

const MenuManager = () => {
  const navigate = useNavigate();
  const API_URL = "http://localhost:5000/api/menu";

  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [useEmoji, setUseEmoji] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    image: '',
    description: '',
    available: true
  });

  // Fetch all menu items on component mount
  useEffect(() => {
    fetchMenuItems();
  }, []);

  const fetchMenuItems = async () => {
    setLoading(true);
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setMenuItems(data);
    } catch (error) {
      toast.error('Failed to fetch menu items');
      console.error('Error fetching menu items:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImageSelection = () => {
    setImageFile(null);
    setImagePreview(null);
    setFormData({ ...formData, image: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const url = editingItem ? `${API_URL}/${editingItem._id}` : API_URL;
      const method = editingItem ? 'PUT' : 'POST';

      // Create FormData for file upload
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('category', formData.category);
      formDataToSend.append('price', formData.price);
      formDataToSend.append('description', formData.description || '');
      formDataToSend.append('available', formData.available);

      // Add image file if selected, otherwise add emoji/text
      if (imageFile) {
        formDataToSend.append('image', imageFile);
      } else if (formData.image) {
        formDataToSend.append('imageText', formData.image);
      }

      const response = await fetch(url, {
        method: method,
        body: formDataToSend,
        // Don't set Content-Type header - browser will set it with boundary for FormData
      });

      const data = await response.json();

      if (response.ok) {
        toast.success(editingItem ? 'Menu item updated successfully!' : (data.message || 'Menu item added successfully!'));
        // Clear form
        setFormData({
          name: '',
          category: '',
          price: '',
          image: '',
          description: '',
          available: true
        });
        setImageFile(null);
        setImagePreview(null);
        setEditingItem(null);
        // Refresh menu list
        fetchMenuItems();
      } else {
        toast.error(data.message || 'Failed to save menu item');
      }
    } catch (error) {
      toast.error('Error saving menu item');
      console.error('Error saving menu item:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (response.ok) {
        toast.success(data.message || 'Item deleted successfully');
        fetchMenuItems();
      } else {
        toast.error('Failed to delete item');
      }
    } catch (error) {
      toast.error('Error deleting item');
      console.error('Error deleting item:', error);
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      category: item.category,
      price: item.price.toString(),
      image: item.image || '',
      description: item.description || '',
      available: item.available
    });
    // Set preview if item has an uploaded image
    if (item.image && item.image.startsWith('/uploads/')) {
      setImagePreview(`http://localhost:5000${item.image}`);
      setUseEmoji(false);
    } else {
      setImagePreview(null);
      setUseEmoji(true);
    }
    setImageFile(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingItem(null);
    setFormData({
      name: '',
      category: '',
      price: '',
      image: '',
      description: '',
      available: true
    });
    setImageFile(null);
    setImagePreview(null);
    setUseEmoji(true);
  };

  return (
    <div className="menu-manager-container">
      <div className="menu-manager-header">
        <button className="back-button" onClick={() => navigate('/dashboard')}>
          ← Back to Dashboard
        </button>
        <h1>Menu Management</h1>
      </div>

      <div className="menu-manager-content">
        {/* Add New Item Form */}
        <div className="add-item-section">
          <h2>{editingItem ? 'Edit Menu Item' : 'Add New Menu Item'}</h2>
          {editingItem && (
            <div className="edit-mode-banner">
              <span>Editing: {editingItem.name}</span>
              <button type="button" onClick={handleCancelEdit} className="cancel-edit-btn">
                Cancel Edit
              </button>
            </div>
          )}
          <form onSubmit={handleSubmit} className="menu-form">
            <div className="form-group">
              <label htmlFor="name">Item Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                placeholder="e.g., Butter Chicken"
              />
            </div>

            <div className="form-group">
              <label htmlFor="category">Category *</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                required
              >
                <option value="">Select a category</option>
                <option value="Appetizers">Appetizers</option>
                <option value="Main Course">Main Course</option>
                <option value="Pizza">Pizza</option>
                <option value="Pasta">Pasta</option>
                <option value="Desserts">Desserts</option>
                <option value="Beverages">Beverages</option>
                <option value="Salads">Salads</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="price">Price ($) *</label>
              <input
                type="number"
                id="price"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                step="0.01"
                min="0"
                required
                placeholder="0.00"
              />
            </div>

            <div className="form-group">
              <label>Image</label>
              <div className="image-input-toggle">
                <button
                  type="button"
                  className={`toggle-btn ${useEmoji ? 'active' : ''}`}
                  onClick={() => { setUseEmoji(true); clearImageSelection(); }}
                >
                  Emoji/Text
                </button>
                <button
                  type="button"
                  className={`toggle-btn ${!useEmoji ? 'active' : ''}`}
                  onClick={() => setUseEmoji(false)}
                >
                  Upload Image
                </button>
              </div>

              {useEmoji ? (
                <input
                  type="text"
                  id="image"
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                  placeholder="Enter emoji or text (e.g., 🍕)"
                />
              ) : (
                <div className="file-upload-wrapper">
                  <input
                    type="file"
                    id="imageFile"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="file-input"
                  />
                  <label htmlFor="imageFile" className="file-input-label">
                    {imageFile ? imageFile.name : 'Choose image file...'}
                  </label>
                  {imagePreview && (
                    <div className="image-preview">
                      <img src={imagePreview} alt="Preview" />
                      <button
                        type="button"
                        className="clear-image-btn"
                        onClick={clearImageSelection}
                      >
                        × Remove
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Brief description of the item..."
                rows="3"
              />
            </div>

            <div className="form-group checkbox-group">
              <label>
                <input
                  type="checkbox"
                  name="available"
                  checked={formData.available}
                  onChange={handleInputChange}
                />
                <span>Available</span>
              </label>
            </div>

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? (editingItem ? 'Updating...' : 'Adding...') : (editingItem ? 'Update Menu Item' : 'Add Menu Item')}
            </button>
          </form>
        </div>

        {/* Menu Items List */}
        <div className="items-list-section">
          <h2>All Menu Items ({menuItems.length})</h2>
          
          {loading && menuItems.length === 0 ? (
            <div className="loading-spinner">Loading...</div>
          ) : menuItems.length === 0 ? (
            <div className="empty-state">
              <p>No menu items yet. Add your first item above!</p>
            </div>
          ) : (
            <div className="items-table-wrapper">
              <table className="items-table">
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Item Name</th>
                    <th>Category</th>
                    <th>Description</th>
                    <th>Price</th>
                    <th>Available</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {menuItems.map((item) => (
                    <tr key={item._id}>
                      <td className="image-cell">
                        {item.image ? (
                          item.image.startsWith('/uploads/') ? (
                            <img src={`http://localhost:5000${item.image}`} alt={item.name} className="item-thumbnail" />
                          ) : item.image.startsWith('http') ? (
                            <img src={item.image} alt={item.name} className="item-thumbnail" />
                          ) : (
                            <span className="item-emoji">{item.image}</span>
                          )
                        ) : (
                          <span className="no-image">📷</span>
                        )}
                      </td>
                      <td className="item-name-cell">{item.name}</td>
                      <td>{item.category}</td>
                      <td className="description-cell">
                        {item.description || <span className="no-description">—</span>}
                      </td>
                      <td className="price-cell">${item.price.toFixed(2)}</td>
                      <td>
                        <span className={`status-badge ${item.available ? 'available' : 'unavailable'}`}>
                          {item.available ? 'Yes' : 'No'}
                        </span>
                      </td>
                      <td className="actions-cell">
                        <button
                          className="edit-btn"
                          onClick={() => handleEdit(item)}
                          title="Edit item"
                        >
                          ✏️
                        </button>
                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(item._id)}
                          title="Delete item"
                        >
                          🗑️
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MenuManager;
