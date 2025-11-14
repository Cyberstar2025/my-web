# Portfolio Website - Rovi Faliyono

Portfolio website modern dan responsif yang dibangun dengan HTML, CSS, dan JavaScript.

## 📋 Deskripsi

Website portfolio pribadi yang menampilkan keahlian, proyek, dan informasi kontak. Desain modern dengan animasi smooth dan fully responsive di semua perangkat.

## ✨ Fitur

- **Design Modern**: Interface yang bersih dan profesional dengan color scheme navy dan accent biru
- **Fully Responsive**: Optimal di desktop, tablet, dan mobile (hingga 320px)
- **Smooth Animations**: Animasi fade-in dan slide-up untuk pengalaman pengguna yang menarik
- **Sticky Navigation**: Header yang tetap terlihat saat scroll
- **Interactive Elements**: Hover effects pada card dan button
- **Contact Form**: Form kontak yang responsif dan user-friendly

## 🚀 Teknologi

- HTML5
- CSS3 (dengan custom properties & animations)
- JavaScript
- Font: Poppins (Regular, Medium, Bold)

## 📁 Struktur Folder

```
portfolio/
│
├── index.html    
├── about.html    
├── README.md     
│
├── css/
│   └── styles.css
│
├── js/
│   └── app.js    
│
├── assets/
│   ├── images/
│   │   ├── logo.png    
│   │   ├── web-dev.jpg 
│   │   └── project1.jpg
│   │   └── profile.jpg
│   │
│   └── fonts/
│       ├── Poppins-Regular.ttf
│       ├── Poppins-Medium.ttf
│       └── Poppins-Bold.ttf
```

## 🎨 Color Palette

```css
--navy: #0a1f44;          
--white: #ffffff;          
--accent: #00a8e8;         
--light-gray: #f4f6f8;     
```

## 📱 Responsive Breakpoints

- **Desktop**: > 768px
- **Tablet**: ≤ 768px
- **Mobile**: ≤ 480px
- **Small Mobile**: ≤ 320px

## 🛠️ Instalasi

1. Clone repository ini:
```bash
git clone [url-repository]
```

2. Masuk ke folder project:
```bash
cd portfolio
```

3. Buka `index.html` di browser atau gunakan live server

## 📝 Cara Penggunaan

### Mengedit Konten

1. **Informasi Pribadi**: Edit di `index.html` pada section hero
2. **Keahlian**: Ubah skill-card di section `#skills`
3. **Proyek**: Tambah/edit project-card di section `#projects`
4. **Kontak**: Form sudah tersedia di section `#contact`

### Menambah Halaman Baru

1. Buat file HTML baru (misal: `services.html`)
2. Link CSS dan JS yang sama
3. Tambahkan link di navigation menu

### Kustomisasi Styling

Edit `css/styles.css` untuk mengubah:
- Color scheme (di `:root` variables)
- Typography (font-size, font-family)
- Spacing (padding, margin)
- Animations (di `@keyframes`)

## 🔧 Kustomisasi

### Mengganti Warna

```css
:root {
  --navy: #yourcolor;
  --accent: #yourcolor;
  --light-gray: #yourcolor;
}
```

### Menambah Section Baru

```html
<section id="new-section" class="fade-in">
  <div class="container">
    <h2>Judul Section</h2>
  </div>
</section>
```

### Menambah Animasi

```css
@keyframes yourAnimation {
  from { /* starting state */ }
  to { /* ending state */ }
}

.your-element {
  animation: yourAnimation 1s ease;
}
```

## 📦 Asset Requirements

Pastikan menyiapkan file-file berikut:

- Logo: `assets/images/logo.png` (ukuran: 60x60px)
- Hero Background: `assets/images/web-dev.jpg` (min: 1920x1080px)
- Project Images: `assets/images/project*.jpg`
- Fonts: Poppins (Regular, Medium, Bold) dalam format TTF

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## ⚡ Performance Tips

- Compress gambar untuk loading lebih cepat
- Minify CSS dan JS untuk production
- Gunakan lazy loading untuk gambar
- Optimize font loading

## 📄 License

Copyright © 2025 Rovi Faliyono. All rights reserved.

## 👨‍💻 Author

**Rovi Faliyono**
- Portfolio: [\[Link Portfolio\]](https://github.com/Cyberstar2025/my-web.git)
- Email: cyberstar2023@gmail.com
- GitHub: Cyberstar2025

## 📞 Support

Jika ada pertanyaan atau issue, silakan buka issue di repository atau hubungi via email.

---

Made with  by Rovi Faliyono