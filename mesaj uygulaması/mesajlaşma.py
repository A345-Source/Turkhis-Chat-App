import re as regex
import os
print('Mesajlaşma uygulamasına hoşgeldin')

def mesaj_gonder(alici,mesaj):
    alici = input('Mesaj göndermek istediğiniz kişinin adını giriniz: ')
    mesaj = input('Göndermek istediğiniz mesajı yazınız: ')
    
    # Mesajın geçerli olup olmadığını kontrol et
    if regex.match(r'^[a-zA-Z0-9\s\.\,\!\?\:\;\-]+$', mesaj):
        print(f'{alici} adlı kişiye "{mesaj}" mesajı gönderildi.')
    else:
        print('Geçersiz mesaj. Lütfen sadece harf, rakam ve boşluk kullanarak bir mesaj yazınız.')
alici=input('Mesaj göndermek istediğiniz kişinin adını giriniz: ')
mesaj=input('Göndermek istediğiniz mesajı yazınız: ')
mesaj_gonder(alici,mesaj)

def mesaj_kayit():
    os.add("gelen_kutusu.txt", "a") # Mesajı gelen_kutusu.txt dosyasına ekle
    with open("gelen_kutusu.txt", "a") as dosya:
        dosya.write(f"{alici}: {mesaj}\n") # Mesajı dosyaya kaydet
    print("Mesaj kaydedildi.")
mesaj_kayit()