const pool = require('../database/database');

router.get('/by-date/:date', auth, async (req, res) => {
  try {
    const dateParam = new Date(req.params.date);
    if (isNaN(dateParam)) return res.status(400).json({ message: 'Invalid date' });

    const start = new Date(dateParam);
    start.setHours(0, 0, 0, 0);
    const end = new Date(dateParam);
    end.setHours(23, 59, 59, 999);

    const tasks = await pool.query(
      `SELECT * FROM tasks WHERE user_id = $1 AND deadline BETWEEN $2 AND $3 ORDER BY deadline ASC`,
      [req.userId, start, end]
    );
    res.json(tasks.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to get tasks for date' });
  }
});
