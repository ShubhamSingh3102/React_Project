// import React, {useEffect, useState} from 'react'
// import appwriteService from "../appwrite/config";
// import {Container, PostCard} from '../components'

// function Home() {
//     const [posts, setPosts] = useState([])

//     useEffect(() => {
//         appwriteService.getPosts().then((posts) => {
//             if (posts) {
//                 setPosts(posts.documents)
//             }
//         })
//     }, [])
  
//     if (posts.length === 0) {
//         return (
//             <div className="w-full py-8 mt-4 text-center">
//                 <Container>
//                     <div className="flex flex-wrap">
//                         <div className="p-2 w-full">
//                             <h1 className="text-2xl font-bold hover:text-gray-500">
//                                 Login to read posts
//                             </h1>
//                         </div>
//                     </div>
//                 </Container>
//             </div>
//         )
//     }
//     return (
//         <div className='w-full py-8'>
//             <Container>
//                 <div className='flex flex-wrap'>
//                     {posts.map((post) => (
//                         <div key={post.$id} className='p-2 w-1/4'>
//                             {/* <PostCard {...post} /> */}
//                             <PostCard
//                             $id={post.$id}
//                             title={post.title}
//                             slug={post.slug}
//                             featuredImage={post.featuredImage}
//                             content={post.content}
//                             status={post.status}
//                             />

//                         </div>
//                     ))}
//                 </div>
//             </Container>
//         </div>
//     )
// }

// export default Home
























import React, { useEffect, useState } from "react";
import appwriteService from "../appwrite/config";
import { Container, PostCard } from "../components";

function Home() {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        appwriteService.getPosts().then((posts) => {
            if (posts) {
                setPosts(posts.documents);
            }
        });
    }, []);

    if (posts.length === 0) {
        return (
            <div className="w-full py-20 mt-4 text-center bg-gradient-to-b from-gray-50 to-gray-200 min-h-screen">
                <Container>
                    <div className="flex flex-wrap justify-center">
                        <div className="p-4">
                            <h1 className="text-3xl font-bold text-gray-700 hover:text-gray-500 transition">
                                Login to read posts
                            </h1>
                        </div>
                    </div>
                </Container>
            </div>
        );
    }

    return (
        <div className="w-full py-10 bg-gradient-to-b from-gray-50 to-gray-200 min-h-screen">
            <Container>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {posts.map((post) => (
                        <div
                            key={post.$id}
                            className="transform transition duration-300 hover:scale-105"
                        >
                            <PostCard
                                $id={post.$id}
                                title={post.title}
                                slug={post.slug}
                                featuredImage={post.featuredImage}
                                content={post.content}
                                status={post.status}
                            />
                        </div>
                    ))}
                </div>
            </Container>
        </div>
    );
}

export default Home;
