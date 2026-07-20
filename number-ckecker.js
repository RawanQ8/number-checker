function isPositive(number) {
    if (number > 0) return true
    return false
}

function isNegative(number) {
    if (number < 0) return true
    return false
}

function isZero(number) {
    if (number === 0) return true
    return false
}

function isEven(number) {
    if (number % 2 === 0) return true
    return false
}

function isOdd(number) {
    if (number % 2 === 0) return false
    return true
}

function describeNumber(number) {
    return {positive: isPositive(number), negative: isNegative(number), zero: isZero(number), even: isEven(number), odd: isOdd(number)}
}
