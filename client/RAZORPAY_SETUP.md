# Razorpay Payment Gateway Setup Guide

This guide will help you set up Razorpay payment gateway for your temple donation website.

## Step 1: Create a Razorpay Account

1. Go to [https://razorpay.com/](https://razorpay.com/)
2. Click on **"Sign Up"** or **"Get Started"**
3. Fill in your details:
   - Business name: Your Temple Trust Name
   - Email address
   - Mobile number
   - Create a password
4. Verify your email and mobile number

## Step 2: Complete Business Details

1. After signing up, you'll need to complete your business profile:
   - Business type: Select "Non-Profit" or "Religious Organization"
   - Business name: Your temple trust name
   - Business address
   - PAN number (if available)
   - Bank account details for receiving payments

2. Upload required documents:
   - Trust registration certificate (if available)
   - Bank account proof
   - Address proof

## Step 3: Get Your API Keys

1. Log in to your Razorpay Dashboard: [https://dashboard.razorpay.com/](https://dashboard.razorpay.com/)
2. Go to **Settings** → **API Keys**
3. You'll see two keys:
   - **Key ID** (This is what you need - it's public and safe to use in frontend)
   - **Key Secret** (Keep this secret - only use in backend)

## Step 4: Configure Your Website

1. In your project folder (`client`), create a file named `.env`
2. Add your Razorpay Key ID to the file:

```
VITE_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxx
```

**Important Notes:**
- Replace `rzp_test_xxxxxxxxxxxxx` with your actual Key ID from Razorpay dashboard
- If you see `rzp_test_`, you're in **Test Mode** (for testing)
- If you see `rzp_live_`, you're in **Live Mode** (for real payments)
- Start with Test Mode to test payments first!

## Step 5: Test Your Setup

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Go to the donation page and try making a test payment
3. Use Razorpay's test cards:
   - **Card Number:** 4111 1111 1111 1111
   - **CVV:** Any 3 digits (e.g., 123)
   - **Expiry:** Any future date (e.g., 12/25)
   - **Name:** Any name

## Step 6: Go Live (After Testing)

1. Once testing is complete, activate your account in Razorpay dashboard
2. Complete KYC (Know Your Customer) verification
3. Switch to Live Mode in Razorpay dashboard
4. Get your Live Key ID
5. Update your `.env` file with the Live Key ID:
   ```
   VITE_RAZORPAY_KEY_ID=rzp_live_xxxxxxxxxxxxx
   ```

## Important Security Notes

✅ **DO:**
- Use Key ID in frontend (it's safe - it's public)
- Keep Key Secret only in backend (never expose it)
- Use Test Mode for development
- Switch to Live Mode only after testing

❌ **DON'T:**
- Never share your Key Secret
- Never commit `.env` file to Git (it should be in `.gitignore`)
- Never use Live Mode keys for testing

## Troubleshooting

**Problem: Payment gateway not loading**
- Check if Razorpay script is loading (check browser console)
- Verify your Key ID is correct in `.env` file
- Make sure you restarted the dev server after adding `.env`

**Problem: Payment fails**
- Check if you're using test cards in Test Mode
- Verify your Razorpay account is activated
- Check browser console for error messages

**Problem: Can't find API Keys**
- Make sure you've completed business profile setup
- Check if your account is activated
- Contact Razorpay support if needed

## Need Help?

- Razorpay Documentation: [https://razorpay.com/docs/](https://razorpay.com/docs/)
- Razorpay Support: support@razorpay.com
- Test Cards: [https://razorpay.com/docs/payments/test-cards/](https://razorpay.com/docs/payments/test-cards/)

## Example .env File

Create a file named `.env` in the `client` folder with this content:

```
VITE_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxx
```

Replace `rzp_test_xxxxxxxxxxxxx` with your actual Key ID from Razorpay dashboard.

