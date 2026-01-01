import { useOrderStore } from "@/Store/Order.store";
import { FlatList, Image, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Orders = () => {
  const { orders } = useOrderStore();

  if (orders.length === 0) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center">
        <Text>No orders yet</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView>
      <FlatList
        data={orders}
        keyExtractor={(item) => item.orderId}
        contentContainerClassName="p-5"
        renderItem={({ item }) => (
          <View className="border border-gray-200 rounded-2xl p-4 mb-5">
            
            {/* Order Header */}
            <View className="flex-row justify-between mb-3">
              <Text className="base-bold">Order #{item.orderId}</Text>
              <Text className="text-gray-200 text-xs">
                {new Date(item.createdAt).toLocaleDateString()}
              </Text>
            </View>

            {/* Order Items */}
            {item.items.map((product) => (
              <View
                key={`${item.orderId}-${product.id}`}
                className="flex-row items-center mb-3"
              >
                <Image
                  source={{ uri: product.image_url }}
                  className="w-12 h-12 rounded-lg mr-3"
                  resizeMode="contain"
                />

                <View className="flex-1">
                  <Text className="paragraph-bold" numberOfLines={1}>
                    {product.name}
                  </Text>
                  <Text className="text-gray-200 text-xs">
                    Qty: {product.quantity}
                  </Text>
                </View>

                <Text className="paragraph-medium">
                  ${(product.price * product.quantity).toFixed(2)}
                </Text>
              </View>
            ))}

            {/* Order Footer */}
            <View className="border-t border-gray-200 pt-3 mt-2 flex-row justify-between">
              <Text className="paragraph-bold">
                {item.totalItems} items
              </Text>
              <Text className="paragraph-bold">
                ${item.totalPrice.toFixed(2)}
              </Text>
            </View>

          </View>
        )}
      />
    </SafeAreaView>
  );
};

export default Orders;

