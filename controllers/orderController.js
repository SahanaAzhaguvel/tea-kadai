const MenuItem = require("../models/MenuItem");
const Order = require("../models/Order");

const createOrder = async (req, res, next) => {
    try{
        const {items, orderType, paymentMethod} = req.body;

        let totalAmount = 0;
        const orderItems = [];

        for(const item of items){

        const menuItem = await MenuItem.findById(item.menuItem);    
    

        if(!menuItem){
            return res.status(404).json({
                message: "Menu item not found"
            });
        }

        if(!menuItem.available){
            return res.status(404).json({
                message: `${menuItem.name} is not available`
            });
        }

        const itemPrice = menuItem.price * item.quantity;

        totalAmount += itemPrice;

        orderItems.push({
            menuItem: menuItem.id,
            name: menuItem.name,
            price: menuItem.price,
            quantity: item.quantity
        });
    }



    const order = await Order.create({
        user: req.user.userId,
        items: orderItems,
        totalAmount,
        orderType,
        paymentMethod,
        status: "pending",
        paymentStatus: "pending"
    });

    res.status(201).json({
        message: "Order create Successfully",
        order
    });

    }

    catch(e){
        next(e);
    }
};

const getMyOrders = async (req, res, next) => {
    try{
        const order = await Order.find({user: req.user.userId});
        res.status(200).json(order);
    }
    catch(e){
       next(e);
    }
};

const updateStatus = async (req, res, next) => {
    try{
        const order = await Order.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        );
        if(!order){
            return res.status(404).json({
                message:"Order not found"
            });
        }
        res.status(200).json({
            message: "Status updated successfully",
            order : order
        });

    }
    catch(e){
        next(e);
    }
};

module.exports = {createOrder, getMyOrders, updateStatus};