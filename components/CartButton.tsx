import { images } from '@/constants';
import { useCartStore } from '@/Store/Cart.store';
import { router } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const CartButton = () => {
  const { getTotalItems } = useCartStore();
  const totalItems = getTotalItems()
  return (
    <TouchableOpacity className="cart-btn" onPress={() => router.push('/(tabs)/Cart')}>
      <Image source={images.bag} className="size-5" resizeMode="contain" />

      {totalItems > 0 && (
        <View className="cart-badge">
          <Text className="small-bold text-white">{totalItems}</Text>
        </View>
      )}
    </TouchableOpacity>
  )
}

export default CartButton

const styles = StyleSheet.create({})