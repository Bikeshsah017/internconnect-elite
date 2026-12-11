const router = require('express').Router();
const controller = require('../controllers/registrationController');
router.get('/', controller.home);
router.get('/register', controller.register);
router.post('/submit', controller.submit);
router.get('/success/:id', controller.success);
router.get('/registrations', controller.registrations);
module.exports = router;
