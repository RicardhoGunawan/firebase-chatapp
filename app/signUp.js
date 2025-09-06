// #3 14.02 

import { View, Text, Image, Pressable, Alert } from "react-native";
import React from "react";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { StatusBar } from "expo-status-bar";
import { Feather, Octicons } from '@expo/vector-icons';
import { TextInput } from "react-native";
import { TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { useRef } from "react";
import { useState } from "react";
import Loading from "../components/Loading";
import CustomKeyboardView from "../components/CustomKeyboardView";
import { useAuth } from "../context/authContext";

export default function signUp() {
  const router = useRouter();
  const { register } = useAuth();
  const [loading, setLoading] = useState(false);
  const emailRef = useRef("");
  const passwordRef = useRef("");
  const usernameRef = useRef("");
  const profileRef = useRef("");

  const handleRegister = async () => {
    if (!emailRef.current || !passwordRef.current || !usernameRef.current || !profileRef.current) {
      alert("Sign In: Please fill all the fields");
      return;
    }
    setLoading(true);

    let response = await register(emailRef.current, passwordRef.current, usernameRef.current, profileRef.current)
    setLoading(false)

    console.log('got result: ',response)
    if(!response.success){
      Alert.alert('sign up',response.msg);
    }

  };

  return (
    <CustomKeyboardView>
      <View className="flex-1">
        <StatusBar style="dark" />

        <View style={{ paddingTop: hp(4), paddingHorizontal: wp(5) }} className="flex-1 gap-12">
          {/* signin image */}
          <View className="items-center">
            <Image style={{ height: hp(25) }} resizeMode="contain" source={require('../assets/images/register.png')} />
          </View>

          <View className="gap-10">
            <Text style={{ fontSize: hp(4) }} className="font-bold tracking-wider text-center text-neutral-800">Sign Up</Text>
            {/* inputs */}

            <View className="gap-4">
              <View style={{ height: hp(7), width: wp(90) }} className="flex-row gap-4 px-4 bg-neutral-100 items-center rounded-xl">
                <Feather name="user" size={hp(2)} color="gray" />
                <TextInput
                  style={{ fontSize: hp(2) }}
                  onChangeText={value => usernameRef.current = value}
                  className="flex-1 font-semibold text-neutral-700"
                  placeholder="Username"
                  placeholderTextColor={"gray"}
                />
              </View>
              <View style={{ height: hp(7), width: wp(90) }} className="flex-row gap-4 px-4 bg-neutral-100 items-center rounded-xl">
                <Octicons name="mail" size={hp(2)} color="gray" />
                <TextInput
                  style={{ fontSize: hp(2) }}
                  onChangeText={value => emailRef.current = value}
                  className="flex-1 font-semibold text-neutral-700"
                  placeholder="Email"
                  placeholderTextColor={"gray"}
                />
              </View>
              <View style={{ height: hp(7), width: wp(90) }} className="flex-row gap-4 px-4 bg-neutral-100 items-center rounded-xl">
                <Octicons name="lock" size={hp(2)} color="gray" />
                <TextInput
                  style={{ fontSize: hp(2) }}
                  onChangeText={value => passwordRef.current = value}
                  className="flex-1 font-semibold text-neutral-700"
                  placeholder="Password"
                  placeholderTextColor={"gray"}
                  secureTextEntry={true}

                />
              </View>
              <View style={{ height: hp(6), width: wp(90) }} className="flex-row gap-4 px-4 bg-neutral-100 items-center rounded-xl">
                <Feather name="image" size={hp(2)} color="gray" />
                <TextInput
                  onChangeText={value => profileRef.current = value}
                  style={{ fontSize: hp(2) }}
                  className="flex-1 font-semibold text-neutral-700"
                  placeholder="Profile Url"
                  placeholderTextColor={"gray"}
                />
              </View>
              {/* submit button */}

              <View>
                {
                  loading ? (
                    <View className="flex-row justify-center">
                      <Loading size={hp(8)} />
                    </View>

                  ) : (
                    <TouchableOpacity onPress={handleRegister}>
                      <Text style={{ fontSize: hp(2) }} className="text-center text-white font-bold bg-indigo-500 py-4 rounded-3xl">
                        Sign Up
                      </Text>
                    </TouchableOpacity>
                  )
                }
              </View>


              {/* sign up text */}
              <View className="flex-row justify-center">
                <Text style={{ fontSize: hp(1.8) }} className="text-neutral-500 font-semibold">Already have account?</Text>
                <Pressable onPress={() => router.push('signIn')} className="ml-2">
                  <Text style={{ fontSize: hp(1.8) }} className="font-bold text-indigo-500 font-semibold">Sign in</Text>
                </Pressable>
              </View>
            </View>
          </View>
        </View>
      </View>
    </CustomKeyboardView>
  )
}