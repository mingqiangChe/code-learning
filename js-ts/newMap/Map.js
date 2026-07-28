// JavaScript Map 实例教程 - 由浅入深

// =================== 1. Map 基础概念 ===================
// Map 是 JavaScript 中的一种集合类型，它保存键值对，并记住键的原始插入顺序
// 与普通对象不同，Map 可以使用任何类型的值作为键（包括对象、函数等）

console.log('========== 1. Map 基础创建与操作 ==========');

// 创建一个空的 Map
const emptyMap = new Map();
console.log('空 Map:', emptyMap); // Map(0) {}

// 创建带有初始值的 Map
const initialMap = new Map([
  ['key1', 'value1'],
  ['key2', 'value2'],
  [123, '数字键'],
]);
console.log('带初始值的 Map:', initialMap); // Map(3) { 'key1' => 'value1', 'key2' => 'value2', 123 => '数字键' }

// =================== 2. Map 基本操作 ===================

console.log('\n========== 2. Map 基本操作 ==========');

// 添加和获取元素
const map = new Map();
map.set('name', '张三');
map.set('age', 25);
console.log('设置后的 Map:', map); // Map(2) { 'name' => '张三', 'age' => 25 }

// 获取值 get
console.log('获取 name:', map.get('name')); // 张三
console.log('获取不存在的键:', map.get('nonexistent')); // undefined

// 检查键是否存在 has
console.log('检查 name 是否存在:', map.has('name')); // true
console.log('检查不存在的键:', map.has('nonexistent')); // false

// 删除元素 delete
map.delete('age');
console.log('删除 age 后的 Map:', map); // Map(1) { 'name' => '张三' }

// 清空 Map
map.clear();
console.log('清空后的 Map:', map); // Map(0) {}

// =================== 3. Map 与 Object 的区别 ===================

console.log('\n========== 3. Map 与 Object 的区别 ==========');

// 1. 键的类型
const objKey = { id: 1 };
const arrKey = [1, 2, 3];

const mapWithObjKey = new Map();
mapWithObjKey.set(objKey, '对象作为键');
mapWithObjKey.set(arrKey, '数组作为键');

console.log('Map 使用对象作为键:', mapWithObjKey.get(objKey)); // 对象作为键
console.log('Map 使用数组作为键:', mapWithObjKey.get(arrKey)); // 数组作为键

// 尝试在普通对象中使用对象作为键（会被转换为字符串）
const obj = {};
obj[objKey] = '对象作为键';
console.log('Object 使用对象作为键:', obj); // { '[object Object]': '对象作为键' }

// 2. 大小获取
console.log('Map 大小:', mapWithObjKey.size); // 2
console.log('Object 键的数量:', Object.keys(obj).length); // 1

// 3. 迭代顺序
const orderedMap = new Map();
orderedMap.set(3, 'c');
orderedMap.set(1, 'a');
orderedMap.set(2, 'b');
console.log('Map 保持插入顺序:', Array.from(orderedMap.entries())); // [ [ 3, 'c' ], [ 1, 'a' ], [ 2, 'b' ] ]

const orderedObj = {};
orderedObj[3] = 'c';
orderedObj[1] = 'a';
orderedObj[2] = 'b';
console.log('Object 键的顺序:', Object.keys(orderedObj).map(Number)); // [ '1', '2', '3' ] => [1, 2, 3]

// =================== 4. Map 迭代方法 ===================

console.log('\n========== 4. Map 迭代方法 ==========');

const fruitMap = new Map([
  ['apple', 5],
  ['banana', 3],
  ['orange', 8],
]);

// 1. 使用 keys() 迭代键
console.log('迭代键:');
for (const key of fruitMap.keys()) {
  console.log(key); // apple, banana, orange (每个单独一行)
}

// 2. 使用 values() 迭代值
console.log('\n迭代值:');
for (const value of fruitMap.values()) {
  console.log(value); // 5, 3, 8 (每个单独一行)
}

// 3. 使用 entries() 迭代键值对 一般是对象方法 转为数组然后迭代 隐性
console.log('\n迭代键值对:');
for (const [key, value] of fruitMap.entries()) {
  console.log(`${key}: ${value}`); // apple: 5, banana: 3, orange: 8 (每个单独一行)
}

// 4. 使用 forEach()
console.log('\n使用 forEach:');
fruitMap.forEach((value, key) => {
  console.log(`${key}: ${value}`); // apple: 5, banana: 3, orange: 8 (每个单独一行)
});

// 5. 直接迭代 Map（默认迭代 entries）
console.log('\n直接迭代 Map:');
for (const [key, value] of fruitMap) {
  console.log(`${key}: ${value}`); // apple: 5, banana: 3, orange: 8 (每个单独一行)
}

// =================== 5. Map 转换 ===================

console.log('\n========== 5. Map 转换 ==========');
const mapToArray = Array.from(fruitMap);
console.log('Map 转数组:', mapToArray); // [ [ 'apple', 5 ], [ 'banana', 3 ], [ 'orange', 8 ] ]

// Map 转对象  🚩
const mapToObject = Object.fromEntries(fruitMap);
console.log('Map 转对象:', mapToObject); // { apple: 5, banana: 3, orange: 8 }

// 对象转 Map  🚩
const objToMap = new Map(Object.entries(mapToObject));
console.log('对象转 Map:', objToMap); // Map(3) { 'apple' => 5, 'banana' => 3, 'orange' => 8 }

// 数组转 Map 🚩
const arrayToMap = new Map([
  ['x', 1],
  ['y', 2],
]);
console.log('数组转 Map:', arrayToMap); // Map(2) { 'x' => 1, 'y' => 2 }

// =================== 6. Map 实用场景 ===================

console.log('\n========== 6. Map 实用场景 ==========');

// 1. 缓存计算结果
const cache = new Map();

function fibonacci(n) {
  if (n <= 1) return n;

  // 检查缓存
  if (cache.has(n)) {
    console.log(`从缓存获取 fib(${n})`);
    return cache.get(n);
  }

  // 计算并缓存结果
  const result = fibonacci(n - 1) + fibonacci(n - 2);
  cache.set(n, result);
  console.log(`计算并缓存 fib(${n})`);
  return result;
}

console.log('fibonacci(5):', fibonacci(5)); // 5 (输出多行计算过程)
console.log('fibonacci(5) (从缓存):', fibonacci(5)); // 5 (输出一行从缓存获取)
console.log('缓存内容:', Array.from(cache.entries())); // [ [ 2, 1 ], [ 3, 2 ], [ 4, 3 ], [ 5, 5 ] ]

// 2. 记录对象关联数据
const userData = new Map();

const user1 = { id: 1, name: '张三' };
const user2 = { id: 2, name: '李四' };

// 为每个用户关联额外数据
userData.set(user1, { loginCount: 5, lastLogin: new Date() });
userData.set(user2, { loginCount: 12, lastLogin: new Date('2023-05-10') });

console.log('用户1数据:', userData.get(user1)); // { loginCount: 5, lastLogin: [当前日期] }
console.log('用户2数据:', userData.get(user2)); // { loginCount: 12, lastLogin: 2023-05-10T00:00:00.000Z }

// 3. 实现私有数据
class Counter {
  constructor() {
    // 使用 Map 存储私有数据，外部无法直接访问
    this._privateData = new Map();
    this._privateData.set('count', 0);
  }

  increment() {
    const count = this._privateData.get('count');
    this._privateData.set('count', count + 1);
    return this._privateData.get('count');
  }

  getCount() {
    return this._privateData.get('count');
  }
}

const counter = new Counter();
console.log('初始计数:', counter.getCount()); // 0
console.log('增加后:', counter.increment()); // 1
console.log('再次增加:', counter.increment()); // 2
console.log('最终计数:', counter.getCount()); // 2

// =================== 7. WeakMap 简介 ===================

console.log('\n========== 7. WeakMap 简介 ==========');

// WeakMap 与 Map 的区别：
// 1. WeakMap 只接受对象作为键
// 2. WeakMap 的键是弱引用，当键对象没有其他引用时，会被垃圾回收
// 3. WeakMap 不可迭代，没有 size 属性

const weakMap = new WeakMap();
let obj1 = { name: '对象1' };
const obj2 = { name: '对象2' };

weakMap.set(obj1, '这是对象1的关联数据');
weakMap.set(obj2, '这是对象2的关联数据');

console.log('WeakMap 获取 obj1 的值:', weakMap.get(obj1)); // 这是对象1的关联数据

// 当 obj1 被设置为 null，没有其他引用时，垃圾回收器会回收 obj1
// 同时 WeakMap 中对应的条目也会被自动清除
obj1 = null;
console.log('obj1 设置为 null 后，WeakMap 中的条目会被垃圾回收'); // 无输出

// =================== 8. Map 性能考虑 ===================

console.log('\n========== 8. Map 性能考虑 ==========');

// Map 在频繁增删键值对的场景下性能优于 Object
// Map 在查找性能上与 Object 相当，但在大量数据时可能略有优势

// 性能测试示例
const largeMap = new Map();
const largeObj = {};

// 填充大量数据
const dataSize = 10000;
console.time('Map 填充时间');
for (let i = 0; i < dataSize; i++) {
  largeMap.set(`key${i}`, `value${i}`);
}
console.timeEnd('Map 填充时间'); // 输出类似: Map 填充时间: 5.123ms

console.time('Object 填充时间');
for (let i = 0; i < dataSize; i++) {
  largeObj[`key${i}`] = `value${i}`;
}
console.timeEnd('Object 填充时间'); // 输出类似: Object 填充时间: 3.456ms

// 查找测试
const randomKey = `key${Math.floor(Math.random() * dataSize)}`;

console.time('Map 查找时间');
largeMap.get(randomKey);
console.timeEnd('Map 查找时间'); // 输出类似: Map 查找时间: 0.012ms

console.time('Object 查找时间');
largeObj[randomKey];
console.timeEnd('Object 查找时间'); // 输出类似: Object 查找时间: 0.008ms

console.log('\n========== 总结 ==========');
console.log('1. Map 适合需要使用非字符串键的场景');
console.log('2. Map 适合需要保持插入顺序的场景');
console.log('3. Map 适合频繁增删键值对的场景');
console.log('4. WeakMap 适合需要临时关联对象数据的场景，避免内存泄漏');

// =================== 9. Map 高级实用案例 ===================

console.log('\n========== 9. Map 高级实用案例 ==========');

// 9.1 LRU缓存实现 (最近最少使用)
console.log('\n--- 9.1 LRU缓存实现 ---');
class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.cache = new Map(); // 使用Map保持插入顺序
  }

  get(key) {
    if (!this.cache.has(key)) {
      return -1; // 未找到
    }

    // 获取值，然后删除并重新插入，使其成为最新使用的
    const value = this.cache.get(key);
    this.cache.delete(key);
    this.cache.set(key, value);
    return value;
  }

  put(key, value) {
    // 如果键已存在，先删除旧的
    if (this.cache.has(key)) {
      this.cache.delete(key);
    }
    // 如果缓存已满，删除最久未使用的项（Map的第一个元素）
    else if (this.cache.size >= this.capacity) {
      const firstKey = this.cache.keys().next().value;
      this.cache.delete(firstKey);
      console.log(`缓存已满，删除最久未使用的键: ${firstKey}`);
    }

    // 添加新项
    this.cache.set(key, value);
  }

  // 获取当前缓存内容
  getCache() {
    return Array.from(this.cache.entries());
  }
}

// 创建容量为3的LRU缓存
const lruCache = new LRUCache(3);

// 添加缓存项
lruCache.put('a', 1);
lruCache.put('b', 2);
lruCache.put('c', 3);
console.log('初始缓存:', lruCache.getCache()); // [ [ 'a', 1 ], [ 'b', 2 ], [ 'c', 3 ] ]

// 访问项 'a'，使其成为最新使用的
console.log('获取 a 的值:', lruCache.get('a')); // 1
console.log('访问 a 后的缓存:', lruCache.getCache()); // [ [ 'b', 2 ], [ 'c', 3 ], [ 'a', 1 ] ]

// 添加新项 'd'，会删除最久未使用的 'b'
lruCache.put('d', 4);
console.log('添加 d 后的缓存:', lruCache.getCache()); // [ [ 'c', 3 ], [ 'a', 1 ], [ 'd', 4 ] ]

// 9.2 按钮节流控制
console.log('\n--- 9.2 按钮节流控制 ---');
class ButtonThrottle {
  constructor() {
    this.buttonStates = new Map(); // 存储每个按钮的状态
  }

  // 按钮节流方法
  throttle(buttonId, callback, delay = 1000) {
    const now = Date.now();
    const lastClickTime = this.buttonStates.get(buttonId) || 0;

    if (now - lastClickTime >= delay) {
      this.buttonStates.set(buttonId, now);
      callback();
      return true; // 执行了回调
    } else {
      console.log(`按钮 ${buttonId} 节流中，请稍后再试`);
      return false; // 被节流
    }
  }

  // 清除指定按钮的节流状态
  clearButton(buttonId) {
    this.buttonStates.delete(buttonId);
    console.log(`已清除按钮 ${buttonId} 的节流状态`);
  }

  // 清除所有按钮的节流状态
  clearAllButtons() {
    this.buttonStates.clear();
    console.log('已清除所有按钮的节流状态');
  }
}

// 创建按钮节流控制器
const buttonThrottle = new ButtonThrottle();

// 模拟按钮点击
function simulateButtonClick(buttonId) {
  const success = buttonThrottle.throttle(
    buttonId,
    () => {
      console.log(`按钮 ${buttonId} 操作执行成功!`);
    },
    2000
  ); // 2秒节流

  if (!success) {
    console.log(`按钮 ${buttonId} 操作被节流阻止`);
  }
}

// 测试多个按钮的节流
console.log('测试按钮A的连续点击:');
simulateButtonClick('buttonA'); // 执行成功
simulateButtonClick('buttonA'); // 被节流
simulateButtonClick('buttonA'); // 被节流

console.log('\n测试按钮B的点击:');
simulateButtonClick('buttonB'); // 执行成功

console.log('\n等待2秒后再次点击按钮A:');
setTimeout(() => {
  simulateButtonClick('buttonA'); // 执行成功
}, 2100);

// 9.3 接口请求缓存
console.log('\n--- 9.3 接口请求缓存 ---');
class ApiCache {
  constructor(maxSize = 10, ttl = 60000) {
    // 默认最大缓存10个接口，TTL 60秒
    this.cache = new Map();
    this.maxSize = maxSize;
    this.ttl = ttl; // 生存时间(毫秒)
  }

  // 生成缓存键
  generateKey(url, params = {}) {
    const paramString = Object.keys(params)
      .sort()
      .map((key) => `${key}=${params[key]}`)
      .join('&');
    return `${url}${paramString ? '?' + paramString : ''}`;
  }

  // 获取缓存数据
  get(url, params = {}) {
    const key = this.generateKey(url, params);
    const item = this.cache.get(key);

    if (!item) {
      return null; // 缓存未命中
    }

    // 检查是否过期
    if (Date.now() - item.timestamp > this.ttl) {
      this.cache.delete(key);
      console.log(`缓存已过期，删除键: ${key}`);
      return null;
    }

    console.log(`从缓存获取数据: ${key}`);
    return item.data;
  }

  // 设置缓存数据
  set(url, params = {}, data) {
    const key = this.generateKey(url, params);

    // 如果缓存已满，删除最旧的项
    if (this.cache.size >= this.maxSize && !this.cache.has(key)) {
      const firstKey = this.cache.keys().next().value;
      this.cache.delete(firstKey);
      console.log(`缓存已满，删除最旧的接口缓存: ${firstKey}`);
    }

    this.cache.set(key, {
      data,
      timestamp: Date.now(),
    });

    console.log(`缓存接口数据: ${key}`);
  }

  // 清除指定接口的缓存
  clear(url, params = {}) {
    const key = this.generateKey(url, params);
    if (this.cache.delete(key)) {
      console.log(`已清除接口缓存: ${key}`);
      return true;
    }
    return false;
  }

  // 清除所有缓存
  clearAll() {
    const size = this.cache.size;
    this.cache.clear();
    console.log(`已清除所有接口缓存，共 ${size} 项`);
  }

  // 获取缓存统计信息
  getStats() {
    return {
      size: this.cache.size,
      maxSize: this.maxSize,
      ttl: this.ttl,
      keys: Array.from(this.cache.keys()),
    };
  }
}

// 创建接口缓存管理器
const apiCache = new ApiCache(5, 5000); // 最多缓存5个接口，TTL 5秒

// 模拟API请求函数
async function fetchApiData(url, params = {}) {
  // 先尝试从缓存获取
  const cachedData = apiCache.get(url, params);
  if (cachedData) {
    return cachedData;
  }

  // 模拟API请求
  console.log(`发起API请求: ${url}`);
  // 这里应该是实际的API请求，我们用setTimeout模拟
  await new Promise((resolve) => setTimeout(resolve, 500));

  // 模拟返回数据
  const data = {
    url,
    params,
    data: `模拟数据-${Date.now()}`,
    timestamp: new Date().toISOString(),
  };

  // 存入缓存
  apiCache.set(url, params, data);

  return data;
}

// 测试接口缓存
async function testApiCache() {
  console.log('第一次请求用户数据:');
  let userData = await fetchApiData('/api/user', { id: 1 });
  console.log('用户数据:', userData);

  console.log('\n第二次请求相同用户数据(应从缓存获取):');
  userData = await fetchApiData('/api/user', { id: 1 });
  console.log('用户数据:', userData);

  console.log('\n请求不同参数的用户数据:');
  userData = await fetchApiData('/api/user', { id: 2 });
  console.log('用户数据:', userData);

  console.log('\n请求产品数据:');
  let productData = await fetchApiData('/api/product', {
    category: 'electronics',
  });
  console.log('产品数据:', productData);

  console.log('\n请求订单数据:');
  let orderData = await fetchApiData('/api/order', { status: 'pending' });
  console.log('订单数据:', orderData);

  console.log('\n请求新闻数据(这会触发缓存淘汰):');
  let newsData = await fetchApiData('/api/news', { page: 1 });
  console.log('新闻数据:', newsData);

  console.log('\n当前缓存统计:');
  console.log(apiCache.getStats());

  console.log('\n等待6秒后再次请求(缓存应已过期):');
  setTimeout(async () => {
    userData = await fetchApiData('/api/user', { id: 1 });
    console.log('用户数据:', userData);
  }, 6100);
}

// 执行测试
testApiCache();

// =================== 10. Map 更多经典用法与开发技巧 ===================

console.log('\n========== 10. Map 更多经典用法与开发技巧 ==========');

// 10.1 使用Map实现发布订阅模式
console.log('\n--- 10.1 使用Map实现发布订阅模式 ---');
class EventEmitter {
  constructor() {
    // 使用Map存储事件和对应的回调函数列表
    this.events = new Map();
  }

  // 订阅事件
  on(eventName, callback) {
    if (!this.events.has(eventName)) {
      this.events.set(eventName, []);
    }
    this.events.get(eventName).push(callback);
    console.log(`已订阅事件: ${eventName}`);
    return this; // 支持链式调用
  }

  // 取消订阅
  off(eventName, callback) {
    if (!this.events.has(eventName)) return this;

    const callbacks = this.events.get(eventName);
    const index = callbacks.indexOf(callback);
    if (index > -1) {
      callbacks.splice(index, 1);
      console.log(`已取消订阅事件: ${eventName}`);
    }

    // 如果没有回调函数了，删除事件
    if (callbacks.length === 0) {
      this.events.delete(eventName);
    }

    return this;
  }

  // 触发事件
  emit(eventName, ...args) {
    if (!this.events.has(eventName)) return this;

    console.log(`触发事件: ${eventName}, 参数:`, args);
    this.events.get(eventName).forEach((callback) => {
      callback(...args);
    });

    return this;
  }

  // 只订阅一次
  once(eventName, callback) {
    const onceCallback = (...args) => {
      callback(...args);
      this.off(eventName, onceCallback);
    };
    this.on(eventName, onceCallback);
    return this;
  }

  // 获取所有事件名
  getEventNames() {
    return Array.from(this.events.keys());
  }

  // 获取指定事件的监听器数量
  listenerCount(eventName) {
    return this.events.has(eventName) ? this.events.get(eventName).length : 0;
  }
}

// 测试发布订阅模式
const emitter = new EventEmitter();

const userClickHandler = (data) => console.log('用户点击处理:', data);
const analyticsHandler = (data) => console.log('数据分析处理:', data);

// 订阅事件
emitter.on('click', userClickHandler).on('click', analyticsHandler);

// 触发事件
emitter.emit('click', { button: 'submit', timestamp: Date.now() });

// 取消一个订阅
emitter.off('click', userClickHandler);
emitter.emit('click', { button: 'cancel', timestamp: Date.now() });

// 10.2 使用Map实现依赖注入容器
console.log('\n--- 10.2 使用Map实现依赖注入容器 ---');
class DIContainer {
  constructor() {
    // 存储服务实例
    this.instances = new Map();
    // 存储服务工厂函数
    this.factories = new Map();
    // 存储单例标记
    this.singletons = new Map();
  }

  // 注册服务
  register(name, factory, singleton = true) {
    this.factories.set(name, factory);
    this.singletons.set(name, singleton);
    console.log(`注册服务: ${name}, 单例: ${singleton}`);
    return this;
  }

  // 解析服务
  resolve(name) {
    // 检查是否已有实例（单例模式）
    if (this.instances.has(name)) {
      console.log(`从容器获取单例服务: ${name}`);
      return this.instances.get(name);
    }

    // 检查是否注册了工厂函数
    if (!this.factories.has(name)) {
      throw new Error(`服务 ${name} 未注册`);
    }

    // 创建新实例
    const factory = this.factories.get(name);
    const instance = factory(this);

    // 如果是单例，缓存实例
    if (this.singletons.get(name)) {
      this.instances.set(name, instance);
      console.log(`创建并缓存单例服务: ${name}`);
    } else {
      console.log(`创建非单例服务: ${name}`);
    }

    return instance;
  }

  // 清除所有实例
  clearInstances() {
    this.instances.clear();
    console.log('已清除所有服务实例');
  }

  // 检查服务是否已注册
  isRegistered(name) {
    return this.factories.has(name);
  }
}

// 测试依赖注入
const container = new DIContainer();

// 注册一些服务
container.register('database', () => {
  return {
    query: (sql) => `执行SQL: ${sql}`,
    connect: () => console.log('数据库连接已建立'),
  };
});

container.register('userService', (container) => {
  const db = container.resolve('database');
  return {
    getUser: (id) => db.query(`SELECT * FROM users WHERE id = ${id}`),
    createUser: (user) =>
      db.query(`INSERT INTO users SET ${JSON.stringify(user)}`),
  };
});

container.register(
  'logger',
  () => {
    return {
      log: (message) => console.log(`[日志] ${message}`),
      error: (message) => console.error(`[错误] ${message}`),
    };
  },
  false
); // 非单例

// 解析并使用服务
const userService = container.resolve('userService');
console.log(userService.getUser(1));

const logger1 = container.resolve('logger');
const logger2 = container.resolve('logger');
console.log(`两个logger实例是否相同: ${logger1 === logger2}`); // false，因为是非单例

const userService2 = container.resolve('userService');
console.log(`两个userService实例是否相同: ${userService === userService2}`); // true，因为是单例

// 10.3 使用Map实现状态管理器
console.log('\n--- 10.3 使用Map实现状态管理器 ---');
class StateManager {
  constructor(initialState = {}) {
    // 存储状态
    this.state = new Map(Object.entries(initialState));
    // 存储订阅者
    this.subscribers = new Map();
    // 中间件
    this.middlewares = [];
  }

  // 获取状态
  getState(key) {
    if (key === undefined) {
      // 返回所有状态的对象形式
      return Object.fromEntries(this.state);
    }
    return this.state.get(key);
  }

  // 设置状态
  setState(updates) {
    const prevState = Object.fromEntries(this.state);

    // 应用更新
    if (typeof updates === 'function') {
      updates = updates(prevState);
    }

    Object.entries(updates).forEach(([key, value]) => {
      this.state.set(key, value);
    });

    const nextState = Object.fromEntries(this.state);

    // 通知订阅者
    this.notify(prevState, nextState);

    return nextState;
  }

  // 订阅状态变化
  subscribe(key, callback) {
    if (!this.subscribers.has(key)) {
      this.subscribers.set(key, []);
    }

    this.subscribers.get(key).push(callback);

    // 返回取消订阅函数
    return () => {
      const callbacks = this.subscribers.get(key);
      const index = callbacks.indexOf(callback);
      if (index > -1) {
        callbacks.splice(index, 1);
      }
    };
  }

  // 通知订阅者
  notify(prevState, nextState) {
    // 找出所有变化的状态键
    const changedKeys = Object.keys(nextState).filter(
      (key) => prevState[key] !== nextState[key]
    );

    // 通知特定键的订阅者
    changedKeys.forEach((key) => {
      if (this.subscribers.has(key)) {
        this.subscribers.get(key).forEach((callback) => {
          callback(nextState[key], prevState[key]);
        });
      }
    });

    // 通知全局订阅者（使用 '*' 作为键）
    if (this.subscribers.has('*')) {
      this.subscribers.get('*').forEach((callback) => {
        callback(nextState, prevState);
      });
    }
  }

  // 添加中间件
  use(middleware) {
    this.middlewares.push(middleware);
    return this;
  }

  // 应用中间件
  applyMiddleware(updates) {
    return this.middlewares.reduce((acc, middleware) => {
      return middleware(acc);
    }, updates);
  }
}

// 测试状态管理
const store = new StateManager({
  user: { name: '张三', age: 25 },
  count: 0,
  loading: false,
});

// 添加中间件：日志记录
store.use((updates) => {
  console.log('状态更新:', updates);
  return updates;
});

// 订阅用户状态变化
const unsubscribeUser = store.subscribe('user', (newUser, oldUser) => {
  console.log('用户状态变化:', { from: oldUser, to: newUser });
});

// 订阅计数状态变化
store.subscribe('count', (newCount, oldCount) => {
  console.log('计数变化:', { from: oldCount, to: newCount });
});

// 全局订阅
store.subscribe('*', (newState, oldState) => {
  console.log('全局状态变化:', { from: oldState, to: newState });
});

// 更新状态
store.setState({
  user: { ...store.getState('user'), age: 26 },
  count: store.getState('count') + 1,
});

// 使用函数形式更新
store.setState((prevState) => ({
  count: prevState.count + 1,
  loading: true,
}));

// 10.4 使用Map实现路由管理
console.log('\n--- 10.4 使用Map实现路由管理 ---');
class Router {
  constructor() {
    // 存储路由映射
    this.routes = new Map();
    // 存储中间件
    this.middlewares = [];
    // 存储参数
    this.params = {};
  }

  // 添加路由
  add(path, handler) {
    this.routes.set(path, handler);
    console.log(`添加路由: ${path}`);
    return this;
  }

  // 添加GET路由
  get(path, handler) {
    return this.add(`GET:${path}`, handler);
  }

  // 添加POST路由
  post(path, handler) {
    return this.add(`POST:${path}`, handler);
  }

  // 添加中间件
  use(middleware) {
    this.middlewares.push(middleware);
    return this;
  }

  // 路由匹配
  match(method, path) {
    const routeKey = `${method}:${path}`;

    // 精确匹配
    if (this.routes.has(routeKey)) {
      return {
        handler: this.routes.get(routeKey),
        params: {},
      };
    }

    // 参数匹配（简化版）
    for (const [route, handler] of this.routes) {
      const [routeMethod, routePath] = route.split(':');
      if (routeMethod !== method) continue;

      // 检查路径参数
      const routeSegments = routePath.split('/');
      const pathSegments = path.split('/');

      if (routeSegments.length !== pathSegments.length) continue;

      const params = {};
      let match = true;

      for (let i = 0; i < routeSegments.length; i++) {
        const routeSegment = routeSegments[i];
        const pathSegment = pathSegments[i];

        // 如果路由段以:开头，则是参数
        if (routeSegment.startsWith(':')) {
          const paramName = routeSegment.substring(1);
          params[paramName] = pathSegment;
        } else if (routeSegment !== pathSegment) {
          match = false;
          break;
        }
      }

      if (match) {
        return { handler, params };
      }
    }

    return null;
  }

  // 执行路由
  async handle(method, path) {
    const match = this.match(method, path);

    if (!match) {
      console.log(`未找到路由: ${method} ${path}`);
      return { status: 404, message: 'Not Found' };
    }

    const { handler, params } = match;
    this.params = params;

    console.log(`匹配到路由: ${method} ${path}, 参数:`, params);

    // 创建上下文
    const context = {
      method,
      path,
      params,
      query: this.parseQuery(path),
      body: null,
    };

    // 执行中间件
    for (const middleware of this.middlewares) {
      await middleware(context);
    }

    // 执行处理器
    return await handler(context);
  }

  // 解析查询参数
  parseQuery(path) {
    const queryIndex = path.indexOf('?');
    if (queryIndex === -1) return {};

    const queryString = path.substring(queryIndex + 1);
    const params = new URLSearchParams(queryString);
    const result = {};

    for (const [key, value] of params) {
      result[key] = value;
    }

    return result;
  }

  // 获取所有路由
  getRoutes() {
    return Array.from(this.routes.keys());
  }
}

// 测试路由管理
const router = new Router();

// 添加中间件
router.use((context) => {
  console.log(`中间件处理: ${context.method} ${context.path}`);
  // 可以在这里添加认证、日志等功能
});

// 添加路由
router.get('/', () => ({ message: '首页' }));
router.get('/users', () => ({ users: ['张三', '李四'] }));
router.get('/users/:id', (context) => ({
  user: `用户ID: ${context.params.id}`,
}));
router.post('/users', (context) => ({
  message: '创建用户',
  data: context.body,
}));

// 测试路由
router.handle('GET', '/').then((result) => console.log('路由结果:', result));
router
  .handle('GET', '/users')
  .then((result) => console.log('路由结果:', result));
router
  .handle('GET', '/users/123')
  .then((result) => console.log('路由结果:', result));
router
  .handle('POST', '/users')
  .then((result) => console.log('路由结果:', result));
router
  .handle('GET', '/posts')
  .then((result) => console.log('路由结果:', result));

// 10.5 使用Map实现简单的缓存装饰器
console.log('\n--- 10.5 使用Map实现简单的缓存装饰器 ---');
function memoize(fn, keyGenerator = (...args) => JSON.stringify(args)) {
  const cache = new Map();

  const memoizedFn = function (...args) {
    // 创建缓存键
    const key = keyGenerator(...args);

    // 检查缓存
    if (cache.has(key)) {
      console.log(`从缓存获取 ${fn.name}(${args.join(', ')}) 的结果`);
      return cache.get(key);
    }

    // 执行原方法
    const result = fn.apply(this, args);

    // 存入缓存
    cache.set(key, result);
    console.log(`缓存 ${fn.name}(${args.join(', ')}) 的结果`);

    return result;
  };

  // 添加清除缓存的方法
  memoizedFn.clearCache = function () {
    cache.clear();
    console.log(`已清除 ${fn.name} 的缓存`);
  };

  return memoizedFn;
}

// 测试缓存装饰器
class Calculator {
  constructor() {
    const self = this;

    // 使用memoize函数包装方法
    this.fibonacci = memoize(function (n) {
      if (n <= 1) return n;
      return self.fibonacci(n - 1) + self.fibonacci(n - 2);
    });

    this.multiply = memoize(function (a, b) {
      console.log(`执行乘法计算: ${a} * ${b}`);
      return a * b;
    });
  }
}

const calculator = new Calculator();

// 第一次调用会执行计算并缓存
console.log('fibonacci(10):', calculator.fibonacci(10));

// 第二次调用会从缓存获取
console.log('fibonacci(10):', calculator.fibonacci(10));

// 第一次调用乘法
console.log('multiply(5, 6):', calculator.multiply(5, 6));

// 第二次调用乘法会从缓存获取
console.log('multiply(5, 6):', calculator.multiply(5, 6));

// 清除缓存
calculator.multiply.clearCache();

// 再次调用会重新计算
console.log('multiply(5, 6):', calculator.multiply(5, 6));

// 10.6 使用Map实现简单的依赖关系管理
console.log('\n--- 10.6 使用Map实现简单的依赖关系管理 ---');
class DependencyGraph {
  constructor() {
    // 存储节点及其依赖
    this.dependencies = new Map();
    // 存储反向依赖（哪些节点依赖于当前节点）
    this.dependents = new Map();
  }

  // 添加依赖关系
  addDependency(node, dependency) {
    // 如果节点不存在，初始化
    if (!this.dependencies.has(node)) {
      this.dependencies.set(node, new Set());
    }

    // 如果依赖不存在，初始化
    if (!this.dependents.has(dependency)) {
      this.dependents.set(dependency, new Set());
    }

    // 添加依赖关系
    this.dependencies.get(node).add(dependency);
    this.dependents.get(dependency).add(node);

    console.log(`添加依赖: ${node} 依赖于 ${dependency}`);
  }

  // 移除依赖关系
  removeDependency(node, dependency) {
    if (this.dependencies.has(node)) {
      this.dependencies.get(node).delete(dependency);
    }

    if (this.dependents.has(dependency)) {
      this.dependents.get(dependency).delete(node);
    }

    console.log(`移除依赖: ${node} 不再依赖于 ${dependency}`);
  }

  // 获取节点的所有依赖
  getDependencies(node) {
    return Array.from(this.dependencies.get(node) || []);
  }

  // 获取依赖于当前节点的所有节点
  getDependents(node) {
    return Array.from(this.dependents.get(node) || []);
  }

  // 检查是否存在循环依赖
  hasCircularDependency() {
    const visited = new Set();
    const recursionStack = new Set();

    const hasCycle = (node) => {
      if (recursionStack.has(node)) {
        return true; // 发现循环
      }

      if (visited.has(node)) {
        return false; // 已处理过
      }

      visited.add(node);
      recursionStack.add(node);

      // 检查所有依赖
      const deps = this.dependencies.get(node);
      if (deps) {
        for (const dep of deps) {
          if (hasCycle(dep)) {
            return true;
          }
        }
      }

      recursionStack.delete(node);
      return false;
    };

    // 检查所有节点
    for (const node of this.dependencies.keys()) {
      if (hasCycle(node)) {
        return true;
      }
    }

    return false;
  }

  // 拓扑排序（获取执行顺序）
  topologicalSort() {
    if (this.hasCircularDependency()) {
      throw new Error('存在循环依赖，无法进行拓扑排序');
    }

    const visited = new Set();
    const result = [];

    const visit = (node) => {
      if (visited.has(node)) return;

      visited.add(node);

      // 先访问所有依赖
      const deps = this.dependencies.get(node);
      if (deps) {
        for (const dep of deps) {
          visit(dep);
        }
      }

      result.push(node);
    };

    // 访问所有节点
    for (const node of this.dependencies.keys()) {
      visit(node);
    }

    return result;
  }
}

// 测试依赖关系管理
const dependencyGraph = new DependencyGraph();

// 添加依赖关系
dependencyGraph.addDependency('component', 'utils');
dependencyGraph.addDependency('component', 'api');
dependencyGraph.addDependency('page', 'component');
dependencyGraph.addDependency('app', 'page');
dependencyGraph.addDependency('app', 'router');

// 获取依赖
console.log('component的依赖:', dependencyGraph.getDependencies('component'));
console.log('utils的依赖者:', dependencyGraph.getDependents('utils'));

// 检查循环依赖
console.log('是否存在循环依赖:', dependencyGraph.hasCircularDependency());

// 获取执行顺序
console.log('拓扑排序结果:', dependencyGraph.topologicalSort());

// 添加循环依赖
dependencyGraph.addDependency('utils', 'component');
console.log(
  '添加循环依赖后，是否存在循环依赖:',
  dependencyGraph.hasCircularDependency()
);

// 10.7 使用Map实现简单的LRU函数缓存
console.log('\n--- 10.7 使用Map实现简单的LRU函数缓存 ---');
function createLRUCacheFunction(fn, maxSize = 10) {
  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args);

    // 如果缓存命中，删除并重新插入（更新为最近使用）
    if (cache.has(key)) {
      const value = cache.get(key);
      cache.delete(key);
      cache.set(key, value);
      console.log(`LRU缓存命中: ${fn.name}(${args.join(', ')})`);
      return value;
    }

    // 执行函数
    const result = fn.apply(this, args);

    // 如果缓存已满，删除最久未使用的项
    if (cache.size >= maxSize) {
      const firstKey = cache.keys().next().value;
      cache.delete(firstKey);
      console.log(`LRU缓存已满，删除最久未使用的缓存: ${firstKey}`);
    }

    // 添加到缓存
    cache.set(key, result);
    console.log(`LRU缓存添加: ${fn.name}(${args.join(', ')})`);

    return result;
  };
}

// 测试LRU函数缓存
function slowOperation(n) {
  console.log(`执行慢操作: 计算平方 ${n}²`);
  return n * n;
}

const cachedSlowOperation = createLRUCacheFunction(slowOperation, 3);

// 执行几次操作
console.log(cachedSlowOperation(5)); // 执行并缓存
console.log(cachedSlowOperation(10)); // 执行并缓存
console.log(cachedSlowOperation(15)); // 执行并缓存
console.log(cachedSlowOperation(5)); // 从缓存获取
console.log(cachedSlowOperation(20)); // 执行并缓存，会删除最久未使用的(10)
console.log(cachedSlowOperation(10)); // 重新执行，因为已被删除

console.log('\n========== Map 高级用法总结 ==========');
console.log('1. Map非常适合实现发布订阅模式，可以高效管理事件和回调');
console.log('2. Map可以用来实现依赖注入容器，管理服务的创建和生命周期');
console.log('3. Map可以用于状态管理，高效存储和更新应用状态');
console.log('4. Map可以用于路由管理，支持参数匹配和中间件');
console.log('5. Map可以用于实现缓存装饰器，提高函数执行效率');
console.log('6. Map可以用于管理依赖关系，支持循环检测和拓扑排序');
console.log('7. Map可以用于实现LRU缓存，自动管理缓存大小和淘汰策略');
console.log('8. Map在需要保持插入顺序、频繁增删键值对的场景中性能优异');
