import { useCartStore } from '@/Store/Cart.store';
import { MenuItem } from '@/type';
import React from 'react';
import { Image, Text, TouchableOpacity } from 'react-native';

const MenuCard = ({ item: { $id, image_url, name, price,description } }: { item: MenuItem }) => {
  const {addItem}=useCartStore();

  return (
    <TouchableOpacity className='bg-white flex items-center py-5 px-3.5 pt-24 shadow-md shadow-black/10 rounded-3xl relative'>
      <Image source={{ uri: image_url }} className='size-32 absolute -top-10' resizeMode='contain' />
      <Text className='text-center base-bold text-dark-100' numberOfLines={1}>{name}</Text>
      <Text>{description}</Text>
      <Text className='body-regular text-gray-200 mb-4'>From ${price}</Text>
      <TouchableOpacity onPress={() => addItem({id:$id,name,price,image_url}) }>
        <Text className='text-primary paragraph-bold'>Add to Cart +</Text>
      </TouchableOpacity>
    </TouchableOpacity>


  )
}

export default MenuCard

