XAKEP SKINS — Netlify Deploy
==============================

SADECE 3 ADIM:

1. netlify.com -> Sites -> "Deploy manually" -> Bu ZIP dosyasini surukleyin

2. Site Settings -> Environment Variables -> 2 deger ekleyin:
     DATABASE_URL   = postgresql://user:pass@host/db  (neon.tech"den ucretsiz alin)
     SESSION_SECRET = istediginiz-uzun-bir-sifre

3. Deploys -> "Trigger deploy" butonuna basin

HEPSI BU KADAR!
- Veritabani tablolari otomatik olusur
- Admin hesabi (Xakep / 31xakep31@) otomatik olusur
- Hic komut calistirmaniza gerek yok

Ucretsiz PostgreSQL icin: https://neon.tech
- Kayit ol -> New Project -> Connection string kopyala -> DATABASE_URL olarak ekle
