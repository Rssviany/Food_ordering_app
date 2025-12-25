import { images } from '@/constants';
import useAuthStore from '@/Store/Auth.store';
import { TabBarIconProps } from '@/type';
import cn from 'clsx';
import { Redirect, Tabs } from 'expo-router';
import React from 'react';
import { Image, Text, View } from 'react-native';
import { moderateScale, scale, verticalScale } from "react-native-size-matters";



const TabBarIcon = ({ focused, title, icon }: TabBarIconProps) => (
  <View className='flex items-center justify-center' style={{minWidth:scale(90), minHeight:'100%', gap:moderateScale(1), marginTop:verticalScale(20)  }}>
    <Image source={icon} resizeMode='contain' className='size-7' tintColor={focused ? '#FE8C00' : '#5D5F6D'} />
    <Text className={cn('', focused ? 'text-primary' : 'text-gray-200')} style={{fontSize:scale(10)}}>{title}</Text>
  </View>
)
const tabConfig = [
  { name: "index", title: "Home", icon: images.home },
  { name: "Search", title: "Search", icon: images.search },
  { name: "Cart", title: "Cart", icon: images.bag },
  { name: "Profile", title: "Profile", icon: images.user },
];

const TabsLayout = () => {
  const {isAuthenticated}=useAuthStore();
  if (!isAuthenticated) <Redirect href='/Sign-in' />
  return (
    <Tabs screenOptions={{
      tabBarShowLabel: false,
      tabBarStyle: {
       borderRadius:50,
       marginHorizontal:scale(20),height:verticalScale(60),position:'absolute', bottom:verticalScale(20),
       backgroundColor:'white',shadowColor:'#1a1a1a',shadowOffset:{width:0,height:2},
       shadowOpacity:0.1,shadowRadius:4,elevation:5
      }
    }}
    >
      {tabConfig.map(({ name, title, icon }) => (
        <Tabs.Screen name={name}
          options={{
            tabBarShowLabel: false,
            headerShown: false,
            tabBarIcon: ({ focused }) => <TabBarIcon title={title} focused={focused} icon={icon} />
          }}
        />
      ))}
    </Tabs>
  )

}

export default TabsLayout

