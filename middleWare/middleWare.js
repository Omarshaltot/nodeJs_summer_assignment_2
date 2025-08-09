exports.validate = (req, res, next) => {
    const {productName, salary, description, category, quantity} = req.body;

    if(!productName || !salary || !description || !category || !quantity) {
        return res.status(400).json({message: "Every data needs to have an input"});
    }

    if(typeof salary !== "number" || salary <= 0) {
        return res.status(400).json({message: "Invalid input in salary"});
    }

    if(typeof quantity !== "number" || quantity <= 0) {
        return res.status(400).json({message: "Invalid input in quantity"});
    }

    next();
}