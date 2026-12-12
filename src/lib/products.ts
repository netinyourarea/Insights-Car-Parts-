import fordCoyoteImage from "@/assets/product-v8-crate-engine.jpg";
import hondaK24Image from "@/assets/product-cast-iron-inline-4.jpg";
import subaruEJ255Image from "@/assets/product-forged-turbo-short-block.jpg";
import toyota2GRImage from "@/assets/product-refurbished-v6.jpg";
import ls3EngineImage from "@/assets/engine-closeup.jpg";
import ford10R80Image from "@/assets/product-10-speed-automatic.jpg";
import toyotaU660EImage from "@/assets/product-transfer-case.jpg";
import hondaTypeRTransmissionImage from "@/assets/product-close-ratio-6-speed.jpg";
import bremboBrakeImage from "@/assets/product-brake-rotor-caliper.jpg";
import garrettTurboImage from "@/assets/product-turbocharger.jpg";
import bilsteinCoiloverImage from "@/assets/product-coilover-kit.jpg";
import densoAlternatorImage from "@/assets/product-denso-alternator.jpg";
import boschFuelPumpImage from "@/assets/product-bosch-fuel-pump.jpg";

export type Category = {
  slug: string;
  name: string;
  icon: string;
  blurb: string;
  featured: boolean;
};

export const CATEGORIES: Category[] = [
  {
    slug: "engines",
    name: "Engines",
    icon: "Cog",
    blurb: "Tested OEM and performance engines",
    featured: true,
  },
  {
    slug: "transmissions",
    name: "Transmissions",
    icon: "Settings2",
    blurb: "Verified automatic and manual assemblies",
    featured: true,
  },
  {
    slug: "other-parts",
    name: "Other Parts",
    icon: "Wrench",
    blurb: "Inspected components for your build",
    featured: true,
  },
];

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  manufacturer: string;
  oem: string;
  sku: string;
  condition: string;
  compatibility: string[];
  warranty: string;
  stock: "In Stock" | "Low Stock" | "Call to Confirm";
  shortSpec: string;
  image: string;
  imageAlt?: string;
  imageCredit?: {
    creator: string;
    sourceUrl: string;
    license: string;
    licenseUrl: string;
    changes?: string;
  };
  specs: Record<string, string>;
};

const image = (photo: string) =>
  `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=1200&q=85`;

const catalog: Omit<Product, "id" | "slug" | "sku">[] = [
  {
    name: "Ford Coyote 5.0L V8 Engine",
    category: "engines",
    manufacturer: "Ford",
    oem: "JL3E-6006-BA",
    condition: "Tested OEM Long Block",
    compatibility: ["Ford Mustang GT 2018-2023", "Ford F-150 2018-2020"],
    warranty: "1-Year Parts & Labor / Unlimited Miles",
    stock: "In Stock",
    shortSpec: "5.0L V8 · Compression tested · 460 hp platform",
    image: fordCoyoteImage,
    specs: {
      "Engine displacement": "5.0L",
      "Engine code": "Coyote (Gen 3)",
      Cylinders: "V8",
      Mileage: "Mileage verified at quote",
      Condition: "Compression and leak-down tested",
      "Shipping dimensions": "48 × 40 × 42 in, crated",
    },
  },
  {
    name: "Honda K24Z3 2.4L DOHC i-VTEC Engine",
    category: "engines",
    manufacturer: "Honda",
    oem: "10002-R40-A00",
    condition: "Grade A Tested",
    compatibility: ["Honda Accord EX 2008-2012", "Honda Accord LX 2008-2012"],
    warranty: "1-Year Parts & Labor / Unlimited Miles",
    stock: "In Stock",
    shortSpec: "2.4L inline-4 · DOHC i-VTEC · Tested assembly",
    image: hondaK24Image,
    specs: {
      "Engine displacement": "2.4L",
      "Engine code": "K24Z3",
      Cylinders: "Inline-4",
      Mileage: "Mileage verified at quote",
      Condition: "Grade A, tested OEM assembly",
      "Shipping dimensions": "40 × 36 × 36 in, crated",
    },
  },
  {
    name: "Subaru EJ255 2.5L Turbo Engine",
    category: "engines",
    manufacturer: "Subaru",
    oem: "10100AC650",
    condition: "Tested OEM Long Block",
    compatibility: ["Subaru WRX 2008-2014", "Subaru Forester XT 2009-2013"],
    warranty: "1-Year Parts & Labor / Unlimited Miles",
    stock: "Low Stock",
    shortSpec: "2.5L turbo flat-4 · Leak-down checked",
    image: subaruEJ255Image,
    specs: {
      "Engine displacement": "2.5L",
      "Engine code": "EJ255",
      Cylinders: "Horizontally opposed 4",
      Induction: "Turbocharged",
      Condition: "Long block, leak-down checked",
      "Shipping dimensions": "40 × 36 × 36 in, crated",
    },
  },
  {
    name: "Toyota 2GR-FE 3.5L V6 Engine",
    category: "engines",
    manufacturer: "Toyota",
    oem: "19000-0P190",
    condition: "Grade A Tested",
    compatibility: [
      "Toyota Camry 2007-2017",
      "Toyota Highlander 2008-2016",
      "Toyota RAV4 2009-2012",
    ],
    warranty: "1-Year Parts & Labor / Unlimited Miles",
    stock: "In Stock",
    shortSpec: "3.5L V6 · Dual VVT-i · Verified compression",
    image: toyota2GRImage,
    specs: {
      "Engine displacement": "3.5L",
      "Engine code": "2GR-FE",
      Cylinders: "V6",
      Mileage: "Mileage verified at quote",
      Condition: "Grade A, compression tested",
      "Shipping dimensions": "44 × 40 × 40 in, crated",
    },
  },
  {
    name: "Chevrolet LS3 6.2L V8 Crate Engine",
    category: "engines",
    manufacturer: "Chevrolet Performance",
    oem: "19301326",
    condition: "Remanufactured Complete",
    compatibility: ["Chevrolet Camaro SS 2010-2015", "Chevrolet Corvette 2008-2013"],
    warranty: "1-Year Parts & Labor / Unlimited Miles",
    stock: "Call to Confirm",
    shortSpec: "6.2L V8 · Aluminum block · 430 hp configuration",
    image: ls3EngineImage,
    specs: {
      "Engine displacement": "6.2L",
      "Engine code": "LS3",
      Cylinders: "V8",
      Output: "430 hp (application dependent)",
      Condition: "Remanufactured complete engine",
      "Shipping dimensions": "44 × 40 × 40 in, crated",
    },
  },
  {
    name: "GM 6L80 6-Speed Automatic Transmission",
    category: "transmissions",
    manufacturer: "General Motors",
    oem: "24259820",
    condition: "Grade A Tested",
    compatibility: [
      "Chevrolet Silverado 1500 2007-2013",
      "Chevrolet Tahoe 2007-2014",
      "GMC Sierra 1500 2007-2013",
    ],
    warranty: "1-Year Parts & Labor / Unlimited Miles",
    stock: "In Stock",
    shortSpec: "6-speed automatic · 4WD application verified by VIN",
    image: image("photo-1519641471654-76ce0107ad1b"),
    specs: {
      "Transmission code": "6L80",
      Type: "Automatic",
      Gears: "6",
      Drive: "Application-specific 2WD / 4WD",
      Condition: "Bench tested, fluid inspected",
      "Shipping dimensions": "38 × 36 × 34 in, crated",
    },
  },
  {
    name: "Ford 10R80 10-Speed Automatic Transmission",
    category: "transmissions",
    manufacturer: "Ford",
    oem: "JL3Z-7000-B",
    condition: "Tested OEM Assembly",
    compatibility: ["Ford F-150 2018-2020", "Ford Mustang 2018-2020"],
    warranty: "1-Year Parts & Labor / Unlimited Miles",
    stock: "In Stock",
    shortSpec: "10-speed automatic · Mechatronic configuration VIN verified",
    image: ford10R80Image,
    specs: {
      "Transmission code": "10R80",
      Type: "Automatic",
      Gears: "10",
      Drive: "RWD / 4WD; verify by VIN",
      Condition: "Tested OEM assembly",
      "Shipping dimensions": "38 × 36 × 34 in, crated",
    },
  },
  {
    name: "ZF 8HP70 8-Speed Automatic Transmission",
    category: "transmissions",
    manufacturer: "ZF",
    oem: "8HP70-1068",
    condition: "Remanufactured Complete",
    compatibility: ["BMW 5 Series 2011-2016", "BMW X5 2011-2018", "Jeep Grand Cherokee 2012-2020"],
    warranty: "1-Year Parts & Labor / Unlimited Miles",
    stock: "Low Stock",
    shortSpec: "8-speed automatic · Torque-converter unit",
    image: image("photo-1549317661-bd32c8ce0db2"),
    specs: {
      "Transmission code": "8HP70",
      Type: "Automatic",
      Gears: "8",
      Drive: "Application-specific RWD / AWD",
      Condition: "Remanufactured, bench tested",
      "Shipping dimensions": "38 × 36 × 34 in, crated",
    },
  },
  {
    name: "Toyota Aisin U660E 6-Speed Automatic",
    category: "transmissions",
    manufacturer: "Aisin",
    oem: "35010-33130",
    condition: "Grade A Tested",
    compatibility: [
      "Toyota Camry V6 2007-2011",
      "Toyota Avalon 2007-2012",
      "Lexus ES 350 2007-2012",
    ],
    warranty: "1-Year Parts & Labor / Unlimited Miles",
    stock: "In Stock",
    shortSpec: "U660E 6-speed automatic · Application checked by VIN",
    image: toyotaU660EImage,
    specs: {
      "Transmission code": "U660E",
      Type: "Automatic",
      Gears: "6",
      Drive: "FWD",
      Condition: "Grade A, bench tested",
      "Shipping dimensions": "38 × 36 × 34 in, crated",
    },
  },
  {
    name: "Honda Civic Type R 6-Speed Manual Transmission",
    category: "transmissions",
    manufacturer: "Honda",
    oem: "20011-5BF-A00",
    condition: "Tested OEM Assembly",
    compatibility: ["Honda Civic Type R FK8 2017-2021"],
    warranty: "1-Year Parts & Labor / Unlimited Miles",
    stock: "Call to Confirm",
    shortSpec: "6-speed manual · Limited-slip differential application",
    image: hondaTypeRTransmissionImage,
    specs: {
      "Transmission code": "FK8 6MT",
      Type: "Manual",
      Gears: "6",
      Drive: "FWD",
      Condition: "Tested OEM assembly",
      "Shipping dimensions": "34 × 32 × 30 in, crated",
    },
  },
  {
    name: "Brembo GT 6-Piston Big Brake Caliper Kit",
    category: "other-parts",
    manufacturer: "Brembo",
    oem: "1N1.8005A",
    condition: "New Performance",
    compatibility: [
      "Ford Mustang GT 2015-2023 (application dependent)",
      "Chevrolet Camaro SS 2016-2023 (application dependent)",
    ],
    warranty: "1-Year Parts & Labor / Unlimited Miles",
    stock: "In Stock",
    shortSpec: "6-piston front calipers · Confirm rotor and wheel clearance",
    image: bremboBrakeImage,
    specs: {
      Pistons: "6 per caliper",
      Position: "Front axle kit",
      Finish: "Brembo red",
      Condition: "New performance kit",
      "Shipping dimensions": "24 × 18 × 14 in, boxed",
    },
  },
  {
    name: "Denso High-Output Alternator 150A",
    category: "other-parts",
    manufacturer: "Denso",
    oem: "210-0712",
    condition: "New OEM",
    compatibility: [
      "Toyota Tacoma 2005-2015 (engine dependent)",
      "Toyota 4Runner 2003-2009 (engine dependent)",
    ],
    warranty: "1-Year Parts & Labor / Unlimited Miles",
    stock: "In Stock",
    shortSpec: "150A · 12V · Connector and pulley verified by VIN",
    image: densoAlternatorImage,
    imageAlt: "Representative automotive alternator",
    imageCredit: {
      creator: "Zinnsoldat / Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Automotive_alternator._Terminals.jpg",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      changes: "resized and compressed for web",
    },
    specs: {
      Output: "150A",
      Voltage: "12V",
      Pulley: "Vehicle-specific",
      Condition: "New OEM",
      "Shipping dimensions": "10 × 9 × 8 in, boxed",
    },
  },
  {
    name: "Garrett G30-770 Dual Ball-Bearing Turbocharger",
    category: "other-parts",
    manufacturer: "Garrett Motion",
    oem: "880547-5003S",
    condition: "New Performance",
    compatibility: ["Universal motorsport fitment; manifold and calibration required"],
    warranty: "1-Year Parts & Labor / Unlimited Miles",
    stock: "In Stock",
    shortSpec: "G-Series dual ball bearing · 770 hp rated airflow range",
    image: garrettTurboImage,
    specs: {
      Model: "G30-770",
      Bearing: "Dual ball bearing",
      Compressor: "58 mm inducer",
      Condition: "New performance component",
      "Shipping dimensions": "14 × 12 × 12 in, boxed",
    },
  },
  {
    name: "Bilstein B16 PSS10 Coilover Suspension System",
    category: "other-parts",
    manufacturer: "Bilstein",
    oem: "48-229894",
    condition: "New Performance",
    compatibility: ["BMW 3 Series F30 2012-2018 (verify body and axle configuration)"],
    warranty: "1-Year Parts & Labor / Unlimited Miles",
    stock: "Call to Confirm",
    shortSpec: "Height adjustable · 10-way damping adjustment",
    image: bilsteinCoiloverImage,
    specs: {
      System: "B16 PSS10",
      Adjustment: "10-way damping",
      Axles: "Front and rear kit",
      Condition: "New performance system",
      "Shipping dimensions": "42 × 16 × 14 in, boxed",
    },
  },
  {
    name: "Bosch High-Pressure Direct Injection Fuel Pump",
    category: "other-parts",
    manufacturer: "Bosch",
    oem: "0261520149",
    condition: "New OEM",
    compatibility: [
      "Volkswagen Golf GTI 2015-2021 2.0T (engine code dependent)",
      "Audi A3 2015-2020 2.0T (engine code dependent)",
    ],
    warranty: "1-Year Parts & Labor / Unlimited Miles",
    stock: "In Stock",
    shortSpec: "Direct injection high-pressure pump · VIN fitment required",
    image: boschFuelPumpImage,
    imageAlt: "Representative high-pressure automotive fuel pump",
    imageCredit: {
      creator: "PHGCOM / Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:High_pressure_fuel_pump.JPG",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    },
    specs: {
      System: "Gasoline direct injection",
      Manufacturer: "Bosch",
      Placement: "Engine-mounted high-pressure pump",
      Condition: "New OEM",
      "Shipping dimensions": "10 × 8 × 7 in, boxed",
    },
  },
];

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export const PRODUCTS: Product[] = catalog.map((product, index) => {
  const id = String(1001 + index);
  return {
    ...product,
    id,
    slug: `${slugify(product.name)}-${id}`,
    sku: `ICP-${product.category.slice(0, 3).toUpperCase()}-${id}`,
  };
});

export function getProduct(slug: string) {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getCategory(slug: string) {
  return CATEGORIES.find((category) => category.slug === slug);
}

export function productsByCategory(slug: string) {
  return PRODUCTS.filter((product) => product.category === slug);
}

export const MAKES_LIST = [
  "Acura",
  "Audi",
  "BMW",
  "Chevrolet",
  "Ford",
  "Honda",
  "Jeep",
  "Lexus",
  "Subaru",
  "Toyota",
  "Volkswagen",
];
