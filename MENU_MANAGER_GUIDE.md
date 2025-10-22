# Menu Management Testing Guide

## 🚀 How to Access

1. **Login** to the application
2. From the **Dashboard**, click on the **"Menu Management"** card
3. You'll be taken to the Menu Manager page

## ✨ Features

### Add New Menu Items
- Fill out the form on the left side with:
  - **Item Name** (required): e.g., "Butter Chicken"
  - **Category** (required): Select from dropdown (Appetizers, Main Course, Pizza, etc.)
  - **Price** (required): Enter numeric value (e.g., 14.99)
  - **Image URL** (optional): You can use:
    - Full image URL: `https://example.com/image.jpg`
    - Or just an emoji: 🍕 🍔 🍰 🍝
  - **Available** (checkbox): Check if item is currently available

- Click **"Add Menu Item"** button
- Success message will appear
- Form will clear automatically
- New item appears in the list below

### View All Menu Items
- All items are displayed in a table format
- Shows:
  - **Image**: Preview of image or emoji
  - **Item Name**: Name of the dish
  - **Category**: Category classification
  - **Price**: Formatted price ($)
  - **Available**: Yes/No status badge
  - **Actions**: Delete button

### Delete Menu Items
- Click the 🗑️ icon to delete an item
- Confirmation dialog will appear
- Item is removed from database and list

## 📡 API Endpoints Used

### GET /api/menu
Fetches all menu items from MongoDB

**Response:**
```json
[
  {
    "_id": "6716f8a0d8d...",
    "name": "Butter Chicken",
    "category": "Main Course",
    "price": 14.99,
    "image": "🍛",
    "available": true
  }
]
```

### POST /api/menu
Adds a new menu item

**Request Body:**
```json
{
  "name": "Margherita Pizza",
  "category": "Pizza",
  "price": 12.99,
  "image": "🍕",
  "available": true
}
```

**Response:**
```json
{
  "message": "Menu item added successfully",
  "item": {
    "_id": "6716f8a0d8d...",
    "name": "Margherita Pizza",
    "category": "Pizza",
    "price": 12.99,
    "image": "🍕",
    "available": true
  }
}
```

### DELETE /api/menu/:id
Deletes a menu item by ID

**Response:**
```json
{
  "message": "Item deleted"
}
```

## 🧪 Testing Steps

1. **Add First Item:**
   - Name: Butter Chicken
   - Category: Main Course
   - Price: 14.99
   - Image: 🍛
   - Available: ✓ checked
   - Click "Add Menu Item"
   - ✅ Success message appears
   - ✅ Item appears in table

2. **Add Second Item:**
   - Name: Margherita Pizza
   - Category: Pizza
   - Price: 12.99
   - Image: 🍕
   - Available: ✓ checked
   - Click "Add Menu Item"
   - ✅ Both items now visible

3. **Add Item with Image URL:**
   - Name: Caesar Salad
   - Category: Salads
   - Price: 8.99
   - Image: https://example.com/salad.jpg
   - Available: ✓ checked
   - ✅ Image preview shown in table

4. **Delete Item:**
   - Click 🗑️ next to any item
   - Confirm deletion
   - ✅ Item removed from list

5. **Refresh Page:**
   - Reload the browser
   - ✅ All items persist (stored in MongoDB)

## 💡 Tips

- Use emojis for quick visual representation (🍕 🍔 🍰 🍝 🥗 🍷)
- Price accepts decimal values (12.99, 14.50, etc.)
- Items are stored permanently in MongoDB Atlas
- Uncheck "Available" to mark items as out of stock
- The table shows total count of items
- Real-time updates after each add/delete operation

## 🔍 Troubleshooting

**If items don't appear:**
- Check backend is running (http://localhost:5000)
- Check MongoDB connection in backend terminal
- Open browser console for error messages

**If add fails:**
- Ensure all required fields are filled
- Check price is a valid number
- Verify backend API is accessible

**If delete fails:**
- Check network connection
- Verify item ID exists in database
- Check backend logs for errors
