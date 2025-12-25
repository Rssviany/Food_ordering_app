import useAuthStore from '@/Store/Auth.store'
import CustomHeader from '@/components/CustomHeader'
import ProfileButton from '@/components/ProfileButton'
import ProfileItemsEdit from '@/components/ProfileItemsEdit'
import { images } from '@/constants'
import { appwrite_Config, databases } from '@/lib/appwrite'
import { router } from 'expo-router'
import React, { useState } from 'react'
import { ScrollView, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const ProfileEdit = () => {
  const { user, setUser } = useAuthStore()

  const [name, setName] = useState(user?.name || '')
  const [phone, setPhone] = useState(user?.phone || '')
  const [city, setCity] = useState(user?.city || 'Hyderabad')
  const [homeAddress, setHomeAddress] = useState(user?.homeAddress || '')
  const [workAddress, setWorkAddress] = useState(user?.workAddress || '')
  const [loading, setLoading] = useState(false)

  const handleSave = async () => {
    if (!user) return

    try {
      setLoading(true)
      await databases.updateDocument(
        appwrite_Config.databaseId,
        appwrite_Config.userCollectionId,
        user.$id,
        {
          name,
          phone,
          city,
          homeAddress,
          workAddress,
        }
      )

      setUser({
        ...user,
        name,
        phone,
        city,
        homeAddress,
        workAddress,
      })

      router.back()
    } catch (error) {
      console.log('Profile update error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="px-5 py-5" contentContainerClassName="pb-32">
        <CustomHeader title="Edit Profile" />

        <View className="bg-white shadow-md w-full px-2 py-4 rounded-2xl mt-4">
          <ProfileItemsEdit
            title="Full Name"
            image_url={images.person}
            value={name}
            onChangeText={setName}
          />

          <ProfileItemsEdit
            title="Email"
            image_url={images.envelope}
            value={user?.email || ''}
            onChangeText={() => {}}
            editable={false}
          />

          <ProfileItemsEdit
            title="Phone Number"
            image_url={images.phone}
            value={phone}
            onChangeText={setPhone}
          />
          <ProfileItemsEdit
            title="City"
            image_url={images.home}
            value={city}
            onChangeText={setCity}
          />

          <ProfileItemsEdit
            title="Address 1 (Home)"
            image_url={images.location}
            value={homeAddress}
            onChangeText={setHomeAddress}
          />

          <ProfileItemsEdit
            title="Address 2 (Work)"
            image_url={images.location}
            value={workAddress}
            onChangeText={setWorkAddress}
          />
        </View>

        <View className="flex flex-col gap-y-4 mt-6">
          <ProfileButton
            title={loading ? 'Saving...' : 'Save'}
            onPress={handleSave}
            style="border-primary bg-primary/10"
            textStyle="text-primary"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default ProfileEdit

