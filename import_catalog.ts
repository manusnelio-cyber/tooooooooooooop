import { initializeApp as initializeAdminApp, getApps as getAdminApps } from 'firebase-admin/app';
import { getFirestore as getAdminFirestore } from 'firebase-admin/firestore';
import { initializeApp as initializeClientApp, getApps as getClientApps } from 'firebase/app';
import { getFirestore as getClientFirestore, doc, writeBatch, setDoc } from 'firebase/firestore';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';

// Load environmental variables
dotenv.config();

// Resolve paths
const catalogPath = path.join(process.cwd(), 'src', 'assets', 'food_catalog_2200_pt_br.json');

async function importCatalog() {
  if (!fs.existsSync(catalogPath)) {
    console.error(`❌ Catálogo de alimentos não encontrado em: ${catalogPath}`);
    return;
  }

  console.log('📖 Lendo arquivo JSON do catálogo...');
  const fileData = fs.readFileSync(catalogPath, 'utf8');
  const catalog = JSON.parse(fileData);
  const foods = catalog.foods || [];

  if (foods.length === 0) {
    console.error('⚠️ Nenhum alimento encontrado no arquivo do catálogo.');
    return;
  }

  console.log(`🚀 Iniciando importação de ${foods.length} alimentos para o Firestore...`);

  // Detect which initialization mode to use
  let mode: 'admin' | 'client' = 'admin';
  let adminDb: any = null;
  let clientDb: any = null;

  try {
    // Attempt Admin SDK initialization
    if (getAdminApps().length === 0) {
      initializeAdminApp();
    }
    adminDb = getAdminFirestore();
    console.log('🔌 Conectado via Firebase Admin SDK.');
  } catch (adminError) {
    console.log('⚠️ Não foi possível iniciar via Firebase Admin SDK (sem credenciais de serviço).');
    console.log('🔄 Tentando fallback para o Firebase Client SDK...');
    
    // Attempt Client Web SDK initialization
    const firebaseConfig = {
      apiKey: process.env.VITE_FIREBASE_API_KEY,
      authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
      projectId: process.env.VITE_FIREBASE_PROJECT_ID,
      storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
      appId: process.env.VITE_FIREBASE_APP_ID,
    };

    if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
      console.error('❌ Falha crítica: Nenhuma credencial do Firebase configurada no arquivo de ambiente (.env).');
      console.error('Por favor, defina VITE_FIREBASE_API_KEY e VITE_FIREBASE_PROJECT_ID.');
      return;
    }

    try {
      const clientApp = getClientApps().length === 0 ? initializeClientApp(firebaseConfig) : getClientApps()[0];
      clientDb = getClientFirestore(clientApp);
      mode = 'client';
      console.log('🔌 Conectado com sucesso via Firebase Client SDK.');
    } catch (clientError: any) {
      console.error('❌ Erro crítico ao inicializar o Firebase Client SDK:', clientError.message);
      return;
    }
  }

  // Define write chunk batching (Firestore supports up to 500 operations per batch)
  const chunkSize = 500;
  let successCount = 0;

  for (let i = 0; i < foods.length; i += chunkSize) {
    const chunk = foods.slice(i, i + chunkSize);
    
    if (mode === 'admin' && adminDb) {
      // Admin batch upload
      const batch = adminDb.batch();
      for (const food of chunk) {
        const foodRef = adminDb.collection('foods').doc(food.id);
        batch.set(foodRef, {
          name_pt_br: food.name_pt_br || '',
          name_en: food.name_en || '',
          category: food.category || '',
          kcal_per_100g: Number(food.kcal_per_100g) || 0,
          protein_g_per_100g: Number(food.protein_g_per_100g) || 0,
          carbs_g_per_100g: Number(food.carbs_g_per_100g) || 0,
          fat_g_per_100g: Number(food.fat_g_per_100g) || 0,
          fiber_g_per_100g: Number(food.fiber_g_per_100g) || 0,
          default_portion_g: Number(food.default_portion_g) || 100,
          aliases: food.aliases || []
        });
      }
      await batch.commit();
    } else if (mode === 'client' && clientDb) {
      // Client batch upload
      const batch = writeBatch(clientDb);
      for (const food of chunk) {
        const foodRef = doc(clientDb, 'foods', food.id);
        batch.set(foodRef, {
          name_pt_br: food.name_pt_br || '',
          name_en: food.name_en || '',
          category: food.category || '',
          kcal_per_100g: Number(food.kcal_per_100g) || 0,
          protein_g_per_100g: Number(food.protein_g_per_100g) || 0,
          carbs_g_per_100g: Number(food.carbs_g_per_100g) || 0,
          fat_g_per_100g: Number(food.fat_g_per_100g) || 0,
          fiber_g_per_100g: Number(food.fiber_g_per_100g) || 0,
          default_portion_g: Number(food.default_portion_g) || 100,
          aliases: food.aliases || []
        });
      }
      await batch.commit();
    }

    successCount += chunk.length;
    console.log(`📊 Progresso: ${successCount} de ${foods.length} alimentos importados...`);
  }

  console.log('✓ 🎉 Todos os alimentos foram importados para o Firestore com sucesso!');
}

importCatalog().catch((error) => {
  console.error('❌ Ocorreu um erro durante a importação do catálogo:', error);
});
