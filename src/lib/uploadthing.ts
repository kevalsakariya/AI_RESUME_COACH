type UploadThingResult = Array<{
  ufsUrl: string;
  name: string;
}>;

export function useUploadThing(
  _route: string,
  _options: {
    onClientUploadComplete?: (res: UploadThingResult) => void | Promise<void>;
    onUploadError?: (error: { message: string }) => void;
  } = {}
) {
  return {
    startUpload: async (_files: File[]) => [] as UploadThingResult,
    isUploading: false,
  };
}
