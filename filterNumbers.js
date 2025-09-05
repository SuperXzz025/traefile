function filterNumbers(arr) {
    // 使用filter方法筛选大于10的数字
    return arr.filter(num => num > 10);
}

// 示例数组
const numbers = [5, 12, 8, 15, 3, 20];
// 调用函数并获取结果
const filteredResult = filterNumbers(numbers);
// 输出结果
console.log("筛选出大于10的数字：", filteredResult);