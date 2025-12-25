import cn from 'clsx';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface ProfileButtonProps {
    onPress?: () => void;
    title?: string;
    icon?:any;
    style?:string;
    iconStyle?:string;
    textStyle?:string;
}

const ProfileButton = ({ onPress, title,style,iconStyle,textStyle,icon }: ProfileButtonProps) => {
    return (
        <TouchableOpacity className={cn('border items-center  rounded-3xl  w-full px-2 py-2',style)}  onPress={onPress}>
            <View className='flex flex-row gap-x-2 items-center'>
                <Image source={icon} className={cn('size-5',iconStyle)} />
                <Text className={cn('base-bold',textStyle)}>{title}</Text>
            </View>
        </TouchableOpacity>
    )
}

export default ProfileButton

const styles = StyleSheet.create({})