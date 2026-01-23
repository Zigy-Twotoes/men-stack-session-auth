const express = require("express");
const router = express.Router();
const User = require("../models/user.js")


// Index  
router.get('/', async (req, res)=>{
    try{
        console.log(User)
        const allRestaurants = await User.find({});
        res.render('request/index.ejs', {allRestaurants})
    } catch (error) {
        console.log(error)
    }
}),
// New 
    router.get('/:restaurantId', async (req, res) => {
        try{
            const restaurant = await User.findById(req.params.restaurantId)
            const now = new Date();
            res.render('request/new.ejs', {
                restaurant,
                now,
            })
        } catch (error) {
            console.log(error);
        };
    });

// Delete

// Update

// Create
router.post('/:restaurantId', async (req, res)=> {
    try {
        const restaurant = await User.findById(req.params.restaurantId);
        restaurant.reservation.push(req.body);
        savedRestaurant = await restaurant.save();  
        console.log(savedRestaurant)      
        res.redirect(`/request/${restaurant._id}/r/${savedRestaurant.reservation[savedRestaurant.reservation.length - 1]._id}`);
    } catch (error) {
        console.log(error);
    }
});

// Edit

// Show
router.get('/:restaurantId/r/:requestId', async (req, res) =>{
    const restaurant = await User.findById(req.params.restaurantId);
    console.log(restaurant)
    const request = await restaurant.reservation.id(req.params.requestId);
    res.render('request/show.ejs')
})






module.exports = router;