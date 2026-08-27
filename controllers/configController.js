// server/src/controllers/configController.js
let configs = [];
let idCounter = 1;

export const getAllConfigs = (req, res) => {
  res.json(configs);
};

export const createConfig = (req, res) => {
  const {
    designRef = 'w8',
    location = '',
    qty = 1,
    profile = 'S1',
    width = 2565,
    height = 1238,
    cols = 2,
    rows = 1,
    glazing = 'DGU',
    addMesh = false,
    pleatedMeshType = 'PLM-BS',
    gh = 1264,
    floorDistance = 900,
    openingType = 'top-hung',
    frameColor = 'White'
  } = req.body;

  const newConfig = {
    id: idCounter++,
    designRef,
    location,
    qty,
    profile,
    width,
    height,
    cols,
    rows,
    glazing,
    addMesh,
    pleatedMeshType,
    gh,
    floorDistance,
    openingType,
    frameColor,
    createdAt: new Date().toISOString()
  };

  configs.push(newConfig);
  res.status(201).json(newConfig);
};

export const getConfigById = (req, res) => {
  const config = configs.find(c => c.id === parseInt(req.params.id));
  if (!config) return res.status(404).json({ error: 'Config not found' });
  res.json(config);
};