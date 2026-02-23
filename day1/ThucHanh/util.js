function productInfo(name, price){
    return `Sản phẩm: ${name}, Giá: ${price} VND`;
}

function greet(name){
    return `Hello ${name}!`;
}

function sum(n){
    let total=0;
    for(let i=1;i<=n;i++){
        total += i;
    }
    return total;
}

function sum2(...n){
    let total=0;
    for(let num of n){
        total += num;
    }
    return total;
}

function getUserInfo(user){
    return `Name: ${user.name}, Age: ${user.age}`;
}

export { productInfo, greet, sum, sum2, getUserInfo };