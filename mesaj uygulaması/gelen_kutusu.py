print("Gelen Kutusu")
def gelen_kutusu():
    with open("gelen_kutusu.txt", "r") as dosya:
        mesajlar = dosya.readlines()
        if mesajlar:
            print("Gelen Kutunuzdaki Mesajlar:")
            for mesaj in mesajlar:
                print(mesaj.strip())
        else:
            print("Gelen kutunuz boş.")
            
gelen_kutusu()