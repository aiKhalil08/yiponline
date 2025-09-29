import { Alert, Platform } from "react-native";
import { 
    request, 
    PERMISSIONS, 
    RESULTS, 
    check,
    openSettings 
  } from 'react-native-permissions';
  
const checkPermission = async (type: "camera" | "gallery") => {
    const permission = type === 'camera' 
    ? (Platform.OS === 'ios' ? PERMISSIONS.IOS.CAMERA : PERMISSIONS.ANDROID.CAMERA)
    : (Platform.OS === 'ios' ? PERMISSIONS.IOS.PHOTO_LIBRARY : (+Platform.Version >= 33 ? PERMISSIONS.ANDROID.READ_MEDIA_IMAGES : PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE));
    
    const result = Platform.OS === 'ios' ? await check(permission) : await request(permission);
    
    switch (result) {
    case RESULTS.UNAVAILABLE:
        Alert.alert('Error', 'This feature is not available on this device');
        return false;
    case RESULTS.DENIED:
        return await request(permission) === RESULTS.GRANTED;
    case RESULTS.GRANTED:
        return true;
    case RESULTS.BLOCKED:
        Alert.alert(
        'Permission Blocked',
        'Please enable camera/gallery access in settings',
        [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Open Settings', onPress: () => openSettings() },
        ]
        );
        return false;
    }
};

export default checkPermission;
