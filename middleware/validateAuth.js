import validator from "validator"

export function validateRegister(req, res, next) {
    let { username, email, password, firstname, lastname } = req.body ?? {}
    username = typeof username === 'string' ? username.trim() : '';
    email = typeof email === 'string' ? email.trim().toLowerCase() : '';
    password = typeof password === 'string' ? password : '';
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

export function validateLogin(req, res, next) {
    let { identifier, password } = req.body ?? {}
    identifier = typeof identifier === 'string' ? identifier.trim().toLowerCase() : '';
    password = typeof password === 'string' ? password : '';

    if (!identifier || !password)
        return res.status(400).json({ error: "missing fields" })

    req.body.identifier = identifier
    next()
}
