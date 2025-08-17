// pdam-backend/controllers/pelangganController.js
const db = require('../db');
const fs = require('fs');
const path = require('path');

const getBaseUrl = (req) => `${req.protocol}://${req.get('host')}`;

exports.createPelanggan = async (req, res) => {
    const {
        id_pelanggan, nama_pelanggan, no_telpon, alamat, jumlah_jiwa,
        jenis_meter, tanggal_pemasangan, longitude, latitude
    } = req.body;

    if (!req.file) {
        return res.status(400).json({ message: 'Foto rumah is required.' });
    }

    const foto_rumah_url = `${getBaseUrl(req)}/uploads/${req.file.filename}`;
    const values = [id_pelanggan, nama_pelanggan, no_telpon, alamat, jumlah_jiwa, jenis_meter, tanggal_pemasangan, longitude, latitude, foto_rumah_url];
    const sql = `INSERT INTO pelanggan (id_pelanggan, nama_pelanggan, no_telpon, alamat, jumlah_jiwa, jenis_meter, tanggal_pemasangan, longitude, latitude, foto_rumah_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    try {
        const [result] = await db.promise().query(sql, values);
        res.status(201).json({ message: 'Pelanggan created successfully', id: result.insertId });
    } catch (error) {
        console.error("DATABASE ERROR:", error);
        res.status(500).json({ message: 'Failed to create pelanggan', error: error.message });
    }
};

exports.getAllPelanggan = async (req, res) => {
    try {
        const [rows] = await db.promise().query('SELECT * FROM pelanggan ORDER BY created_at DESC');
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to fetch pelanggan' });
    }
};

exports.getPelangganById = async (req, res) => {
    const { id } = req.params;
    try {
        const [rows] = await db.promise().query('SELECT * FROM pelanggan WHERE id = ?', [id]);
        if (rows.length === 0) {
            return res.status(404).json({ message: 'Pelanggan not found' });
        }
        res.json(rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to fetch pelanggan' });
    }
};

exports.updatePelanggan = async (req, res) => {
    const { id } = req.params;
    const {
        id_pelanggan, nama_pelanggan, no_telpon, alamat, jumlah_jiwa,
        jenis_meter, tanggal_pemasangan, longitude, latitude
    } = req.body;

    try {
        const [oldData] = await db.promise().query('SELECT foto_rumah_url FROM pelanggan WHERE id = ?', [id]);
        if (oldData.length === 0) {
            return res.status(404).json({ message: 'Pelanggan not found.' });
        }
        let foto_rumah_url = oldData[0].foto_rumah_url;

        if (req.file) {
            if (foto_rumah_url) {
                const oldFilename = path.basename(foto_rumah_url);
                const oldFilePath = path.join(__dirname, '..', 'uploads', oldFilename);
                if (fs.existsSync(oldFilePath)) {
                    fs.unlinkSync(oldFilePath);
                }
            }
            foto_rumah_url = `${getBaseUrl(req)}/uploads/${req.file.filename}`;
        }

        const sql = `UPDATE pelanggan SET id_pelanggan = ?, nama_pelanggan = ?, no_telpon = ?, alamat = ?, jumlah_jiwa = ?, jenis_meter = ?, tanggal_pemasangan = ?, longitude = ?, latitude = ?, foto_rumah_url = ? WHERE id = ?`;
        const values = [id_pelanggan, nama_pelanggan, no_telpon, alamat, jumlah_jiwa, jenis_meter, tanggal_pemasangan, longitude, latitude, foto_rumah_url, id];

        await db.promise().query(sql, values);
        res.json({ message: 'Pelanggan updated successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to update pelanggan', error: error.message });
    }
};

exports.deletePelanggan = async (req, res) => {
    const { id } = req.params;
    try {
        const [rows] = await db.promise().query('SELECT foto_rumah_url FROM pelanggan WHERE id = ?', [id]);
        if (rows.length > 0 && rows[0].foto_rumah_url) {
            const filename = path.basename(rows[0].foto_rumah_url);
            const filePath = path.join(__dirname, '..', 'uploads', filename);
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }
        }
        
        await db.promise().query('DELETE FROM pelanggan WHERE id = ?', [id]);
        res.json({ message: 'Pelanggan deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to delete pelanggan', error: error.message });
    }
};