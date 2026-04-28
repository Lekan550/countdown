function countdown(n) {
    if (n < 1) return [];
    return [n, ...countdown(n - 1)];
}

console.log(countdown(-1));
console.log(countdown(10));
console.log(countdown(5));