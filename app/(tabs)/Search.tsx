import CartButton from '@/components/CartButton'
import Filter from '@/components/Filter'
import MenuCard from '@/components/MenuCard'
import SearchBar from '@/components/SearchBar'
import { getCategory, getMenu } from '@/lib/appwrite'
import useAppwrite from '@/lib/useAppwrite'
import { MenuItem } from '@/type'
import cn from 'clsx'
import { useLocalSearchParams } from 'expo-router'
import React, { useEffect } from 'react'
import { FlatList, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const Search = () => {
  const { category, query } = useLocalSearchParams<{ query: string; category: string }>()

  const { data, refetch, loading } = useAppwrite({ fn: getMenu, params: { category, query, limit: 6 } })
  const { data: categories } = useAppwrite({ fn: getCategory })
  useEffect(() => {
    refetch({ query, category, limit: 6 })
  }, [query, category])
  return (
    <SafeAreaView className='flex-1 bg-white h-full'>
      <FlatList
        data={data}
        
        renderItem={({item,index}) => {
          const isFirstRightCol=index %2==0
          return (
            <View key={item.$id} className={cn('flex-1 max-w-[48%]', !isFirstRightCol?'mt-10':'mt-0')}>
             <MenuCard item={item as MenuItem} />
            </View>
          )
        }}
        numColumns={2}
        contentContainerClassName='gap-7 px-5 pb-32'
        columnWrapperClassName='gap-7'
        ListHeaderComponent={() => {
          return (
            <View className='my-5 gap-5'>
              <View className='flex-row flex  flex-between w-full '>
                <View className='flex-start'>
                  <Text className='text-primary text-sm uppercase' >Search</Text>
                  <View className='flex-start mt-0.5 flex-row gap-x-1'>
                    <Text className='paragraph-bold text-dark-100 text-m'>Find your Faviroute Food</Text>
                  </View>
                </View>
                <CartButton />
              </View>
              <SearchBar/>
              <Filter categories={categories!}/>
            </View>
          )
        }}
        ListEmptyComponent={()=>!loading && <Text>No results found</Text>}
      />
    </SafeAreaView>
  )
}

export default Search

