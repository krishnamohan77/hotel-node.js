const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const personSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number
    },
    work: {
        type: String,
        enum: ['chef', 'waiter', 'manager'],
        required: true
    },
    mobile: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    address: {
        type: String
    },
    salary: {
        type: Number,
        required: true
    },
    username: {
        required: true,
        type: String
    },
    password: {
        required: true,
        type: String
    }
});

personSchema.pre('save', async function () {
    const person = this;

    //Hash the password noly if it has been modified (or is now)
    if (!this.isModified('password')) return;
    try {
        //Hash password generation
        const salt = await bcrypt.genSalt(10);

        //Hash password
        const hashPassword = await bcrypt.hash(person.password, salt);

        //override the plain password with the hashed one
        person.password = hashPassword
    } catch (err) {
        throw err;
    }
})

personSchema.methods.comparePassword = async function (candidatePassword) {
    try {
        //Use bcrypt to compare the provided password with the hashed password
        const isMatch = await bcrypt.compare(candidatePassword, this.password);
        return isMatch;
    } catch (err) {
        throw err;
    }
}

const Person = mongoose.model('Person', personSchema);

module.exports = Person;