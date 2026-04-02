const router = require('express').Router();

router.get('/', (req, res) => {
  res.json({
    users: 120,
    sales: 540,
    revenue: 12000
  });
});

module.exports = router;