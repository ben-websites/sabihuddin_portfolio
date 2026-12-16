const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'da8mvgjvl';
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || 'tawakkal_unsigned';

/**
 * Build an optimized Cloudinary CDN delivery URL for any asset inside sabih-portfolio.
 */
export function cloudinaryAsset(publicId, transforms = 'f_auto,q_auto') {
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${transforms}/${publicId}`;
}

/**
 * Direct browser-to-Cloudinary unsigned upload (zero Express backend).
 * Used inside the Firebase Studio panel to publish new posters, logos, or project previews.
 */
export async function uploadImageToCloudinary(file, folder = 'sabih-portfolio/uploads') {
  if (!file) throw new Error('No image file selected.');

  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
  if (!allowedTypes.includes(file.type)) {
    throw new Error('Only JPG, PNG, and WEBP images are supported.');
  }
  if (file.size > 10 * 1024 * 1024) {
    throw new Error('Image file must be smaller than 10 MB.');
  }

  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', UPLOAD_PRESET);
  formData.append('folder', folder);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
    {
      method: 'POST',
      body: formData,
    }
  );

  if (!response.ok) {
    const errBody = await response.json().catch(() => ({}));
    throw new Error(errBody?.error?.message || 'Cloudinary upload failed.');
  }

  const data = await response.json();
  return {
    imageUrl: data.secure_url.replace('/image/upload/', '/image/upload/f_auto,q_auto/'),
    publicId: data.public_id,
    width: data.width,
    height: data.height,
  };
}
