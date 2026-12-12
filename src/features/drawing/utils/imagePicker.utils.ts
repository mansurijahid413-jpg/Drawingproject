
import {
  launchImageLibrary,
  type Asset,
} from 'react-native-image-picker';

export async function pickImageFromGallery(): Promise<Asset | null> {
  try {
    const result = await launchImageLibrary({
      mediaType: 'photo',
      selectionLimit: 1,
      quality: 1,
    });

    // User closed the picker without selecting an image
    if (result.didCancel) {
      return null;
    }

    // Handle picker errors
    if (result.errorCode) {
      throw new Error(
        result.errorMessage || 'Unable to select image.',
      );
    }

    // Get the selected image
    const selectedImage = result.assets?.[0];

    if (!selectedImage?.uri) {
      return null;
    }

    return selectedImage;
  } catch (error) {
    console.error('Image picker error:', error);
    throw error;
  }
}
