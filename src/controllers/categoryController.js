import Category from "../models/Category.js";

class CategoryController {
  async CreateCategories(req, res) {
    try {
      const { name, slug } = req.body;

      if (!name) {
        return res.status(400).json({ message: "Название категории обязательно" });
      }

      const existing = await Category.findOne({ name });

      if (existing) {
        return res
          .status(400)
          .json({ message: "Такое название категории уже существует" });
      }
      const category = await Category.create({ name, slug });
      res.status(201).json(category);
    } catch (err) {
      res.status(500).json({ message: "Ошибка при создании категории: " + err });
    }
  }

  async GetAllCategories(req, res) {
    try {
      const categories = await Category.find()
      res.status(200).json(categories)
    } catch (err) {
      res.status(500).json({ message: "Ошибка при поиске категория" })
    }
  }

  async UpdateCategories(req, res) {
    try {
      const { id } = req.params;
      const { name, slug } = req.body;

      const category = await Category.findByIdAndUpdate(id, {
        name,
        slug,
      }, { returnDocument: "after" });

      res.status(200).json(category);
    } catch (err) {
      res.status(500).json({ message: "Ошибка при обновлении категории: " + err });
    }
  }

  async DeleteCategories(req, res) {
    try {
      const { id } = req.params;
      const category = await Category.findByIdAndDelete(id);
      res.status(200).json(category);
    } catch (err) {
      res.status(500).json({ message: "Ошибка при удалении категории: " + err });
    }
  }


}

export default new CategoryController