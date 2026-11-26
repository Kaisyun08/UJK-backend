const pool = require('../config/db');

module.exports = {
    // GET: ALL
    getAll: async (req, res, next) => {
        try {
            const [rows] = await pool.execute('SELECT * FROM data_siswa ORDER BY kode_siswa DESC');
            res.json(rows);
        } catch (err) { next(err); }
    },

    // GET: BYID
    getById: async (req, res, next) => {
        try {
            const id = parseInt(req.params.id, 10);
            const [rows] = await pool.execute('SELECT * FROM data_siswa WHERE kode_siswa = ?', [id]);
            if (rows.length === 0) return res.status(404).json({ message: 'Kode siswa tidak ditemukan' });
            res.json(rows[0]);
        } catch (err) { next(err); }
    },

    // POST
    create: async (req, res, next) => {
        try {
            const { nama_siswa, alamat_siswa, tanggal_lahir, jurusan_siswa } = req.body;

            if (!nama_siswa || !tanggal_lahir || !jurusan_siswa) {
                return res.status(400).json({
                    message: 'nama_siswa, tanggal_lahir, dan jurusan_siswa wajib diisi!'
                });
            }

            const jurusan = ['Pengembangan Web', 'Junior Web', 'Digital Workspace'];
            const jurusanValid = jurusan.find(
                item => item.toLowerCase() === String(jurusan_siswa).trim().toLowerCase()
            );


            if (!jurusan) {
                return res.status(400).json({
                    message: `Jurusan yang anda pilih tidak ada. Jurusan yang tersedia: ${jurusan}`
                });
            }

            const [result] = await pool.execute(
                'INSERT INTO data_siswa (nama_siswa, alamat_siswa, tanggal_lahir, jurusan_siswa) VALUES (?, ?, ?, ?)',
                [
                    nama_siswa,
                    alamat_siswa || null,
                    tanggal_lahir,
                    jurusanValid
                ]
            );
            res.status(201).json({
                kode_siswa: result.insertId,
                nama_siswa,
                alamat_siswa: alamat_siswa || null,
                tanggal_lahir,
                jurusan_siswa: jurusanValid
            });
        } catch (err) { next(err); }
    },

    // PUT
    update: async (req, res, next) => {
        try {
            const id = parseInt(req.params.id, 10);
            const { nama_siswa, alamat_siswa, jurusan_siswa } = req.body;

            // build dynamic update (simple)
            const fields = [];
            const values = [];
            if (nama_siswa !== undefined) { fields.push('nama_siswa = ?'); values.push(nama_siswa); }
            if (alamat_siswa !== undefined) { fields.push('alamat_siswa = ?'); values.push(alamat_siswa); }
            if (jurusan_siswa !== undefined) { fields.push('jurusan_siswa = ?'); values.push(jurusan_siswa); }

            if (fields.length === 0) return res.status(400).json({ message: 'Tidak ada yang perlu diperbarui' });

            values.push(id);
            const sql = `UPDATE data_siswa SET ${fields.join(', ')} WHERE kode_siswa = ?`;
            const [result] = await pool.execute(sql, values);

            if (result.affectedRows === 0) return res.status(404).json({ message: 'Siswa tidak ditemukan.' });
            res.json({ message: 'alamat dan jurusan berhasil diperbarui!' });
        } catch (err) { next(err); }
    },

    // DELETE 
    delete: async (req, res, next) => {
        try {
            const id = parseInt(req.params.id, 10);
            const [result] = await pool.execute('DELETE FROM data_siswa WHERE kode_siswa = ?', [id]);
            if (result.affectedRows === 0) return res.status(404).json({ message: 'Siswa tidak ditemukan' });
            res.json({ message: 'Data Siswa berhasil dihapus!' });
        } catch (err) { next(err); }
    }
};


