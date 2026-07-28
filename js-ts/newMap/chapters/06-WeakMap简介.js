// 第7章：WeakMap简介

console.log('===== 第7章：WeakMap简介 =====');

// 1. WeakMap的基本概念
console.log('\n===== 1. WeakMap的基本概念 =====');
console.log('WeakMap是一种特殊的Map，它的键必须是对象，并且这些键是弱引用的');
console.log('这意味着当键对象没有其他引用时，垃圾回收器可以回收它');

// 2. WeakMap与Map的区别
console.log('\n===== 2. WeakMap与Map的区别 =====');

// Map的键可以是任意类型
const map = new Map();
map.set('string', '字符串键');
map.set(123, '数字键');
map.set({ id: 1 }, '对象键');
console.log('Map的键可以是任意类型:', map);

// WeakMap的键只能是对象
const weakMap = new WeakMap();
const objKey1 = { id: 1 };
const objKey2 = { id: 2 };

weakMap.set(objKey1, '对象键1');
weakMap.set(objKey2, '对象键2');
console.log('WeakMap的键只能是对象');

// 尝试使用非对象作为WeakMap的键
try {
  weakMap.set('string', '字符串键');
} catch (error) {
  console.log('WeakMap使用非对象键会报错:', error.message);
}

// 3. WeakMap的方法
console.log('\n===== 3. WeakMap的方法 =====');

// WeakMap只有以下方法：set, get, has, delete
// 没有size属性，没有clear方法，不能迭代

const wm = new WeakMap();
const key1 = { name: '对象1' };
const key2 = { name: '对象2' };

// set方法
wm.set(key1, '值1');
wm.set(key2, '值2');

// get方法
console.log('获取key1的值:', wm.get(key1));
console.log('获取不存在的键:', wm.get({ name: '不存在的对象' }));

// has方法
console.log('检查key1是否存在:', wm.has(key1));
console.log('检查不存在的键:', wm.has({ name: '不存在的对象' }));

// delete方法
wm.delete(key1);
console.log('删除key1后检查:', wm.has(key1));

// 4. WeakMap的弱引用特性
console.log('\n===== 4. WeakMap的弱引用特性 =====');

// 创建一个对象作为WeakMap的键
const obj = { id: 1 };
const weakRefMap = new WeakMap();
weakRefMap.set(obj, '与对象关联的数据');

console.log('设置WeakMap后，对象存在:', weakRefMap.has(obj));

// 移除对对象的所有引用
obj = null; // 在实际应用中，这会使对象可被垃圾回收

// 注意：在Node.js环境中，垃圾回收不是立即发生的
// 在浏览器中，可以手动触发垃圾回收（如果支持）
console.log('移除对象引用后，WeakMap中的键也会被垃圾回收（当垃圾回收发生时）');

// 5. WeakMap的实用场景
console.log('\n===== 5. WeakMap的实用场景 =====');

// 5.1 私有属性
class Person {
  constructor(name, age) {
    // 使用WeakMap存储私有数据
    privateData.set(this, { name, age });
  }
  
  getName() {
    return privateData.get(this).name;
  }
  
  getAge() {
    return privateData.get(this).age;
  }
  
  setAge(newAge) {
    privateData.get(this).age = newAge;
  }
}

const privateData = new WeakMap();

const person = new Person('张三', 30);
console.log('姓名:', person.getName());
console.log('年龄:', person.getAge());

person.setAge(31);
console.log('更新后年龄:', person.getAge());

// 无法直接访问私有数据
console.log('无法直接访问privateData:', privateData.get(person)); // 实际上可以访问，但这是内部实现细节

// 5.2 对象元数据
const objectMetadata = new WeakMap();

function addMetadata(obj, metadata) {
  objectMetadata.set(obj, metadata);
}

function getMetadata(obj) {
  return objectMetadata.get(obj);
}

const user = { id: 1, name: '李四' };
addMetadata(user, { created: new Date(), permissions: ['read', 'write'] });

console.log('用户对象:', user);
console.log('用户元数据:', getMetadata(user));

// 5.3 DOM节点关联数据
const nodeData = new WeakMap();

// 模拟DOM节点
const button = { type: 'button', text: '点击我' };
const input = { type: 'input', value: '默认值' };

nodeData.set(button, { clickCount: 0, lastClicked: null });
nodeData.set(input, { validation: 'required', minLength: 5 });

console.log('按钮数据:', nodeData.get(button));
console.log('输入框数据:', nodeData.get(input));

// 6. WeakMap与内存泄漏
console.log('\n===== 6. WeakMap与内存泄漏 =====');

// 使用普通Map可能导致内存泄漏
const regularMap = new Map();
const objects = [];

for (let i = 0; i < 10; i++) {
  const obj = { id: i };
  objects.push(obj);
  regularMap.set(obj, `数据${i}`);
}

console.log('Map大小:', regularMap.size);

// 移除对象引用
objects.length = 0;

// Map仍然持有对对象的引用，导致内存泄漏
console.log('清空数组后Map大小:', regularMap.size);

// 使用WeakMap避免内存泄漏
const weakRefMap2 = new WeakMap();
const objects2 = [];

for (let i = 0; i < 10; i++) {
  const obj = { id: i };
  objects2.push(obj);
  weakRefMap2.set(obj, `数据${i}`);
}

// 移除对象引用
objects2.length = 0;

// WeakMap不会阻止垃圾回收，当对象没有其他引用时会被回收
console.log('WeakMap没有size属性，无法直接查看大小');

// 7. WeakMap的局限性
console.log('\n===== 7. WeakMap的局限性 =====');
console.log('1. 键必须是对象');
console.log('2. 没有size属性');
console.log('3. 没有clear方法');
console.log('4. 不能迭代（没有keys, values, entries, forEach方法）');
console.log('5. 不能序列化');

// 8. WeakMap与Map的选择
console.log('\n===== 8. WeakMap与Map的选择 =====');

console.log('使用Map的场景:');
console.log('- 需要使用任意类型的键');
console.log('- 需要知道集合的大小');
console.log('- 需要遍历键值对');
console.log('- 需要清空整个集合');
console.log('- 需要序列化数据');

console.log('\n使用WeakMap的场景:');
console.log('- 键必须是对象');
console.log('- 不需要知道集合的大小');
console.log('- 不需要遍历键值对');
console.log('- 希望键对象被垃圾回收时不被阻止');
console.log('- 需要存储与对象关联的私有数据');

// 9. WeakMap的实际应用示例
console.log('\n===== 9. WeakMap的实际应用示例 =====');

// 9.1 缓存计算结果
const cache = new WeakMap();

function fibonacci(n) {
  if (n <= 1) return n;
  
  // 使用对象作为键来缓存结果
  const key = { n };
  if (cache.has(key)) {
    console.log(`从缓存获取fibonacci(${n})`);
    return cache.get(key);
  }
  
  console.log(`计算fibonacci(${n})`);
  const result = fibonacci(n - 1) + fibonacci(n - 2);
  cache.set(key, result);
  return result;
}

console.log('fibonacci(5):', fibonacci(5));

// 9.2 跟踪对象访问
const accessTracker = new WeakMap();

function trackAccess(obj) {
  if (!accessTracker.has(obj)) {
    accessTracker.set(obj, { count: 0, lastAccess: null });
  }
  
  const data = accessTracker.get(obj);
  data.count++;
  data.lastAccess = new Date();
  
  return data;
}

const trackedObj = { name: '被跟踪的对象' };

trackAccess(trackedObj);
trackAccess(trackedObj);
trackAccess(trackedObj);

console.log('对象访问数据:', accessTracker.get(trackedObj));

console.log('\n===== 第7章结束 =====');