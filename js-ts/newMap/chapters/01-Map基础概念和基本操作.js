// 第1-2章：Map基础概念和基本操作

// 1. 什么是Map
console.log('===== 第1章：Map基础概念 =====');
console.log('Map是ES6引入的一种新的数据结构，它类似于对象，也是键值对的集合');
console.log('但是"键"的范围不限于字符串，各种类型的值（包括对象）都可以当作键');

// 2. 创建Map
console.log('\n===== 第2章：Map基本操作 =====');

// 2.1 使用构造函数创建空Map
const map1 = new Map();
console.log('创建空Map:', map1);

// 2.2 使用数组初始化Map
const map2 = new Map([
  ['name', '张三'],
  ['age', 30],
  ['job', 'developer']
]);
console.log('使用数组初始化Map:', map2);

// 2.3 使用对象作为键
const objKey = { id: 1 };
const map3 = new Map();
map3.set(objKey, '对象作为键的值');
console.log('使用对象作为键:', map3.get(objKey));

// 3. Map的基本操作
console.log('\n===== Map基本操作演示 =====');

const userMap = new Map();

// 3.1 set() - 添加或更新键值对
userMap.set('name', '李四');
userMap.set('age', 25);
userMap.set('email', 'lisi@example.com');
console.log('添加键值对后:', userMap);

// 3.2 get() - 获取键对应的值
console.log('获取name:', userMap.get('name'));
console.log('获取不存在的键:', userMap.get('nonexistent'));

// 3.3 has() - 检查键是否存在
console.log('检查name是否存在:', userMap.has('name'));
console.log('检查不存在的键:', userMap.has('nonexistent'));

// 3.4 delete() - 删除键值对
userMap.delete('email');
console.log('删除email后:', userMap);
console.log('删除后检查email是否存在:', userMap.has('email'));

// 3.5 clear() - 清空所有键值对
const tempMap = new Map([
  ['a', 1],
  ['b', 2]
]);
console.log('清空前的tempMap:', tempMap);
tempMap.clear();
console.log('清空后的tempMap:', tempMap);

// 3.6 size - 获取Map中键值对的数量
console.log('userMap的大小:', userMap.size);

// 4. Map的键可以是任意类型
console.log('\n===== Map的键类型演示 =====');

const keyTypesMap = new Map();

// 字符串键
keyTypesMap.set('stringKey', '字符串键');

// 数字键
keyTypesMap.set(42, '数字键');

// 布尔值键
keyTypesMap.set(true, '布尔值键');

// 对象键
const keyObj = { id: 1 };
keyTypesMap.set(keyObj, '对象键');

// 数组键
const keyArray = [1, 2, 3];
keyTypesMap.set(keyArray, '数组键');

// 函数键
const keyFunction = function() { return '函数键'; };
keyTypesMap.set(keyFunction, '函数键');

// NaN键
keyTypesMap.set(NaN, 'NaN键');

// null和undefined键
keyTypesMap.set(null, 'null键');
keyTypesMap.set(undefined, 'undefined键');

console.log('各种类型的键演示:');
console.log('字符串键:', keyTypesMap.get('stringKey'));
console.log('数字键:', keyTypesMap.get(42));
console.log('布尔值键:', keyTypesMap.get(true));
console.log('对象键:', keyTypesMap.get(keyObj));
console.log('数组键:', keyTypesMap.get(keyArray));
console.log('函数键:', keyTypesMap.get(keyFunction));
console.log('NaN键:', keyTypesMap.get(NaN));
console.log('null键:', keyTypesMap.get(null));
console.log('undefined键:', keyTypesMap.get(undefined));

// 5. Map的链式调用
console.log('\n===== Map的链式调用演示 =====');

const chainedMap = new Map()
  .set('a', 1)
  .set('b', 2)
  .set('c', 3)
  .set('d', 4);

console.log('链式调用创建的Map:', chainedMap);

// 6. Map与对象的区别示例
console.log('\n===== Map与对象的简单区别示例 =====');

// 对象的键会被隐式转换为字符串
const obj = {};
obj[1] = '数字1';
obj['1'] = '字符串1'; // 覆盖了obj[1]
console.log('对象键转换问题:', obj); // { '1': '字符串1' }

// Map的键保持原始类型
const map = new Map();
map.set(1, '数字1');
map.set('1', '字符串1'); // 不会覆盖map.set(1, '数字1')
console.log('Map保持键类型:', map.get(1), map.get('1')); // 数字1 字符串1

// 7. Map的键的唯一性
console.log('\n===== Map键的唯一性演示 =====');

const uniqueKeyMap = new Map();
const obj1 = { name: 'obj1' };
const obj2 = { name: 'obj2' };
const obj3 = obj1; // obj3和obj1引用同一个对象

uniqueKeyMap.set(obj1, '对象1的值');
uniqueKeyMap.set(obj2, '对象2的值');
uniqueKeyMap.set(obj3, '对象3的值'); // 这会覆盖obj1的值，因为obj3和obj1是同一个引用

console.log('Map大小:', uniqueKeyMap.size); // 2，不是3
console.log('obj1的值:', uniqueKeyMap.get(obj1)); // 对象3的值
console.log('obj2的值:', uniqueKeyMap.get(obj2)); // 对象2的值

console.log('\n===== 第1-2章结束 =====');