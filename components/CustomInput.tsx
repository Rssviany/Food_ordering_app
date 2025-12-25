import { CustomInputProps } from '@/type'
import cn from 'clsx'
import React, { useState } from 'react'
import { Text, TextInput, View } from 'react-native'

const CustomInput = ({
    placeholder,
    onChangeText,
    value,
    secureTextEntry,
    label,
    keyboardType='default'

}:CustomInputProps) => {
    const [isFocused,setIsFocused]=useState(false);
  return (
    <View className='w-full py-2 '>
      <Text className='text-gray-500 mb-2'>{label}</Text>
      <TextInput 
      autoCapitalize='none' autoCorrect={false} value={value} secureTextEntry={secureTextEntry} keyboardType={keyboardType} underlineColorAndroid="transparent"
      placeholder={placeholder} placeholderTextColor='#888' className={cn(' rounded-md  py-2.5 ',isFocused?'border-primary border-[1px]':'border-gray-100 border-[1px]')}
      onFocus={()=>setIsFocused(true)} onBlur={()=>setIsFocused(false)} onChangeText={onChangeText}
      />
    </View>
  )
}

export default CustomInput

