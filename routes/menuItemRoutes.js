const express = require('express');
const router = express.Router();  //Create modular route handlers

//create a post routes of menuItem schema
const Menu = require("./../models/MenuItem");

router.post('/', async (req, res) => {
    try {
        const data = req.body;
        const newMenu = Menu(data);

        //save the menu details in db
        const response = await newMenu.save();
        console.log("Menu is saved");
        res.status(200).json(response);
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Internal Error' })
    }
})
//get this data from database 
router.get('/', async (req, res) => {
    try {
        const data = await Menu.find();
        console.log("data is fetched");
        res.status(200).json(data)
    } catch (err) {
        console.log(err);
        res.status(500).json({ err: 'Internal error' })
    }
})

//parametrized endpoints
router.get('/:tasteType', async (req, res) => {
    try {
        const tasteType = req.params.tasteType;
        if (tasteType == 'sweet' || tasteType == 'spicy' || tasteType == 'sour') {
            const response = await Menu.find({ taste: tasteType });
            console.log("response fetched");
            res.status(200).json(response);
        } else {
            res.status(404).json("Invalid worktype")
        }
    } catch (err) {
        console.log(err);
        res.status(500).json({ err: 'Internal error' })
    }
})
//updates by using put method

router.put('/:id', async (req, res) => {
    try {
        const menuId = req.params.id; //Extract the id fro the URL person
        const updatedMenuData = req.body; //Updated data for the person
        const response = await Menu.findByIdAndUpdate(menuId, updatedMenuData, {
            new: true,         //Return the updated document
            runValidators: true //Run Mongoose validation
        });
        if (!response) {
            return res.status(400).json({ error: 'Person not found' });
        }
        console.log('Data updated');
        res.status(200).json(response)

    } catch (err) {
        console.log(err);
        res.status(500).json({ err: 'Internal error' })
    }
})

// delete the parameter using delete method
router.delete('/:id', async (req, res) => {
    try {
        const menuId = req.params.id;
        const response = await Menu.findOneAndDelete(menuId)

        if (!response) {
            return res.status(400).json({ error: 'Person not found' });
        }

        console.log('Data deleted');
        res.status(200).json({ message: 'Person Deleted Successfully' });

    } catch (err) {
        console.log(err);
        res.status(500).json({ err: 'Internal error' })
    }
})

module.exports = router;