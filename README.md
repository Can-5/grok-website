# Grok Multi-Agent Website

Statik landing page — GitHub Pages veya Cloudflare Pages ile yayınlanabilir.

## Dosya Yapısı

```
grok-website/
├── index.html
├── assets/
│   ├── css/style.css
│   └── js/script.js
└── README.md
```

## Yayınlama Seçenekleri

### 1. GitHub Pages (Önerilen)

1. Bu klasörü yeni bir GitHub reposuna yükleyin:

```bash
cd grok-website
git init
git add .
git commit -m "Initial website"
git branch -M main
git remote add origin https://github.com/KULLANICI_ADI/REPO_ADI.git
git push -u origin main
```

2. Repo ayarlarından **Settings → Pages** bölümüne gidin.
3. **Build and deployment → Source** kısmında **Deploy from a branch** seçin.
4. Branch olarak `main`, klasor olarak `/ (root)` seçip **Save** tıklayın.
1–2 dakika içinde siteniz `https://kullanici-adi.github.io/repo-adi/` adresinde yayında olacak.

### 2. Cloudflare Pages

1. [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create application** → **Pages**.
2. GitHub reposunu bağlayın veya doğrudan klasörü yükleyin (direct upload).
3. Build ayarları:
   - **Production branch**: `main`
   - **Build command**: (boş bırakın)
   - **Build output directory**: `.` (kök dizin)
4. **Save and Deploy** — site canlı olur.

## Özellikler

- ✅ Responsive (mobil uyumlu)
- ✅ Modern tasarım (koyu/açık tonlar, gradient)
- ✅ Yumuşak kaydırma (smooth scroll)
- ✅ Mobil menü (hamburger)
- ✅ SEO meta etiketleri
- ✅ GitHub / indirme butonları
- ✅ Türkçe içerik

## Lisans

MIT