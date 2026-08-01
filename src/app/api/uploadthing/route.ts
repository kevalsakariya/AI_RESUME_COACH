import { createRouteHandler } from "uploadthing/next";
import { ourFileRouter } from "./uploadthing";

export const runtime = "nodejs";

export const { GET, POST } = createRouteHandler({
  router: ourFileRouter,
});
