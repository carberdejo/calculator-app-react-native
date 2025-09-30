import { Colors } from '@/constants/theme';
import { globalStyles } from '@/styles/global-styles';
import * as Haptics from 'expo-haptics';
import { Pressable, Text } from 'react-native';

interface Props{
    label:string;
    color?:string;
    blackText?:boolean;
    onPRess:()=> void;
    doubleSize?:boolean;
}

const CalculatorButton = ({ label,color= Colors.darkGray,onPRess, blackText =false,doubleSize=false }:Props) => {
  return (
    <Pressable 
        style={({pressed})=>({
            ...globalStyles.button,
            backgroundColor:color,
            opacity: pressed ? 0.8 : 1,
            width: doubleSize ? 180 : 80
        })}
        onPress={()=>{
          //TODO: haptics
          Haptics.notificationAsync(
            Haptics.NotificationFeedbackType.Success
          )
          onPRess()}}
    >
      <Text style={{
        ...globalStyles.buttonText,
        color: blackText ? 'black' : 'white'
        }}>{label}</Text>
    </Pressable>
  )
}

export default CalculatorButton