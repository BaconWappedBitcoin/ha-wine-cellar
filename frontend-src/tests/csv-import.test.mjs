// Tests for src/utils/csv-import.ts (npm test). Node runs the TypeScript
// directly (type stripping, Node 22.18+ / 23.6+), so there is no build step.
// The CellarTracker cases come from Cellar Door's own tests, adjusted to Cork
// Dork's fields and types; the rest cover Cork Dork's export round trip.
import { test } from "node:test";
import assert from "node:assert/strict";
import * as csvImport from "../src/utils/csv-import.ts";

const { parseWineCsv, decodeCsvBytes, resolveWineType, MAX_BOTTLES_PER_ROW } = csvImport;

// Real CellarTracker export header rows (verified 2026-09-10 against actual
// exports, per Cellar Door). The data rows are invented.
const CT_INVENTORY_HEADER =
  "iWine,Barcode,Location,Bin,Size,Currency,ExchangeRate,Valuation,Price,NativePrice,NativePriceCurrency,StoreName,PurchaseDate,BottleNote,Vintage,Wine,Locale,Country,Region,SubRegion,Appellation,Producer,SortProducer,Type,Color,Category,Varietal,MasterVarietal,Designation,Vineyard,WA,WS,IWC,BH,AG,WE,JR,RH,JG,GV,JK,LD,CW,WFW,PR,SJ,WD,RR,JH,MFW,WWR,IWR,CHG,TT,TWF,DR,FP,JM,PG,WAL,JS,CT,CNotes,MY,PNotes,BeginConsume,EndConsume,PurchasedCommunity,QuantityCommunity,PendingCommunity,ConsumedCommunity";
const CT_BOTTLES_HEADER =
  "BottleState,Barcode,iWine,Vintage,Wine,Locale,Country,Region,SubRegion,Appellation,Producer,SortProducer,Type,Varietal,MasterVarietal,Designation,Vineyard,Quantity,BottleSize,Location,Bin,Store,PurchaseDate,DeliveryDate,BottleCost,BottleCostCurrency,BottleNote,PurchaseNote,ConsumptionDate,ConsumptionType,ShortType,ConsumptionNote,ConsumptionRevenue,ConsumptionRevenueCurrency,BeginConsume,EndConsume";
const CT_AVAILABLE_HEADER =
  "iWine,Type,Color,Category,Available,Linear,Bell,Early,Late,Fast,TwinPeak,Simple,Purchases,ActualPurchases,Pending,ActualPending,LocalQuantityActual,LocalQuantity,Consumed,ActualConsumed,Inventory,ActualInventory,Vintage,Wine,SortWine,Locale,Producer,Varietal,MasterVarietal,Designation,Vineyard,Country,Region,SubRegion,Appellation,PersonalBegin,PersonalEnd,BeginConsume,EndConsume,Source,PNotes,PScore,PScoreSort";

function ctCsv(header, rows) {
  const cols = header.split(",");
  const esc = (v) => (/[",\r\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
  return [header, ...rows.map((r) => cols.map((c) => esc(r[c] ?? "")).join(","))].join("\r\n") + "\r\n";
}

const inventory = parseWineCsv(
  ctCsv(CT_INVENTORY_HEADER, [
    {
      Type: "White", Color: "White", Category: "Dry", Vintage: "2022",
      Wine: "Domaine Exemple Sancerre Les Caillottes", Producer: "Domaine Exemple",
      Country: "France", Region: "Loire Valley", SubRegion: "Upper Loire", Appellation: "Sancerre",
      Varietal: "Sauvignon Blanc", Price: "0", StoreName: "Unknown", PurchaseDate: "1/5/2025",
      BottleNote: "Gift from Sam", MY: "88", BeginConsume: "2024", EndConsume: "2027",
      Location: "Cellar", Bin: "A3", Size: "750ml",
    },
    {
      Type: "Red", Color: "Red", Category: "Dry", Vintage: "2017",
      Wine: "Bodega Ejemplo Cabernet Sauvignon", Producer: "Bodega Ejemplo", Country: "Spain",
      Region: "Catalunya", SubRegion: "Unknown", Appellation: "Penedès", Price: "185", PurchaseDate: "10/4/2025",
      Size: "1.5L",
    },
    { Type: "Orange", Color: "Orange", Category: "Dry", Vintage: "2021", Wine: "Orange Example Rkatsiteli", Producer: "Orange Example" },
    {
      Type: "White - Sparkling", Color: "White", Category: "Sparkling", Vintage: "1001",
      Wine: "Maison Exemple Brut Réserve", Producer: "Maison Exemple", BeginConsume: "9999", EndConsume: "9999",
    },
    { Type: "Rosé - Sparkling", Color: "Rosé", Category: "Sparkling", Vintage: "2020", Wine: "Cantina Esempio Rosé Brut", Producer: "Cantina Esempio" },
    { Type: "White - Sweet/Dessert", Color: "White", Category: "Sweet/Dessert", Vintage: "2015", Wine: "Château Exemple Sauternes", Producer: "Château Exemple" },
    { Type: "Red", Color: "Red", Category: "Dry", Vintage: "2019", Wine: "Crama Exemplu Feteasc&#259; Neagr&#259;", Producer: "Crama Exemplu" },
    { Type: "Red - Fortified", Color: "Red", Category: "Fortified", Vintage: "2000", Wine: "Quinta Exemplo Vintage Port", Producer: "Quinta Exemplo" },
  ])
);
const [sancerre, cab, orange, brut, rose, sauternes, feteasca, port] = inventory.wines;

test("CT Inventory: imports every row", () => {
  assert.equal(inventory.error, null);
  assert.equal(inventory.wines.length, 8);
});

test("CT Inventory: type from Type/Color, mapped onto Cork Dork's types", () => {
  assert.equal(sancerre.type, "white");
  assert.equal(cab.type, "red");
  assert.equal(orange.type, "white"); // no orange type in Cork Dork
  assert.equal(brut.type, "sparkling");
  assert.equal(rose.type, "rosé");
  assert.equal(sauternes.type, "dessert");
  assert.equal(port.type, "dessert"); // fortified
});

test("CT Inventory: drops the producer prefix from the wine name", () => {
  assert.equal(sancerre.name, "Sancerre Les Caillottes");
  assert.equal(sancerre.winery, "Domaine Exemple");
});

test("CT Inventory: ignores the Unknown placeholder, merges sub-region", () => {
  assert.equal(cab.region, "Penedès");
  assert.equal(sancerre.region, "Sancerre, Upper Loire");
  assert.doesNotMatch(sancerre.notes, /Unknown/);
});

test("CT Inventory: 100-point personal score becomes 0-5 user_rating", () => {
  assert.equal(sancerre.user_rating, 4.4);
  assert.equal(cab.user_rating, undefined);
});

test("CT Inventory: notes keep bottle note and where it was; odd sizes noted", () => {
  assert.equal(sancerre.notes, "Gift from Sam\nLocation: Cellar, bin A3");
  assert.equal(cab.notes, "Bottle size: 1.5L");
});

test("CT Inventory: zero price is unknown", () => {
  assert.equal(sancerre.price, undefined);
  assert.equal(cab.price, 185);
});

test("CT Inventory: M/D/YYYY dates become ISO; no invented date", () => {
  assert.equal(sancerre.purchase_date, "2025-01-05");
  assert.equal(cab.purchase_date, "2025-10-04");
  assert.equal(orange.purchase_date, undefined);
});

test("CT Inventory: drink window, and the 1001 / 9999 sentinels", () => {
  assert.equal(sancerre.drink_window, "2024-2027");
  assert.equal(sancerre.drink_by, "2027");
  assert.equal(brut.vintage, undefined);
  assert.equal(brut.drink_window, undefined);
  assert.equal(brut.drink_by, undefined);
});

test("CT Inventory: HTML entities decoded", () => {
  assert.equal(feteasca.name, "Fetească Neagră");
});

test("CT Bottles: consumed bottles skipped and counted; cost and purchase note kept", () => {
  const r = parseWineCsv(ctCsv(CT_BOTTLES_HEADER, [
    { BottleState: "0", Vintage: "2019", Wine: "Drunk Example Merlot", Producer: "Drunk Example", Type: "Red", Quantity: "1", BottleCost: "100" },
    { BottleState: "1", Vintage: "2021", Wine: "Kept Example Chianti Classico", Producer: "Kept Example", Type: "Red",
      Quantity: "1", Store: "Unknown", PurchaseDate: "2/13/2025", BottleCost: "82", PurchaseNote: "-25% BF" },
  ]));
  assert.equal(r.wines.length, 1);
  assert.equal(r.skippedConsumed, 1);
  assert.equal(r.wines[0].name, "Chianti Classico");
  assert.equal(r.wines[0].price, 82);
  assert.equal(r.wines[0].notes, "-25% BF");
});

test("CT Bottles: all consumed explains itself", () => {
  const r = parseWineCsv(ctCsv(CT_BOTTLES_HEADER, [{ BottleState: "0", Wine: "Gone Example Red", Producer: "Gone Example", Type: "Red" }]));
  assert.equal(r.wines.length, 0);
  assert.equal(r.error, "all_consumed");
});

test("CT Available: one record per bottle, full-date windows, PScore", () => {
  const r = parseWineCsv(ctCsv(CT_AVAILABLE_HEADER, [{
    Type: "Red", Color: "Red", Category: "Dry", Inventory: "2", Vintage: "2019",
    Wine: "Cramele Exemplu Solo Quinta", Producer: "Cramele Exemplu",
    BeginConsume: "1/1/2022", EndConsume: "12/31/2027", PScore: "89",
  }]));
  assert.equal(r.wines.length, 2);
  assert.equal(r.wines[0].drink_window, "2022-2027");
  assert.equal(r.wines[0].drink_by, "2027");
  assert.equal(r.wines[0].user_rating, 4.5);
});

test("quantity above the cap is cut and reported", () => {
  const r = parseWineCsv(`Name,Quantity\nCase Example,${MAX_BOTTLES_PER_ROW + 20}\nOne,1\n`);
  assert.equal(r.wines.length, MAX_BOTTLES_PER_ROW + 1);
  assert.equal(r.cappedRows, 1);
});

test("generic sheet: European price, tabs, missing Name column", () => {
  const r = parseWineCsv('Name,Winery,Vintage,Type,Price,Quantity\r\nMonte Example,Ridge Example,2019,Red,"1.234,50",3\r\n');
  assert.equal(r.error, null);
  assert.equal(r.wines.length, 3);
  assert.deepEqual(r.wines[0], { name: "Monte Example", winery: "Ridge Example", vintage: 2019, type: "red", price: 1234.5 });
  assert.equal(parseWineCsv("Name\tType\nExample Blanc\tWhite\n").wines[0].type, "white");
  assert.equal(parseWineCsv("Producer,Vintage\nExample,2020\n").error, "no_name_column");
});

test("Cork Dork export round-trips: ID kept once, Rating stays the Vivino score, location columns kept", () => {
  const header = "ID,Name,Winery,Vintage,Type,Region,Country,Grape Variety,Rating,Ratings Count,Purchase Price,Retail Price,Purchase Date,Drink By,Drink Window,Disposition,Notes,Description,Food Pairings,Alcohol,Cabinet,Row,Col,Zone,Depth,User Rating,Added At";
  const row = 'abc-123,Barolo,Example,2016,red,Piedmont,Italy,Nebbiolo,4.2,812,45,60,2024-03-01,2030,2024-2030,Hold,"line one\nline two",Big,Beef,14%,Section 1,2,3,,1,4,2024-03-02T10:00:00+00:00';
  const r = parseWineCsv("﻿" + header + "\n" + row + "\n");
  assert.equal(r.error, null);
  assert.equal(r.wines.length, 1);
  assert.deepEqual(r.wines[0], {
    id: "abc-123", name: "Barolo", winery: "Example", vintage: 2016, type: "red",
    region: "Piedmont", country: "Italy", grape_variety: "Nebbiolo", rating: 4.2, ratings_count: 812,
    price: 45, retail_price: 60, purchase_date: "2024-03-01", drink_by: "2030", drink_window: "2024-2030",
    disposition: "Hold", notes: "line one\nline two", description: "Big", food_pairings: "Beef",
    alcohol: "14%", cabinet: "Section 1", row: 2, col: 3, depth: 1, user_rating: 4,
    added_at: "2024-03-02T10:00:00+00:00",
  });
});

test("decodeCsvBytes: Windows-1252 fallback and BOM", () => {
  const latin1 = Uint8Array.from("Name,Winery\r\nChâteau Test,Château Exemple\r\n", (c) => c.charCodeAt(0));
  assert.equal(parseWineCsv(decodeCsvBytes(latin1)).wines[0].winery, "Château Exemple");
  const bom = new TextEncoder().encode("﻿Name\r\nBOM Example\r\n");
  assert.equal(parseWineCsv(decodeCsvBytes(bom)).wines[0].name, "BOM Example");
});

test("spirits are typed as spirit, without catching wines", () => {
  for (const t of ["Spirits", "Single Malt Scotch Whisky", "Bourbon", "Rum", "Gin", "Cognac", "spirit", "Añejo Tequila", "Coffee Liqueur"]) {
    assert.equal(resolveWineType(t, undefined, undefined), "spirit", t);
  }
  for (const [t, want] of [["Red - Fortified", "dessert"], ["Virgin Rosé", "rosé"], ["White - Sparkling", "sparkling"], ["Rumbling Red", "red"]]) {
    assert.equal(resolveWineType(t, undefined, undefined), want, t);
  }
});
