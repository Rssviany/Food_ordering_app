import { Category } from '@/type'
import cn from 'clsx'
import { router, useLocalSearchParams } from 'expo-router'
import React, { useState } from 'react'
import { FlatList, Platform, Text, TouchableOpacity } from 'react-native'

const Filter = ({ categories }: { categories: Category[] }) => {
    const searchParams = useLocalSearchParams();
    const [active, setActive] = useState(searchParams.category || '')

    const filterData: (Category | { $id: string; name: string })[] = categories ?
        [{ $id: 'All', name: 'All' }, ...categories] : [{ $id: 'All', name: 'All' }]

    const handlePress = (id:string) => {
        setActive(id);
        if(id==='All') router.setParams({category:undefined})
            else router.setParams({category:id})
    }
    return (
        <FlatList data={filterData}
            keyExtractor={(item) => item.$id}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            contentContainerClassName='gap-x-2 pb-2'
            renderItem={({ item }) => {
                return (
                    <TouchableOpacity className={cn('filter', active === item.$id ? 'bg-amber-500' : 'bg-white')} key={item.$id}
                        style={Platform.OS === 'android' ? { elevation: 5, shadowColor: '#878787' } : {}}
                        onPress={()=>handlePress(item.$id)}
                    >
                        <Text className={cn('body-medium', active === item.$id ? 'text-white' : 'text-gray-200')}>{item.name}</Text>
                    </TouchableOpacity>
                )
            }}
        />
    )
}

export default Filter
