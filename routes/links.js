const express = require('express');
const router = express.Router();
const linkController = require('../controllers/linkController');

router.get('/', linkController.getLinks);          
router.post('/', linkController.createLink);       
router.get('/:code', linkController.getLink);      
router.delete('/:code', linkController.deleteLink);

module.exports = router;
