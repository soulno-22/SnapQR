const express = require('express');
const QRCode = require('qrcode');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

app.get('/health', (req, res) => {
    res.json({status: 'QR Generator running!'});
});

app.post('/generate', async (req, res) => {
    try{
        const {text} = req.body;

        if(!text || typeof text !== 'string' || text.length > 500){
            return res.status(400).json({error: 'Invalid text: string, max 500 chars'});
        }
        
        const qrBuffer = await QRCode.toBuffer(text, {
            errorCorrectionLevel: 'H',
            type: 'png',
            width: 256,
            margin: 2
        });

        res.set('Content-Type', 'image/png');
        res.send(qrBuffer);
    } catch(error){
        console.error('QR generation error:', error);
        res.status(500).json({error: 'Server error generating QR'});
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});