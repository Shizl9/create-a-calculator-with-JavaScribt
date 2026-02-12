


// نبا نعرض ناتج رقمين 
function calcnum(num1,num2){
    var result=num1+num2
    // console.log(result);
    return result
}

console.log(calcnum(670,10));


// نبا نسوي محاكاة للالة الحاسبة ندخل رقمين و ندخل العملية الحسابية ويطلعلي الناتج
function calculater(){
    var no1=+prompt("Enter your first number:")
    var no2=+prompt("Enter your second number:")
    var operations=prompt("enter your operations: +, -, *, /")
    if (operations==="+"){
        return no1+no2
    }
    else if( operations==="-"){
        return no1-no2
    }
    else if(operations==="*"){
        return no1*no2
    }
    else if(operations==="/"){
        return no1 /no2
    }
    else{
        console.log("Math Erorr...")
    }
}
console.log(calculater());