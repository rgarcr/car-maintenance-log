import validator from "validator"

export function validateRegister(req, res, next) {
    try {
        let { username, email, password, firstname, lastname } = req.body ?? {}
        //should this be 
        username = typeof username === 'string' ? username.trim() : '';
        email = typeof email === 'string' ? email.trim().toLowerCase() : '';
        firstname = typeof firstname === 'string' ? firstname.trim() : '';
        lastname = typeof lastname === 'string' ? lastname.trim() : '';

        if (!username || !email || !password || !firstname) {
            return res.status(400).json({ error: "missing fields" })
        }

        if (!/^[a-zA-Z0-9_-]{2,20}$/.test(username)) {
            return res.status(400).json(
                { error: 'Username must be 2–20 characters, using letters, numbers, _ or -.' }
            )
        }

        if (!validator.isEmail(email)) {
            return res.status(400).json({ error: 'Invalid email format' })
        }

        req.body.username = username
        req.body.email = email
        req.body.firstname = firstname
        req.body.lastname = lastname || null

        next()
    }
    catch (err) {
        next(err)
    }

}