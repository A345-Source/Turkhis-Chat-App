print("Giriş yapın veya kayıt olun")
def kayit_ol():
    kullanici_adi = input("Kullanıcı adınızı giriniz: ")
    sifre = input("Şifrenizi giriniz: ")
    
    with open("kullanicilar.txt", "a") as dosya:
        dosya.write(f"{kullanici_adi}:{sifre}\n")
    
    print("Kayıt başarılı! Giriş yapabilirsiniz.")
    
def giris_yap():
    kullanici_adi = input("Kullanıcı adınızı giriniz: ")
    sifre = input("Şifrenizi giriniz: ")
    
    with open("kullanicilar.txt", "r") as dosya:
        for satir in dosya:
            kayitli_kullanici, kayitli_sifre = satir.strip().split(":")
            if kullanici_adi == kayitli_kullanici and sifre == kayitli_sifre:
                print("Giriş başarılı! Mesajlaşma uygulamasına yönlendiriliyorsunuz...")
                return True
    
    print("Giriş başarısız! Kullanıcı adı veya şifre yanlış.")
    return False

secim = input("Kayıt olmak için 'k', giriş yapmak için 'g' tuşlayınız: ")
if secim.lower() == 'k':
    kayit_ol()
elif secim.lower() == 'g':
    if giris_yap():
        import mesajlaşma
else:
    print("Geçersiz seçim! Lütfen 'k' veya 'g' tuşlayınız.")