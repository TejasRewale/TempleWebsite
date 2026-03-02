# Quick Database Setup - Make Your Data Permanent

## 🚀 **Quick Start (3 Steps)**

### **Step 1: Create `.env` file**
Create a file named `.env` in the `server/` folder:

```env
MONGO_URI=mongodb://127.0.0.1:27017/temple-directory
PORT=4000
```

### **Step 2: Start MongoDB**
**For Windows:**
- MongoDB should start automatically after installation
- Or run: `net start MongoDB` in Command Prompt (as Admin)

**For Mac/Linux:**
- Run: `mongod` in terminal

### **Step 3: Start Your Server**
```bash
cd server
npm install
npm run dev
```

You should see:
```
✅ MongoDB connected successfully
📊 Database: temple-directory
✅ Server running on http://localhost:4000
```

---

## ☁️ **For Permanent Cloud Storage (Recommended)**

### **Use MongoDB Atlas (Free):**

1. **Sign up:** https://www.mongodb.com/cloud/atlas/register
2. **Create free cluster** (takes 3-5 minutes)
3. **Get connection string:**
   - Click "Connect" → "Connect your application"
   - Copy the connection string
4. **Update `.env` file:**
   ```env
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/temple-directory?retryWrites=true&w=majority
   ```
5. **Allow network access:**
   - In Atlas dashboard → Network Access
   - Click "Add IP Address" → "Allow Access from Anywhere"

---

## ✅ **Verify It's Working**

1. Go to `/admin` page
2. Add an event or committee member
3. Check server console - should show: `✅ Event created: ...`
4. Refresh page - data should still be there
5. Close browser completely
6. Reopen website - data should still be there! ✅

---

## 🔍 **Troubleshooting**

**"Cannot connect to server"**
- Make sure server is running: `cd server && npm run dev`
- Check if port 4000 is available

**"MongoDB connection error"**
- For local: Make sure MongoDB is running
- For Atlas: Check network access settings

**Data disappears**
- Check server console for errors
- Verify `.env` file exists with correct `MONGO_URI`
- Make sure MongoDB is running

---

## 📝 **What's Changed:**

✅ Database connection with auto-retry
✅ All data saved to MongoDB permanently
✅ Better error messages
✅ Auto-reconnect if database disconnects
✅ Data persists forever (even after days/weeks)

Your data is now permanent! 🎉

