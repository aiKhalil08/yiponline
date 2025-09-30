import { Bell, X } from 'lucide-react-native';
import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Pressable } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import useAppStore from '../store/appStore';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import CustomText from './CustomText';

export default function NotificationBar() {
    const insets = useSafeAreaInsets();

    const notification = useAppStore(state => state.notification);
    const hideNotification = useAppStore(state => state.hideNotification);
    const closeNotification = useAppStore(state => state.closeNotification);

    const scale = useSharedValue(1);
    const opacity = useSharedValue(0);

    useEffect(() => {
        if (notification.status === "show") {
            const timeout = setTimeout(() => {
                hideNotification();
            }, 5000);

            // Fade in animation
            opacity.value = withTiming(1, {
                duration: 500,
                easing: Easing.out(Easing.ease),
            });

            if (notification.pulse) {
                // Pulsing animation
                opacity.value = withRepeat(
                    withSequence(
                        withTiming(.6, {
                            duration: 1000,
                            easing: Easing.inOut(Easing.ease),
                        }),
                        withTiming(1, {
                            duration: 1000,
                            easing: Easing.inOut(Easing.ease),
                        })
                    ),
                    -1, // Infinite repeat
                    true
                );
            }
            return () => clearTimeout(timeout);
        } else if (notification.status === "hide") {
            opacity.value = withTiming(0, {
                duration: 500,
                easing: Easing.in(Easing.ease),
            });
            
            const timeout = setTimeout(() => {
                closeNotification();
            }, 500);

            return () => clearTimeout(timeout);
        }
    }, [notification.status, notification.pulse]);

    const animatedStyle = useAnimatedStyle(() => {
        return {
        transform: [{ scale: scale.value }],
        opacity: opacity.value,
        };
    });

    if (notification.status === "close") return null;

    return (
        <Animated.View style={[animatedStyle, {marginTop: insets.top}]} className="absolute top-4 left-4 right-4 z-50">
            <LinearGradient
                colors={['#9333ea', '#db2777']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={{
                    width: '100%',
                    borderRadius: 16,
                }}
            >
                <View className='flex-row items-center rounded-2xl px-4 py-3'>
                    <View className='mr-3'>
                        <Bell size={20} color="#fff" />
                    </View>
                    
                    <CustomText className='flex-1 text-[14px] text-white !font-jakarta-semibold'>{notification.message}</CustomText>
                    
                    <Pressable onPress={hideNotification} className='ml-2 p-1'>
                        <X size={20} color="#fff" />
                    </Pressable>
                </View>
            </LinearGradient>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 16,
    left: 16,
    right: 16,
    zIndex: 1000,
  },
});