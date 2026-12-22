# Pişti

Bilgisayara karşı oynanan pişti oyunu. Telefona uygulama olarak kurulur, bir kere açıldıktan sonra internetsiz de çalışır.

## Dosyalar

| Dosya | Ne işe yarar? |
|---|---|
| `index.html` | Oyunun kendisi |
| `manifest.json` | Telefona uygulamanın adını, ikonunu ve rengini söyler |
| `sw.js` | Oyunu telefona kaydeder, internetsiz çalışmasını sağlar |
| `ikonlar/` | Uygulama ikonları |

## GitHub Pages ile ücretsiz yayınlama

Telefona kurmak için oyunun internette bir adresi olmalı. GitHub bunu ücretsiz verir. Her şeyi tarayıcıdan yapabilirsin.

### 1. Hesap aç
1. <https://github.com> adresine gir, **Sign up** ile ücretsiz hesap aç.
2. E-postan görünmesin istersen: sağ üstteki profil resmi → **Settings** → **Emails** → **Keep my email addresses private** seçeneğini aç.

### 2. Depo (proje klasörü) oluştur
1. Sağ üstteki **+** işaretine, sonra **New repository** yazısına tıkla.
2. **Repository name** kutusuna `pisti` yaz.
3. **Public** seçili olsun. Ücretsiz hesapta yayınlamak için bu gerekli. Dosyaları herkes görebilir.
4. **Create repository** düğmesine bas.

### 3. Dosyaları yükle
1. Açılan sayfada **uploading an existing file** bağlantısına tıkla.
2. Finder'da `pisti` klasörünü aç. İçindekilerin hepsini seç: `index.html`, `manifest.json`, `sw.js`, `README.md` ve `ikonlar` klasörü.
3. Seçtiklerini tarayıcıdaki kutuya sürükle. `pisti` klasörünün kendisini değil, **içindekileri** sürükle.
4. Yükleme bitince **Commit changes** düğmesine bas.

### 4. Yayını aç
1. Deponun üst menüsünden **Settings** sayfasına gir.
2. Soldaki menüden **Pages** yazısına tıkla.
3. **Build and deployment** altındaki **Source** için **Deploy from a branch** seç.
4. **Branch** için `main`, yanındaki klasör için `/ (root)` seç.
5. **Save** düğmesine bas.

### 5. Adresini aç
10 dakika kadar bekle, sonra aynı **Pages** sayfasını yenile. Adresin orada yazar, şuna benzer:

```
https://KULLANICI-ADIN.github.io/pisti/
```

## Telefona kurma

**iPhone:** Adresi **Safari** ile aç → **Paylaş** düğmesi → **Ana Ekrana Ekle** → **Ekle**.

**Android:** Adresi **Chrome** ile aç → sağ üstteki üç nokta → **Ana ekrana ekle** ya da **Uygulamayı yükle**.

Kurduktan sonra oyunu internet varken bir kere aç. Artık internetsiz de çalışır.

## Oyunu değiştirince

Depo sayfasında **Add file** → **Upload files** ile yeni dosyayı yükle ve **Commit changes** düğmesine bas. Telefon, internete bağlıyken oyunu bir sonraki açışında yeni hâlini alır. Yayınlanması 10 dakikayı bulabilir.

## Bilmen gerekenler

- Yarım kalan oyun ve kazanma sayıları yalnızca o telefonda saklanır. Tarayıcı verilerini ya da uygulamayı silersen onlar da silinir.
- iPhone'da ana ekrandaki uygulamanın kaydı, Safari'deki oyunun kaydından ayrıdır.
