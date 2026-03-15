import ItemModel from "../models/itemModel.js";

const getItems = (req, res) => {
  const items = ItemModel.getAll();
  res.status(200).json(items);
};

const getItemById = (req, res) => {
  const item = ItemModel.getById(req.params.id);
  if (!item) {
    return res.status(404).json({ message: "Item not found" });
  }
  res.status(200).json(item);
};

const createItem = (req, res) => {
  const { name, description } = req.body;
  if (!name) {
    return res.status(400).json({ message: "Name is required" });
  }
  const newItem = ItemModel.create({ name, description });
  res.status(201).json(newItem);
};

const updateItem = (req, res) => {
  const updatedItem = ItemModel.update(req.params.id, req.body);
  if (!updatedItem) {
    return res.status(404).json({ message: "Item not found" });
  }
  res.status(200).json(updatedItem);
};

const deleteItem = (req, res) => {
  const deletedItem = ItemModel.delete(req.params.id);
  if (!deletedItem) {
    return res.status(404).json({ message: "Item not found" });
  }
  res.status(200).json({
    message: "Item deleted successfully",
    item: deletedItem[0]
  });
};

export { getItems, getItemById, createItem, updateItem, deleteItem };