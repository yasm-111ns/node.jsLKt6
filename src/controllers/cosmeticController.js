import { unlink } from "fs/promises";
import Cosmetic from "../models/Cosmetic.js";
import fileService from "../services/fileService.js";

export default new (class CosmeticController {
 
async CreateCosmetic(req, res) {
    try {
    const { name, skinType, categoryId, price, description, brand } = req.body;

       if (!name ||!skinType|| !categoryId || !price || !description|| !brand) {
        return res.status(400).json({ message: "Заполните все поля" });
      }
      const imagesPath = [];

      if (req.files && req.files.images) {
        const files = Array.isArray(req.files.images)
          ? req.files.images
          : [req.files.images];

        for (const file of files) {
          let checkFile = await fileService.saveFile(file);

          imagesPath.push(checkFile);
        }
      }

      const newCosmetic = await Cosmetic.create({
        name,
        skinType,
        categoryId,
        price,
        description,
        brand,
        userId: req.user._id,
        images: imagesPath,
      });

      res.status(200).json(newCosmetic);
    } catch (err) {
   res.status(500).json({ message: "Ошибка при добавлении косметики: " + err });

    }
  }


  async Getcosm(req, res) {
  try {
    const { categoryId, brand, price } = req.query;
    const filter = {};

    if (categoryId) filter.categoryId = categoryId;
    if (brand) filter.brand = brand;
    if (price) filter.price = { $lte: Number(price) };

    const cosmetic = await Cosmetic.find(filter);
    res.status(200).json(cosmetic);
  } catch (err) {
    console.log("Ошибка при получении ухода: " + err);
    res.status(500).json({ message: "Ошибка при получении ухода" });
  }
}

  async GetCosmetic(req, res) {
    try {
      const { id } = req.params;
      const cosmetic = await Cosmetic.findById(id);
      if (!cosmetic) {
        return res.status(404).json({ message: "продукт не найдено" });
      }
      res.status(200).json(cosmetic);
    } catch (err) {
      res.status(500).json({ message: "Ошибка при получении каталога: " + err });
    }
  }

 
  async UpdateCosmetic(req, res) {
    try {
      const { id } = req.params;
      const {  name, skinType,categoryId, price, brand, description,images, userId } =
        req.body;

      const cosmetic = await Cosmetic.findByIdAndUpdate(id, {
        name,skinType, categoryId, price, brand,description, images, userId
      });

      if (cosmetic) {
        return res.json(cosmetic);
      }
      res.send("Такой продукт не найден");
    } catch (err) {
      console.log("Ошибка при обновлении каталога : " + err);
    }
  }

  async DeleteCosmetic(req, res) {
  try {
      const { id } = req.params;
      const cosmetic = await Cosmetic.findByIdAndDelete(id);
      res.status(200).json(cosmetic);
    } catch (err) {
      console.log("Ошибка при удалении каталога : " + err);
    }
}
})
();