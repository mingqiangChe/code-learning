// 第8章：Map性能考虑

console.log('===== 第8章：Map性能考虑 =====');

// 1. Map与Object的性能比较
console.log('\n===== 1. Map与Object的性能比较 =====');

// 创建大量数据的测试函数
function performanceTest(name, setupFn, testFn, iterations = 100000) {
  console.log(`\n--- ${name} ---`);
  
  // 设置阶段
  const startTime = performance.now();
  const data = setupFn(iterations);
  const setupTime = performance.now() - startTime;
  console.log(`设置时间: ${setupTime.toFixed(2)}ms`);
  
  // 测试阶段
  const testStartTime = performance.now();
  const result = testFn(data);
  const testTime = performance.now() - testStartTime;
  console.log(`测试时间: ${testTime.toFixed(2)}ms`);
  console.log(`总时间: ${(setupTime + testTime).toFixed(2)}ms`);
  
  return { setupTime, testTime, totalTime: setupTime + testTime, result };
}

// 1.1 添加键值对的性能比较
console.log('\n===== 1.1 添加键值对的性能比较 =====');

// Map添加性能
function mapSetup(iterations) {
  const map = new Map();
  for (let i = 0; i < iterations; i++) {
    map.set(i, `value${i}`);
  }
  return map;
}

// Object添加性能
function objectSetup(iterations) {
  const obj = {};
  for (let i = 0; i < iterations; i++) {
    obj[i] = `value${i}`;
  }
  return obj;
}

// 测试添加性能
const mapAddResult = performanceTest('Map添加', mapSetup, (map) => map.size);
const objectAddResult = performanceTest('Object添加', objectSetup, (obj) => Object.keys(obj).length);

console.log(`\n添加性能比较: Map ${mapAddResult.totalTime.toFixed(2)}ms vs Object ${objectAddResult.totalTime.toFixed(2)}ms`);
console.log(`Map比Object${mapAddResult.totalTime < objectAddResult.totalTime ? '快' : '慢'} ${Math.abs(mapAddResult.totalTime - objectAddResult.totalTime).toFixed(2)}ms`);

// 1.2 查找值的性能比较
console.log('\n===== 1.2 查找值的性能比较 =====');

// Map查找性能
function mapLookupTest(map) {
  let sum = 0;
  for (let i = 0; i < map.size; i++) {
    sum += map.get(i) ? 1 : 0;
  }
  return sum;
}

// Object查找性能
function objectLookupTest(obj) {
  let sum = 0;
  const keys = Object.keys(obj);
  for (let i = 0; i < keys.length; i++) {
    sum += obj[i] ? 1 : 0;
  }
  return sum;
}

// 测试查找性能
const mapLookupResult = performanceTest('Map查找', mapSetup, mapLookupTest);
const objectLookupResult = performanceTest('Object查找', objectSetup, objectLookupTest);

console.log(`\n查找性能比较: Map ${mapLookupResult.totalTime.toFixed(2)}ms vs Object ${objectLookupResult.totalTime.toFixed(2)}ms`);
console.log(`Map比Object${mapLookupResult.totalTime < objectLookupResult.totalTime ? '快' : '慢'} ${Math.abs(mapLookupResult.totalTime - objectLookupResult.totalTime).toFixed(2)}ms`);

// 1.3 删除键值对的性能比较
console.log('\n===== 1.3 删除键值对的性能比较 =====');

// Map删除性能
function mapDeleteTest(iterations) {
  const map = new Map();
  for (let i = 0; i < iterations; i++) {
    map.set(i, `value${i}`);
  }
  
  // 删除一半的键
  const startTime = performance.now();
  for (let i = 0; i < iterations / 2; i++) {
    map.delete(i * 2);
  }
  const endTime = performance.now();
  
  return { time: endTime - startTime, remaining: map.size };
}

// Object删除性能
function objectDeleteTest(iterations) {
  const obj = {};
  for (let i = 0; i < iterations; i++) {
    obj[i] = `value${i}`;
  }
  
  // 删除一半的键
  const startTime = performance.now();
  for (let i = 0; i < iterations / 2; i++) {
    delete obj[i * 2];
  }
  const endTime = performance.now();
  
  return { time: endTime - startTime, remaining: Object.keys(obj).length };
}

// 测试删除性能
const mapDeleteResult = performanceTest('Map删除', () => {}, () => mapDeleteTest(100000));
const objectDeleteResult = performanceTest('Object删除', () => {}, () => objectDeleteTest(100000));

console.log(`\n删除性能比较: Map ${mapDeleteResult.result.time.toFixed(2)}ms vs Object ${objectDeleteResult.result.time.toFixed(2)}ms`);
console.log(`Map比Object${mapDeleteResult.result.time < objectDeleteResult.result.time ? '快' : '慢'} ${Math.abs(mapDeleteResult.result.time - objectDeleteResult.result.time).toFixed(2)}ms`);

// 2. Map大小对性能的影响
console.log('\n===== 2. Map大小对性能的影响 =====');

function testMapSizePerformance(size) {
  const map = new Map();
  
  // 添加元素
  const addStartTime = performance.now();
  for (let i = 0; i < size; i++) {
    map.set(i, `value${i}`);
  }
  const addTime = performance.now() - addStartTime;
  
  // 查找元素
  const getStartTime = performance.now();
  for (let i = 0; i < size; i++) {
    map.get(i);
  }
  const getTime = performance.now() - getStartTime;
  
  // 删除元素
  const deleteStartTime = performance.now();
  for (let i = 0; i < size; i++) {
    map.delete(i);
  }
  const deleteTime = performance.now() - deleteStartTime;
  
  return { size, addTime, getTime, deleteTime };
}

const sizes = [100, 1000, 10000, 50000];
console.log('大小\t添加(ms)\t查找(ms)\t删除(ms)');
sizes.forEach(size => {
  const result = testMapSizePerformance(size);
  console.log(`${size}\t${result.addTime.toFixed(2)}\t\t${result.getTime.toFixed(2)}\t\t${result.deleteTime.toFixed(2)}`);
});

// 3. Map键类型对性能的影响
console.log('\n===== 3. Map键类型对性能的影响 =====');

function testKeyTypePerformance(keyType, iterations = 100000) {
  const map = new Map();
  
  // 生成键的函数
  const keyGenerators = {
    number: i => i,
    string: i => `key${i}`,
    object: i => ({ id: i }),
    symbol: i => Symbol.for(`symbol${i}`)
  };
  
  const generateKey = keyGenerators[keyType];
  
  // 添加元素
  const addStartTime = performance.now();
  for (let i = 0; i < iterations; i++) {
    map.set(generateKey(i), `value${i}`);
  }
  const addTime = performance.now() - addStartTime;
  
  // 查找元素
  const getStartTime = performance.now();
  for (let i = 0; i < iterations; i++) {
    map.get(generateKey(i));
  }
  const getTime = performance.now() - getStartTime;
  
  return { keyType, iterations, addTime, getTime };
}

const keyTypes = ['number', 'string', 'object', 'symbol'];
console.log('键类型\t\t添加(ms)\t查找(ms)');
keyTypes.forEach(keyType => {
  const result = testKeyTypePerformance(keyType);
  console.log(`${keyType}\t\t${result.addTime.toFixed(2)}\t\t${result.getTime.toFixed(2)}`);
});

// 4. Map迭代性能
console.log('\n===== 4. Map迭代性能 =====');

function testMapIterationPerformance(iterations = 100000) {
  const map = new Map();
  for (let i = 0; i < iterations; i++) {
    map.set(i, `value${i}`);
  }
  
  // for...of迭代
  const forOfStartTime = performance.now();
  let forOfCount = 0;
  for (const [key, value] of map) {
    forOfCount++;
  }
  const forOfTime = performance.now() - forOfStartTime;
  
  // forEach迭代
  const forEachStartTime = performance.now();
  let forEachCount = 0;
  map.forEach((value, key) => {
    forEachCount++;
  });
  const forEachTime = performance.now() - forEachStartTime;
  
  // keys()迭代
  const keysStartTime = performance.now();
  let keysCount = 0;
  for (const key of map.keys()) {
    keysCount++;
  }
  const keysTime = performance.now() - keysStartTime;
  
  // values()迭代
  const valuesStartTime = performance.now();
  let valuesCount = 0;
  for (const value of map.values()) {
    valuesCount++;
  }
  const valuesTime = performance.now() - valuesStartTime;
  
  // entries()迭代
  const entriesStartTime = performance.now();
  let entriesCount = 0;
  for (const entry of map.entries()) {
    entriesCount++;
  }
  const entriesTime = performance.now() - entriesStartTime;
  
  return {
    iterations,
    forOfTime,
    forEachTime,
    keysTime,
    valuesTime,
    entriesTime,
    counts: { forOfCount, forEachCount, keysCount, valuesCount, entriesCount }
  };
}

const iterationResult = testMapIterationPerformance();
console.log(`迭代方法\t时间(ms)\t计数`);
console.log(`for...of\t${iterationResult.forOfTime.toFixed(2)}\t${iterationResult.counts.forOfCount}`);
console.log(`forEach\t${iterationResult.forEachTime.toFixed(2)}\t${iterationResult.counts.forEachCount}`);
console.log(`keys()\t\t${iterationResult.keysTime.toFixed(2)}\t${iterationResult.counts.keysCount}`);
console.log(`values()\t${iterationResult.valuesTime.toFixed(2)}\t${iterationResult.counts.valuesCount}`);
console.log(`entries()\t${iterationResult.entriesTime.toFixed(2)}\t${iterationResult.counts.entriesCount}`);

// 5. Map内存使用
console.log('\n===== 5. Map内存使用 =====');

// 注意：在Node.js中，我们可以使用process.memoryUsage()来检查内存使用情况
// 但这只是一个粗略的估计，因为垃圾回收的影响

function testMemoryUsage(dataStructureName, setupFn, iterations = 100000) {
  // 强制垃圾回收（如果可用）
  if (global.gc) {
    global.gc();
  }
  
  const initialMemory = process.memoryUsage().heapUsed;
  
  // 创建数据结构
  const data = setupFn(iterations);
  
  const afterCreationMemory = process.memoryUsage().heapUsed;
  const memoryUsed = afterCreationMemory - initialMemory;
  
  console.log(`${dataStructureName} 使用内存: ${(memoryUsed / 1024 / 1024).toFixed(2)} MB`);
  
  return { memoryUsed, data };
}

// 测试Map内存使用
const mapMemoryResult = testMemoryUsage('Map', (iterations) => {
  const map = new Map();
  for (let i = 0; i < iterations; i++) {
    map.set(i, `value${i}`);
  }
  return map;
});

// 测试Object内存使用
const objectMemoryResult = testMemoryUsage('Object', (iterations) => {
  const obj = {};
  for (let i = 0; i < iterations; i++) {
    obj[i] = `value${i}`;
  }
  return obj;
});

// 6. Map性能优化技巧
console.log('\n===== 6. Map性能优化技巧 =====');

// 6.1 预分配大小
console.log('\n--- 6.1 预分配大小 ---');
// 注意：JavaScript的Map没有预分配大小的API，但了解这个概念有助于理解性能

// 6.2 使用适当的键类型
console.log('\n--- 6.2 使用适当的键类型 ---');
// 数字和字符串键通常比对象键性能更好

// 6.3 避免频繁的添加和删除操作
console.log('\n--- 6.3 避免频繁的添加和删除操作 ---');

function testFrequentOperations() {
  const map = new Map();
  
  // 频繁添加和删除
  const startTime = performance.now();
  for (let i = 0; i < 10000; i++) {
    map.set(i, `value${i}`);
    if (i % 2 === 0) {
      map.delete(i - 1);
    }
  }
  const endTime = performance.now();
  
  console.log(`频繁添加和删除操作时间: ${(endTime - startTime).toFixed(2)}ms`);
  return map.size;
}

testFrequentOperations();

// 6.4 批量操作
console.log('\n--- 6.4 批量操作 ---');

function testBatchOperations() {
  const map = new Map();
  const items = [];
  
  // 准备数据
  for (let i = 0; i < 10000; i++) {
    items.push([i, `value${i}`]);
  }
  
  // 批量添加
  const startTime = performance.now();
  items.forEach(([key, value]) => {
    map.set(key, value);
  });
  const endTime = performance.now();
  
  console.log(`批量添加操作时间: ${(endTime - startTime).toFixed(2)}ms`);
  return map.size;
}

testBatchOperations();

// 6.5 使用Map的构造函数
console.log('\n--- 6.5 使用Map的构造函数 ---');

function testConstructorVsSet() {
  const items = [];
  for (let i = 0; i < 10000; i++) {
    items.push([i, `value${i}`]);
  }
  
  // 使用构造函数
  const constructorStartTime = performance.now();
  const map1 = new Map(items);
  const constructorTime = performance.now() - constructorStartTime;
  
  // 使用set方法
  const setStartTime = performance.now();
  const map2 = new Map();
  items.forEach(([key, value]) => {
    map2.set(key, value);
  });
  const setTime = performance.now() - setStartTime;
  
  console.log(`使用构造函数时间: ${constructorTime.toFixed(2)}ms`);
  console.log(`使用set方法时间: ${setTime.toFixed(2)}ms`);
  console.log(`构造函数比set方法${constructorTime < setTime ? '快' : '慢'} ${Math.abs(constructorTime - setTime).toFixed(2)}ms`);
}

testConstructorVsSet();

// 7. 性能建议总结
console.log('\n===== 7. 性能建议总结 =====');
console.log('1. 对于频繁添加和删除键值对的场景，Map通常比Object性能更好');
console.log('2. 对于大量数据的查找，Map的性能通常优于Object');
console.log('3. 使用简单类型（数字、字符串）作为键比使用复杂对象作为键性能更好');
console.log('4. 批量操作时，考虑使用Map构造函数而不是逐个调用set方法');
console.log('5. 避免频繁的添加和删除操作，特别是在大型Map上');
console.log('6. 选择适当的迭代方法：for...of通常比forEach略快');
console.log('7. 考虑内存使用：Map可能比Object使用更多内存，但提供了更好的性能');

console.log('\n===== 第8章结束 =====');