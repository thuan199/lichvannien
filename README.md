# Lich Van Nien v1.5.3

Giu chuc nang lich va ghi chu tu v1.5.2. Anh nen duoc lay tu `wallpapers/manifest.json`.

## Them anh
Dat `1.jpg`, `2.jpg`, `3.png` ... vao thu muc `wallpapers` (jpg/jpeg/png/webp). Ten anh phai la so. Khong gioi han so luong.

**Chay local:** sau khi them/xoa anh, chay `python tools/generate_wallpapers.py`, sau do mo Live Server. Neu khong co Python, sua `wallpapers/manifest.json` theo mau `["1.jpg", "2.png"]`.

**GitHub:** vao Settings > Pages > Build and deployment > Source: **GitHub Actions**. Moi lan `git push origin main`, workflow `.github/workflows/pages.yml` tu quet anh, tao manifest va deploy. Khong can sua JavaScript.

Luu y: PWA/Safari co the cache anh cu. Nen giu ten anh khac neu muon thay anh ngay lap tuc, hoac dong/mo lai app sau khi deploy.

Ghi chu cu luu trong trinh duyet khong bi xoa khi cap nhat source. Tuy nhien Safari va ung dung Home Screen tren iPhone co the co vung luu tru rieng; hay Xuat/Nhap ghi chu de chuyen du lieu.


Patch v1.5.3.1: Fix loadWallpapers() scope and refresh service worker cache.
