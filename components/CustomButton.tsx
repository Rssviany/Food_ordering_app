import { CustomButtonProps } from '@/type'
import cn from 'clsx'
import React from 'react'
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native'

const CustomButton = ({onPress,title='Click Me',style,leftIcon,isLoading,textStyle}:CustomButtonProps) => {
  return (
    <TouchableOpacity className={cn('custom-btn mt-3',style)} onPress={onPress}  >
    {leftIcon}
    <View className='flex items-center'>
        {isLoading &&
        <ActivityIndicator size='small' />
        }
        <Text className={cn('text-white paragraph-bold',textStyle)}>{title}</Text>
    </View>
    </TouchableOpacity>
  )
}

export default CustomButton

