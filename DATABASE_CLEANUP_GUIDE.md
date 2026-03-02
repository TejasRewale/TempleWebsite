# Database Cleanup Guide

This guide explains how to clear your database and optimize it for better performance.

## Quick Cleanup Methods

### Method 1: Using the Cleanup Script (Recommended)

1. **Stop your server** (if running)

2. **Run the cleanup script:**
   ```bash
   cd server
   npm run clear-db
   ```

3. **Restart your server:**
   ```bash
   npm run dev
   ```

### Method 2: Using the Admin API Endpoint

1. **Make sure your server is running**

2. **Send a DELETE request to clear all data:**
   ```bash
   curl -X DELETE http://localhost:4000/api/admin/clear-all \
     -H "Content-Type: application/json" \
     -d '{"adminPassword":"YOUR_ADMIN_PASSWORD"}'
   ```

   Or use Postman/Thunder Client:
   - Method: DELETE
   - URL: `http://localhost:4000/api/admin/clear-all`
   - Body (JSON):
     ```json
     {
       "adminPassword": "YOUR_ADMIN_PASSWORD"
     }
     ```

### Method 3: Manual MongoDB Cleanup

If you have direct MongoDB access:

```javascript
// Connect to MongoDB
use temple-directory

// Delete all collections
db.events.deleteMany({})
db.committeemembers.deleteMany({})
db.advisors.deleteMany({})
```

## Performance Optimizations Applied

### 1. Database Indexes
- **Events**: Indexed on `date`, `createdAt`, and text search fields
- **Committee Members**: Indexed on `order`, `createdAt`, and `role`
- **Advisors**: Indexed on `order` and `createdAt`

### 2. Query Optimizations
- Using `.select()` to fetch only needed fields
- Using `.lean()` for faster queries (returns plain JavaScript objects)
- Added `.limit()` to prevent huge responses
- Proper sorting with indexed fields

### 3. Caching Headers
- Events: 60 seconds cache
- Committee/Advisors: 120 seconds cache

### 4. Frontend Optimizations
- Added request timeouts (10 seconds for events, 8 seconds for home)
- Better error handling
- Removed excessive logging
- Optimized data mapping

## After Cleanup

1. **Your database is now clean** - all old entries are removed
2. **Add new data** through the admin panel
3. **The website will load faster** with the optimized queries
4. **Events will display properly** once you add them

## Troubleshooting

### If cleanup script fails:
- Make sure MongoDB is running
- Check your `.env` file has correct `MONGO_URI`
- Ensure you're in the `server` directory

### If API endpoint fails:
- Check server is running
- Verify admin password is correct
- Check server logs for errors

### If data still appears:
- Clear browser cache
- Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
- Check MongoDB directly to confirm deletion

## Next Steps

1. ✅ Database is clean
2. ✅ Performance optimizations are active
3. 📝 Add new events, committee members, and advisors through admin panel
4. 🚀 Enjoy faster loading times!

