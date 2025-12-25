import CustomHeader from '@/components/CustomHeader'
import ProfileButton from '@/components/ProfileButton'
import ProfileItems from '@/components/ProfileItems'
import { images } from '@/constants'
import useAuthStore from '@/Store/Auth.store'
import { router } from 'expo-router'
import React from 'react'
import { Image, ScrollView, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const Profile = () => {
  const { user } = useAuthStore();
  return (
    <SafeAreaView className='flex-1 bg-white' >
      <ScrollView className='px-5 py-5 ' contentContainerClassName='pb-32'>
        <CustomHeader title='Profile' />
        <View className='items-center mt-4'>
          <View className='bg-[#F8DCC6] size-32 rounded-full items-center justify-center '>
            <Image source={{ uri: user?.avatar }} className='size-20 rounded-full' resizeMode='cover' />
          </View>
          <TouchableOpacity className='bg-primary rounded-full items-center -top-10 left-10 size-10 justify-center'>
            <Image source={images.pencil} className='size-6 text-white ' resizeMode='contain' />
          </TouchableOpacity>
        </View>
        <View className='bg-white shadow-md w-full px-2 py-4 rounded-2xl'>
          <ProfileItems title='Full Name' image_url={images.person} value={user?.name} />
          <ProfileItems title='Email' image_url={images.envelope} value={user?.email} />
          <ProfileItems title='Phone Number' image_url={images.phone} value={user ?.phone || 'Not Added'} />
          <ProfileItems title='City' image_url={images.home} value={user ?.city || 'Not Added'} />
          <ProfileItems title='Address 1-(Home) ' image_url={images.location} value={user ?.homeAddress || 'Not Added'} />
          <ProfileItems title='Address 2-(Work) ' image_url={images.location} value={user ?.workAddress || 'Not Added'} />
        </View>
        <View className='flex flex-col gap-y-4 mt-5'>
          <ProfileButton title='Edit Profile' onPress={() => router.push('/(screens)/ProfileEdit')} style='border-primary bg-primary/10' 
            textStyle='text-primary' iconStyle='!text-primary'
          />
          <ProfileButton title='Logout' onPress={() => router.push('/(auth)/Sign-in')} style='border-red-500 bg-red-200' icon={images.logout}
            textStyle='text-red-500' iconStyle='!text-red-500'
          />
        </View>
      </ScrollView>

    </SafeAreaView>


  )
}

export default Profile

