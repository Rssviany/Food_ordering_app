import { images } from '@/constants';
import useAuthStore from '@/Store/Auth.store';
import { Redirect, Slot } from 'expo-router';
import React from 'react';
import { ActivityIndicator, Dimensions, Image, ImageBackground, KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';

const AuthLayout = () => {
     const {isAuthenticated,isLoading}=useAuthStore();
    //    if(!isAuthenticated) <Redirect href='/(tabs)' />
     if (isLoading) {
    return <ActivityIndicator size="large" />; 
  }

  if (isAuthenticated) {
    return <Redirect href="/(tabs)" />;
  }
    

    return (

        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} >
            <ScrollView className='bg-white h-full' keyboardShouldPersistTaps='handled'>
                <View className='w-full relative ' style={{height:Dimensions.get('screen').height/2.25}} >
                    <ImageBackground source={images.loginGraphic} className='size-full rounded-b-lg' resizeMode='stretch'/>
                    <Image source={images.logo} className='z-10 size-40 absolute self-center -bottom-16' />
                </View>
                <Slot />
                
            </ScrollView>
            
        </KeyboardAvoidingView>

    )
}

export default AuthLayout

