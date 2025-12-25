import React from 'react'
import { Image, Text, TextInput, View } from 'react-native'

interface ProfileItemsEditProps {
  title: string
  image_url: any
  value: string
  onChangeText: (text: string) => void
  editable?: boolean
}

const ProfileItemsEdit = ({
  title,
  image_url,
  value,
  onChangeText,
  editable = true,
}: ProfileItemsEditProps) => {
  return (
    <View className="flex flex-row px-3 gap-x-5 mb-10">
      <View className="border border-orange-300 bg-orange-50 rounded-full size-20 justify-center items-center">
        <Image source={image_url} className="size-8" resizeMode="contain" />
      </View>

      <View className="flex flex-col gap-y-2 justify-center flex-1">
        <Text className="base-bold text-m text-gray-500">{title}</Text>

        <TextInput
          className={`border border-primary/10 rounded-lg px-3 py-2 ${
            !editable ? 'bg-gray-100 text-gray-400' : ''
          }`}
          value={value}
          onChangeText={onChangeText}
          editable={editable}
        />
      </View>
    </View>
  )
}

export default ProfileItemsEdit
