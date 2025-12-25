import { ID } from "react-native-appwrite";
import { appwrite_Config, databases, storage } from "./appwrite";
import dummyData from "./data";

interface Category {
    name: string;
    description: string;
}

interface Customization {
    name: string;
    price: number;
    type: "topping" | "side" | "size" | "crust" | string; // extend as needed
}

interface MenuItem {
    name: string;
    description: string;
    image_url: string;
    price: number;
    rating: number;
    calories: number;
    protein: number;
    category_name: string;
    customizations: string[];
}

interface DummyData {
    categories: Category[];
    customizations: Customization[];
    menu: MenuItem[];
}

const data = dummyData as DummyData;

// Clear collections
async function clearAll(collectionId: string): Promise<void> {
    const list = await databases.listDocuments(appwrite_Config.databaseId, collectionId);
    await Promise.all(list.documents.map((doc) => databases.deleteDocument(appwrite_Config.databaseId, collectionId, doc.$id)));
}

async function clearStorage(): Promise<void> {
    const list = await storage.listFiles(appwrite_Config.bucketId);
    await Promise.all(list.files.map((file) => storage.deleteFile(appwrite_Config.bucketId, file.$id)));
}

// Upload image helper
export async function uploadImageToStorage(imageUrl: string) {
    try {
        const response = await fetch(imageUrl);
        const blob = await response.blob();

        const fileObj = {
            name: imageUrl.split("/").pop() || `file-${Date.now()}.jpg`,
            type: blob.type || "image/jpeg",
            size: blob.size,
            uri: imageUrl,
        };

        const file = await storage.createFile(appwrite_Config.bucketId, ID.unique(), fileObj);
        return storage.getFileViewURL(appwrite_Config.bucketId, file.$id);
    } catch (error) {
        console.log("UPLOAD ERROR:", error);
        return null;
    }
}

// Seed function
async function seed(): Promise<void> {
    // 1. Clear all collections and storage
    await clearAll(appwrite_Config.categoryCollectionId);
    await clearAll(appwrite_Config.customizationCollectionId);
    await clearAll(appwrite_Config.menuCollectionId);
    await clearAll(appwrite_Config.menu_customizationId);
    await clearStorage();

    // 2. Seed categories
    const categoryMap: Record<string, string> = {};
    for (const cat of data.categories) {
        const doc = await databases.createDocument(appwrite_Config.databaseId, appwrite_Config.categoryCollectionId, ID.unique(), cat);
        categoryMap[cat.name] = doc.$id;
    }

    // 3. Seed customizations (with safe conversions)
    const customizationMap: Record<string, string> = {};
    for (const cus of data.customizations) {
        const doc = await databases.createDocument(
            appwrite_Config.databaseId,
            appwrite_Config.customizationCollectionId,
            ID.unique(),
            {
                name: cus.name?.toString() || "",
                price: parseInt(cus.price?.toString() || "0", 10),
                type: cus.type?.toString() || "",
            }
        );
        customizationMap[cus.name] = doc.$id;
    }

    // 4. Seed menu items
    const menuMap: Record<string, string> = {};
    for (const item of data.menu) {
        const uploadedImage = await uploadImageToStorage(item.image_url);

        const doc = await databases.createDocument(
            appwrite_Config.databaseId,
            appwrite_Config.menuCollectionId,
            ID.unique(),
            {
                name: item.name,
                description: item.description,
                image_url: uploadedImage,
                price: parseInt(item.price?.toString() || "0", 10),
                rating: item.rating,
                calories: item.calories,
                protein: item.protein,
                categories: categoryMap[item.category_name],
            }
        );
        menuMap[item.name] = doc.$id;

        // 5. Seed menu_customizations links
        for (const cusName of item.customizations) {
            await databases.createDocument(
                appwrite_Config.databaseId,
                appwrite_Config.menu_customizationId,
                ID.unique(),
                {
                    menu: doc.$id,
                    customization: customizationMap[cusName],
                }
            );
        }
    }

    console.log("✅ Seeding complete.");
}

export default seed;





