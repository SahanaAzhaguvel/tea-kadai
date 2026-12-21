const MenuItem = require("../models/MenuItem");
//get
const getMenuItem = async(req, res, next) => {
    try{
        const menu = await MenuItem.find();
        res.status(200).json(menu);
    }
    catch(e){
       next(e);
    }
};
//post
const addMenuItem = async(req, res, next) => {
    try{
        const menuItem = await MenuItem.create(req.body);
        res.status(201).json(menuItem);
    }
    catch(e){
       next(e);
    }
};
//get by id
const findMenuItem = async(req, res, next) => {
    try{
        const menu = await MenuItem.findById(req.params.id);

        if(!menu){
            return res.status(404).json({
                message: "Menu Item not found"
            });
        }

        res.status(200).json(menu);
    }
    catch(e){
       next(e);
    }
};
//put
const updateMenuItem = async(req, res, next) => {
    try{
        const menu = await MenuItem.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new : true}
        );

        if(!menu){
            return res.status(404).json({
                message: "Menu Item not foun"
            });
        }

        res.status(200).json(menu);
    }
    catch(e){
        next(e);
    }
};

//delete
const removeMenuItem = async(req, res, next) => {
    try{
        const menu = await MenuItem.findByIdAndDelete(req.params.id);

        if(!menu){
            return res.status(404).json({
                message: "Menu Item not found"
            });
        }

        res.status(200).json({
            message:"Menu Item deleted successfully"
        });
    }
    catch(e){
       next(e);
    }
};

module.exports = {getMenuItem, addMenuItem, findMenuItem, updateMenuItem, removeMenuItem};