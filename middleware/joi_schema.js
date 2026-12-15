let joi = require("joi");
const review = require("../models/review");
// creating chema and exporting

// joi_schema for new listing
const joi_L_schema = joi.object({
    listing:joi.object({
        title:joi.string().required(),
        description:joi.string().required(),
        location:joi.string().required(),
        country:joi.string().required(),
        price:joi.number().required().min(0),
        image: joi.string(),
        category:joi.string().required()
  }).required()
})

//middleware  and export 
 function new_list_middleware(req,res,next)
{
 let result =  joi_L_schema.validate(req.body);
 if(result.error)
{
     console.log("Joi Error:", result.error.details[0].message);
return res.status(400).send( result.error.details[0].message);
}
 next();
 
};  


//----------------------------------------- 
// joi_schema for review
let Joi_R_schema = joi.object({
    review:joi.object({
             rating:joi.number().required().min(1).max(5),
             comment:joi.string().required(),
}).required()
})

// middle for review
function verify_review_middleware(req,res,next){
            let {error} = Joi_R_schema.validate(req.body);
            if(error){
               return res.status(400).send( error.details[0].message);
            }
            next();}


module.exports={new_list_middleware,verify_review_middleware}