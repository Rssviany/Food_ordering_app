import React from 'react';
import { Image, Text, View } from 'react-native';

interface ProfileItemsProps {
    title: string;
    image_url: any;
    value:any;
}

const ProfileItems = ({ title, image_url,value }: ProfileItemsProps) => {   
    return (
        <View className='flex flex-row px-3 gap-x-5 mb-10'>
            <View className='border border-orange-300 bg-orange-50 rounded-full size-20 justify-center items-center'>
                <Image source={image_url}  className='size-8 text-primary' resizeMode='cover'/>
            </View>
            <View className='flex flex-col gap-y-2 justify-center w-fit'>
                <Text className='base-bold text-m text-gray-200'>{title}</Text>
                <Text className=' text-dark-100 paragraph-bold text-l'>{value}</Text>
            </View>

        </View>
    )
}

export default ProfileItems

