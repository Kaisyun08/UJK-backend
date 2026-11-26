require('dotenv').config();
const express = require('express');
const app = express();
const cors = require('cors');

app.use(cors());
app.use(express.json());

const siswaRoutes = require('./routes/siswaRoutes');

app.get('/', (req, res) => {
    res.send('API Berjalan dengan lancar!');
});

app.use('/api/siswa', siswaRoutes);

app.use((err, req, res, next) => {
    console.error(err);
    res.status(err.status || 500).json({
        error: err.message || 'Internal server error'
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Yey Servernya Sudah Berjalan di PORT ${PORT}`);
});