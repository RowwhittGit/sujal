import { Router } from "express";
import { getItems, getItemById, createItem, updateItem, deleteItem } 
from "../controllers/itemController.js";

const router = Router();

// GET all items
router.get("/", getItems);

// GET a single item by id
router.get("/:id", getItemById);

// POST a new item
router.post("/", createItem);

// PUT (update) an existing item
router.put("/:id", updateItem);

// DELETE an item
router.delete("/:id", deleteItem);

export default router;