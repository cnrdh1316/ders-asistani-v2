const express = require('express');
const fs = require('fs');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.static('public')); 

app.get('/api/data', (req, res) => {
    if (fs.existsSync('data.json')) {
        const data = fs.readFileSync('data.json', 'utf8');
        res.json(JSON.parse(data));
    } else {
        res.json({});
    }
});

app.post('/api/data', (req, res) => {
    fs.writeFileSync('data.json', JSON.stringify(req.body, null, 2));
    res.json({ success: true });
});

app.listen(3000, '0.0.0.0', () => {
    console.log('Ders Asistanı: http://localhost:3000');
});