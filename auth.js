//importing the Passport module
const passport = require('passport');
const localStrategy = require('passport-local').Strategy;
const Person = require('./models/person');


passport.use(new localStrategy(async (Username, password, done) => {
    //authontication logic here
    try {
        // console.log('Request credential', Username, password);
        const user = await Person.findOne({ username: Username });
        if (!user) return done(null, false, { message: 'Incorrect username' });

        const isPasswordMatch = await user.comparePassword(password);
        if (isPasswordMatch) return done(null, user);
        else {
            return done(null, false, { message: 'Incorrect password' });
        }
    } catch (err) {
        return done(err);
    }
}))

module.exports = passport;