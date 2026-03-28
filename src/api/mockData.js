// Mock data for the inventory dashboard
export const INVENTORY_SUMMARY = {
  totalStockValue: "$412.5K",
  activeReservations: 142,
  syncHealth: "99.8%",
  riskItems: 12,
};

export const RECENT_LOGS = [
  { id: 1, action: "Manual Sync", location: "Warehouse A", user: "John Doe", timestamp: "2m ago", status: "success" },
  { id: 2, action: "Reservation Created", location: "Store B", sku: "SOCK-782", timestamp: "15m ago", status: "primary" },
  { id: 3, action: "Stock Threshold Alert", location: "Store C", sku: "SOCK-219", timestamp: "1h ago", status: "danger" },
];

export const INVENTORY_DATA = [
  {
    sku: "SOCK-782",
    name: "Classic Cotton Crew - White",
    location: "Warehouse A",
    physical: 1200,
    reserved: 45,
    available: 1155,
    status: "In Sync",
  },
  {
    sku: "SOCK-219",
    name: "Winter Wool Hiking - Charcoal",
    location: "Store B",
    physical: 12,
    reserved: 8,
    available: 4,
    status: "Critical",
  },
  {
    sku: "SOCK-904",
    name: "Ankle Sports Breathable - Neon Blue",
    location: "Store C",
    physical: 340,
    reserved: 121,
    available: 219,
    status: "Syncing...",
  },
];

export const RESERVATIONS_DATA = [
  { id: "RES-8821", sku: "SOCK-782", quantity: 5, expires: "12m left", status: "Active", customer: "Express #402" },
  { id: "RES-8822", sku: "SOCK-219", quantity: 2, expires: "Expired", status: "Released", customer: "Web Portal #12" },
  { id: "RES-8823", sku: "SOCK-904", quantity: 12, expires: "4h left", status: "Active", customer: "Retail Store #05" },
];

export const ALERTS_DATA = [
  { id: 1, type: "Critical Stock", sku: "SOCK-219", location: "Store B", message: "Physical count below safety buffer (4 remaining).", level: "high" },
  { id: 2, type: "Sync Mismatch", sku: "SOCK-782", location: "Warehouse A", message: "POS reports 1205 units vs. platform 1200.", level: "medium" },
  { id: 3, type: "Reservation Expiry", sku: "SOCK-904", location: "Store C", message: "Batch of 12 items about to be released back to stock.", level: "low" },
];
