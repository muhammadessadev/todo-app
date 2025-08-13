const pool = require('../../database/database');

const getCategories = async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM category ORDER BY category_id ASC'
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'No categories found' });
        }

        res.json(result.rows);
    } catch (error) {
        console.error('Error fetching categories:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

module.exports = getCategories;
