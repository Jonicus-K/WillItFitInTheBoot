import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const VALIDATE_ONLY = process.argv.includes('--validate-only');

const VALID_BODY_TYPES = new Set(['hatchback', 'suv', 'estate', 'saloon']);
const BODY_LABELS = {
  hatchback: 'Hatchback',
  suv: 'SUV',
  estate: 'Estate',
  saloon: 'Saloon'
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sha256Short(bufOrStr) {
  return crypto.createHash('sha256').update(bufOrStr).digest('hex').slice(0, 8);
}

function validateCars(cars) {
  if (!Array.isArray(cars) || cars.length === 0) {
    throw new Error('data/cars.json must be a non-empty JSON array.');
  }

  const seenIds = new Set();
  const numericFields = [
    'overall_length',
    'overall_width',
    'overall_height',
    'wheelbase',
    'floor_length_seats_folded',
    'floor_length_seats_up',
    'wheel_arch_width',
    'roof_height',
    'aperture_width',
    'aperture_height',
    'rake_angle_deg'
  ];

  cars.forEach((car, idx) => {
    const label = car && (car.id || car.name) ? `${car.id || car.name}` : `index ${idx}`;
    if (!car || typeof car !== 'object') {
      throw new Error(`Car at index ${idx} is not an object.`);
    }
    if (!car.id || typeof car.id !== 'string' || !/^[a-z0-9-]+$/.test(car.id)) {
      throw new Error(`Car "${label}" has invalid id (must be lowercase alphanumeric/hyphens).`);
    }
    if (seenIds.has(car.id)) {
      throw new Error(`Duplicate car id "${car.id}" in data/cars.json.`);
    }
    seenIds.add(car.id);

    if (!car.name || typeof car.name !== 'string' || !car.name.trim()) {
      throw new Error(`Car "${car.id}" must have a non-empty name.`);
    }
    if (!car.make || typeof car.make !== 'string' || !car.make.trim()) {
      throw new Error(`Car "${car.id}" must have a non-empty make.`);
    }
    if (!car.model || typeof car.model !== 'string' || !car.model.trim()) {
      throw new Error(`Car "${car.id}" must have a non-empty model.`);
    }
    if (!VALID_BODY_TYPES.has(car.body_type)) {
      throw new Error(`Car "${car.id}" has invalid body_type "${car.body_type}".`);
    }

    for (const field of numericFields) {
      const val = car[field];
      if (typeof val !== 'number' || !Number.isFinite(val) || val <= 0) {
        throw new Error(`Car "${car.id}" field "${field}" must be a positive finite number (got ${val}).`);
      }
    }

    if (car.floor_length_seats_folded < car.floor_length_seats_up) {
      throw new Error(`Car "${car.id}" has floor_length_seats_folded (${car.floor_length_seats_folded}) < floor_length_seats_up (${car.floor_length_seats_up}).`);
    }
    if (car.aperture_width > car.overall_width) {
      throw new Error(`Car "${car.id}" has aperture_width (${car.aperture_width}) > overall_width (${car.overall_width}).`);
    }
    if (car.roof_height >= car.overall_height) {
      throw new Error(`Car "${car.id}" has roof_height (${car.roof_height}) >= overall_height (${car.overall_height}).`);
    }
    if (car.rake_angle_deg <= 0 || car.rake_angle_deg >= 80) {
      throw new Error(`Car "${car.id}" has out-of-range rake_angle_deg (${car.rake_angle_deg}).`);
    }
  });
}

function buildTableRows(sortedCars) {
  return sortedCars.map((car) => {
    const bodyLabel = BODY_LABELS[car.body_type] || car.body_type;
    return [
      '                <tr>',
      `                  <td><a href="cars/${escapeHtml(car.id)}/"><strong>${escapeHtml(car.name)}</strong></a></td>`,
      `                  <td><span class="type-pill">${escapeHtml(bodyLabel)}</span></td>`,
      `                  <td>${car.floor_length_seats_folded} cm</td>`,
      `                  <td>${car.floor_length_seats_up} cm</td>`,
      `                  <td>${car.wheel_arch_width} cm</td>`,
      `                  <td>${car.roof_height} cm</td>`,
      `                  <td>${car.aperture_width} × ${car.aperture_height} cm</td>`,
      '                </tr>'
    ].join('\n');
  }).join('\n');
}

function buildCarPageHtml(templateHtml, car) {
  const carUrl = `https://www.willitfitintheboot.co.uk/cars/${car.id}/`;
  const title = `${car.name} Boot Dimensions & 3D Fitment Calculator | Will It Fit In The Boot?`;
  const desc = `Check if TVs, furniture, prams, or appliances fit in a ${car.name}. Boot depth: ${car.floor_length_seats_up} cm seats up (${car.floor_length_seats_folded} cm folded), ${car.wheel_arch_width} cm between arches, ${car.roof_height} cm roof height, ${car.aperture_width} × ${car.aperture_height} cm opening.`;
  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(desc);
  const safeName = escapeHtml(car.name);

  let html = templateHtml;

  // Set base path & preselected car on <html>
  html = html.replace(
    '<html lang="en">',
    `<html lang="en" data-base="../../" data-preselected-car="${escapeHtml(car.id)}">`
  );

  // Page-specific title, meta, canonical, OG, Twitter
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<meta name="description" content="[^"]*">/,
    `<meta name="description" content="${safeDesc}">`
  );
  html = html.replace(
    /<link rel="canonical" href="[^"]*">/,
    `<link rel="canonical" href="${carUrl}">`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*">/,
    `<meta property="og:url" content="${carUrl}">`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*">/,
    `<meta property="og:title" content="${safeTitle}">`
  );
  html = html.replace(
    /<meta property="og:description" content="[^"]*">/,
    `<meta property="og:description" content="${safeDesc}">`
  );
  html = html.replace(
    /<meta name="twitter:url" content="[^"]*">/,
    `<meta name="twitter:url" content="${carUrl}">`
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*">/,
    `<meta name="twitter:title" content="${safeTitle}">`
  );
  html = html.replace(
    /<meta name="twitter:description" content="[^"]*">/,
    `<meta name="twitter:description" content="${safeDesc}">`
  );

  // Rewrite root-relative asset & script/stylesheet URLs for /cars/<id>/
  html = html
    .replaceAll('href="manifest.json"', 'href="../../manifest.json"')
    .replaceAll('href="favicon.ico"', 'href="../../favicon.ico"')
    .replaceAll('href="assets/favicon-48.png"', 'href="../../assets/favicon-48.png"')
    .replaceAll('href="assets/apple-touch-icon.png"', 'href="../../assets/apple-touch-icon.png"')
    .replaceAll('src="assets/logo.webp"', 'src="../../assets/logo.webp"')
    .replace(/href="style\.min\.css(\?v=[^"]*)?"/, (m) => m.replace('href="', 'href="../../'))
    .replace(/src="app\.min\.js(\?v=[^"]*)?"/, (m) => m.replace('src="', 'src="../../'))
    .replaceAll('href="sitemap.xml"', 'href="../../sitemap.xml"')
    .replaceAll('href="cars/', 'href="../');

  // Inject Car structured data right before </head>
  const carLdJson = {
    '@context': 'https://schema.org',
    '@type': 'Car',
    name: car.name,
    brand: { '@type': 'Brand', name: car.make },
    model: car.model,
    bodyType: BODY_LABELS[car.body_type] || car.body_type,
    url: carUrl,
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Boot Floor Length (Seats Up)', value: car.floor_length_seats_up, unitCode: 'CMT' },
      { '@type': 'PropertyValue', name: 'Boot Floor Length (Seats Folded)', value: car.floor_length_seats_folded, unitCode: 'CMT' },
      { '@type': 'PropertyValue', name: 'Width Between Wheel Arches', value: car.wheel_arch_width, unitCode: 'CMT' },
      { '@type': 'PropertyValue', name: 'Interior Roof Height', value: car.roof_height, unitCode: 'CMT' },
      { '@type': 'PropertyValue', name: 'Tailgate Aperture Width', value: car.aperture_width, unitCode: 'CMT' },
      { '@type': 'PropertyValue', name: 'Tailgate Aperture Height', value: car.aperture_height, unitCode: 'CMT' }
    ]
  };
  const jsonLdScript = `  <script type="application/ld+json">\n${JSON.stringify(carLdJson, null, 2).replace(/</g, '\\u003c')}\n  </script>\n</head>`;
  html = html.replace('</head>', jsonLdScript);

  // Pre-populate boot dimensions card & HUD badge for instant SSR visibility
  html = html
    .replace(/id="specs-car-name">[^<]*</, `id="specs-car-name">${safeName}<`)
    .replace(/id="spec-floor">[^<]*</, `id="spec-floor">${car.floor_length_seats_up} cm<`)
    .replace(/id="spec-arches">[^<]*</, `id="spec-arches">${car.wheel_arch_width} cm<`)
    .replace(/id="spec-roof">[^<]*</, `id="spec-roof">${car.roof_height} cm<`)
    .replace(/id="spec-aperture">[^<]*</, `id="spec-aperture">${car.aperture_width} × ${car.aperture_height} cm<`)
    .replace(/id="hud-body-type" class="body-type-pill">[^<]*</, `id="hud-body-type" class="body-type-pill">${escapeHtml(car.body_type.toUpperCase())}<`);

  return html;
}

function buildSitemapXml(sortedCars, lastmod) {
  const urls = [
    `  <url>\n    <loc>https://www.willitfitintheboot.co.uk/</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>`
  ];

  sortedCars.forEach((car) => {
    urls.push(
      `  <url>\n    <loc>https://www.willitfitintheboot.co.uk/cars/${escapeHtml(car.id)}/</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>`
    );
  });

  ['65-tv-box', '55-tv-box', 'washing-machine', 'ikea-bookcase'].forEach((item) => {
    urls.push(
      `  <url>\n    <loc>https://www.willitfitintheboot.co.uk/?item=${item}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>`
    );
  });

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

async function main() {
  const carsPath = path.join(ROOT_DIR, 'data', 'cars.json');
  const carsRaw = fs.readFileSync(carsPath, 'utf8');
  const cars = JSON.parse(carsRaw);

  validateCars(cars);
  console.log(`Validated ${cars.length} vehicles in data/cars.json.`);

  if (VALIDATE_ONLY) {
    process.exit(0);
  }

  // Minify app.js & style.css via esbuild
  const jsSrcPath = path.join(ROOT_DIR, 'app.js');
  const jsMinPath = path.join(ROOT_DIR, 'app.min.js');
  const cssSrcPath = path.join(ROOT_DIR, 'style.css');
  const cssMinPath = path.join(ROOT_DIR, 'style.min.css');

  await esbuild.build({
    entryPoints: [jsSrcPath],
    outfile: jsMinPath,
    minify: true,
    target: ['es2020'],
    charset: 'utf8'
  });

  await esbuild.build({
    entryPoints: [cssSrcPath],
    outfile: cssMinPath,
    minify: true,
    target: ['es2020'],
    charset: 'utf8'
  });

  const jsOrigSize = fs.statSync(jsSrcPath).size;
  const jsMinBuf = fs.readFileSync(jsMinPath);
  const cssOrigSize = fs.statSync(cssSrcPath).size;
  const cssMinBuf = fs.readFileSync(cssMinPath);

  const jsHash = sha256Short(jsMinBuf);
  const cssHash = sha256Short(cssMinBuf);
  const dataHash = sha256Short(carsRaw);

  const modelsDir = path.join(ROOT_DIR, 'models');
  const glbBuffers = fs.readdirSync(modelsDir)
    .filter((f) => f.endsWith('.glb'))
    .sort()
    .map((f) => fs.readFileSync(path.join(modelsDir, f)));
  const modelHash = sha256Short(Buffer.concat(glbBuffers));

  // Sort cars alphabetically for table, sitemap, and static pages
  const sortedCars = [...cars].sort((a, b) =>
    a.name.localeCompare(b.name, 'en', { sensitivity: 'base', numeric: true })
  );

  // Update index.html
  const indexPath = path.join(ROOT_DIR, 'index.html');
  let indexHtml = fs.readFileSync(indexPath, 'utf8');

  const startMarker = '<!-- GENERATED:CARS_TABLE_START -->';
  const endMarker = '<!-- GENERATED:CARS_TABLE_END -->';
  const startIdx = indexHtml.indexOf(startMarker);
  const endIdx = indexHtml.indexOf(endMarker);
  if (startIdx < 0 || endIdx < 0 || endIdx <= startIdx) {
    throw new Error('Could not find GENERATED:CARS_TABLE_START/END markers in index.html');
  }

  const generatedRows = buildTableRows(sortedCars);
  indexHtml =
    indexHtml.slice(0, startIdx + startMarker.length) +
    '\n' +
    generatedRows +
    '\n' +
    indexHtml.slice(endIdx);

  indexHtml = indexHtml
    .replace(/<meta name="wib-data-version" content="[^"]*">/, `<meta name="wib-data-version" content="${dataHash}">`)
    .replace(/<meta name="wib-model-version" content="[^"]*">/, `<meta name="wib-model-version" content="${modelHash}">`)
    .replace(/href="style\.min\.css(\?v=[^"]*)?"/, `href="style.min.css?v=${cssHash}"`)
    .replace(/src="app\.min\.js(\?v=[^"]*)?"/, `src="app.min.js?v=${jsHash}"`)
    .replace(/Check All \d+ Cars →/g, `Check All ${cars.length} Cars →`)
    .replace(/All Cars \(\d+\)/g, `All Cars (${cars.length})`);

  fs.writeFileSync(indexPath, indexHtml, 'utf8');

  // Generate static pages under cars/<id>/index.html and prune stale ones
  const carsOutDir = path.join(ROOT_DIR, 'cars');
  fs.mkdirSync(carsOutDir, { recursive: true });
  const activeIds = new Set(sortedCars.map((c) => c.id));

  for (const entry of fs.readdirSync(carsOutDir, { withFileTypes: true })) {
    if (entry.isDirectory() && !activeIds.has(entry.name)) {
      fs.rmSync(path.join(carsOutDir, entry.name), { recursive: true, force: true });
    }
  }

  for (const car of sortedCars) {
    const dir = path.join(carsOutDir, car.id);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), buildCarPageHtml(indexHtml, car), 'utf8');
  }

  // Regenerate sitemap.xml
  const today = new Date().toISOString().slice(0, 10);
  fs.writeFileSync(path.join(ROOT_DIR, 'sitemap.xml'), buildSitemapXml(sortedCars, today), 'utf8');

  console.log(`app.js: ${jsOrigSize.toLocaleString()} -> app.min.js: ${jsMinBuf.length.toLocaleString()} bytes (v=${jsHash})`);
  console.log(`style.css: ${cssOrigSize.toLocaleString()} -> style.min.css: ${cssMinBuf.length.toLocaleString()} bytes (v=${cssHash})`);
  console.log(`Generated ${sortedCars.length} static car pages under cars/<id>/index.html and updated sitemap.xml.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
