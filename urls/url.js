const express = require('express');
const { handleCreate, handleRoute } = require("../controller/url");


const router = express.Router();

router.post('/create', handleCreate);
router.get('/:id', handleRoute)


module.exports = router;