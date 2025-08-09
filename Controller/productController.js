const fs = require("fs").promises;
const { get } = require("http");
const path = require("path");
const filePath = path.join(__dirname, "../dev/product.json");

const getData = async () => {
    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data);
};

const saveData = async (data) => {
    await fs.writeFile(filePath, JSON.stringify(data, null, 2));
};

exports.getAllProducts = async (req, res) => {
    const data = await getData();
    res.status(200).json({message : "Success", data: data});
};


exports.createProduct = async (req, res) => {
    const data = await getData();
    const newProductId = data.length ? data[data.length - 1].id + 1 : 1;
    const newProd = {id : newProductId, ...req.body};
    data.push(newProd);
    await saveData(data);
    res.status(201).json({message: "Product created successfully", data: newProd});
};

exports.updateProduct = async (req, res) => {
    const data = await getData();
    const newProductId = Number(req.params.id);
    const index = data.findIndex((p) => p.id === newProductId);

    if (index === -1) {
        return res.status(404).json({message : "Product Not Found...."});
    }

    data[index] = {...data[index], ...req.body};
    await saveData(data);

    res.status(200).json({message: "Product updated successfully", data : data[index]});
};

exports.deleteProduct = async (req, res) => {
    const data = await getData();
    const newProductId = Number(req.params.id);
    const newData = data.filter((p) => p.id !== newProductId);

    if(data.length === newData.length) {
        return res.status(404).json({message: "Product Not Found...."});
    }

    await saveData(newData);
    res.status(200).json({message: "Product deleted successfully"});
};