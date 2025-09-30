import { useEffect, useRef, useState } from "react";

export enum Operator{
    add = '+',
    subtract = '-',
    multiply = 'x',
    divide = '/'
}
export const useCalculator = ()=>{
    const [formula, setFormula] = useState('0');

    const [number, setNumber] = useState('0');
const [prevNumber, setPrevNumber] = useState('0');


    const lastOperation = useRef<Operator>(undefined);

    useEffect(()=>{
        if(lastOperation.current){
            const firstFormulaPart = formula.split(' ').at(0);
            setFormula(`${firstFormulaPart} ${lastOperation.current} ${number}`);
        }else{
            setFormula(number)
        }  
    },[number]);

    useEffect(()=>{
        //TODO: calculate result
        const subResult = calculatesubResult();
        setPrevNumber(`${subResult}`)
    },[formula]);

    const clean = () =>{
        setNumber('0');
        setPrevNumber('0');
        setFormula('0');

        lastOperation.current = undefined;
    }

    const toggleSign = ()=>{
        if(number.startsWith('-'))
            return setNumber( number.replace('-',''));

        setNumber('-'+number);
    }

    const deletelast =()=>{
        // const numArray = number.split("");

        if( number.length ===2 && number.startsWith('-') )
            return setNumber('0');

        if(number.length > 1)
            return setNumber(number.slice(0,-1) );
    
        setNumber('0');
    }

    const setLastNumber =()=>{
        //TODO: Calculate result
        calculateResult();
        if(number.endsWith('.'))
            setPrevNumber( number.slice(0,-1) );
        else
            setPrevNumber(number);

        setNumber('0');
    }

    const methodOperation = ( operation:Operator )=>{
        setLastNumber();
        lastOperation.current = operation;
    }

    const calculatesubResult =()=>{
        const [ firstValue,operation,secondValue] = formula.split(' ');
        const num1 = Number(firstValue);
        const num2 = Number(secondValue);

        if( isNaN(num2) ) return num1;

        switch (operation) {
            case Operator.add:
                return num1 + num2;
            case Operator.subtract:
                return num1 - num2;
            case Operator.multiply:
                return num1 * num2;
            case Operator.divide:
                return num2 === 0 ? 0 : num1 / num2;
            default:
                throw new Error('Operation not supported');
        }
    }

    const calculateResult =()=>{
        const result = calculatesubResult();
        setFormula(`${result}`);
        setNumber(`${result}`);
        setPrevNumber('0');
        lastOperation.current = undefined;
    }

    const buildNumber = (numberString: string)=> {
        //? Verificar si ya existe el punto decimal
        if( number.includes('.') && numberString === '.' ) return;

        if( number.startsWith('0') || number.startsWith('-0') ){
            if( numberString ==='.')
                return setNumber(number+numberString);

            if(number.includes('.') && numberString==='0' )
                return setNumber(number+numberString);

            if(!number.includes('.') && numberString !== '0' )
                return setNumber(numberString);  
            
            if(!number.includes('.') && numberString === '0' )
                return ;

            } 

        setNumber(number + numberString);

    }

    return {
        //Props
        formula,
        number,
        prevNumber,

        //Methods
        buildNumber,
        clean,
        toggleSign,
        deletelast,
        methodOperation,
        calculateResult
    }

}