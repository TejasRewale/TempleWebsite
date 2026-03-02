# Database Setup Guide - Permanent Data Storage

## 🎯 Overview
Your website now uses MongoDB for permanent data storage. All events, committee members, and advisors are saved in the database and will persist even after closing the website.

---

## 📋 **Setup Instructions**

### **Option 1: Local MongoDB (For Development)**

1. **Install MongoDB:**
   - Download from: https://www.mongodb.com/try/download/community
   - Install and start MongoDB service
   - MongoDB will run on `mongodb://127.0.0.1:27017`

2. **Create `.env` file in `server/` folder:**
   ```env
   MONGO_URI=mongodb://127.0.0.1:27017/temple-directory
   PORT=4000
   ```

3. **Start the server:**
   ```bash
   cd server
   npm install
   npm run dev
   ```

---

### **Option 2: MongoDB Atlas (Cloud - Recommended for Permanent Storage)**

MongoDB Atlas provides free cloud storage that works permanently, even when your computer is off.

#### **Step 1: Create MongoDB Atlas Account**
1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Sign up for free account
3. Create a free cluster (M0 - Free tier)

#### **Step 2: Get Connection String**
1. Click "Connect" on your cluster
2. Choose "Connect your application"
3. Copy the connection string
4. Replace `<password>` with your database password
5. Replace `<dbname>` with `temple-directory`

#### **Step 3: Configure Your App**
1. Create `.env` file in `server/` folder:
   ```env
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/temple-directory?retryWrites=true&w=majority
   PORT=4000
   ```

2. **Set Network Access:**
   - In MongoDB Atlas, go to "Network Access"
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development)
   - Or add your specific IP address

#### **Step 4: Start Your Server**
```bash
cd server
npm install
npm run dev
```

---

## ✅ **Verification**

### **Check Database Connection:**
1. Start your server
2. Look for these messages in console:
   ```
   ✅ MongoDB connected successfully
   📊 Database: temple-directory
   ✅ Server running on http://localhost:4000
   ```

### **Test Data Persistence:**
1. Go to `/admin` page
2. Add an event, committee member, or advisor
3. Check the server console - you should see:
   ```
   ✅ Event created: Event Name (ID: ...)
   ```
4. Refresh the page - data should still be there
5. Close browser and reopen - data should persist

---

## 🔧 **Troubleshooting**

### **Issue: "Cannot connect to server"**
**Solution:**
- Make sure server is running: `cd server && npm run dev`
- Check if MongoDB is running (for local setup)
- Verify `.env` file exists with correct `MONGO_URI`

### **Issue: "MongoDB connection error"**
**Solution:**
- For local MongoDB: Ensure MongoDB service is running
- For Atlas: Check network access settings
- Verify connection string is correct

### **Issue: Data not showing on frontend**
**Solution:**
1. Check browser console for errors
2. Check server console for database errors
3. Verify API calls are reaching the server
4. Check CORS settings in `server/src/index.js`

### **Issue: Data disappears after closing browser**
**Solution:**
- This means data is NOT being saved to database
- Check server logs when creating items
- Verify MongoDB connection is successful
- Ensure `.env` file has correct `MONGO_URI`

---

## 📊 **Database Collections**

Your database will have these collections:

1. **events** - All temple events
2. **committeemembers** - Committee members
3. **advisors** - Advisors
4. **donations** - Donation records
5. **contactmessages** - Contact form submissions

---

## 🚀 **For Production Deployment**

### **Using MongoDB Atlas (Recommended):**
1. Use MongoDB Atlas connection string
2. Set strong `ADMIN_PASSWORD` in `.env`
3. Configure proper CORS origins
4. Use environment variables for all secrets

### **Backup Your Data:**
- MongoDB Atlas automatically backs up your data
- For local MongoDB, use `mongodump` command

---

## 📝 **Environment Variables**

Create `server/.env` file with:

```env
# Required
MONGO_URI=your-mongodb-connection-string

# Optional
PORT=4000
ADMIN_PASSWORD=your-secure-password
CLIENT_URLS=http://localhost:5173
```

---

## ✅ **What's Fixed:**

1. ✅ **Database connection with retry logic** - Automatically retries if connection fails
2. ✅ **Permanent data storage** - All data saved to MongoDB
3. ✅ **Better error handling** - Clear error messages
4. ✅ **Connection monitoring** - Auto-reconnect if disconnected
5. ✅ **Logging** - See what's being saved/fetched
6. ✅ **Data persistence** - Data remains even after closing browser

---

## 🎉 **Result:**

- ✅ All events, committee members, and advisors are saved to MongoDB
- ✅ Data persists permanently (even after days/weeks)
- ✅ Works with local MongoDB or cloud MongoDB Atlas
- ✅ Automatic reconnection if database disconnects
- ✅ Better error messages for debugging

Your data is now permanently stored in the database! 🎊

