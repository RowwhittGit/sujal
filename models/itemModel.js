// In-memory array to store items
let items = [
  { id: 1, name: 'Item 1', description: 'This is item 1' },
  { id: 2, name: 'Item 2', description: 'This is item 2' }
];

const ItemModel = {
  getAll: () => items,
  getById: (id) => items.find(item => item.id === parseInt(id)),
  create: (item) => {
    const newItem = {
      id: items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1,
      ...item
    };
    items.push(newItem);
    return newItem;
  },
  update: (id, updatedData) => {
    const index = items.findIndex(item => item.id === parseInt(id));
    if (index === -1) return null;
    items[index] = { ...items[index], ...updatedData, id: parseInt(id) };
    return items[index];
  },
  delete: (id) => {
    const index = items.findIndex(item => item.id === parseInt(id));
    if (index === -1) return null;
    const deletedItem = items.splice(index, 1);
    return deletedItem[0];
  }
};

export default ItemModel;
