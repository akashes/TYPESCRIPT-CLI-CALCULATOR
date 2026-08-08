 import {question} from 'readline-sync'
 


 type Operator = '+' | '-' | '*' | '/'

function main():void

{
    
  let   first :string = question(`Enter first number : \n`)
  let res1 = isNumber(first)
  let operator = question(`Enter Operator \n`)
  let   second :string = question(`Enter first number : \n`)

  let validInput = isNumber(first) && isOperator(operator) && isNumber(second)
 

console.log('validInput',validInput)
let res;
if(validInput){
    let firstNum :number = parseInt(first)
    let secondNum : number= parseInt(second)
    res = calculate(firstNum,operator as Operator,secondNum)
}



}
function calculate(first:number,operator:Operator,second:number){

}

function isNumber(str:string):boolean{
 

    let maybeNum = parseInt(str)
    let isNum :boolean = !isNaN(maybeNum);
    return isNum;


}
function isOperator(str:string):boolean{
      switch(str){

      case '+' : 
      case '-' : 
      case '*' : 
      case '%' : 
            return true
      default: return false
    }


}

main()