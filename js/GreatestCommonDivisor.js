

function gcd(a,b){
    a=Math.abs(b);    // for checking positive no
    b=Math.abs(b);

    if(b===0){
        return a;
    }


    return gcd(b,a%b)
}
const num1 = 56;
const num2 = 98;
const result = gcd(num1, num2);
console.log(`The GCD of ${num1} and ${num2} is ${result}`);