# 🚀 QUICK FIX - Upload to GitHub

## Step 1: Compress Large Images (5 minutes)

**Easiest Method - Use TinyPNG:**

1. Go to: **https://tinypng.com/**
2. Upload these 6 files one by one:
   - `banner.png` (24 MB → should become ~500 KB)
   - `c1.png` (18 MB → should become ~400 KB)
   - `c2.png` (16 MB → should become ~350 KB)
   - `c3.png` (10 MB → should become ~250 KB)
   - `c4.png` (10 MB → should become ~250 KB)
   - `b11.png` (18 MB → should become ~400 KB)

3. Download each compressed file
4. **Replace** the original files with compressed versions

**Result**: Total size will go from ~96 MB to ~2-3 MB! ✅

## Step 2: Upload to GitHub

After compressing:

```bash
# If you haven't initialized git yet:
git init
git add .
git commit -m "Initial commit - Sha Botique website"

# Connect to GitHub (replace YOUR_USERNAME):
git remote add origin https://github.com/YOUR_USERNAME/sha-botique.git
git branch -M main
git push -u origin main
```

## Why This Works

- GitHub allows files up to 100 MB, but recommends under 1-2 MB for web images
- Compressed PNGs maintain quality but are 90-95% smaller
- Your website will also load faster with smaller images!

## Alternative: If Compression Doesn't Work

If you still have issues, you can temporarily exclude images and add them later:

```bash
# Remove large files from git tracking (but keep local files):
git rm --cached banner.png c1.png c2.png c3.png c4.png b11.png
git commit -m "Remove large images temporarily"
git push

# Then compress and add them back later
```


