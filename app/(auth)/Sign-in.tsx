import CustomButton from '@/components/CustomButton'
import CustomInput from '@/components/CustomInput'
import { signIN } from '@/lib/appwrite'
import { Link, router } from 'expo-router'
import React, { useState } from 'react'
import { Alert, Text, View } from 'react-native'

const SignIn = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });

  const submit = async () => {
    const { email, password } = form
    if (!email || !password) return Alert.alert('Error', 'Please Enter Valid Email & Password');

    setIsSubmitting(true);
    try {
      await signIN({ email, password })
      router.push('/');
    } catch (error) {
      Alert.alert('Error', 'Error while Logging');
      console.log(error)
    } finally {
      setIsSubmitting(false);
    }
  }
  return (
    <View className='bg-white rounded-lg p-5 mt-5'>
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
        title='Sign-In'
      />
      <View className='flex justify-center gap-x-2 mt-5 flex-row'>
        <Text className='base-regular text-gray-100'>Don't have an account?</Text>
        <Link href='/Sign-up' className='base-bold text-primary'>SignUp</Link>
      </View>
    </View>
  )
}

export default SignIn

