# GitHub Upload Guide - Fixing "Too Large" Error

## Problem
Your repository has large image files that exceed GitHub's limits:
- `banner.png` - 24.01 MB
- `c1.png` - 18.39 MB  
- `b11.png` - 17.93 MB
- `c2.png` - 16.01 MB
- `c3.png` - 10.61 MB
- `c4.png` - 10.13 MB

**GitHub file size limit: 100 MB per file**
**Recommended: Keep files under 1-2 MB for web use**

## Solution: Compress Images

### Option 1: Online Image Compression (Easiest)

1. **Use TinyPNG** (Recommended):
   - Go to https://tinypng.com/
   - Upload your large PNG files:
     - `banner.png`
     - `c1.png`, `c2.png`, `c3.png`, `c4.png`
     - `b11.png`
   - Download compressed versions
   - Replace original files with compressed ones

2. **Use Squoosh** (Google's tool):
   - Go to https://squoosh.app/
   - Upload and compress images
   - Adjust quality slider (aim for 70-80% quality)
   - Download and replace

### Option 2: Using Command Line (if you have ImageMagick)

```powershell
# Install ImageMagick first, then:
magick banner.png -quality 85 -resize 1920x banner_compressed.png
magick c1.png -quality 85 c1_compressed.png
magick c2.png -quality 85 c2_compressed.png
magick c3.png -quality 85 c3_compressed.png
magick c4.png -quality 85 c4_compressed.png
magick b11.png -quality 85 b11_compressed.png
```

### Option 3: Using Python (if installed)

```python
from PIL import Image
import os

files = ['banner.png', 'c1.png', 'c2.png', 'c3.png', 'c4.png', 'b11.png']

for file in files:
    if os.path.exists(file):
        img = Image.open(file)
        # Resize if too large (max width 1920px)
        if img.width > 1920:
            ratio = 1920 / img.width
            new_height = int(img.height * ratio)
            img = img.resize((1920, new_height), Image.Resampling.LANCZOS)
        
        # Save with compression
        img.save(file, 'PNG', optimize=True, quality=85)
        print(f"Compressed {file}")
```

## Steps to Upload to GitHub

1. **Compress all large images** using one of the methods above

2. **Verify file sizes**:
   ```powershell
   Get-ChildItem banner.png, c1.png, c2.png, c3.png, c4.png, b11.png | Select-Object Name, @{Name="Size(MB)";Expression={[math]::Round($_.Length/1MB, 2)}}
   ```

3. **Initialize Git** (if not done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Sha Botique e-commerce website"
   ```

4. **Create GitHub Repository**:
   - Go to GitHub.com
   - Click "New Repository"
   - Name it (e.g., "sha-botique")
   - Don't initialize with README

5. **Push to GitHub**:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/sha-botique.git
   git branch -M main
   git push -u origin main
   ```

## Alternative: Use Git LFS (Large File Storage)

If you must keep large files:

1. **Install Git LFS**:
   ```bash
   git lfs install
   ```

2. **Track large files**:
   ```bash
   git lfs track "*.png"
   git lfs track "*.jpg"
   git lfs track "*.jpeg"
   ```

3. **Add .gitattributes**:
   ```bash
   git add .gitattributes
   git commit -m "Add Git LFS tracking"
   ```

**Note**: Git LFS has free tier limits (1 GB storage, 1 GB bandwidth/month)

## Recommended Image Sizes for Web

- **Banner images**: Max 1920px width, compressed to 200-500 KB
- **Product images**: Max 800-1200px width, compressed to 100-300 KB
- **Icons**: Max 200px, compressed to 10-50 KB

## Quick Fix Script

Save this as `compress_images.ps1`:

```powershell
# Install ImageMagick first: choco install imagemagick
$largeFiles = @('banner.png', 'c1.png', 'c2.png', 'c3.png', 'c4.png', 'b11.png')

foreach ($file in $largeFiles) {
    if (Test-Path $file) {
        $size = (Get-Item $file).Length / 1MB
        Write-Host "Compressing $file ($([math]::Round($size, 2)) MB)..."
        # Using ImageMagick
        magick $file -quality 80 -resize 1920x $file
        $newSize = (Get-Item $file).Length / 1MB
        Write-Host "Compressed to $([math]::Round($newSize, 2)) MB"
    }
}
```

## After Compression

Once images are compressed:
1. Delete the `.gitignore` entries for these files (they're now small enough)
2. Commit the compressed images
3. Push to GitHub


