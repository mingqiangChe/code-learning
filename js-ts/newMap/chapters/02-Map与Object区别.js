// 第3章：Map与Object区别

console.log('===== 第3章：Map与Object区别 =====');

// 1. 键的类型差异
console.log('\n===== 1. 键的类型差异 =====');

// 对象的键会被隐式转换为字符串
const obj = {};
obj[1] = '数字1';
obj['1'] = '字符串1'; // 覆盖了obj[1]
console.log('对象键转换问题:', obj); // { '1': '字符串1' }

const obj2 = {};
const keyObj = { id: 1 };
obj2[keyObj] = '对象键';
console.log('对象键被转换为字符串:', obj2); // { '[object Object]': '对象键' }

const obj3 = {};
obj3[{}] = '空对象键';
console.log('不同空对象键被转换为相同字符串:', obj3); // { '[object Object]': '空对象键' }

// Map的键保持原始类型
const map = new Map();
map.set(1, '数字1');
map.set('1', '字符串1'); // 不会覆盖map.set(1, '数字1')
console.log('Map保持键类型:', map.get(1), map.get('1')); // 数字1 字符串1

const map2 = new Map();
const mapKeyObj = { id: 1 };
map2.set(mapKeyObj, '对象键');
console.log('Map对象键:', map2.get(mapKeyObj)); // 对象键

const map3 = new Map();
map3.set({}, '空对象键1');
map3.set({}, '空对象键2');
console.log('Map中不同空对象键:', map3.size); // 2，因为它们是不同的对象引用

// 2. 键值对数量获取
console.log('\n===== 2. 键值对数量获取 =====');

const objCount = { a: 1, b: 2, c: 3 };
console.log('对象获取属性数量需要手动计算:', Object.keys(objCount).length);

const mapCount = new Map([
  ['a', 1],
  ['b', 2],
  ['c', 3]
]);
console.log('Map直接获取大小:', mapCount.size);

// 3. 键值对的增删改查
console.log('\n===== 3. 键值对的增删改查 =====');

// 对象的增删改查
const objCRUD = {};
objCRUD.name = '张三'; // 添加
objCRUD.age = 30; // 添加
objCRUD.name = '李四'; // 修改
delete objCRUD.age; // 删除
console.log('对象增删改查结果:', objCRUD);

// Map的增删改查
const mapCRUD = new Map();
mapCRUD.set('name', '张三'); // 添加
mapCRUD.set('age', 30); // 添加
mapCRUD.set('name', '李四'); // 修改
mapCRUD.delete('age'); // 删除
console.log('Map增删改查结果:', mapCRUD);

// 4. 键的存在性检查
console.log('\n===== 4. 键的存在性检查 =====');

const objHas = { name: '王五', age: 25 };
console.log('对象检查键存在:', 'name' in objHas); // true
console.log('对象检查键存在:', objHas.hasOwnProperty('name')); // true
console.log('对象检查键不存在:', 'email' in objHas); // false

const mapHas = new Map([
  ['name', '王五'],
  ['age', 25]
]);
console.log('Map检查键存在:', mapHas.has('name')); // true
console.log('Map检查键不存在:', mapHas.has('email')); // false

// 5. 迭代性能
console.log('\n===== 5. 迭代性能 =====');

const largeObj = {};
const largeMap = new Map();

// 创建大数据集
for (let i = 0; i < 10000; i++) {
  largeObj[`key${i}`] = `value${i}`;
  largeMap.set(`key${i}`, `value${i}`);
}

// 对象迭代方式
console.time('对象for...in迭代');
for (const key in largeObj) {
  if (largeObj.hasOwnProperty(key)) {
    const value = largeObj[key];
  }
}
console.timeEnd('对象for...in迭代');

console.time('对象Object.keys迭代');
for (const key of Object.keys(largeObj)) {
  const value = largeObj[key];
}
console.timeEnd('对象Object.keys迭代');

// Map迭代方式
console.time('Map for...of迭代');
for (const [key, value] of largeMap) {
  // 迭代逻辑
}
console.timeEnd('Map for...of迭代');

console.time('Map forEach迭代');
largeMap.forEach((value, key) => {
  // 迭代逻辑
});
console.timeEnd('Map forEach迭代');

// 6. 原型链和属性
console.log('\n===== 6. 原型链和属性 =====');

const objProto = { name: '原型上的属性' };
const objInstance = Object.create(objProto);
objInstance.age = 30;

console.log('对象实例自有属性:', Object.keys(objInstance)); // ['age']
console.log('对象实例所有属性(包括原型):', Object.getOwnPropertyNames(objInstance)); // ['age']
console.log('对象实例原型属性:', objInstance.name); // '原型上的属性'

const mapProto = new Map();
mapProto.set('name', 'Map中的属性');
mapProto.set('age', 30);

console.log('Map的键:', Array.from(mapProto.keys())); // ['name', 'age']
console.log('Map没有原型链问题，所有键都是明确的');

// 7. 序列化
console.log('\n===== 7. 序列化 =====');

const objSerialize = { name: '赵六', age: 35 };
const serializedObj = JSON.stringify(objSerialize);
console.log('对象序列化:', serializedObj);
const deserializedObj = JSON.parse(serializedObj);
console.log('对象反序列化:', deserializedObj);

const mapSerialize = new Map([
  ['name', '赵六'],
  ['age', 35]
]);
console.log('Map不能直接序列化:', JSON.stringify(mapSerialize)); // {}

// Map序列化需要自定义
const mapToArray = Array.from(mapSerialize.entries());
const serializedMap = JSON.stringify(mapToArray);
console.log('Map转换为数组后序列化:', serializedMap);
const deserializedArray = JSON.parse(serializedMap);
const deserializedMap = new Map(deserializedArray);
console.log('Map反序列化:', deserializedMap);

// 8. 使用场景对比
console.log('\n===== 8. 使用场景对比 =====');

// 适合使用对象的场景
console.log('适合使用对象的场景:');
console.log('1. 键是简单字符串或数字');
console.log('2. 需要JSON序列化');
console.log('3. 需要简单的结构化数据');
console.log('4. 需要与旧代码兼容');

// 对象示例
const user = {
  id: 1,
  name: '钱七',
  email: 'qianqi@example.com',
  settings: {
    theme: 'dark',
    notifications: true
  }
};

// 适合使用Map的场景
console.log('\n适合使用Map的场景:');
console.log('1. 键可能是各种类型，不仅仅是字符串');
console.log('2. 需要频繁添加和删除键值对');
console.log('3. 需要知道键值对的确切数量');
console.log('4. 需要高性能的迭代');
console.log('5. 键值对可能动态变化');

// Map示例
const dynamicData = new Map();
const objKey1 = { type: 'user', id: 1 };
const objKey2 = { type: 'product', id: 2 };
const funcKey = () => '函数键';

dynamicData.set(objKey1, { name: '用户1', age: 25 });
dynamicData.set(objKey2, { name: '产品1', price: 99.99 });
dynamicData.set(funcKey, '函数键对应的值');
dynamicData.set(NaN, 'NaN键的值');

console.log('\n===== 第3章结束 =====');