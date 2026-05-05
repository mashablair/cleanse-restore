import { firebaseConfig } from './firebase-config.local';

export const environment = {
  production: true,
  firebase: firebaseConfig,
  cloudinary: {
    cloudName: 'YOUR_CLOUD_NAME',
    folder: 'cleanse-restore',
  },
};
