const db = require('../config/database');

const getAllRegions = async (req, res, next) => {
  try {
    const [regions] = await db?.query(
      'SELECT * FROM fms_region ORDER BY region_name ASC'
    );

    res?.json({ regions });
  } catch (error) {
    next(error);
  }
};

const getRegionById = async (req, res, next) => {
  try {
    const { id } = req?.params;

    const [regions] = await db?.query(
      'SELECT * FROM fms_region WHERE region_id = ?',
      [id]
    );

    if (regions?.length === 0) {
      return res?.status(404)?.json({ error: 'Region not found' });
    }

    res?.json({ region: regions?.[0] });
  } catch (error) {
    next(error);
  }
};

const createRegion = async (req, res, next) => {
  try {
    const { region_name } = req?.body;

    const [result] = await db?.query(
      'INSERT INTO fms_region (region_name) VALUES (?)',
      [region_name]
    );

    res?.status(201)?.json({
      message: 'Region created successfully',
      region_id: result?.insertId
    });
  } catch (error) {
    next(error);
  }
};

const updateRegion = async (req, res, next) => {
  try {
    const { id } = req?.params;
    const { region_name } = req?.body;

    await db?.query(
      'UPDATE fms_region SET region_name = ? WHERE region_id = ?',
      [region_name, id]
    );

    res?.json({ message: 'Region updated successfully' });
  } catch (error) {
    next(error);
  }
};

const deleteRegion = async (req, res, next) => {
  try {
    const { id } = req?.params;

    await db?.query('DELETE FROM fms_region WHERE region_id = ?', [id]);

    res?.json({ message: 'Region deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllRegions,
  getRegionById,
  createRegion,
  updateRegion,
  deleteRegion
};