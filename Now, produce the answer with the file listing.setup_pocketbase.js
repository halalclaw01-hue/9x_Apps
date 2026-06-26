// setup_pocketbase.js
// Run with: node setup_pocketbase.js
// Requires Node.js 18+ (native fetch)

const PB_URL = 'http://localhost:8090';

async function api(method, path, body, token) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(`${PB_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(`API error ${res.status}: ${JSON.stringify(data)}`);
  }
  return data;
}

async function getCollectionSchema(collectionName, token) {
  return await api('GET', `/api/collections/${collectionName}`, null, token);
}

function mergeFields(existingFields, newFields) {
  const existingNames = new Set(existingFields.map(f => f.name));
  const merged = [...existingFields];
  for (const nf of newFields) {
    if (!existingNames.has(nf.name)) {
      merged.push(nf);
    }
  }
  return merged;
}

async function main() {
  console.log('=== FASA 4: PocketBase Foundation Setup ===\n');

  // 1. Authenticate superuser
  console.log('1. Authenticating superuser...');
  let token;
  try {
    const authRes = await api('POST', '/api/collections/_superusers/auth-with-password', {
      identity: 'admin@tendertrak.com',
      password: 'admin123',
    });
    token = authRes.token;
    console.log('   Superuser token obtained.');
  } catch (e) {
    console.error('   Failed to authenticate superuser:', e.message);
    process.exit(1);
  }

  // 2. Create branches collection
  console.log('\n2. Creating branches collection...');
  let branchesColId;
  try {
    const col = await api('POST', '/api/collections', {
      name: 'branches',
      type: 'base',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'code', type: 'text', required: true, unique: true },
        { name: 'address', type: 'text', required: false },
        { name: 'phone', type: 'text', required: false },
        { name: 'is_active', type: 'bool', required: false },
      ],
    }, token);
    branchesColId = col.id;
    console.log('   Branches collection created, id:', branchesColId);
  } catch (e) {
    console.error('   Failed to create branches collection:', e.message);
    process.exit(1);
  }

  // 3. Seed branches
  console.log('\n3. Seeding branches...');
  const branchData = [
    { name: 'Cawangan Utama', code: 'HQ', address: 'No 1, Jalan Business' },
    { name: 'Cawangan Utara', code: 'BR01', address: 'No 2, Jalan Utara' },
    { name: 'Cawangan Selatan', code: 'BR02', address: 'No 3, Jalan Selatan' },
  ];
  const branchIds = {};
  for (const b of branchData) {
    try {
      const rec = await api('POST', `/api/collections/branches/records`, b, token);
      branchIds[b.code] = rec.id;
      console.log(`   Branch "${b.name}" created, id: ${rec.id}`);
    } catch (e) {
      console.error(`   Failed to create branch "${b.name}":`, e.message);
    }
  }

  // 4. Create zones collection
  console.log('\n4. Creating zones collection...');
  let zonesColId;
  try {
    const col = await api('POST', '/api/collections', {
      name: 'zones',
      type: 'base',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'code', type: 'text', required: true },
        { name: 'branch_id', type: 'relation', collectionId: branchesColId, required: true },
        { name: 'is_active', type: 'bool', required: false },
      ],
    }, token);
    zonesColId = col.id;
    console.log('   Zones collection created, id:', zonesColId);
  } catch (e) {
    console.error('   Failed to create zones collection:', e.message);
    process.exit(1);
  }

  // 5. Seed zones (under HQ branch)
  console.log('\n5. Seeding zones...');
  const hqId = branchIds['HQ'];
  if (!hqId) {
    console.error('   HQ branch not found, cannot create zones.');
    process.exit(1);
  }
  const zoneData = [
    { name: 'Zon A', code: 'ZA-HQ', branch_id: hqId },
    { name: 'Zon B', code: 'ZB-HQ', branch_id: hqId },
  ];
  const zoneIds = {};
  for (const z of zoneData) {
    try {
      const rec = await api('POST', `/api/collections/zones/records`, z, token);
      zoneIds[z.code] = rec.id;
      console.log(`   Zone "${z.name}" created, id: ${rec.id}`);
    } catch (e) {
      console.error(`   Failed to create zone "${z.name}":`, e.message);
    }
  }

  // 6. Create products collection
  console.log('\n6. Creating products collection...');
  let productsColId;
  try {
    const col = await api('POST', '/api/collections', {
      name: 'products',
      type: 'base',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'sku', type: 'text', required: true, unique: true },
        { name: 'category', type: 'text', required: false },
        { name: 'unit_price', type: 'number', required: false },
        { name: 'unit', type: 'text', required: false },
        { name: 'is_active', type: 'bool', required: false },
      ],
    }, token);
    productsColId = col.id;
    console.log('   Products collection created, id:', productsColId);
  } catch (e) {
    console.error('   Failed to create products collection:', e.message);
    process.exit(1);
  }

  // 7. Seed products
  console.log('\n7. Seeding products...');
  const productData = [
    { name: 'Beras Super 5kg', sku: 'BR-S5', category: 'Beras', unit_price: 15.00, unit: 'unit' },
    { name: 'Gula Putih 1kg', sku: 'GP-1', category: 'Gula', unit_price: 2.80, unit: 'kg' },
    { name: 'Minyak Masak 5kg', sku: 'MM-5', category: 'Minyak', unit_price: 30.00, unit: 'unit' },
  ];
  const productIds = {};
  for (const p of productData) {
    try {
      const rec = await api('POST', `/api/collections/products/records`, p, token);
      productIds[p.sku] = rec.id;
      console.log(`   Product "${p.name}" created, id: ${rec.id}`);
    } catch (e) {
      console.error(`   Failed to create product "${p.name}":`, e.message);
    }
  }

  // 8. Update users collection (add new fields)
  console.log('\n8. Updating users collection...');
  try {
    // Get current schema
    const usersSchema = await getCollectionSchema('users', token);
    const existingFields = usersSchema.fields || [];

    const newFields = [
      { name: 'role', type: 'select', options: ['super_admin','admin','finance_user','sales_route_user','tender_user','rahmah_user','management_viewer'], required: false },
      { name: 'channel', type: 'select', options: ['sales_route','tender','jualan_rahmah','all'], required: false },
      { name: 'branch_id', type: 'relation', collectionId: branchesColId, required: false },
      { name: 'zone_id', type: 'relation', collectionId: zonesColId, required: false },
      { name: 'phone', type: 'text', required: false },
      { name: 'employee_id', type: 'text', required: false },
      { name: 'is_active', type: 'bool', required: false },
      { name: 'avatar', type: 'file', required: false, maxSize: 5242880, mimeTypes: ['image/jpeg','image/png'] },
      { name: 'last_login', type: 'date', required: false },
    ];

    const mergedFields = mergeFields(existingFields, newFields);

    await api('PATCH', '/api/collections/users', {
      fields: mergedFields,
    }, token);
    console.log('   Users collection updated successfully.');
  } catch (e) {
    console.error('   Failed to update users collection:', e.message);
    process.exit(1);
  }

  // 9. Seed users
  console.log('\n9. Seeding users...');
  const userData = [
    { name: 'Admin User', email: 'admin@9xapps.com', role: 'admin', channel: 'all', password: 'admin123', passwordConfirm: 'admin123', branch_id: hqId },
    { name: 'Finance User', email: 'finance@9xapps.com', role: 'finance_user', channel: 'all', password: 'finance123', passwordConfirm: 'finance123', branch_id: hqId },
    { name: 'Salesman A', email: 'sales1@9xapps.com', role: 'sales_route_user', channel: 'sales_route', password: 'sales123', passwordConfirm: 'sales123', branch_id: hqId },
    { name: 'Salesman B', email: 'sales2@9xapps.com', role: 'sales_route_user', channel: 'sales_route', password: 'sales123', passwordConfirm: 'sales123', branch_id: hqId },
    { name: 'Tender Exec A', email: 'tender1@9xapps.com', role: 'tender_user', channel: 'tender', password: 'tender123', passwordConfirm: 'tender123', branch_id: hqId },
    { name: 'Tender Exec B', email: 'tender2@9xapps.com', role: 'tender_user', channel: 'tender', password: 'tender123', passwordConfirm: 'tender123', branch_id: hqId },
    { name: 'Rahmah Staff A', email: 'rahmah1@9xapps.com', role: 'rahmah_user', channel: 'jualan_rahmah', password: 'rahmah123', passwordConfirm: 'rahmah123', branch_id: hqId },
    { name: 'Rahmah Staff B', email: 'rahmah2@9xapps.com', role: 'rahmah_user', channel: 'jualan_rahmah', password: 'rahmah123', passwordConfirm: 'rahmah123', branch_id: hqId },
    { name: 'Management Viewer', email: 'mgmt@9xapps.com', role: 'management_viewer', channel: 'all', password: 'mgmt123', passwordConfirm: 'mgmt123', branch_id: hqId },
  ];
  const userIds = {};
  for (const u of userData) {
    try {
      const rec = await api('POST', `/api/collections/users/records`, u, token);
      userIds[u.email] = rec.id;
      console.log(`   User "${u.name}" created, id: ${rec.id}`);
    } catch (e) {
      console.error(`   Failed to create user "${u.name}":`, e.message);
    }
  }

  // Summary
  console.log('\n=== SETUP SUMMARY ===');
  console.log(`Branches created: ${Object.keys(branchIds).length}/3`);
  console.log(`Zones created: ${Object.keys(zoneIds).length}/2`);
  console.log(`Products created: ${Object.keys(productIds).length}/3`);
  console.log(`Users created: ${Object.keys(userIds).length}/9`);
  console.log('\nSetup completed.');
}

main().catch(e => {
  console.error('Unhandled error:', e);
  process.exit(1);
});
