


# 🚀 Next.js Veri Çekme Stratejileri: Performans Rehberi


### 1. Sequential (Sıralı) Fetch

**Mantık:** Bir veri isteği tamamlanmadan diğeri başlamaz. Kod akışı satır satır birbirini bekler.

* **Mutfak Benzetmesi:** Önce çorbayı pişirirsin, çorba kaseye konur; ancak o bittikten sonra ana yemeği ocağa koyarsın.
* **Ne Zaman Kullanılır?** Birinci veriden gelecek sonuç (örn: `userId`), ikinci veri isteği (örn: `userSettings`) için zorunlu bir parametre ise kullanılır.

### 2. Parallel (Paralel) Fetch

**Mantık:** Tüm veri istekleri aynı anda başlatılır. JavaScript'teki `Promise.all` yapısı ile yönetilir.

* **Mutfak Benzetmesi:** İki ocağı da aynı anda açarsın. Çorba bir tencerede, ana yemek diğerinde aynı anda pişmeye başlar.
* **Ne Zaman Kullanılır?** Veriler birbirinden bağımsızsa ve sayfa yüklendiğinde tüm verilerin hazır olması isteniyorsa en ideal yöntemdir.
* **Örnek:** Ürün detayı ve benzer ürünler listesi.

### 3. Preload Pattern (Ön Yükleme)

**Mantık:** Veri çekme işlemini, veriye asıl ihtiyaç duyacak olan alt bileşen (child component) render edilmeden önce üst seviyede tetiklemektir.

* **Mutfak Benzetmesi:** Garson mutfağa girerken "Ana yemek siparişi geliyor, hazırlanın!" der. Sen resmi fişi almadan tavayı ısıtmaya başlarsın.
* **Ne Zaman Kullanılır?** Veriyi çekecek olan yer bir alt bileşendir ancak "waterfall" etkisinden kaçınıp veriyi en tepeden (Page seviyesinden) yola çıkarmak istediğinizde kullanılır.
* **Önemli:** Kodun daha modüler ve okunabilir kalmasını sağlar.

---

