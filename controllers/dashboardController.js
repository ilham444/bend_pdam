// pdam-backend/controllers/dashboardController.js
const db = require('../db');

exports.getDashboardStats = async (req, res) => {
    try {
        const [totalResult] = await db.promise().query("SELECT COUNT(*) as total FROM pelanggan");
        const totalPelanggan = totalResult[0].total;

        const [latestResult] = await db.promise().query("SELECT id, id_pelanggan, nama_pelanggan, alamat FROM pelanggan ORDER BY created_at DESC LIMIT 5");
        const pelangganTerbaru = latestResult;
        
        // Placeholder logic for active/inactive customers
        const pelangganAktif = totalPelanggan;
        const pelangganTidakAktif = 0;

        res.json({
            totalPelanggan,
            pelangganAktif,
            pelangganTidakAktif,
            pelangganTerbaru
        });
    } catch (error) {
        console.error("Error fetching dashboard stats:", error);
        res.status(500).json({ message: "Failed to fetch dashboard statistics" });
    }
};