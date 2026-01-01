import CartItem from '@/components/CartItem'
import CustomButton from '@/components/CustomButton'
import CustomHeader from '@/components/CustomHeader'
import { useCartStore } from '@/Store/Cart.store'
import { useOrderStore } from '@/Store/Order.store'
import { PaymentInfoStripeProps } from '@/type'
import cn from 'clsx'
import { useRouter } from 'expo-router'
import React from 'react'
import { FlatList, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const PaymentInfoStripe = ({ label, value, labelStyle, valueStyle, }: PaymentInfoStripeProps) => (
  <View className="flex-between flex-row my-1">
    <Text className={cn("paragraph-medium text-gray-200", labelStyle)}>
      {label}
    </Text>
    <Text className={cn("paragraph-bold text-dark-100", valueStyle)}>
      {value}
    </Text>
  </View>
);

const Cart = () => {
  const { items, getTotalItems, getTotalPrice, clearCart } = useCartStore();
  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();
  const { addOrder, clearOrders,orders } = useOrderStore();
  const router = useRouter();

  const handleOrdersBtn = () => {
    const order = {
      orderId: Date.now().toString(),
      items,
      totalItems: totalItems,
      totalPrice: totalPrice,
      createdAt: new Date().toISOString(),
    }
    addOrder(order);
    clearCart();
    router.push('/(screens)/Orders');
  }
  return (
    <SafeAreaView>
      <FlatList data={items} keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          return (
            <Text className='mt-4'><CartItem item={item} /></Text>
          )
        }}
        contentContainerClassName='px-5 pb-28 pt-5'
        ListHeaderComponent={() => <CustomHeader title='Your Cart' />}
        ListEmptyComponent={() => {
          if (orders.length > 0) {
            return (
              <TouchableOpacity
                onPress={() => router.push("/(screens)/Orders")}
                className="flex-1 items-center justify-center mt-24"
              >
                <Text className="h3-bold text-dark-100 mb-2">
                  Your Orders ❤️
                </Text>
                <Text className="paragraph-medium text-gray-200 text-center">
                  You’ve ordered before. Tap to view your orders.
                </Text>
              </TouchableOpacity>
            );
          }

          return (
            <View className="flex-1 items-center justify-center mt-24">
              <Text className="h3-bold text-dark-100 mb-2">
                Your cart is empty
              </Text>
              <Text className="paragraph-medium text-gray-200">
                Add something delicious 😋
              </Text>
            </View>
          );
        }}

        ListFooterComponent={() => totalItems > 0 && (
          <View className='gap-5'>
            <View className='mt-6 border border-gray-200 p-5 rounded-2xl'>
              <Text className='h3-bold text-dark-100 mb-5'>Payment Summary</Text>

              <PaymentInfoStripe
                label={`Total Items (${totalItems})`}
                value={`${totalPrice.toFixed(2)}`}
              />
              <PaymentInfoStripe
                label={`Delivery Fee`}
                value={`$5.00`}
              />
              <PaymentInfoStripe
                label={`Discount`}
                value={`-$0.50`}
                valueStyle='!text-success'
              />
              <View className='border-t border-gary-200 my-2' />
              <PaymentInfoStripe
                label={`Total`}
                value={`$${(totalPrice + 5 - 0.5).toFixed(2)}`}
                labelStyle="base-bold !text-dark-100"
                valueStyle="base-bold !text-dark-100 !text-right"
              />
            </View>
            <CustomButton title="Order Now" onPress={handleOrdersBtn} />
          </View>
        )}
      />

    </SafeAreaView>
  )
}

export default Cart

