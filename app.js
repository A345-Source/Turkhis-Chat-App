/* ========================================
   MesajlaşApp — Uygulama Mantığı
   Türkçe Tabanlı Mesajlaşma Uygulaması
   ======================================== */

// ===== Sabitler =====
const EMOJILER = [
    '😀','😂','😍','🥰','😎','🤩','😇','🤗',
    '😡','😢','😱','🤔','👍','👎','❤️','🔥',
    '✨','🎉','💬','👋','🙏','💪','🇹🇷','⭐',
    '☕','🫖','🥗','🍕','📱','💻','🎵','🌙',
    '🌹','🌸','🍀','🌈','⚽','🏠','📚','✅',
    '😊','😄','😁','🤣','😘','😋','😜','🤭',
    '🥺','😴','🙄','🫡','🤝','✌️','🫶','💯'
];

const DEMO_KISILER = [
    { ad: 'Elif Yılmaz', kullaniciAdi: 'elif_yilmaz' },
    { ad: 'Ahmet Kaya', kullaniciAdi: 'ahmet_kaya' },
    { ad: 'Zeynep Demir', kullaniciAdi: 'zeynep_demir' },
    { ad: 'Mehmet Öz', kullaniciAdi: 'mehmet_oz' },
    { ad: 'Ayşe Çelik', kullaniciAdi: 'ayse_celik' }
];

const OTOMATIK_YANITLAR = [
    'Merhaba! Nasılsın? 😊',
    'Tamam, anladım 👍',
    'Harika! Teşekkürler 🙏',
    'Biraz sonra yazarım ☕',
    'Ne güzel! 🎉',
    'Katılıyorum 💯',
    'Bu konuyu konuşalım 💬',
    'İyi günler! 🌸',
    'Çok ilginç! 🤔',
    'Haha, çok komik 😂',
    'Tabii ki, neden olmasın? 😎',
    'Günaydın! ☀️',
    'İyi akşamlar 🌙',
    'Tamamdır, söz! ✅',
    'Çok sevdim bunu ❤️'
];

// ===== Durum Yönetimi =====
let durum = {
    aktifKullanici: null,
    aktifSohbet: null,
    sohbetler: {}
};

// ===== DOM Elemanları =====
const DOM = {};

function domYukle() {
    // Ekranlar
    DOM.girisEkrani = document.getElementById('giris-ekrani');
    DOM.kayitEkrani = document.getElementById('kayit-ekrani');
    DOM.uygulamaEkrani = document.getElementById('uygulama-ekrani');

    // Giriş
    DOM.girisFormu = document.getElementById('giris-formu');
    DOM.girisKullanici = document.getElementById('giris-kullanici');
    DOM.girisSifre = document.getElementById('giris-sifre');
    DOM.girisHata = document.getElementById('giris-hata');

    // Kayıt
    DOM.kayitFormu = document.getElementById('kayit-formu');
    DOM.kayitAd = document.getElementById('kayit-ad');
    DOM.kayitKullanici = document.getElementById('kayit-kullanici');
    DOM.kayitSifre = document.getElementById('kayit-sifre');
    DOM.kayitHata = document.getElementById('kayit-hata');
    DOM.kayitBasarili = document.getElementById('kayit-basarili');

    // Geçişler
    DOM.kayitGoster = document.getElementById('kayit-goster');
    DOM.girisGoster = document.getElementById('giris-goster');

    // Uygulama
    DOM.kullaniciAvatar = document.getElementById('kullanici-avatar');
    DOM.kullaniciAdiGoster = document.getElementById('kullanici-adi-goster');
    DOM.sohbetListesi = document.getElementById('sohbet-listesi');
    DOM.aramaInput = document.getElementById('arama-input');
    DOM.cikisBtn = document.getElementById('cikis-btn');

    // Sohbet
    DOM.bosDurum = document.getElementById('bos-durum');
    DOM.aktifSohbet = document.getElementById('aktif-sohbet');
    DOM.sohbetAvatar = document.getElementById('sohbet-avatar');
    DOM.sohbetKisiAdi = document.getElementById('sohbet-kisi-adi');
    DOM.sohbetKisiDurum = document.getElementById('sohbet-kisi-durum');
    DOM.mesajAlani = document.getElementById('mesaj-alani');
    DOM.mesajInput = document.getElementById('mesaj-input');
    DOM.gonderBtn = document.getElementById('gonder-btn');
    DOM.geriBtn = document.getElementById('geri-btn');
    DOM.sohbetSilBtn = document.getElementById('sohbet-sil-btn');

    // Emoji
    DOM.emojiBtn = document.getElementById('emoji-btn');
    DOM.emojiPanel = document.getElementById('emoji-panel');

    // Modal
    DOM.yeniSohbetBtn = document.getElementById('yeni-sohbet-btn');
    DOM.yeniSohbetModal = document.getElementById('yeni-sohbet-modal');
    DOM.modalKapat = document.getElementById('modal-kapat');
    DOM.yeniKisiAdi = document.getElementById('yeni-kisi-adi');
    DOM.sohbetBaslatBtn = document.getElementById('sohbet-baslat-btn');

    // Sol Panel
    DOM.solPanel = document.getElementById('sol-panel');
}

// ===== LocalStorage Yardımcıları =====
function veriKaydet(anahtar, veri) {
    localStorage.setItem('mesajlasApp_' + anahtar, JSON.stringify(veri));
}

function veriOku(anahtar) {
    const veri = localStorage.getItem('mesajlasApp_' + anahtar);
    return veri ? JSON.parse(veri) : null;
}

// ===== Kullanıcı İşlemleri =====
function kullanicilariGetir() {
    return veriOku('kullanicilar') || [];
}

function kullaniciKaydet(kullanici) {
    const kullanicilar = kullanicilariGetir();
    kullanicilar.push(kullanici);
    veriKaydet('kullanicilar', kullanicilar);
}

function kullaniciBul(kullaniciAdi) {
    const kullanicilar = kullanicilariGetir();
    return kullanicilar.find(k => k.kullaniciAdi === kullaniciAdi);
}

function kayitOl(ad, kullaniciAdi, sifre) {
    if (kullaniciBul(kullaniciAdi)) {
        return { basarili: false, mesaj: 'Bu kullanıcı adı zaten kullanılıyor!' };
    }

    if (kullaniciAdi.length < 3) {
        return { basarili: false, mesaj: 'Kullanıcı adı en az 3 karakter olmalı!' };
    }

    if (sifre.length < 4) {
        return { basarili: false, mesaj: 'Şifre en az 4 karakter olmalı!' };
    }

    const yeniKullanici = {
        ad: ad.trim(),
        kullaniciAdi: kullaniciAdi.trim().toLowerCase(),
        sifre: sifre,
        olusturulmaTarihi: new Date().toISOString()
    };

    kullaniciKaydet(yeniKullanici);
    return { basarili: true, mesaj: 'Kayıt başarılı! Giriş yapabilirsiniz.' };
}

function girisYap(kullaniciAdi, sifre) {
    const kullanici = kullaniciBul(kullaniciAdi.trim().toLowerCase());

    if (!kullanici) {
        return { basarili: false, mesaj: 'Kullanıcı bulunamadı!' };
    }

    if (kullanici.sifre !== sifre) {
        return { basarili: false, mesaj: 'Şifre yanlış!' };
    }

    return { basarili: true, kullanici: kullanici };
}

// ===== Ekran Geçişleri =====
function ekranGoster(ekranId) {
    document.querySelectorAll('.ekran').forEach(e => e.classList.remove('aktif'));
    document.getElementById(ekranId).classList.add('aktif');
}

// ===== İsim Baş Harfleri =====
function basHarfler(ad) {
    return ad.split(' ').map(k => k[0]).join('').toUpperCase().slice(0, 2);
}

// ===== Avatar Renkleri =====
const avatarRenkler = [
    'linear-gradient(135deg, #E30A17 0%, #FF6B6B 100%)',
    'linear-gradient(135deg, #6366F1 0%, #818CF8 100%)',
    'linear-gradient(135deg, #10B981 0%, #34D399 100%)',
    'linear-gradient(135deg, #F59E0B 0%, #FCD34D 100%)',
    'linear-gradient(135deg, #EC4899 0%, #F472B6 100%)',
    'linear-gradient(135deg, #8B5CF6 0%, #A78BFA 100%)',
    'linear-gradient(135deg, #14B8A6 0%, #5EEAD4 100%)',
    'linear-gradient(135deg, #F97316 0%, #FB923C 100%)'
];

function avatarRenk(isim) {
    let hash = 0;
    for (let i = 0; i < isim.length; i++) {
        hash = isim.charCodeAt(i) + ((hash << 5) - hash);
    }
    return avatarRenkler[Math.abs(hash) % avatarRenkler.length];
}

// ===== Zaman Formatı =====
function zamanFormat(tarih) {
    const simdi = new Date();
    const mesajTarih = new Date(tarih);
    const fark = simdi - mesajTarih;

    const dakika = Math.floor(fark / 60000);
    const saat = Math.floor(fark / 3600000);

    if (dakika < 1) return 'Şimdi';
    if (dakika < 60) return `${dakika}dk`;
    if (saat < 24) return `${saat}sa`;

    return mesajTarih.toLocaleDateString('tr-TR', {
        day: 'numeric',
        month: 'short'
    });
}

function saatFormat(tarih) {
    return new Date(tarih).toLocaleTimeString('tr-TR', {
        hour: '2-digit',
        minute: '2-digit'
    });
}

// ===== Mesaj İşlemleri =====
function sohbetleriGetir(kullaniciAdi) {
    return veriOku('sohbetler_' + kullaniciAdi) || {};
}

function sohbetleriKaydet(kullaniciAdi, sohbetler) {
    veriKaydet('sohbetler_' + kullaniciAdi, sohbetler);
}

function mesajGonder(aliciAdi, mesajMetni) {
    if (!mesajMetni.trim()) return;

    const sohbetAnahtar = aliciAdi.toLowerCase().replace(/\s+/g, '_');

    if (!durum.sohbetler[sohbetAnahtar]) {
        durum.sohbetler[sohbetAnahtar] = {
            kisiAdi: aliciAdi,
            mesajlar: [],
            olusturulmaTarihi: new Date().toISOString()
        };
    }

    const yeniMesaj = {
        gonderen: durum.aktifKullanici.kullaniciAdi,
        metin: mesajMetni.trim(),
        tarih: new Date().toISOString(),
        okundu: true
    };

    durum.sohbetler[sohbetAnahtar].mesajlar.push(yeniMesaj);
    sohbetleriKaydet(durum.aktifKullanici.kullaniciAdi, durum.sohbetler);

    mesajlariGoster(sohbetAnahtar);
    sohbetListesiniGuncelle();

    // Otomatik yanıt (1-3 saniye sonra)
    const gecikme = 1000 + Math.random() * 2000;
    setTimeout(() => {
        otomatikYanit(sohbetAnahtar, aliciAdi);
    }, gecikme);
}

function otomatikYanit(sohbetAnahtar, kisiAdi) {
    // "Yazıyor..." göstergesi
    yaziyorGoster(kisiAdi);

    setTimeout(() => {
        const yanitMetni = OTOMATIK_YANITLAR[Math.floor(Math.random() * OTOMATIK_YANITLAR.length)];

        const yanit = {
            gonderen: sohbetAnahtar,
            metin: yanitMetni,
            tarih: new Date().toISOString(),
            okundu: durum.aktifSohbet === sohbetAnahtar
        };

        durum.sohbetler[sohbetAnahtar].mesajlar.push(yanit);
        sohbetleriKaydet(durum.aktifKullanici.kullaniciAdi, durum.sohbetler);

        yaziyorGizle();

        if (durum.aktifSohbet === sohbetAnahtar) {
            mesajlariGoster(sohbetAnahtar);
        } else {
            toastGoster(`${kisiAdi}: ${yanitMetni}`, 'basarili');
        }

        sohbetListesiniGuncelle();
    }, 800 + Math.random() * 1200);
}

function yaziyorGoster(kisiAdi) {
    if (!DOM.mesajAlani) return;
    const mevcutGosterge = DOM.mesajAlani.querySelector('.yaziyor-gosterge');
    if (mevcutGosterge) mevcutGosterge.remove();

    const gosterge = document.createElement('div');
    gosterge.className = 'yaziyor-gosterge';
    gosterge.innerHTML = `
        <span>${kisiAdi} yazıyor</span>
        <div class="yaziyor-dot"></div>
        <div class="yaziyor-dot"></div>
        <div class="yaziyor-dot"></div>
    `;
    DOM.mesajAlani.appendChild(gosterge);
    DOM.mesajAlani.scrollTop = DOM.mesajAlani.scrollHeight;
}

function yaziyorGizle() {
    if (!DOM.mesajAlani) return;
    const gosterge = DOM.mesajAlani.querySelector('.yaziyor-gosterge');
    if (gosterge) gosterge.remove();
}

// ===== UI Güncelleme =====
function sohbetListesiniGuncelle(filtre = '') {
    DOM.sohbetListesi.innerHTML = '';

    const sohbetler = Object.entries(durum.sohbetler);

    if (sohbetler.length === 0) {
        DOM.sohbetListesi.innerHTML = `
            <div class="sohbet-bos">
                <p>Henüz sohbet yok.<br>Yeni bir sohbet başlatmak için <strong>+</strong> butonuna tıklayın.</p>
            </div>
        `;
        return;
    }

    // Son mesaja göre sırala
    const sirali = sohbetler.sort((a, b) => {
        const aSon = a[1].mesajlar.length > 0 ? new Date(a[1].mesajlar[a[1].mesajlar.length - 1].tarih) : new Date(a[1].olusturulmaTarihi);
        const bSon = b[1].mesajlar.length > 0 ? new Date(b[1].mesajlar[b[1].mesajlar.length - 1].tarih) : new Date(b[1].olusturulmaTarihi);
        return bSon - aSon;
    });

    sirali.forEach(([anahtar, sohbet]) => {
        const kisiAdi = sohbet.kisiAdi;

        // Filtre kontrolü
        if (filtre && !kisiAdi.toLowerCase().includes(filtre.toLowerCase())) return;

        const sonMesaj = sohbet.mesajlar.length > 0 ? sohbet.mesajlar[sohbet.mesajlar.length - 1] : null;
        const okunmamis = sohbet.mesajlar.filter(m => !m.okundu && m.gonderen !== durum.aktifKullanici.kullaniciAdi).length;

        const item = document.createElement('div');
        item.className = `sohbet-item${durum.aktifSohbet === anahtar ? ' secili' : ''}`;
        item.setAttribute('data-sohbet', anahtar);

        let sonMesajMetni = 'Henüz mesaj yok';
        let sonMesajZaman = '';

        if (sonMesaj) {
            const kimden = sonMesaj.gonderen === durum.aktifKullanici.kullaniciAdi ? 'Sen: ' : '';
            sonMesajMetni = kimden + sonMesaj.metin;
            sonMesajZaman = zamanFormat(sonMesaj.tarih);
        }

        item.innerHTML = `
            <div class="avatar" style="background: ${avatarRenk(kisiAdi)}">${basHarfler(kisiAdi)}</div>
            <div class="sohbet-detay">
                <div class="sohbet-ust">
                    <span class="sohbet-isim">${kisiAdi}</span>
                    <span class="sohbet-zaman">${sonMesajZaman}</span>
                </div>
                <div class="sohbet-son-mesaj">${sonMesajMetni}</div>
            </div>
            ${okunmamis > 0 ? `<div class="okunmamis-badge">${okunmamis}</div>` : ''}
        `;

        item.addEventListener('click', () => sohbetAc(anahtar));
        DOM.sohbetListesi.appendChild(item);
    });
}

function sohbetAc(sohbetAnahtar) {
    durum.aktifSohbet = sohbetAnahtar;
    const sohbet = durum.sohbetler[sohbetAnahtar];

    if (!sohbet) return;

    // Okunmamış mesajları okundu işaretle
    sohbet.mesajlar.forEach(m => {
        if (m.gonderen !== durum.aktifKullanici.kullaniciAdi) {
            m.okundu = true;
        }
    });
    sohbetleriKaydet(durum.aktifKullanici.kullaniciAdi, durum.sohbetler);

    // Header güncelle
    DOM.sohbetKisiAdi.textContent = sohbet.kisiAdi;
    DOM.sohbetAvatar.textContent = basHarfler(sohbet.kisiAdi);
    DOM.sohbetAvatar.style.background = avatarRenk(sohbet.kisiAdi);

    // Mesajları göster
    mesajlariGoster(sohbetAnahtar);

    // UI göster
    DOM.bosDurum.classList.add('gizli');
    DOM.aktifSohbet.classList.remove('gizli');

    // Mobil için sol paneli gizle
    if (window.innerWidth <= 768) {
        DOM.solPanel.classList.add('gizli-mobil');
    }

    sohbetListesiniGuncelle();
    DOM.mesajInput.focus();
}

function mesajlariGoster(sohbetAnahtar) {
    const sohbet = durum.sohbetler[sohbetAnahtar];
    if (!sohbet) return;

    DOM.mesajAlani.innerHTML = '';

    let sonTarih = '';

    sohbet.mesajlar.forEach((mesaj, index) => {
        const mesajTarih = new Date(mesaj.tarih).toLocaleDateString('tr-TR', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });

        // Tarih ayırıcı
        if (mesajTarih !== sonTarih) {
            sonTarih = mesajTarih;
            const ayirici = document.createElement('div');
            ayirici.className = 'mesaj-tarih-ayirici';
            ayirici.innerHTML = `<span>${mesajTarih}</span>`;
            DOM.mesajAlani.appendChild(ayirici);
        }

        const benimMi = mesaj.gonderen === durum.aktifKullanici.kullaniciAdi;
        const balon = document.createElement('div');
        balon.className = `mesaj-balon ${benimMi ? 'mesaj-giden' : 'mesaj-gelen'}`;
        balon.style.animationDelay = `${index * 0.03}s`;

        balon.innerHTML = `
            <div class="mesaj-metin">${mesaj.metin}</div>
            <div class="mesaj-zaman">${saatFormat(mesaj.tarih)}</div>
        `;

        DOM.mesajAlani.appendChild(balon);
    });

    // En alta scroll
    requestAnimationFrame(() => {
        DOM.mesajAlani.scrollTop = DOM.mesajAlani.scrollHeight;
    });
}

// ===== Demo Verileri =====
function demoVerileriOlustur() {
    const mevcutSohbetler = sohbetleriGetir(durum.aktifKullanici.kullaniciAdi);

    if (Object.keys(mevcutSohbetler).length > 0) {
        durum.sohbetler = mevcutSohbetler;
        return;
    }

    // İlk kullanım — demo sohbetler oluştur
    const simdi = new Date();

    const demoMesajlar = {
        'elif_yilmaz': {
            kisiAdi: 'Elif Yılmaz',
            mesajlar: [
                { gonderen: 'elif_yilmaz', metin: 'Merhaba! Uygulama çok güzel olmuş 😍', tarih: new Date(simdi - 3600000).toISOString(), okundu: true },
                { gonderen: durum.aktifKullanici.kullaniciAdi, metin: 'Teşekkür ederim Elif! 🙏', tarih: new Date(simdi - 3000000).toISOString(), okundu: true },
                { gonderen: 'elif_yilmaz', metin: 'Türkçe karakter desteği harika: çğıöşü ✨', tarih: new Date(simdi - 2400000).toISOString(), okundu: true },
                { gonderen: durum.aktifKullanici.kullaniciAdi, metin: 'Evet, tam Türkçe desteği var 🇹🇷', tarih: new Date(simdi - 1800000).toISOString(), okundu: true }
            ],
            olusturulmaTarihi: new Date(simdi - 7200000).toISOString()
        },
        'ahmet_kaya': {
            kisiAdi: 'Ahmet Kaya',
            mesajlar: [
                { gonderen: 'ahmet_kaya', metin: 'Selam! Yarın buluşuyor muyuz?', tarih: new Date(simdi - 7200000).toISOString(), okundu: true },
                { gonderen: durum.aktifKullanici.kullaniciAdi, metin: 'Tabii, saat kaçta?', tarih: new Date(simdi - 6600000).toISOString(), okundu: true },
                { gonderen: 'ahmet_kaya', metin: 'Saat 15:00\'te olur mu? ☕', tarih: new Date(simdi - 6000000).toISOString(), okundu: false }
            ],
            olusturulmaTarihi: new Date(simdi - 86400000).toISOString()
        },
        'zeynep_demir': {
            kisiAdi: 'Zeynep Demir',
            mesajlar: [
                { gonderen: 'zeynep_demir', metin: 'Proje ödevini bitirdin mi?', tarih: new Date(simdi - 10800000).toISOString(), okundu: false },
                { gonderen: 'zeynep_demir', metin: 'Yarın son gün 📚', tarih: new Date(simdi - 10200000).toISOString(), okundu: false }
            ],
            olusturulmaTarihi: new Date(simdi - 172800000).toISOString()
        }
    };

    durum.sohbetler = demoMesajlar;
    sohbetleriKaydet(durum.aktifKullanici.kullaniciAdi, durum.sohbetler);
}

// ===== Emoji Paneli =====
function emojiPaneliOlustur() {
    const grid = DOM.emojiPanel.querySelector('.emoji-grid');
    grid.innerHTML = '';

    EMOJILER.forEach(emoji => {
        const item = document.createElement('span');
        item.className = 'emoji-item';
        item.textContent = emoji;
        item.addEventListener('click', () => {
            DOM.mesajInput.value += emoji;
            DOM.mesajInput.focus();
            DOM.emojiPanel.classList.add('gizli');
        });
        grid.appendChild(item);
    });
}

// ===== Toast Bildirimi =====
function toastGoster(mesaj, tip = 'basarili') {
    // Önceki toast'ı kaldır
    const mevcutToast = document.querySelector('.toast');
    if (mevcutToast) mevcutToast.remove();

    const toast = document.createElement('div');
    toast.className = `toast ${tip}`;
    toast.textContent = mesaj;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'toastCik 0.3s ease forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ===== Uygulama Başlat =====
function uygulamaBaslat(kullanici) {
    durum.aktifKullanici = kullanici;
    veriKaydet('aktifOturum', kullanici.kullaniciAdi);

    // Kullanıcı bilgilerini göster
    DOM.kullaniciAdiGoster.textContent = kullanici.ad;
    DOM.kullaniciAvatar.textContent = basHarfler(kullanici.ad);
    DOM.kullaniciAvatar.style.background = avatarRenk(kullanici.ad);

    // Sohbetleri yükle
    demoVerileriOlustur();
    sohbetListesiniGuncelle();
    emojiPaneliOlustur();

    ekranGoster('uygulama-ekrani');
    toastGoster(`Hoş geldin, ${kullanici.ad}! 👋`, 'basarili');
}

function cikisYap() {
    durum.aktifKullanici = null;
    durum.aktifSohbet = null;
    durum.sohbetler = {};
    localStorage.removeItem('mesajlasApp_aktifOturum');

    DOM.bosDurum.classList.remove('gizli');
    DOM.aktifSohbet.classList.add('gizli');

    ekranGoster('giris-ekrani');
}

// ===== Event Listener'lar =====
function olaylariDinle() {
    // Giriş
    DOM.girisFormu.addEventListener('submit', (e) => {
        e.preventDefault();
        DOM.girisHata.textContent = '';

        const sonuc = girisYap(DOM.girisKullanici.value, DOM.girisSifre.value);

        if (sonuc.basarili) {
            uygulamaBaslat(sonuc.kullanici);
            DOM.girisFormu.reset();
        } else {
            DOM.girisHata.textContent = sonuc.mesaj;
        }
    });

    // Kayıt
    DOM.kayitFormu.addEventListener('submit', (e) => {
        e.preventDefault();
        DOM.kayitHata.textContent = '';
        DOM.kayitBasarili.textContent = '';

        const sonuc = kayitOl(
            DOM.kayitAd.value,
            DOM.kayitKullanici.value,
            DOM.kayitSifre.value
        );

        if (sonuc.basarili) {
            DOM.kayitBasarili.textContent = sonuc.mesaj;
            DOM.kayitFormu.reset();
            setTimeout(() => {
                ekranGoster('giris-ekrani');
                DOM.kayitBasarili.textContent = '';
            }, 1500);
        } else {
            DOM.kayitHata.textContent = sonuc.mesaj;
        }
    });

    // Ekran geçişleri
    DOM.kayitGoster.addEventListener('click', (e) => {
        e.preventDefault();
        ekranGoster('kayit-ekrani');
    });

    DOM.girisGoster.addEventListener('click', (e) => {
        e.preventDefault();
        ekranGoster('giris-ekrani');
    });

    // Çıkış
    DOM.cikisBtn.addEventListener('click', cikisYap);

    // Mesaj gönderme
    DOM.gonderBtn.addEventListener('click', () => {
        if (durum.aktifSohbet && DOM.mesajInput.value.trim()) {
            mesajGonder(durum.sohbetler[durum.aktifSohbet].kisiAdi, DOM.mesajInput.value);
            DOM.mesajInput.value = '';
            DOM.mesajInput.focus();
        }
    });

    DOM.mesajInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            DOM.gonderBtn.click();
        }
    });

    // Arama
    DOM.aramaInput.addEventListener('input', () => {
        sohbetListesiniGuncelle(DOM.aramaInput.value);
    });

    // Emoji
    DOM.emojiBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        DOM.emojiPanel.classList.toggle('gizli');
    });

    document.addEventListener('click', (e) => {
        if (!DOM.emojiPanel.contains(e.target) && e.target !== DOM.emojiBtn) {
            DOM.emojiPanel.classList.add('gizli');
        }
    });

    // Geri butonu (mobil)
    DOM.geriBtn.addEventListener('click', () => {
        durum.aktifSohbet = null;
        DOM.aktifSohbet.classList.add('gizli');
        DOM.bosDurum.classList.remove('gizli');
        DOM.solPanel.classList.remove('gizli-mobil');
        sohbetListesiniGuncelle();
    });

    // Sohbet Sil
    DOM.sohbetSilBtn.addEventListener('click', () => {
        if (durum.aktifSohbet && confirm('Bu sohbeti silmek istediğinize emin misiniz?')) {
            delete durum.sohbetler[durum.aktifSohbet];
            sohbetleriKaydet(durum.aktifKullanici.kullaniciAdi, durum.sohbetler);
            durum.aktifSohbet = null;
            DOM.aktifSohbet.classList.add('gizli');
            DOM.bosDurum.classList.remove('gizli');
            DOM.solPanel.classList.remove('gizli-mobil');
            sohbetListesiniGuncelle();
            toastGoster('Sohbet silindi', 'hata');
        }
    });

    // Yeni Sohbet Modal
    DOM.yeniSohbetBtn.addEventListener('click', () => {
        DOM.yeniSohbetModal.classList.remove('gizli');
        DOM.yeniKisiAdi.focus();
    });

    DOM.modalKapat.addEventListener('click', () => {
        DOM.yeniSohbetModal.classList.add('gizli');
    });

    DOM.yeniSohbetModal.querySelector('.modal-overlay').addEventListener('click', () => {
        DOM.yeniSohbetModal.classList.add('gizli');
    });

    DOM.sohbetBaslatBtn.addEventListener('click', () => {
        const kisiAdi = DOM.yeniKisiAdi.value.trim();

        if (!kisiAdi) {
            toastGoster('Lütfen bir kişi adı girin!', 'hata');
            return;
        }

        const sohbetAnahtar = kisiAdi.toLowerCase().replace(/\s+/g, '_');

        if (durum.sohbetler[sohbetAnahtar]) {
            sohbetAc(sohbetAnahtar);
        } else {
            durum.sohbetler[sohbetAnahtar] = {
                kisiAdi: kisiAdi,
                mesajlar: [],
                olusturulmaTarihi: new Date().toISOString()
            };
            sohbetleriKaydet(durum.aktifKullanici.kullaniciAdi, durum.sohbetler);
            sohbetListesiniGuncelle();
            sohbetAc(sohbetAnahtar);
        }

        DOM.yeniKisiAdi.value = '';
        DOM.yeniSohbetModal.classList.add('gizli');
    });

    DOM.yeniKisiAdi.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            DOM.sohbetBaslatBtn.click();
        }
    });
}

// ===== Uygulama Başlatma =====
document.addEventListener('DOMContentLoaded', () => {
    domYukle();
    olaylariDinle();

    // Otomatik oturum kontrolü
    const aktifOturum = veriOku('aktifOturum');
    if (aktifOturum) {
        const kullanici = kullaniciBul(aktifOturum);
        if (kullanici) {
            uygulamaBaslat(kullanici);
            return;
        }
    }

    // Giriş ekranını göster
    ekranGoster('giris-ekrani');
});
