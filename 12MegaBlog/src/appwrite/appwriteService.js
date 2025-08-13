// import { Client, Storage } from 'appwrite';
// import conf from '../conf/conf.js';

// const client = new Client()
//     .setEndpoint(conf.appwriteUrl)
//     .setProject(conf.appwriteProjectId);

// const storage = new Storage(client);

// const appwriteService = {
//     getFilePreview: (fileId) => {
//         return fileId ? storage.getFilePreview(conf.appwriteBucketId, fileId).href : '';
//     },
// };

// export default appwriteService;




import { Client, Storage } from 'appwrite';
import conf from '../conf/conf.js';

const client = new Client()
    .setEndpoint(conf.appwriteUrl)
    .setProject(conf.appwriteProjectId);

const storage = new Storage(client);

const appwriteService = {
    getFilePreview: (fileId) => {
        return fileId ? storage.getFilePreview(conf.appwriteBucketId, fileId) : '';
    },
};

export default appwriteService;













// import { Client, Storage, ID, Permission, Role } from 'appwrite';
// import conf from '../conf/conf.js';

// const client = new Client()
//     .setEndpoint(conf.appwriteUrl)
//     .setProject(conf.appwriteProjectId);

// const storage = new Storage(client);

// const appwriteService = {
//     uploadFile: async (file) => {
//         try {
//             return await storage.createFile(
//                 conf.appwriteBucketId,
//                 ID.unique(),
//                 file,
//                 [Permission.read(Role.any())]
//             );
//         } catch (error) {
//             console.error("File upload error:", error);
//             return null;
//         }
//     },

//     getFilePreview: (fileId) => {
//         if (!fileId) return "";
//         return storage.getFilePreview(conf.appwriteBucketId, fileId).toString();
//     }
// };

// export default appwriteService;
