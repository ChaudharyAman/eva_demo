// server/src/utils/profiles.js

export const S1_PROFILE = {
  points: [
    { x: 0, y: 0 }, { x: 70, y: 0 }, { x: 70, y: 50 },
    { x: 60, y: 50 }, { x: 60, y: 15 }, { x: 10, y: 15 },
    { x: 10, y: 50 }, { x: 0, y: 50 },
  ],
  material: { color: 0xf0f0f0, roughness: 0.4, metalness: 0.0, clearcoat: 0.1 }
};

export const OUT_RULES = {
  hingeAxis: 'top',
  maxAngleDegrees: 75,
  handleOffsetY: 0.4,
  handleOffsetX: 0.5,
};

export const PLEATED_MESH_CATALOG = {
  'PLM-BS': {
    name: 'BOTH SIDE PLEATED MESH',
    code: 'PLM-BS',
    extCode: 'PLM-BS',
    supplier: '1',
    thickness: 1,
    weightSqMtr: 1,
    color: 'WHITE',
    pricePerSqMtr: 247.48,
    status: 'Active',
    direction: 'both-side'
  },
  'PLM-CO': {
    name: 'CENTER OPENING PLEATED MESH',
    code: 'PLM-CO',
    extCode: 'PLM-CO',
    supplier: '1',
    thickness: 1,
    weightSqMtr: 1,
    color: 'WHITE',
    pricePerSqMtr: 247.48,
    status: 'Active',
    direction: 'center-opening'
  },
  'PLM-LR': {
    name: 'LEFT TO RIGHT PLEATED MESH',
    code: 'PLM-LR',
    extCode: 'PLM-LR',
    supplier: '1',
    thickness: 1,
    weightSqMtr: 1,
    color: 'WHITE',
    pricePerSqMtr: 247.48,
    status: 'Active',
    direction: 'left-to-right'
  },
  'PLM-RL': {
    name: 'RIGHT TO LEFT PLEATED MESH',
    code: 'PLM-RL',
    extCode: 'PLM-RL',
    supplier: '1',
    thickness: 1,
    weightSqMtr: 1,
    color: 'WHITE',
    pricePerSqMtr: 247.48,
    status: 'Active',
    direction: 'right-to-left'
  }
};

export const GLAZING_TYPES = {
  'SGU': {
    thickness: 6,
    material: { color: 0xaaddee, roughness: 0.03, metalness: 0.0, transparent: true, opacity: 0.45, ior: 1.5 }
  },
  'DGU': {
    thickness: 24,
    material: { color: 0x88ccff, roughness: 0.05, metalness: 0.0, transparent: true, opacity: 0.55, ior: 1.45 }
  },
  'TGU': {
    thickness: 36,
    material: { color: 0x66aabb, roughness: 0.08, metalness: 0.0, transparent: true, opacity: 0.65, ior: 1.4 }
  },
  'PLEATED MESH': {
    thickness: 2,
    material: { color: 0xf5f5f5, roughness: 0.9, metalness: 0.05, transparent: true, opacity: 0.75 }
  },
  'PULL DOWN MESH': {
    thickness: 2,
    material: { color: 0xe2e8f0, roughness: 0.85, metalness: 0.05, transparent: true, opacity: 0.7 }
  },
  'GENERAL MESH': {
    thickness: 2,
    material: { color: 0xd1d5db, roughness: 0.9, metalness: 0.05, transparent: true, opacity: 0.8 }
  },
  'GRILL': {
    thickness: 8,
    material: { color: 0x111111, roughness: 0.3, metalness: 0.8, transparent: true, opacity: 0.9 }
  },
  'SPANDREL PANEL': {
    thickness: 12,
    material: { color: 0x2b2b36, roughness: 0.4, metalness: 0.2, transparent: false, opacity: 1.0 }
  },
  'STEEL SHEET': {
    thickness: 4,
    material: { color: 0x888899, roughness: 0.3, metalness: 0.85, transparent: false, opacity: 1.0 }
  },
  'SHEET BOUNDED': {
    thickness: 6,
    material: { color: 0x3a3a4a, roughness: 0.5, metalness: 0.5, transparent: false, opacity: 1.0 }
  },
  'Other': {
    thickness: 10,
    material: { color: 0x5588aa, roughness: 0.2, metalness: 0.1, transparent: true, opacity: 0.6 }
  }
};