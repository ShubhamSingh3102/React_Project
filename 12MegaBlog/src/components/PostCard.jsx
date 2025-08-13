// import React from 'react'
// import appwriteService from "../appwrite/config"
// import {Link} from 'react-router-dom'

// function PostCard({$id, title, featuredImage}) {

//    const imageUrl = featuredImage ? appwriteService.getFilePreview(featuredImage) : null;
//   return (
//     <Link to={`/post/${$id}`}>
//         <div className='w-full bg-gray-100 rounded-xl p-4'>
//             <div className='w-full justify-center mb-4'>
//                 <img src={appwriteService.getFilePreview(featuredImage)} alt={title}
//                 className='rounded-xl' />

//             </div>
//             <h2
//             className='text-xl font-bold'
//             >{title}</h2>
//         </div>
//     </Link>
//   )
// }


// export default PostCard

// import React from 'react'
// import appwriteService from "../appwrite/config"
// import { Link } from 'react-router-dom'

// function PostCard({ $id, title, featuredImage }) {
//   const imageUrl = featuredImage ? appwriteService.getFilePreview(featuredImage) : null;

//   return (
//     <Link to={`/post/${$id}`}>
//       <div className='w-full bg-gray-100 rounded-xl p-4 hover:shadow-lg transition'>
//         <div className='w-full flex justify-center mb-4'>
//           {imageUrl ? (
//             <img
//               src={imageUrl}
//               alt={title}
//               className='rounded-xl w-full h-48 object-cover'
//             />
//           ) : (
//             <div className='w-full h-48 bg-gray-300 rounded-xl flex items-center justify-center'>
//               <span className='text-sm text-gray-600'>No image</span>
//             </div>
//           )}
//         </div>
//         <h2 className='text-xl font-bold text-center'>{title}</h2>
//       </div>
//     </Link>
//   )
// }

// export default PostCard


// import React from 'react';
// import appwriteService from "../appwrite/config";
// import { Link } from 'react-router-dom';

// function PostCard({ $id, title, featuredImage }) {
//   // Debug logs — check in browser console
//   console.log("PostCard - ID:", $id);
//   console.log("PostCard - Title:", title);
//   console.log("PostCard - Featured Image:", featuredImage);

//   // Make sure featuredImage is valid and non-empty
//   const imageUrl =
//     featuredImage && typeof featuredImage === 'string'
//       ? appwriteService.getFilePreview(featuredImage)
//       : null;

//   return (
//     <Link to={`/post/${$id}`}>
//       <div className='w-full bg-gray-100 rounded-xl p-4 hover:shadow-lg transition'>
//         <div className='w-full flex justify-center mb-4'>
//           {imageUrl ? (
//             <img
//               src={imageUrl}
//               alt={title}
//               className='rounded-xl w-full h-48 object-cover'
//               onError={(e) => {
//                 console.error("Image load error:", e);
//                 e.target.style.display = 'none';
//               }}
//             />
//           ) : (
//             <div className='w-full h-48 bg-gray-300 rounded-xl flex items-center justify-center'>
//               <span className='text-sm text-gray-600'>No image</span>
//             </div>
//           )}
//         </div>
//         <h2 className='text-xl font-bold text-center'>{title}</h2>
//       </div>
//     </Link>
//   );
// }

// export default PostCard;













import React from "react";
import appwriteService from "../appwrite/config";
import { Link } from "react-router-dom";

function PostCard({ $id, title, featuredImage }) {
  // Generate preview URL from Appwrite (bucket ID required)
  const imageUrl = featuredImage
    ? appwriteService.getFilePreview(import.meta.env.VITE_APPWRITE_BUCKET_ID, featuredImage).href
    : null;

  return (
    <Link to={`/post/${$id}`}>
      <div className="w-full bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">
        {/* Image Section */}
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-48 object-cover"
            onError={(e) => (e.target.src = "/placeholder.jpg")} // fallback
          />
        ) : (
          <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
            <span className="text-gray-500">No image</span>
          </div>
        )}

        {/* Title */}
        <div className="p-4">
          <h2 className="text-lg font-bold text-gray-800 text-center">{title}</h2>
        </div>
      </div>
    </Link>
  );
}

export default PostCard;








// import React from "react";
// import appwriteService from "../appwrite/config";
// import { Link } from "react-router-dom";

// function PostCard({ $id, title, featuredImage }) {
//   // Generate preview URL from Appwrite (bucket ID required)
//   const imageUrl = featuredImage
//     ? appwriteService
//         .getFilePreview(import.meta.env.VITE_APPWRITE_BUCKET_ID, featuredImage)
//         .href
//     : null;

//   return (
//     <Link to={`/post/${$id}`}>
//       <div className="w-full bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-1 transform transition-all duration-300">
        
//         {/* Image Section */}
//         {imageUrl ? (
//           <img
//             src={imageUrl}
//             alt={title}
//             className="w-full h-48 object-cover"
//             onError={(e) => (e.target.src = "/placeholder.jpg")}
//           />
//         ) : (
//           <div className="w-full h-48 bg-gradient-to-br from-gray-100 to-gray-300 flex items-center justify-center">
//             <span className="text-gray-500 font-medium">No image</span>
//           </div>
//         )}

//         {/* Title Section */}
//         <div className="p-4">
//           <h2 className="text-lg font-semibold text-gray-800 text-center line-clamp-2 hover:text-indigo-600 transition-colors duration-200">
//             {title}
//           </h2>
//         </div>
//       </div>
//     </Link>
//   );
// }

// export default PostCard;
