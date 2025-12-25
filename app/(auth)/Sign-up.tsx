import CustomButton from '@/components/CustomButton'
import CustomInput from '@/components/CustomInput'
import { createUser } from '@/lib/appwrite'
import { Link, router } from 'expo-router'
import React, { useState } from 'react'
import { Alert, Text, View } from 'react-native'

const SignUp = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const submit = async () => {
    const { name, email, password } = form
    if (!name || !email || !password) return Alert.alert('Error', 'Please Enter your Name,Email & Password');

    setIsSubmitting(true);
    try {
      await createUser({ email, password, name });
      router.replace('/(auth)/Sign-in');

    } catch (error) {
      Alert.alert('Error', 'Error while Registering');
      console.log(error);
    } finally {
      setIsSubmitting(false);
    }
  }
  return (
    <View className='bg-white rounded-lg p-5 mt-5'>
      <CustomInput
        placeholder='Enter User Name'
        label='User_Name' onChangeText={(text) => setForm((prev) => ({ ...prev, name: text }))}
        value={form.name} />
      <CustomInput
        placeholder='Enter Your Email'
        label='Email' onChangeText={(text) => setForm((prev) => ({ ...prev, email: text }))} keyboardType='email-address'
        value={form.email} />
      <CustomInput
        placeholder='Enter Your Password'
        label='Password' onChangeText={(text) => setForm((prev) => ({ ...prev, password: text }))} secureTextEntry={true}
        value={form.password} />
      <CustomButton
        onPress={submit} isLoading={isSubmitting}
        title='Sign-up'
      />
      <View className='flex justify-center gap-x-2 mt-5 flex-row'>
        <Text className='base-regular text-gray-100'>Already have an account?</Text>
        <Link href='/Sign-in' className='base-bold text-primary'>SignIn</Link>
      </View>
    </View>
  )
}

export default SignUp

