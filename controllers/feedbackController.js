const Feedback = require("../models/Feedback");


const createFeedback = async (req, res, next) => {
    try{
        const feedback = await Feedback.create(req.body);
        res.status(201).json(feedback);
    }
    catch(e){
        next(e);
    }
};

const getFeedback = async (req, res, next) => {
    try{
        const get = await Feedback.find();
        res.status(200).json(get);
    }
    catch(e){
       next(e);
    }
};

module.exports = {createFeedback, getFeedback};