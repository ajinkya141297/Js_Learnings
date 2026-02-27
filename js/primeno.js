function isPrimeNo(num) {
    if (num <= 1) {
        return false; // Numbers less than or equal to 1 are not prime
    }

    // Loop from 2 to num / 2
    for (let i = 2; i <= num / 2; i++) {
        // If num is divisible by i, it's not prime
        if (num % i === 0) {
            return false;
        }
    }

    // If no divisors are found, it's prime
    return true;
}

console.log(isPrimeNo(7)); // Output: true
console.log(isPrimeNo(10)); // Output: false
console.log(isPrimeNo(1)); // Output: false
