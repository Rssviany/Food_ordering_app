import { Category, CreateUserParams, GetMenuParams, MenuItem, SignInParams } from "@/type";
import { Account, Avatars, Client, Databases, ID, Permission, Query, Role, Storage } from "react-native-appwrite";

export const appwrite_Config = {
    endpoint: process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!,
    platform: 'com.rss.foodordering',
    projectId: process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!,
    databaseId: '692eb684001bcd091024',
    bucketId:'693a61a2002707791f25',
    userCollectionId: '69304c8c001c85906fd1',
    categoryCollectionId:'6936cd16003cfeaa7556',
    menuCollectionId:'693a54c1000ed314041a',
    customizationCollectionId:'693a5762001a7e41f22f',
    menu_customizationId:'693a58cc001c47695a0f'
}

export const client = new Client();

client
    .setEndpoint(appwrite_Config.endpoint)
    .setProject(appwrite_Config.projectId)
    .setPlatform(appwrite_Config.platform)

export const account = new Account(client);
export const databases = new Databases(client);

export const avatars = new Avatars(client);
export const storage=new Storage(client);

export const createUser = async ({ email, password, name }: CreateUserParams) => {
    try {
        const newAccount = await account.create(ID.unique(), email, password, name);

        await signIN({ email, password });

        const avatarURL = avatars.getInitialsURL(name);

        const newUser = await databases.createDocument(
            appwrite_Config.databaseId,
            appwrite_Config.userCollectionId,
            ID.unique(),
            {
                email,
                name,
                accountId: newAccount.$id,
                avatar: avatarURL.href,
            },
            [
                Permission.read(Role.user(newAccount.$id)),
                Permission.update(Role.user(newAccount.$id)),
                Permission.delete(Role.user(newAccount.$id)),
            ]
        );

        return newUser;
    } catch (error: any) {
        console.log("createUser error:", error);
        throw error;
    }
};

export const signIN = async ({ email, password }: SignInParams) => {
    try {
        try {
            await account.deleteSession("current");
        } catch {}

        const session = await account.createEmailPasswordSession(email, password);
        return session;
    } catch (error: any) {
        console.log("signIN error:", error);
        throw error;
    }
};


export const logout = async () => {
    try {
        return await account.deleteSession("current");
    } catch (error) {
        console.log("logout error:", error);
    }
};


export const getCurrentuser = async () => {
    try {
        const currentAccount = await account.get();

        if (!currentAccount) return null;

        const result = await databases.listDocuments(
            appwrite_Config.databaseId,
            appwrite_Config.userCollectionId,
            [Query.equal("accountId", currentAccount.$id)]
        );

        if (!result.documents.length) return null;

        const doc = result.documents[0];

        return {
            $id: doc.$id,
            name: doc.name,
            email: doc.email,
            avatar: doc.avatar,
            city:doc.city,
            phone:doc.phone || '',
            homeAddress:doc.homeAddress || '',
            workAddress:doc.workAddress || '',

        };
    } catch (error) {
        console.log("getCurrentuser Error:", error);
        return null;
    }
};

export const getMenu = async (
  { query, category }: GetMenuParams
): Promise<MenuItem[]> => {
  try {
    const queries: string[] = [];

    if (category) queries.push(Query.equal("categories", category));
    if (query) queries.push(Query.search("name", query));

    const menus = await databases.listDocuments<MenuItem>(
      appwrite_Config.databaseId,
      appwrite_Config.menuCollectionId,
      queries
    );

    return menus.documents;
  } catch (error) {
    throw new Error(String(error));
  }
};

export const getCategory=async():Promise<Category[]>=>{
    try {
        const categories=await databases.listDocuments<Category>(appwrite_Config.databaseId,appwrite_Config.categoryCollectionId);
        return categories.documents;
    } catch (error) {
        throw new Error(error as string);    
    }
}
