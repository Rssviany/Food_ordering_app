import CustomHeader from '@/components/CustomHeader';
import ProfileButton from '@/components/ProfileButton';
import ProfileItems from '@/components/ProfileItems';
import UploadPic from '@/components/UploadPic';
import { images } from '@/constants';
import { appwrite_Config, storage } from '@/lib/appwrite';
import useAuthStore from '@/Store/Auth.store';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Image, ScrollView, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


const Profile = () => {
  const { user, setUser } = useAuthStore();
  const [showUpload, setShowUpload] = useState(false);

  const handleImageUploaded = (url: string) => {
  if (!user) return;

  setUser({
    ...user,
    avatar: url,
  });
};

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView contentContainerStyle={{ paddingBottom: 128 }} className="px-5 py-5">
        <CustomHeader title="Profile" />
        <View className="items-center mt-4 relative">
          <View className="bg-[#F8DCC6] w-32 h-32 rounded-full items-center justify-center">
            <Image source={{ uri: user?.avatar }} className="w-20 h-20 rounded-full" resizeMode="cover" />
          </View>
          <TouchableOpacity
            className="bg-primary rounded-full w-10 h-10 items-center justify-center -top-10 left-12"
            onPress={() => setShowUpload(true)}
          >
            <Image source={images.pencil} className="w-6 h-6 text-white" resizeMode="contain" />
          </TouchableOpacity>
        </View>

        <View className="bg-white shadow-md w-full px-2 py-4 rounded-2xl mt-6">
          <ProfileItems title="Full Name" image_url={images.person} value={user?.name} />
          <ProfileItems title="Email" image_url={images.envelope} value={user?.email} />
          <ProfileItems title="Phone Number" image_url={images.phone} value={user?.phone || 'Not Added'} />
          <ProfileItems title="City" image_url={images.home} value={user?.city || 'Not Added'} />
          <ProfileItems title="Address 1-(Home)" image_url={images.location} value={user?.homeAddress || 'Not Added'} />
          <ProfileItems title="Address 2-(Work)" image_url={images.location} value={user?.workAddress || 'Not Added'} />
        </View>

        <View className="flex flex-col gap-y-4 mt-5">
          <ProfileButton
            title="Edit Profile"
            onPress={() => router.push('/(screens)/ProfileEdit')}
            style="border-primary bg-primary/10"
            textStyle="text-primary"
            iconStyle="!text-primary"
          />
          <ProfileButton
            title="Logout"
            onPress={() => router.push('/(auth)/Sign-in')}
            style="border-red-500 bg-red-200"
            icon={images.logout}
            textStyle="text-red-500"
            iconStyle="!text-red-500"
          />
        </View>
      </ScrollView>

      {showUpload && (
        <UploadPic
          onClose={() => setShowUpload(false)}
          onUploaded={handleImageUploaded}
          storage={storage}
          bucketId={appwrite_Config.bucketId}
        />
      )}
    </SafeAreaView>
  );
};

export default Profile;

