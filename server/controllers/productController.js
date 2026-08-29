import { Product } from '../models/Product.js';
import { getDbStatus } from '../config/db.js';
import { seedProducts } from '../seed/seedData.js';

// In-memory cache fallback
let memoryProducts = [...seedProducts.map((p, idx) => ({ ...p, _id: `mem_prod_${idx + 1}` }))];

// @desc    Get all products with category/search filters
// @route   GET /api/menu
export const getProducts = async (req, res, next) => {
  try {
    const { category, search, featured } = req.query;

    if (getDbStatus()) {
      let query = { isAvailable: true };

      if (category && category !== 'all') {
        query.category = category;
      }

      if (featured === 'true') {
        query.isFeatured = true;
      }

      if (search) {
        query.$or = [
          { name: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } },
          { subtitle: { $regex: search, $options: 'i' } },
          { tags: { $in: [new RegExp(search, 'i')] } },
        ];
      }

      const products = await Product.find(query).sort({ isFeatured: -1, createdAt: -1 });
      
      // If DB has 0 items (e.g. fresh database before seed), fallback to seed list
      if (products.length === 0 && !category && !search) {
        return res.json({
          success: true,
          count: memoryProducts.length,
          data: memoryProducts,
          source: 'seeded-memory',
        });
      }

      return res.json({
        success: true,
        count: products.length,
        data: products,
        source: 'mongodb',
      });
    }

    // Fallback in-memory filtering
    let filtered = memoryProducts;

    if (category && category !== 'all') {
      filtered = filtered.filter((p) => p.category === category);
    }

    if (featured === 'true') {
      filtered = filtered.filter((p) => p.isFeatured);
    }

    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          (p.subtitle && p.subtitle.toLowerCase().includes(q)) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    return res.json({
      success: true,
      count: filtered.length,
      data: filtered,
      source: 'in-memory-fallback',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single product by ID or Slug
// @route   GET /api/menu/:id
export const getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (getDbStatus()) {
      let product = null;
      if (id.match(/^[0-9a-fA-F]{24}$/)) {
        product = await Product.findById(id);
      }
      if (!product) {
        product = await Product.findOne({ slug: id });
      }

      if (!product) {
        return res.status(404).json({ success: false, message: 'Coffee/Bakery item not found' });
      }

      return res.json({ success: true, data: product });
    }

    const product = memoryProducts.find((p) => p._id === id || p.slug === id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Coffee/Bakery item not found' });
    }

    return res.json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
};

// @desc    Seed or reset menu products
// @route   POST /api/menu/seed
export const seedMenu = async (req, res, next) => {
  try {
    if (getDbStatus()) {
      await Product.deleteMany({});
      const inserted = await Product.insertMany(seedProducts);
      return res.status(201).json({
        success: true,
        message: `Successfully seeded ${inserted.length} menu items into MongoDB`,
        count: inserted.length,
      });
    }

    memoryProducts = seedProducts.map((p, idx) => ({ ...p, _id: `mem_prod_${idx + 1}` }));
    return res.status(200).json({
      success: true,
      message: `Seeded ${memoryProducts.length} items to memory store`,
      count: memoryProducts.length,
    });
  } catch (error) {
    next(error);
  }
};

