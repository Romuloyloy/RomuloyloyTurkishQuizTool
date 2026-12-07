# Bilgi Kartları

Tarayıcıda çalışan Türkçe genel kültür kartları. 200 kartın her birinde altı kategoriden birer soru ve cevap var. Sorular Türkiye'den ve dünyadan konuları kapsar.

## Yerelde çalıştırma

Python 3 ile depo klasöründe şu komutu çalıştır:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Tarayıcıda [127.0.0.1:8000](http://127.0.0.1:8000/) adresini aç. Sunucuyu durdurmak için terminalde **Ctrl+C** tuşlarına bas.

## Kullanım

- **Kart çek** her basışta tüm kartlar arasından rastgele bir kart açar. Aynı kart tekrar gelebilir.
- **Renk seç** altı kategoriden birini rastgele seçer. Seçilen kategori kartın iki yüzünde de vurgulanır ve tekrar renk seçilene kadar geçerli kalır.
- **Cevapları göster** ve **Soruları göster** kartın yüzünü değiştirir.
- **Önceki kart** ve **Sonraki kart** oturumun son 10 çekilişi arasında gezinir. Sayfayı yenilediğinde geçmiş sıfırlanır.

## Soru dosyası

[kartlar.csv](kartlar.csv) UTF-8 kodlamalı ve virgülle ayrılmıştır. Her satır benzersiz sayısal kart numarası ve altı soru-cevap çifti içerir. Soruları düzenledikten sonra sayfayı yenile.
