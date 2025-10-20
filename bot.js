const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: { headless: true }
});

client.on('qr', qr => {
    qrcode.generate(qr, { small: true });
    console.log('Scan this QR code with WhatsApp (Linked Devices → Link a device)');
});

client.on('ready', () => {
    console.log('✅ WhatsApp bot is ready!');
});

client.on('message', message => {
    const text = message.body.toLowerCase();

    if (text === 'hi' || text === 'hello') {
        message.reply("👋 Welcome to *Zubair Internet Services*!\n\nType:\n1️⃣ For package details\n2️⃣ For prices\n3️⃣ For support");
    } else if (text === '1') {
        message.reply("📦 Packages:\n• 5 Mbps – Basic Plan\n• 10 Mbps – Home Plan\n• 20 Mbps – Ultra Plan");
    } else if (text === '2') {
        message.reply("💰 Prices:\n• 5 Mbps → Rs. 1500/month\n• 10 Mbps → Rs. 2500/month\n• 20 Mbps → Rs. 4000/month");
    } else if (text === '3') {
        message.reply("📞 For support, contact us at +92xxxxxxxxxx");
    } else {
        message.reply("Please reply with 1, 2, or 3.");
    }
});

client.initialize();
