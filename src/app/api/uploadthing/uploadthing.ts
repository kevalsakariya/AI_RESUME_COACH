import { createUploadthing, type FileRouter } from "uploadthing/next";
import { UploadThingError } from "uploadthing/server";
import { cookies } from "next/headers";

const f = createUploadthing();

const auth = async (req: Request) => {
  const cookieStore = await cookies();
  const session = cookieStore.get("ai_interview_coach_session");
  
  if (!session) {
    throw new UploadThingError("Unauthorized");
  }
  
  try {
    const sessionData = JSON.parse(session.value);
    return { id: sessionData.user?.id || "anonymous" };
  } catch {
    throw new UploadThingError("Invalid session");
  }
};

// FileRouter for your app, can contain multiple FileRoutes
export const ourFileRouter = {
  // Define as many FileRoutes as you like, each with a unique routeSlug
  resumeUploader: f({ 
    "application/pdf": { maxFileSize: "16MB" },
    "application/msword": { maxFileSize: "16MB" },
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document": { maxFileSize: "16MB" },
    "text/plain": { maxFileSize: "16MB" }
  })
    // Set permissions and file types for this FileRoute
    .middleware(async ({ req }) => {
      // This code runs on your server before upload
      // Temporarily disable auth for testing
      return { userId: 'anonymous' };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      // This code RUNS ON YOUR SERVER after upload
      console.log("Upload complete for userId:", metadata.userId);
      console.log("File url:", file.ufsUrl);

      // Store the file metadata in your database here if needed
      // For now, we'll just return the file info
      
      return { 
        uploadedBy: metadata.userId,
        fileUrl: file.ufsUrl,
        fileName: file.name,
        fileSize: file.size
      };
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
