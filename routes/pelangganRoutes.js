// pdam-backend/routes/pelangganRoutes.js
const express = require('express');
const router = express.Router();
const {
    createPelanggan,
    getAllPelanggan,
    getPelangganById,
    updatePelanggan,
    deletePelanggan
} = require('../controllers/pelangganController');
const upload = require('../uploadConfig');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.route('/')
    .post(upload.single('foto_rumah'), createPelanggan)
    .get(getAllPelanggan);

router.route('/:id')
    .get(getPelangganById)
    .put(upload.single('foto_rumah'), updatePelanggan)
    .delete(deletePelanggan);

module.exports = router;