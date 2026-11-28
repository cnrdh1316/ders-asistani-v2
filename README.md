# Ders Asistanı (VS Code projesi)
1. Node.js 18+ kur, bu klasörü VS Code'da aç, terminalde: `npm install` sonra `npm start`
2. Tarayıcıda http://localhost:3000 aç. Aynı ağdaki telefon için: http://BILGISAYAR_IP:3000
3. Sohbet botu için (isteğe bağlı): `ANTHROPIC_API_KEY=anahtarin npm start` (Windows PowerShell: `$env:ANTHROPIC_API_KEY="anahtarin"; npm start`)
Veriler `data.json` dosyasında saklanır. Şifreler sunucuda scrypt ile özetlenir.
