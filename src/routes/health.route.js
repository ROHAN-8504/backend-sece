
const router=require('express').Router();
const healthstatus=require('../controllers/health.controllers')
router.get('/dummy',healthstatus.healthcontroller)
module.exports=router