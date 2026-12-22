export function validateYear(req, res, next) {
    const { year } = req.query;
    if (!year) {
        return res.status(400).json({ error: "missing year" });
    }

    const parsedYear = Number(year);
    if (!Number.isInteger(parsedYear) || parsedYear < 1980 || parsedYear > 2027) {
        return res.status(400).json({ error: "invalid year" });
    }

    req.validated = { year: parsedYear };
    next();
}

export function validateYearMake(req, res, next) {
    const { year, make } = req.query;
    const cleanMake = make?.trim();

    if (!year || !cleanMake) {
        return res.status(400).json({ error: "missing fields" });
    }

    const parsedYear = Number(year);
    if (!Number.isInteger(parsedYear) || parsedYear < 1980 || parsedYear > 2027) {
        return res.status(400).json({ error: "invalid year" });
    }

    req.validated = { year: parsedYear, make: cleanMake };
    next();
}

export function validateYearMakeModel(req, res, next) {
    const { year, make, model } = req.query;
    const cleanMake = make?.trim();
    const cleanModel = model?.trim();

    if (!year || !cleanMake || !cleanModel) {
        return res.status(400).json({ error: "missing fields" });
    }

    const parsedYear = Number(year);
    if (!Number.isInteger(parsedYear) || parsedYear < 1980 || parsedYear > 2027) {
        return res.status(400).json({ error: "invalid year" });
    }

    req.validated = { year: parsedYear, make: cleanMake, model: cleanModel };
    next();
}

export function validateId(req, res, next) {
    const { id } = req.query;
    const cleanId = id?.trim();

    if (!cleanId) {
        return res.status(400).json({ error: "missing id" });
    }

    req.validated = { id: cleanId };
    next();
}
