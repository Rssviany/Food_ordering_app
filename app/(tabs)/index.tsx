import CartButton from "@/components/CartButton";
import { images, offers } from "@/constants";
import useAuthStore from "@/Store/Auth.store";
import cn from 'clsx';
import { router } from "expo-router";
import { Fragment } from "react";
import { FlatList, Image, Pressable, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function Index() {
  const {user}=useAuthStore();
  
  return (
    <SafeAreaView className="flex-1 bg-white">
      <FlatList data={offers} keyExtractor={(item) => item.id.toString()}
        renderItem={({ item, index }) => {
          const isEven: boolean = index % 2 === 0;
          return (
            <Pressable className={cn('offer-card', isEven ? 'flex-row-reverse ' : 'flex-row')} style={{ backgroundColor: item.color }}
              android_ripple={{ color: '#fffff22' }}>
              {({ pressed }) => (
                <Fragment>
                  <View className={"h-full w-1/2"}>
                    <Image source={item.image} className='size-full' resizeMode='contain' />
                  </View>
                  <View className={cn('offer-card__info', isEven ? 'pl-10' : 'pr-10')}>
                    <Text className="h1-bold text-white leading-tight">{item.title}</Text>
                    <Image source={images.arrowRight} className='size-10' resizeMode="contain" />
                  </View>
                </Fragment>
              )}
            </Pressable>
          )
        }}
        contentContainerClassName="pb-28 px-2 "

        ListHeaderComponent={() => (
          <View className=" flex-between items-center flex-row my-5  w-full  ">
            <View className="flex-start ">
              <Text className="text-primary small-bold ">Deliver To</Text>
              <TouchableOpacity className="flex-center flex-row gap-x-1 mt-0.5">
                <Text className="paragraph-bold text-dark-100" onPress={()=>router.push('/(screens)/ProfileEdit')}>{user?.city}</Text>
                <Image source={images.arrowDown} className="size-3" resizeMode="contain" />
              </TouchableOpacity>
            </View>
           
              <CartButton />

          </View>
        ) }
//         ListFooterComponent={()=>(
// <Button title='Try!' onPress={ () => { Sentry.captureException(new Error('First error')) }}/>
//   )}
      />
    </SafeAreaView>
  );
}
