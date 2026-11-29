import { MediaLibrary } from "@/components/admin/MediaLibrary";

export default function MediaPage() {
  return (
    <div className="adm-page">
      <h1 className="adm-h1">Images</h1>
      <p className="adm-lead">
        Upload images here, or directly from any image field while editing. PNG, JPG, WebP or GIF, up to 8 MB. Images are stored on Cloudinary.
      </p>
      <MediaLibrary />
    </div>
  );
}
