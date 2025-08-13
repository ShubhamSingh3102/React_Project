// // import React, { useCallback } from "react";
// // import { useForm } from "react-hook-form";
// // import { Button, Input, RTE, Select } from "..";
// // import appwriteService from "../../appwrite/config";
// // import { useNavigate } from "react-router-dom";
// // import { useSelector } from "react-redux";

// // export default function PostForm({ post }) {
// //     const { register, handleSubmit, watch, setValue, control, getValues } = useForm({
// //         defaultValues: {
// //             title: post?.title || "",
// //             slug: post?.$id || "",
// //             content: post?.content || "",
// //             status: post?.status || "active",
// //         },
// //     });

// //     const navigate = useNavigate();
// //     const userData = useSelector((state) => state.auth.userData);

// //     const submit = async (data) => {
// //         if (post) {
// //             const file = data.image[0] ? await appwriteService.uploadFile(data.image[0]) : null;

// //             if (file) {
// //                 appwriteService.deleteFile(post.featuredImage);
// //             }

// //             const dbPost = await appwriteService.updatePost(post.$id, {
// //                 ...data,
// //                 featuredImage: file ? file.$id : undefined,
// //             });

// //             if (dbPost) {
// //                 navigate(`/post/${dbPost.$id}`);
// //             }
// //         } else {
// //             const file = await appwriteService.uploadFile(data.image[0]);

// //             if (file) {
// //                 const fileId = file.$id;
// //                 data.featuredImage = fileId;
// //                 const dbPost = await appwriteService.createPost({ ...data, userId: userData.$id });

// //                 if (dbPost) {
// //                     navigate(`/post/${dbPost.$id}`);
// //                 }
// //             }
// //         }
// //     };

// //     const slugTransform = useCallback((value) => {
// //         if (value && typeof value === "string")
// //             return value
// //                 .trim()
// //                 .toLowerCase()
// //                 .replace(/[^a-zA-Z\d\s]+/g, "-")
// //                 .replace(/\s/g, "-");

// //         return "";
// //     }, []);

// //     React.useEffect(() => {
// //         const subscription = watch((value, { name }) => {
// //             if (name === "title") {
// //                 setValue("slug", slugTransform(value.title), { shouldValidate: true });
// //             }
// //         });

// //         return () => subscription.unsubscribe();
// //     }, [watch, slugTransform, setValue]);

// //     return (
// //         <form onSubmit={handleSubmit(submit)} className="flex flex-wrap">
// //             <div className="w-2/3 px-2">
// //                 <Input
// //                     label="Title :"
// //                     placeholder="Title"
// //                     className="mb-4"
// //                     {...register("title", { required: true })}
// //                 />
// //                 <Input
// //                     label="Slug :"
// //                     placeholder="Slug"
// //                     className="mb-4"
// //                     {...register("slug", { required: true })}
// //                     onInput={(e) => {
// //                         setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true });
// //                     }}
// //                 />
// //                 <RTE label="Content :" name="content" control={control} defaultValue={getValues("content")} />
// //             </div>
// //             <div className="w-1/3 px-2">
// //                 <Input
// //                     label="Featured Image :"
// //                     type="file"
// //                     className="mb-4"
// //                     accept="image/png, image/jpg, image/jpeg, image/gif"
// //                     {...register("image", { required: !post })}
// //                 />
// //                 {post && (
// //                     <div className="w-full mb-4">
// //                         <img
// //                             src={appwriteService.getFilePreview(post.featuredImage)}
// //                             alt={post.title}
// //                             className="rounded-lg"
// //                         />
// //                     </div>
// //                 )}
// //                 <Select
// //                     options={["active", "inactive"]}
// //                     label="Status"
// //                     className="mb-4"
// //                     {...register("status", { required: true })}
// //                 />
// //                 <Button type="submit" bgColor={post ? "bg-green-500" : undefined} className="w-full">
// //                     {post ? "Update" : "Submit"}
// //                 </Button>
// //             </div>
// //         </form>
// //     );
// // }


// import React, { useCallback, useEffect } from "react";
// import { useForm } from "react-hook-form";
// import { Button, Input, RTE, Select } from "..";
// import appwriteService from "../../appwrite/config";
// import { useNavigate } from "react-router-dom";
// import { useSelector } from "react-redux";

// export default function PostForm({ post }) {
//     const { register, handleSubmit, watch, setValue, control, getValues } = useForm({
//         defaultValues: {
//             title: post?.title || "",
//             slug: post?.$id || "",
//             content: post?.content || "",
//             status: post?.status || "active",
//         },
//     });

//     const navigate = useNavigate();
//     const userData = useSelector((state) => state.auth.userData);

//     const submit = async (data) => {
//         try {
//             const imageFile = data.image?.[0];
//             let fileId = post?.featuredImage;

//             if (imageFile) {
//                 const uploadedFile = await appwriteService.uploadFile(imageFile);

//                 if (uploadedFile && uploadedFile.$id) {
//                     fileId = uploadedFile.$id;

//                     if (post?.featuredImage) {
//                         await appwriteService.deleteFile(post.featuredImage);
//                     }
//                 } else {
//                     alert("Image upload failed.");
//                     return;
//                 }
//             }
//             delete data.image;
//             if (post) {
//                 const dbPost = await appwriteService.updatePost(post.$id, {
//                     ...data,
//                     featuredImage: fileId,
//                 });

//                 if (dbPost) {
//                     navigate(`/post/${dbPost.$id}`);
//                 }
//             } else {
//                 const dbPost = await appwriteService.createPost({
//                     ...data,
//                     featuredImage: fileId,
//                     userId: userData?.$id,
//                 });

//                 if (dbPost) {
//                     navigate(`/post/${dbPost.$id}`);
//                 }
//             }
//         } catch (error) {
//             console.error("Submission error:", error);
//             alert("Something went wrong while submitting the form.");
//         }
//     };

//     const slugTransform = useCallback((value) => {
//         if (value && typeof value === "string") {
//             return value
//                 .trim()
//                 .toLowerCase()
//                 .replace(/[^a-zA-Z\d\s]+/g, "-")
//                 .replace(/\s+/g, "-");
//         }
//         return "";
//     }, []);

//     useEffect(() => {
//         const subscription = watch((value, { name }) => {
//             if (name === "title") {
//                 setValue("slug", slugTransform(value.title), { shouldValidate: true });
//             }
//         });

//         return () => subscription.unsubscribe();
//     }, [watch, slugTransform, setValue]);

//     return (
//         <form onSubmit={handleSubmit(submit)} className="flex flex-wrap">
//             <div className="w-2/3 px-2">
//                 <Input
//                     label="Title :"
//                     placeholder="Title"
//                     className="mb-4"
//                     {...register("title", { required: true })}
//                 />
//                 <Input
//                     label="Slug :"
//                     placeholder="Slug"
//                     className="mb-4"
//                     {...register("slug", { required: true })}
//                     onInput={(e) => {
//                         setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true });
//                     }}
//                 />
//                 <RTE
//                     label="Content :"
//                     name="content"
//                     control={control}
//                     defaultValue={getValues("content")}
//                 />
//             </div>

//             <div className="w-1/3 px-2">
//                 <Input
//                     label="Featured Image :"
//                     type="file"
//                     className="mb-4"
//                     accept="image/png, image/jpg, image/jpeg, image/gif"
//                     {...register("image", { required: !post })}
//                 />

//                 {post && post.featuredImage && (
//                     <div className="w-full mb-4">
//                         <img
//                             src={appwriteService.getFilePreview(post.featuredImage)}
//                             alt={post.title}
//                             className="rounded-lg"
//                         />
//                     </div>
//                 )}

//                 <Select
//                     options={["active", "inactive"]}
//                     label="Status"
//                     className="mb-4"
//                     {...register("status", { required: true })}
//                 />

//                 <Button type="submit" bgColor={post ? "bg-green-500" : undefined} className="w-full">
//                     {post ? "Update" : "Submit"}
//                 </Button>
//             </div>
//         </form>
//     );
// }





























// import React, { useCallback, useEffect, useState } from "react";
// import { useForm } from "react-hook-form";
// import { Button, Input, RTE, Select } from "..";
// import appwriteService from "../../appwrite/config";
// import { useNavigate } from "react-router-dom";
// import { useSelector } from "react-redux";

// export default function PostForm({ post }) {
//     const {
//         register,
//         handleSubmit,
//         watch,
//         setValue,
//         control,
//         getValues,
//     } = useForm({
//         defaultValues: {
//             title: post?.title || "",
//             slug: post?.$id || "",
//             content: post?.content || "",
//             status: post?.status || "active",
//         },
//     });

//     const navigate = useNavigate();
//     const userData = useSelector((state) => state.auth.userData);

//     // Preview state
//     const [previewUrl, setPreviewUrl] = useState(
//         post?.featuredImage ? appwriteService.getFilePreview(post.featuredImage) : ""
//     );

//     // Handle image preview on selection
//     const handleImageChange = (e) => {
//         const file = e.target.files[0];
//         if (file) {
//             const localUrl = URL.createObjectURL(file);
//             setPreviewUrl(localUrl);
//         }
//     };

//     const submit = async (data) => {
//         try {
//             const imageFile = data.image?.[0];
//             let fileId = post?.featuredImage;

//             if (imageFile) {
//                 const uploadedFile = await appwriteService.uploadFile(imageFile);

//                 if (uploadedFile && uploadedFile.$id) {
//                     fileId = uploadedFile.$id;

//                     // Delete old image if new one is uploaded
//                     if (post?.featuredImage) {
//                         await appwriteService.deleteFile(post.featuredImage);
//                     }
//                 } else {
//                     alert("Image upload failed.");
//                     return;
//                 }
//             }

//             delete data.image;

//             if (post) {
//                 const dbPost = await appwriteService.updatePost(post.$id, {
//                     ...data,
//                     featuredImage: fileId,
//                 });

//                 if (dbPost) {
//                     navigate(`/post/${dbPost.$id}`);
//                 }
//             } else {
//                 const dbPost = await appwriteService.createPost({
//                     ...data,
//                     featuredImage: fileId,
//                     userId: userData?.$id,
//                 });

//                 if (dbPost) {
//                     navigate(`/post/${dbPost.$id}`);
//                 }
//             }
//         } catch (error) {
//             console.error("Submission error:", error);
//             alert("Something went wrong while submitting the form.");
//         }
//     };

//     const slugTransform = useCallback((value) => {
//         if (value && typeof value === "string") {
//             return value
//                 .trim()
//                 .toLowerCase()
//                 .replace(/[^a-zA-Z\d\s]+/g, "-")
//                 .replace(/\s+/g, "-");
//         }
//         return "";
//     }, []);

//     useEffect(() => {
//         const subscription = watch((value, { name }) => {
//             if (name === "title") {
//                 setValue("slug", slugTransform(value.title), { shouldValidate: true });
//             }
//         });

//         return () => subscription.unsubscribe();
//     }, [watch, slugTransform, setValue]);

//     return (
//         <form onSubmit={handleSubmit(submit)} className="flex flex-wrap">
//             <div className="w-2/3 px-2">
//                 <Input
//                     label="Title :"
//                     placeholder="Title"
//                     className="mb-4"
//                     {...register("title", { required: true })}
//                 />
//                 <Input
//                     label="Slug :"
//                     placeholder="Slug"
//                     className="mb-4"
//                     {...register("slug", { required: true })}
//                     onInput={(e) => {
//                         setValue("slug", slugTransform(e.currentTarget.value), {
//                             shouldValidate: true,
//                         });
//                     }}
//                 />
//                 <RTE
//                     label="Content :"
//                     name="content"
//                     control={control}
//                     defaultValue={getValues("content")}
//                 />
//             </div>

//             <div className="w-1/3 px-2">
//                 <Input
//                     label="Featured Image :"
//                     type="file"
//                     className="mb-4"
//                     accept="image/png, image/jpg, image/jpeg, image/gif"
//                     {...register("image", { required: !post })}
//                     onChange={handleImageChange}
//                 />

//                 {previewUrl && (
//                     <div className="w-full mb-4">
//                         <img
//                             src={previewUrl}
//                             alt="Preview"
//                             className="rounded-lg"
//                             style={{ maxHeight: "200px", objectFit: "cover" }}
//                         />
//                     </div>
//                 )}

//                 <Select
//                     options={["active", "inactive"]}
//                     label="Status"
//                     className="mb-4"
//                     {...register("status", { required: true })}
//                 />

//                 <Button type="submit" bgColor={post ? "bg-green-500" : undefined} className="w-full">
//                     {post ? "Update" : "Submit"}
//                 </Button>
//             </div>
//         </form>
//     );
// }


























import React, { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import appwriteService from "../../appwrite/config";
import { Button, Input, Select, RTE } from "../../components";

function PostForm({ post }) {
  const { register, handleSubmit, watch, setValue, control } = useForm({
    defaultValues: {
      title: post?.title || "",
      slug: post?.slug || "",
      content: post?.content || "",
      status: post?.status || "active",
    },
  });

  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [previewUrl, setPreviewUrl] = useState(
    post?.featuredImage ? appwriteService.getFilePreview(post.featuredImage) : ""
  );

  // ✅ Slug auto-generation
  const slugTransform = useCallback((value) => {
    return value
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }, []);

  useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === "title" && !post) {
        setValue("slug", slugTransform(value.title), { shouldValidate: true });
      }
    });
    return () => subscription.unsubscribe();
  }, [watch, slugTransform, setValue, post]);

  // ✅ Memory-safe preview
  useEffect(() => {
    return () => {
      if (previewUrl?.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (previewUrl?.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  // ✅ Submit handler
  const submit = async (data) => {
    setError("");

    try {
      let uploadedFileId = post?.featuredImage || null;

      if (data.image?.[0]) {
        const file = await appwriteService.uploadFile(data.image[0]);
        if (file) {
          uploadedFileId = file.$id;
          if (post?.featuredImage) {
            await appwriteService.deleteFile(post.featuredImage);
          }
        }
      }

      let dbPost;
      if (post) {
        dbPost = await appwriteService.updatePost(post.$id, {
          ...data,
          featuredImage: uploadedFileId,
        });
      } else {
        dbPost = await appwriteService.createPost({
          ...data,
          featuredImage: uploadedFileId,
        });
      }

      if (dbPost) {
        navigate(`/post/${dbPost.$id}`);
      } else {
        setError("Something went wrong while saving the post.");
      }
    } catch (err) {
      console.error(err);
      setError("An unexpected error occurred. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="flex flex-col gap-4">
      {error && <p className="text-red-500 text-sm">{error}</p>}

      <Input
        label="Title"
        placeholder="Post title"
        {...register("title", { required: true })}
      />

      <Input
        label="Slug"
        placeholder="post-slug"
        {...register("slug", { required: true })}
        onInput={(e) =>
          setValue("slug", slugTransform(e.currentTarget.value), {
            shouldValidate: true,
          })
        }
      />

      <RTE label="Content" name="content" control={control} defaultValue={post?.content} />

      <Select
        label="Status"
        options={["active", "inactive"]}
        {...register("status", { required: true })}
      />

      <div>
        <label className="block mb-1 text-sm font-medium">Featured Image</label>
        <input
          type="file"
          accept="image/*"
          {...register("image")}
          onChange={handleImageChange}
        />
        {previewUrl && (
          <img
            src={previewUrl}
            alt="Preview"
            className="mt-2 w-full h-48 object-cover rounded-lg"
          />
        )}
      </div>

      <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
        {post ? "Update Post" : "Create Post"}
      </Button>
    </form>
  );
}

export default PostForm;
