const jwt = require('jsonwebtoken');

const jwtMiddleware = ((req, res, next) => {
    //Extract the JWT token from the request header
    const token = req.header.authorization.split(' ')[1];

    if (!token) return res.status(401).json({ error: 'Unauthorized' });

    try {
        // verify the JWT token
        const decode = jwt.verify(token, process.env.JWT_SECRET);
        //Attach the JWT token
        req.user = decode;
        next();
    } catch (err) {
        console.log(err);
        res.status(401).json({ error: 'Invalid token' });
    }
})

module.exports = jwtMiddleware;