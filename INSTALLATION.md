# 🔧 Instalasi Node.js dan npm

Sebelum menjalankan aplikasi Management Mahasiswa, Anda perlu menginstall Node.js dan npm terlebih dahulu.

## Cara Install Node.js

### Linux (Ubuntu/Debian)

#### Metode 1: Menggunakan NodeSource Repository (Recommended)

```bash
# Install curl jika belum ada
sudo apt update
sudo apt install curl

# Download dan install Node.js 20.x (LTS)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Verifikasi instalasi
node --version
npm --version
```

#### Metode 2: Menggunakan NVM (Node Version Manager)

```bash
# Install NVM
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Reload shell configuration
source ~/.bashrc

# Install Node.js LTS
nvm install --lts

# Verifikasi
node --version
npm --version
```

### Windows

1. Kunjungi [https://nodejs.org](https://nodejs.org)
2. Download installer LTS (Long Term Support)
3. Jalankan installer dan ikuti petunjuk
4. Restart terminal/command prompt
5. Verifikasi dengan menjalankan:
   ```cmd
   node --version
   npm --version
   ```

### macOS

#### Menggunakan Homebrew

```bash
# Install Homebrew jika belum ada
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install Node.js
brew install node

# Verifikasi
node --version
npm --version
```

## Setelah Node.js Terinstall

### 1. Navigate ke project folder

```bash
cd /home/bay/belajarJs/manajeentMahasiswa
```

### 2. Install dependencies

```bash
npm install
```

### 3. Jalankan development server

```bash
npm run dev
```

### 4. Buka browser

Aplikasi akan berjalan di `http://localhost:3000`

## Troubleshooting

### Permission Error (Linux/macOS)

Jika mendapat error permission saat install global packages:

```bash
# Fix npm permissions
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'

# Add to PATH (tambahkan ke ~/.bashrc atau ~/.zshrc)
export PATH=~/.npm-global/bin:$PATH

# Reload
source ~/.bashrc  # atau source ~/.zshrc
```

### Port Already in Use

Jika port 3000 sudah digunakan:

```bash
# Linux/macOS: Kill process di port 3000
lsof -ti:3000 | xargs kill -9

# Windows
netstat -ano | findstr :3000
taskkill /PID [PID_NUMBER] /F
```

### Node Version Issues

Pastikan menggunakan Node.js versi 16 atau lebih baru:

```bash
node --version
# Output harus: v16.x.x atau lebih tinggi
```

## Alternatif: Menggunakan Docker

Jika tidak ingin install Node.js langsung, bisa menggunakan Docker:

```bash
# Pull Node.js image
docker pull node:20-alpine

# Jalankan container
docker run -it --rm -p 3000:3000 -v $(pwd):/app -w /app node:20-alpine sh

# Di dalam container:
npm install
npm run dev
```

---

**Selamat! Anda siap menjalankan aplikasi Management Mahasiswa! 🚀**
