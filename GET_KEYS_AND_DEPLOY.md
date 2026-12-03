# 🚀 Complete Guide: Get API Keys & Deploy Production

## ✅ STEP 1: UNDERSTAND WHAT YOU NEED

### Three Required Keys (All FREE ✅):
1. **GEMINI_API_KEY** - For AI story writing & metadata generation
2. **HF_TOKEN** - For video motion/animation (4-6 clips/day free)
3. **CF_ACCOUNT + CF_TOKEN** - For AI image generation (20 images/day free)

### Why Each Key?
| Key | Purpose | Free Limit | Cost |
|-----|---------|-----------|------|
| **Gemini** | Story scripts, dialogue, titles | 15 req/min | FREE |
| **HuggingFace** | Real character motion/video | 4-6/day | FREE |
| **Cloudflare** | AI generated images | 20/day | FREE |

---

## 📝 STEP 2: COLLECT YOUR API KEYS

### **A. GET GEMINI API KEY** (5 minutes)

**Instructions:**
1. Open: https://aistudio.google.com/app/apikey
2. Sign in with your Google account
3. Click blue button: **"Create API Key"**
4. Click: **"Create API key in new Google Cloud project"**
5. Copy the long key (starts with `AIzaSy`)
6. Keep it safe ✅

**Example:**
```
GEMINI_API_KEY=AIzaSyDXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

---

### **B. GET HUGGING FACE TOKEN** (5 minutes)

**Instructions:**
1. Open: https://huggingface.co/settings/tokens
2. Sign in (create account if needed)
3. Click: **"New token"** (blue button)
4. Fill form:
   - **Name:** `AI Video Generator`
   - **Type:** `Read`
5. Click: **"Create token"**
6. Copy the token (starts with `hf_`)
7. Keep it safe ✅

**Example:**
```
HF_TOKEN=hf_abcdefghijklmnopqrstuvwxyzABCDEFGHIJKL
```

---

### **C. GET CLOUDFLARE ACCOUNT & TOKEN** (10 minutes)

**Instructions:**

**Part 1: Get Account ID**
1. Open: https://dash.cloudflare.com
2. Sign up with email (create account)
3. Verify email
4. Go to: **Account Home** (left sidebar)
5. Scroll down: Find **"Account ID"**
6. Copy it (looks like: `abc123def456...`)

**Part 2: Get API Token**
1. Go to: https://dash.cloudflare.com/profile/api-tokens
2. Click: **"Create Token"** → **"Get started"**
3. Use template: **"Edit Cloudflare Workers"** → **"Use template"**
4. Leave default settings
5. Click: **"Continue to summary"** → **"Create Token"**
6. Copy the token (starts with `v1.0...`)
7. Keep it safe ✅

**Examples:**
```
CF_ACCOUNT=abc123def456ghi789jkl000
CF_TOKEN=v1.0_exampleTokenHere_abc123def456
```

---

## 📋 STEP 3: PREPARE YOUR CREDENTIALS

**Create a text file and collect:**

```
GEMINI_API_KEY = [YOUR KEY HERE]
HF_TOKEN = [YOUR TOKEN HERE]
CF_ACCOUNT = [YOUR ACCOUNT ID HERE]
CF_TOKEN = [YOUR TOKEN HERE]
CHANNEL_NAME = HarshuVlog (or your channel name)
```

**Once you have all 4 items, send them to me in format above ✅**

---

## ⚙️ STEP 4: I WILL UPDATE EVERYTHING

Once you provide the 4 credentials, I will:

### **A. Update Local .env file**
```bash
# I will add to: /Users/apple/Desktop/video/.env
GEMINI_API_KEY=your_key_here
HF_TOKEN=your_token_here
CF_ACCOUNT=your_account_id
CF_TOKEN=your_token_here
PORT=3000
```

### **B. Test locally**
- Start server: `npm start`
- Test: Create video with one-click button
- Verify: Script generates → Images generate → Video renders
- Check: All 3 keys working properly

### **C. Create Vercel deployment config**
- Update `vercel.json` with environment variables
- Create `.env.production` for Vercel

### **D. Deploy to Vercel**
- Push code to GitHub with env vars
- Connect GitHub repo to Vercel
- Vercel auto-deploys
- Get live URL

---

## 🎯 STEP 5: FINAL VERIFICATION

After deployment, I will verify:

✅ Home page loads at live URL
✅ Click one-click button works
✅ Setup form pre-fills
✅ Create video button works
✅ Script generation works (Gemini key ✓)
✅ Image generation works (Cloudflare key ✓)
✅ Motion generation works (HuggingFace key ✓)
✅ Video downloads/uploads work
✅ All 3 parts generate sequentially
✅ Chatbot creates videos on command
✅ Delete project button works

---

## 🔐 SECURITY CHECKLIST

After I update .env:

✅ .env file NOT committed to GitHub
✅ .env.example has placeholders only
✅ Keys stored in Vercel secure env vars
✅ No secrets in code
✅ All sensitive data encrypted

---

## 📊 TIMELINE

| Step | Time | Who |
|------|------|-----|
| 1. Get Gemini API Key | 5 min | **YOU** |
| 2. Get HuggingFace Token | 5 min | **YOU** |
| 3. Get Cloudflare credentials | 10 min | **YOU** |
| 4. Send me all 4 credentials | 1 min | **YOU** |
| 5. I update .env | 2 min | **ME** |
| 6. I test locally | 5 min | **ME** |
| 7. I deploy to Vercel | 2 min | **ME** |
| 8. I verify live URL | 5 min | **ME** |
| **TOTAL** | **~35 minutes** | ✅ |

---

## 🚀 AFTER DEPLOYMENT - YOU CAN:

1. **Share live URL** with anyone
2. **Create videos** with one-click buttons
3. **Use chatbot** to create videos by typing in Hindi/English
4. **Download all videos** to computer
5. **Upload to YouTube** directly from app
6. **Generate multiple parts** automatically
7. **Use for free** (within API limits)

---

## ⚠️ IMPORTANT NOTES

### **Free Tier Limits** (Enough for testing):
- **Gemini:** 15 requests/minute (plenty for story creation)
- **HuggingFace:** 4-6 video clips/day (enough for 1-2 Shorts)
- **Cloudflare:** 20 images/day (enough for multi-part videos)

### **If you need more:**
- Upgrade to paid plans (optional, not required)
- Or ask me to implement queue system for batch generation

### **Keys are safe:**
- Never exposed in browser
- Never shown in logs
- Only used server-side
- Automatically rotate if needed

---

## 📞 NEXT STEP

**Please provide all 4 credentials in this format:**

```
GEMINI_API_KEY=AIzaSy...
HF_TOKEN=hf_...
CF_ACCOUNT=...
CF_TOKEN=v1.0...
```

**Then I will:**
1. ✅ Update .env locally
2. ✅ Test everything works
3. ✅ Deploy to Vercel
4. ✅ Give you live URL
5. ✅ Show you how to use it

**Are you ready to get the keys? Let me know when you have them! 🚀**
