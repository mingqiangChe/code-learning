// 第4章：Map迭代方法

console.log('===== 第4章：Map迭代方法 =====');

// 创建一个示例Map用于演示
const sampleMap = new Map([
  ['name', '张三'],
  ['age', 30],
  ['job', 'developer'],
  ['email', 'zhangsan@example.com'],
  ['city', '北京']
]);

console.log('示例Map:', sampleMap);

// 1. 使用for...of循环迭代
console.log('\n===== 1. 使用for...of循环迭代 =====');

// 1.1 迭代键值对
console.log('迭代键值对:');
for (const [key, value] of sampleMap) {
  console.log(`${key}: ${value}`);
}

// 1.2 只迭代键
console.log('\n只迭代键:');
for (const key of sampleMap.keys()) {
  console.log(key);
}

// 1.3 只迭代值
console.log('\n只迭代值:');
for (const value of sampleMap.values()) {
  console.log(value);
}

// 1.4 使用entries()方法迭代键值对
console.log('\n使用entries()方法迭代键值对:');
for (const [key, value] of sampleMap.entries()) {
  console.log(`${key}: ${value}`);
}

// 2. 使用forEach方法迭代
console.log('\n===== 2. 使用forEach方法迭代 =====');

// 2.1 基本forEach用法
console.log('基本forEach用法:');
sampleMap.forEach((value, key) => {
  console.log(`${key}: ${value}`);
});

// 2.2 使用thisArg参数
console.log('\n使用thisArg参数:');
const context = {
  prefix: '信息',
  log: function(value, key) {
    console.log(`${this.prefix} - ${key}: ${value}`);
  }
};

sampleMap.forEach(function(value, key) {
  this.log(value, key);
}, context);

// 3. 转换为数组
console.log('\n===== 3. 转换为数组 =====');

// 3.1 转换键值对为数组
const entriesArray = Array.from(sampleMap.entries());
console.log('键值对数组:', entriesArray);

// 3.2 转换键为数组
const keysArray = Array.from(sampleMap.keys());
console.log('键数组:', keysArray);

// 3.3 转换值为数组
const valuesArray = Array.from(sampleMap.values());
console.log('值数组:', valuesArray);

// 3.4 使用解构和扩展运算符
const spreadEntries = [...sampleMap];
console.log('使用扩展运算符获取键值对:', spreadEntries);

const spreadKeys = [...sampleMap.keys()];
console.log('使用扩展运算符获取键:', spreadKeys);

const spreadValues = [...sampleMap.values()];
console.log('使用扩展运算符获取值:', spreadValues);

// 4. Map的迭代顺序
console.log('\n===== 4. Map的迭代顺序 =====');

// Map保持插入顺序
const orderMap = new Map();
orderMap.set('c', '第三个');
orderMap.set('a', '第一个');
orderMap.set('b', '第二个');

console.log('Map保持插入顺序:');
for (const [key, value] of orderMap) {
  console.log(`${key}: ${value}`);
}

// 5. 使用解构赋值
console.log('\n===== 5. 使用解构赋值 =====');

// 5.1 解构键值对
for (const [key, value] of sampleMap) {
  // 使用解构的key和value
  console.log(`解构 - ${key}: ${value}`);
}

// 5.2 只解构键
for (const [key] of sampleMap) {
  console.log(`只解构键: ${key}`);
}

// 5.3 只解构值
for (const [, value] of sampleMap) {
  console.log(`只解构值: ${value}`);
}

// 6. 条件迭代
console.log('\n===== 6. 条件迭代 =====');

// 6.1 过滤特定键
console.log('过滤特定键:');
for (const [key, value] of sampleMap) {
  if (key.length > 3) {
    console.log(`${key}: ${value}`);
  }
}

// 6.2 过滤特定值
console.log('\n过滤特定值:');
for (const [key, value] of sampleMap) {
  if (typeof value === 'string') {
    console.log(`${key}: ${value}`);
  }
}

// 7. 使用Array方法处理Map
console.log('\n===== 7. 使用Array方法处理Map =====');

// 7.1 使用map方法转换
const transformed = Array.from(sampleMap.entries()).map(([key, value]) => {
  return { [key]: value };
});
console.log('使用map方法转换:', transformed);

// 7.2 使用filter方法过滤
const filtered = Array.from(sampleMap.entries()).filter(([key, value]) => {
  return key.length > 3;
});
console.log('使用filter方法过滤:', filtered);

// 7.3 使用reduce方法聚合
const reduced = Array.from(sampleMap.entries()).reduce((acc, [key, value]) => {
  acc[key] = value;
  return acc;
}, {});
console.log('使用reduce方法聚合为对象:', reduced);

// 8. 迭代中的修改
console.log('\n===== 8. 迭代中的修改 =====');

// 8.1 在迭代中添加新元素
const modifyMap = new Map([
  ['a', 1],
  ['b', 2],
  ['c', 3]
]);

console.log('原始Map:', modifyMap);

console.log('在迭代中添加新元素:');
for (const [key, value] of modifyMap) {
  console.log(`${key}: ${value}`);
  if (key === 'b') {
    modifyMap.set('d', 4); // 在迭代过程中添加
  }
}

console.log('修改后的Map:', modifyMap);

// 8.2 在迭代中删除元素
const deleteMap = new Map([
  ['a', 1],
  ['b', 2],
  ['c', 3],
  ['d', 4]
]);

console.log('\n原始Map:', deleteMap);

console.log('在迭代中删除元素:');
for (const [key, value] of deleteMap) {
  console.log(`${key}: ${value}`);
  if (key === 'b') {
    deleteMap.delete(key); // 在迭代过程中删除
  }
}

console.log('修改后的Map:', deleteMap);

// 9. 迭代性能比较
console.log('\n===== 9. 迭代性能比较 =====');

// 创建大型Map用于性能测试
const largeMap = new Map();
for (let i = 0; i < 10000; i++) {
  largeMap.set(`key${i}`, `value${i}`);
}

// for...of性能
console.time('for...of迭代');
for (const [key, value] of largeMap) {
  // 简单操作
}
console.timeEnd('for...of迭代');

// forEach性能
console.time('forEach迭代');
largeMap.forEach((value, key) => {
  // 简单操作
});
console.timeEnd('forEach迭代');

// 转换为数组后迭代性能
console.time('转换为数组后迭代');
const mapArray = Array.from(largeMap.entries());
for (const [key, value] of mapArray) {
  // 简单操作
}
console.timeEnd('转换为数组后迭代');

// 10. 高级迭代技巧
console.log('\n===== 10. 高级迭代技巧 =====');

// 10.1 迭代并创建新Map
const originalMap = new Map([
  ['a', 1],
  ['b', 2],
  ['c', 3]
]);

const newMap = new Map();
for (const [key, value] of originalMap) {
  newMap.set(key.toUpperCase(), value * 10);
}
console.log('迭代并创建新Map:', newMap);

// 10.2 使用生成器函数处理Map
function* mapFilterGenerator(map, predicate) {
  for (const [key, value] of map) {
    if (predicate(key, value)) {
      yield [key, value];
    }
  }
}

const filteredGenerator = mapFilterGenerator(originalMap, (key, value) => value > 1);
console.log('使用生成器过滤Map:', Array.from(filteredGenerator));

// 10.3 递归迭代嵌套Map
const nestedMap = new Map([
  ['level1', new Map([
    ['level2-1', 'value1'],
    ['level2-2', new Map([
      ['level3', 'deep value']
    ])]
  ])]
]);

function iterateNestedMap(map, prefix = '') {
  for (const [key, value] of map) {
    const currentKey = prefix ? `${prefix}.${key}` : key;
    if (value instanceof Map) {
      iterateNestedMap(value, currentKey);
    } else {
      console.log(`${currentKey}: ${value}`);
    }
  }
}

console.log('递归迭代嵌套Map:');
iterateNestedMap(nestedMap);

console.log('\n===== 第4章结束 =====');