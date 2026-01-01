import { appwrite_Config } from '@/lib/appwrite';
import * as ImagePicker from 'expo-image-picker';
import React, { useState } from 'react';
import { ActivityIndicator, Button, Platform, Text, View } from 'react-native';
import { ID, Storage } from 'react-native-appwrite';


interface UploadPicProps {
  onClose: () => void;
  onUploaded: (url: string) => void;
  storage: Storage;
  bucketId: string;
}

const UploadPic: React.FC<UploadPicProps> = ({ onClose, onUploaded, storage, bucketId }) => {
  const [uploading, setUploading] = useState(false);

  const requestPermissions = async () => {
    if (Platform.OS !== 'web') {
      const cameraStatus = await ImagePicker.requestCameraPermissionsAsync();
      const mediaStatus = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (cameraStatus.status !== 'granted' || mediaStatus.status !== 'granted') {
        alert('Please grant camera and media permissions.');
        return false;
      }
    }
    return true;
  };

  const pickImage = async () => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled && result.assets.length > 0) {
      await uploadFile(result.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled && result.assets.length > 0) {
      await uploadFile(result.assets[0].uri);
    }
  };
const uploadFile = async (uri: string) => {
  setUploading(true);

  try {
    const file = {
      uri,
      name: `profile-${Date.now()}.jpg`,
      type: 'image/jpeg',
    };

    const uploadedFile = await storage.createFile(
      appwrite_Config.bucketId,
      ID.unique(),
      file as any
    );

    const url = `${storage.client.config.endpoint}/storage/buckets/${appwrite_Config.bucketId}/files/${uploadedFile.$id}/view?project=${storage.client.config.project}`;

    onUploaded(url);
    onClose();
  } catch(e) {
    alert('Upload failed, please try again.');
    console.log(e)
  } finally {
    setUploading(false);
  }
};

  return (
    <View className="absolute inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <View className="bg-white p-5 rounded-lg w-4/5 items-center">
        <Text className="mb-4 text-lg font-semibold">Upload Profile Picture</Text>
        {uploading ? (
          <ActivityIndicator size="large" color="#3B82F6" />
        ) : (
          <>
            <Button title="Take Photo" onPress={takePhoto} />
            <View className="h-2" />
            <Button title="Pick from Gallery" onPress={pickImage} />
            <View className="h-2" />
            <Button title="Cancel" onPress={onClose} color="red" />
          </>
        )}
      </View>
    </View>
  );
};

export default UploadPic;

