import CalculatorButton from '@/components/CalculatorButton'
import ThemeText from '@/components/ThemeText'
import { Colors } from '@/constants/theme'
import { Operator, useCalculator } from '@/hooks/useCalculator'
import { globalStyles } from '@/styles/global-styles'
import React from 'react'
import { View } from 'react-native'

const CalculatorApp = () => {

  const { formula,prevNumber,buildNumber,clean,
    toggleSign,deletelast,methodOperation,calculateResult} = useCalculator();


  return (
    <View style={globalStyles.calculatorContiner}>

      <View style={{ paddingHorizontal:30,paddingBottom:20 }}>
        <ThemeText variant='h1'>{formula}</ThemeText>
        {
          formula ===prevNumber ? 
          <ThemeText variant='h2'> </ThemeText>
          : <ThemeText variant='h2'>{prevNumber}</ThemeText>
        }
        
      </View>

      {/* Filas de botones */}
      <View style={ globalStyles.row}>
        <CalculatorButton 
            label='C' 
            onPRess={clean}
            blackText
            color={Colors.lightGray}
        />
        <CalculatorButton 
            label='+/-' 
            onPRess={toggleSign}
            blackText
            color={Colors.lightGray}
        />
        <CalculatorButton 
            label='del' 
            onPRess={deletelast}
            blackText
            color={Colors.lightGray}
        />
        <CalculatorButton 
            label='/' 
            onPRess={ ()=>methodOperation(Operator.divide) }
            color={Colors.orange}
        />
      </View>

      <View style={ globalStyles.row}>
        <CalculatorButton label='7' onPRess={()=>buildNumber('7')}/>
        <CalculatorButton label='8' onPRess={()=>buildNumber('8')}/>
        <CalculatorButton label='9' onPRess={()=>buildNumber('9')}/>
        <CalculatorButton 
            label='x' 
            onPRess={()=>methodOperation(Operator.multiply)}
            color={Colors.orange}
        />
      </View>

      <View style={ globalStyles.row}>
        <CalculatorButton label='4' onPRess={()=>buildNumber('4')}/>
        <CalculatorButton label='5' onPRess={()=>buildNumber('5')}/>
        <CalculatorButton label='6' onPRess={()=>buildNumber('6')}/>
        <CalculatorButton 
            label='-' 
            onPRess={()=>methodOperation(Operator.subtract)}
            color={Colors.orange}
        />
      </View>

      <View style={ globalStyles.row}>
        <CalculatorButton label='1' onPRess={()=>buildNumber('1')}/>
        <CalculatorButton label='2' onPRess={()=>buildNumber('2')}/>
        <CalculatorButton label='3' onPRess={()=>buildNumber('3')}/>
        <CalculatorButton 
            label='+' 
            onPRess={()=>methodOperation(Operator.add)}
            color={Colors.orange}
        />
      </View>
     
     <View style={ globalStyles.row}>
        <CalculatorButton label='0' doubleSize onPRess={()=>buildNumber('0')}/>
        <CalculatorButton label='.' onPRess={()=>buildNumber('.')}/>
        <CalculatorButton 
            label='=' 
            onPRess={calculateResult}
            color={Colors.orange}
        />
      </View>
    </View>
  )
}

export default CalculatorApp