import { globalStyles } from '@/styles/global-styles'
import { useFonts } from 'expo-font'
import * as NavigationBar from 'expo-navigation-bar'
import { Slot } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { Platform, View } from 'react-native'


Platform.OS === 'android' && NavigationBar.setBackgroundColorAsync('black');

const Rootlayout = () => {
  const [loaded] = useFonts({
    Montserrat: require('../assets/fonts/Montserrat-SemiBold.ttf')
  });

  if(!loaded){
    return null;
  }

  return (
    <View style={globalStyles.background}>
      <Slot/>
      <StatusBar style='light'/>
    </View>
  )
}

export default Rootlayout