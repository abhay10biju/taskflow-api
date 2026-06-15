function validateTask(req,res,next){

    const { text } = req.body;

    if(!text){

        return res.status(400).json({

            message:"Task text is required"

        });

    }

    next();

}

module.exports =
validateTask;