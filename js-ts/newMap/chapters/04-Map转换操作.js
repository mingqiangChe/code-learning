// 第5章：Map转换操作

console.log('===== 第5章：Map转换操作 =====');

// 1. Map与Object的转换
console.log('\n===== 1. Map与Object的转换 =====');

// 1.1 Object转换为Map
const obj = {
  name: '张三',
  age: 30,
  job: 'developer'
};

console.log('原始对象:', obj);

// 方法1: 使用Object.entries和Map构造函数
const objToMap1 = new Map(Object.entries(obj));
console.log('Object转Map方法1:', objToMap1);

// 方法2: 手动遍历
const objToMap2 = new Map();
for (const key in obj) {
  if (obj.hasOwnProperty(key)) {
    objToMap2.set(key, obj[key]);
  }
}
console.log('Object转Map方法2:', objToMap2);

// 1.2 Map转换为Object
const map = new Map([
  ['name', '李四'],
  ['age', 25],
  ['job', 'designer']
]);

console.log('\n原始Map:', map);

// 方法1: 使用Object.fromEntries
const mapToObj1 = Object.fromEntries(map);
console.log('Map转Object方法1:', mapToObj1);

// 方法2: 手动遍历
const mapToObj2 = {};
for (const [key, value] of map) {
  mapToObj2[key] = value;
}
console.log('Map转Object方法2:', mapToObj2);

// 注意: 如果Map的键不是字符串，转换为对象会有问题
const complexMap = new Map([
  [1, '数字键'],
  [true, '布尔键'],
  [{ id: 1 }, '对象键']
]);

console.log('\n复杂键的Map:', complexMap);
const complexObj = Object.fromEntries(complexMap);
console.log('复杂键Map转Object:', complexObj); // 键会被转换为字符串

// 2. Map与数组的转换
console.log('\n===== 2. Map与数组的转换 =====');

// 2.1 数组转换为Map
const keyValueArray = [
  ['a', 1],
  ['b', 2],
  ['c', 3]
];

console.log('原始键值对数组:', keyValueArray);

// 使用Map构造函数
const arrayToMap = new Map(keyValueArray);
console.log('数组转Map:', arrayToMap);

// 2.2 Map转换为数组
const sampleMap = new Map([
  ['x', 10],
  ['y', 20],
  ['z', 30]
]);

console.log('\n原始Map:', sampleMap);

// 转换为键值对数组
const mapToArray1 = Array.from(sampleMap);
console.log('Map转键值对数组:', mapToArray1);

// 转换为键数组
const mapToArray2 = Array.from(sampleMap.keys());
console.log('Map转键数组:', mapToArray2);

// 转换为值数组
const mapToArray3 = Array.from(sampleMap.values());
console.log('Map转值数组:', mapToArray3);

// 使用扩展运算符
const mapToArray4 = [...sampleMap];
console.log('使用扩展运算符转数组:', mapToArray4);

// 3. Map的过滤
console.log('\n===== 3. Map的过滤 =====');

const filterMap = new Map([
  ['apple', 5],
  ['banana', 3],
  ['orange', 8],
  ['grape', 2],
  ['watermelon', 1]
]);

console.log('原始Map:', filterMap);

// 3.1 过滤值大于3的项
const filteredMap1 = new Map(
  Array.from(filterMap.entries()).filter(([key, value]) => value > 3)
);
console.log('过滤值大于3的项:', filteredMap1);

// 3.2 过滤键名长度大于5的项
const filteredMap2 = new Map(
  Array.from(filterMap.entries()).filter(([key, value]) => key.length > 5)
);
console.log('过滤键名长度大于5的项:', filteredMap2);

// 3.3 使用forEach创建过滤后的Map
const filteredMap3 = new Map();
filterMap.forEach((value, key) => {
  if (key.startsWith('a')) {
    filteredMap3.set(key, value);
  }
});
console.log('过滤键名以a开头的项:', filteredMap3);

// 4. Map的映射
console.log('\n===== 4. Map的映射 =====');

const mapMap = new Map([
  ['a', 1],
  ['b', 2],
  ['c', 3]
]);

console.log('原始Map:', mapMap);

// 4.1 值乘以10
const mappedMap1 = new Map(
  Array.from(mapMap.entries()).map(([key, value]) => [key, value * 10])
);
console.log('值乘以10:', mappedMap1);

// 4.2 键转换为大写
const mappedMap2 = new Map(
  Array.from(mapMap.entries()).map(([key, value]) => [key.toUpperCase(), value])
);
console.log('键转换为大写:', mappedMap2);

// 4.3 同时转换键和值
const mappedMap3 = new Map(
  Array.from(mapMap.entries()).map(([key, value]) => [`item_${key}`, value * 100])
);
console.log('同时转换键和值:', mappedMap3);

// 5. Map的归约
console.log('\n===== 5. Map的归约 =====');

const reduceMap = new Map([
  ['item1', 10],
  ['item2', 20],
  ['item3', 30],
  ['item4', 40]
]);

console.log('原始Map:', reduceMap);

// 5.1 计算所有值的总和
const sum = Array.from(reduceMap.values()).reduce((acc, value) => acc + value, 0);
console.log('所有值的总和:', sum);

// 5.2 计算所有值的平均值
const average = Array.from(reduceMap.values()).reduce((acc, value, index, array) => {
  return acc + value / array.length;
}, 0);
console.log('所有值的平均值:', average);

// 5.3 将所有值连接成字符串
const concatenated = Array.from(reduceMap.values()).reduce((acc, value) => acc + value, '');
console.log('所有值连接成字符串:', concatenated);

// 5.4 创建包含所有键值信息的字符串
const keyValueString = Array.from(reduceMap.entries()).reduce((acc, [key, value], index) => {
  return acc + `${index > 0 ? ', ' : ''}${key}:${value}`;
}, '');
console.log('键值信息字符串:', keyValueString);

// 6. Map的分组
console.log('\n===== 6. Map的分组 =====');

const groupMap = new Map([
  ['apple', 'fruit'],
  ['banana', 'fruit'],
  ['carrot', 'vegetable'],
  ['broccoli', 'vegetable'],
  ['chicken', 'meat'],
  ['beef', 'meat']
]);

console.log('原始Map:', groupMap);

// 6.1 按值分组
const groupedByValue = Array.from(groupMap.entries()).reduce((acc, [key, value]) => {
  if (!acc.has(value)) {
    acc.set(value, []);
  }
  acc.get(value).push(key);
  return acc;
}, new Map());

console.log('按值分组:', groupedByValue);

// 6.2 按键名长度分组
const groupedByKeyLength = Array.from(groupMap.entries()).reduce((acc, [key, value]) => {
  const length = key.length;
  if (!acc.has(length)) {
    acc.set(length, []);
  }
  acc.get(length).push(key);
  return acc;
}, new Map());

console.log('按键名长度分组:', groupedByKeyLength);

// 7. Map的扁平化
console.log('\n===== 7. Map的扁平化 =====');

const nestedMap = new Map([
  ['group1', new Map([
    ['a', 1],
    ['b', 2]
  ])],
  ['group2', new Map([
    ['c', 3],
    ['d', 4]
  ])]
]);

console.log('嵌套Map:', nestedMap);

// 扁平化嵌套Map
const flattenedMap = new Map();
for (const [groupKey, innerMap] of nestedMap) {
  for (const [innerKey, value] of innerMap) {
    flattenedMap.set(`${groupKey}.${innerKey}`, value);
  }
}

console.log('扁平化后的Map:', flattenedMap);

// 8. Map与JSON的转换
console.log('\n===== 8. Map与JSON的转换 =====');

const jsonMap = new Map([
  ['name', '王五'],
  ['age', 35],
  ['skills', ['JavaScript', 'React', 'Node.js']]
]);

console.log('原始Map:', jsonMap);

// 8.1 Map转换为JSON
// 先转换为对象，再序列化
const mapToJSON = JSON.stringify(Object.fromEntries(jsonMap));
console.log('Map转JSON:', mapToJSON);

// 8.2 JSON转换为Map
// 先解析为对象，再转换为Map
const jsonStr = '{"name":"赵六","age":40,"city":"上海"}';
const jsonToMap = new Map(Object.entries(JSON.parse(jsonStr)));
console.log('JSON转Map:', jsonToMap);

// 8.3 处理复杂Map的JSON转换
const complexJsonMap = new Map([
  [1, '数字键'],
  [true, '布尔键'],
  [{ id: 1 }, '对象键']
]);

// 转换为可序列化的格式
const serializable = Array.from(complexJsonMap.entries()).map(([key, value]) => {
  return {
    key: typeof key === 'object' ? JSON.stringify(key) : String(key),
    keyType: typeof key,
    value: value
  };
});

const complexMapToJSON = JSON.stringify(serializable);
console.log('复杂Map转JSON:', complexMapToJSON);

// 从JSON恢复复杂Map
const parsed = JSON.parse(complexMapToJSON);
const restoredMap = new Map();

for (const item of parsed) {
  let key;
  if (item.keyType === 'object') {
    key = JSON.parse(item.key);
  } else if (item.keyType === 'number') {
    key = Number(item.key);
  } else if (item.keyType === 'boolean') {
    key = item.key === 'true';
  } else {
    key = item.key;
  }
  restoredMap.set(key, item.value);
}

console.log('从JSON恢复的复杂Map:', restoredMap);

// 9. 高级转换技巧
console.log('\n===== 9. 高级转换技巧 =====');

// 9.1 Map的转置（键值互换）
const transposeMap = new Map([
  ['a', 1],
  ['b', 2],
  ['c', 3]
]);

const transposedMap = new Map(
  Array.from(transposeMap.entries()).map(([key, value]) => [value, key])
);
console.log('转置后的Map:', transposedMap);

// 9.2 多个Map的合并
const map1 = new Map([
  ['a', 1],
  ['b', 2]
]);

const map2 = new Map([
  ['b', 3], // 键冲突
  ['c', 4]
]);

const map3 = new Map([
  ['d', 5],
  ['e', 6]
]);

// 合并Map，后面的Map会覆盖前面的Map的相同键
const mergedMap = new Map([...map1, ...map2, ...map3]);
console.log('合并后的Map:', mergedMap);

// 9.3 Map的差集
const mapA = new Map([
  ['a', 1],
  ['b', 2],
  ['c', 3]
]);

const mapB = new Map([
  ['b', 2],
  ['c', 4],
  ['d', 5]
]);

// A有B没有的键
const diffMap1 = new Map(
  Array.from(mapA.entries()).filter(([key, value]) => !mapB.has(key))
);
console.log('A有B没有的键:', diffMap1);

// B有A没有的键
const diffMap2 = new Map(
  Array.from(mapB.entries()).filter(([key, value]) => !mapA.has(key))
);
console.log('B有A没有的键:', diffMap2);

// 9.4 Map的交集
const intersectionMap = new Map(
  Array.from(mapA.entries()).filter(([key, value]) => 
    mapB.has(key) && mapB.get(key) === value
  )
);
console.log('Map的交集:', intersectionMap);

console.log('\n===== 第5章结束 =====');