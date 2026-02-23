// Rest Operator
function sum(...args) {
    console.log(args);
    console.log(Array.isArray(args));

    // for(;;) {}

    let total = 0;
    args.forEach((item) => {
        total+= item;
    })
    return total;
}

console.log(sum(1,2,3,4,5));

export {sum}