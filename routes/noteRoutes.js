const router=require('express').Router();
const Note=require('../models/Note');
const auth=require('../middleware/auth');

router.get('/',auth,async(req,res)=>res.json(await Note.find()));
router.post('/',auth,async(req,res)=>res.json(await Note.create(req.body)));
router.put('/:id',auth,async(req,res)=>res.json(await Note.findByIdAndUpdate(req.params.id,req.body,{new:true})));
router.delete('/:id',auth,async(req,res)=>{
 await Note.findByIdAndDelete(req.params.id);
 res.json({msg:'Deleted'});
});
module.exports=router;