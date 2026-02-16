const express = require('express');
const router = express.Router();

const Person = require('./../models/person');

router.post('/signin', async (req, res) => {
    try {
        const data = req.body; //Assuming the request body conatins the person data

        //Create a new Person document using the Mongoose model
        const newPerson = new Person(data);

        //Save the new person to the database
        const response = await newPerson.save();  // this will save in database
        console.log('data saved');
        res.status(200).json(response)
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
})

router.get('/', async (req, res) => {
    try {
        const data = await Person.find();
        console.log('data fetched');
        res.status(200).json(data)
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
})

//parametrized endpoints
router.get('/:worktype', async (req, res) => {
    try {
        const worktype = req.params.worktype;
        if (worktype == 'chef' || worktype == 'waiter' || worktype == 'manager') {
            const response = await Person.find({ work: worktype });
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
        const personId = req.params.id; //Extract the id from the URL person
        const updatedPersonData = req.body; //Updated data for the person
        const response = await Person.findByIdAndUpdate(personId, updatedPersonData, {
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
        const personId = req.params.id;
        const response = await Person.findOneAndDelete(personId)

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