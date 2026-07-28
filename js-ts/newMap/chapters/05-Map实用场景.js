// 第6章：Map实用场景

console.log('===== 第6章：Map实用场景 =====');

// 1. 使用Map实现缓存
console.log('\n===== 1. 使用Map实现缓存 =====');

// 简单的缓存实现
class SimpleCache {
  constructor() {
    this.cache = new Map();
  }
  
  get(key) {
    if (this.cache.has(key)) {
      console.log(`从缓存获取: ${key}`);
      return this.cache.get(key);
    }
    return undefined;
  }
  
  set(key, value) {
    console.log(`设置缓存: ${key}`);
    this.cache.set(key, value);
  }
  
  has(key) {
    return this.cache.has(key);
  }
  
  clear() {
    console.log('清空缓存');
    this.cache.clear();
  }
  
  size() {
    return this.cache.size;
  }
}

// 使用缓存
const cache = new SimpleCache();
cache.set('user:1', { name: '张三', age: 30 });
cache.set('user:2', { name: '李四', age: 25 });

console.log('缓存大小:', cache.size());
console.log('获取用户1:', cache.get('user:1'));
console.log('获取用户2:', cache.get('user:2'));
console.log('获取不存在的用户:', cache.get('user:3'));

// 2. 使用Map实现频率计数器
console.log('\n===== 2. 使用Map实现频率计数器 =====');

class FrequencyCounter {
  constructor() {
    this.counts = new Map();
  }
  
  count(item) {
    const currentCount = this.counts.get(item) || 0;
    this.counts.set(item, currentCount + 1);
    return currentCount + 1;
  }
  
  getCount(item) {
    return this.counts.get(item) || 0;
  }
  
  getAllCounts() {
    return new Map(this.counts);
  }
  
  getMostFrequent() {
    let mostFrequent = null;
    let maxCount = 0;
    
    for (const [item, count] of this.counts) {
      if (count > maxCount) {
        maxCount = count;
        mostFrequent = item;
      }
    }
    
    return { item: mostFrequent, count: maxCount };
  }
}

// 使用频率计数器
const counter = new FrequencyCounter();
const items = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple'];

for (const item of items) {
  counter.count(item);
}

console.log('所有计数:', counter.getAllCounts());
console.log('apple出现次数:', counter.getCount('apple'));
console.log('最频繁的项:', counter.getMostFrequent());

// 3. 使用Map实现字典/映射
console.log('\n===== 3. 使用Map实现字典/映射 =====');

// 中英文映射
const chineseToEnglish = new Map([
  ['苹果', 'apple'],
  ['香蕉', 'banana'],
  ['橙子', 'orange'],
  ['葡萄', 'grape']
]);

// 英文到中文的反向映射
const englishToChinese = new Map();
for (const [chinese, english] of chineseToEnglish) {
  englishToChinese.set(english, chinese);
}

console.log('苹果的英文:', chineseToEnglish.get('苹果'));
console.log('apple的中文:', englishToChinese.get('apple'));

// 4. 使用Map实现状态管理
console.log('\n===== 4. 使用Map实现状态管理 =====');

class StateManager {
  constructor(initialState = {}) {
    this.state = new Map(Object.entries(initialState));
    this.listeners = new Map();
  }
  
  setState(key, value) {
    const oldValue = this.state.get(key);
    this.state.set(key, value);
    
    // 通知监听器
    if (this.listeners.has(key)) {
      this.listeners.get(key).forEach(callback => {
        callback(value, oldValue);
      });
    }
  }
  
  getState(key) {
    return this.state.get(key);
  }
  
  subscribe(key, callback) {
    if (!this.listeners.has(key)) {
      this.listeners.set(key, []);
    }
    this.listeners.get(key).push(callback);
    
    // 返回取消订阅函数
    return () => {
      const callbacks = this.listeners.get(key);
      const index = callbacks.indexOf(callback);
      if (index > -1) {
        callbacks.splice(index, 1);
      }
    };
  }
}

// 使用状态管理
const stateManager = new StateManager({
  count: 0,
  name: '初始状态'
});

// 订阅状态变化
const unsubscribeCount = stateManager.subscribe('count', (newValue, oldValue) => {
  console.log(`count从${oldValue}变为${newValue}`);
});

const unsubscribeName = stateManager.subscribe('name', (newValue, oldValue) => {
  console.log(`name从"${oldValue}"变为"${newValue}"`);
});

// 更新状态
stateManager.setState('count', 1);
stateManager.setState('count', 2);
stateManager.setState('name', '新状态');

// 取消订阅
unsubscribeCount();
stateManager.setState('count', 3); // 不会触发回调，因为已取消订阅

// 5. 使用Map实现路由系统
console.log('\n===== 5. 使用Map实现路由系统 =====');

class Router {
  constructor() {
    this.routes = new Map();
  }
  
  addRoute(path, handler) {
    this.routes.set(path, handler);
  }
  
  route(path) {
    if (this.routes.has(path)) {
      return this.routes.get(path)();
    } else {
      console.log(`未找到路径: ${path}`);
      return null;
    }
  }
  
  // 简单的参数路由
  addParamRoute(template, handler) {
    // 将模板转换为正则表达式
    const regex = new RegExp(template.replace(/:([^/]+)/g, '([^/]+)'));
    this.routes.set(template, { handler, regex, isParam: true });
  }
  
  routeWithParams(path) {
    for (const [template, routeInfo] of this.routes) {
      if (routeInfo.isParam) {
        const match = path.match(routeInfo.regex);
        if (match) {
          const params = match.slice(1); // 提取参数
          return routeInfo.handler(...params);
        }
      } else if (template === path) {
        return routeInfo.handler();
      }
    }
    
    console.log(`未找到路径: ${path}`);
    return null;
  }
}

// 使用路由系统
const router = new Router();

// 添加静态路由
router.addRoute('/', () => '首页');
router.addRoute('/about', () => '关于页面');
router.addRoute('/contact', () => '联系页面');

// 添加参数路由
router.addParamRoute('/users/:id', (id) => `用户页面，ID: ${id}`);
router.addParamRoute('/products/:category/:id', (category, id) => `产品页面，分类: ${category}，ID: ${id}`);

// 测试路由
console.log('路由到首页:', router.routeWithParams('/'));
console.log('路由到关于页面:', router.routeWithParams('/about'));
console.log('路由到用户页面:', router.routeWithParams('/users/123'));
console.log('路由到产品页面:', router.routeWithParams('/products/electronics/456'));

// 6. 使用Map实现事件系统
console.log('\n===== 6. 使用Map实现事件系统 =====');

class EventEmitter {
  constructor() {
    this.events = new Map();
  }
  
  on(event, callback) {
    if (!this.events.has(event)) {
      this.events.set(event, []);
    }
    this.events.get(event).push(callback);
  }
  
  off(event, callback) {
    if (this.events.has(event)) {
      const callbacks = this.events.get(event);
      const index = callbacks.indexOf(callback);
      if (index > -1) {
        callbacks.splice(index, 1);
      }
    }
  }
  
  emit(event, ...args) {
    if (this.events.has(event)) {
      this.events.get(event).forEach(callback => {
        callback(...args);
      });
    }
  }
  
  once(event, callback) {
    const onceCallback = (...args) => {
      callback(...args);
      this.off(event, onceCallback);
    };
    this.on(event, onceCallback);
  }
}

// 使用事件系统
const emitter = new EventEmitter();

// 注册事件监听器
emitter.on('data', (data) => {
  console.log('接收到数据:', data);
});

emitter.on('data', (data) => {
  console.log('处理数据:', data.toUpperCase());
});

emitter.once('init', () => {
  console.log('初始化完成（只执行一次）');
});

// 触发事件
emitter.emit('init');
emitter.emit('init'); // 不会触发，因为once只执行一次
emitter.emit('data', 'hello world');

// 7. 使用Map实现依赖注入容器
console.log('\n===== 7. 使用Map实现依赖注入容器 =====');

class DIContainer {
  constructor() {
    this.services = new Map();
    this.singletons = new Map();
  }
  
  register(name, factory, options = {}) {
    this.services.set(name, { factory, options });
  }
  
  resolve(name) {
    if (!this.services.has(name)) {
      throw new Error(`服务未注册: ${name}`);
    }
    
    const { factory, options } = this.services.get(name);
    
    // 如果是单例且已经创建，直接返回
    if (options.singleton && this.singletons.has(name)) {
      return this.singletons.get(name);
    }
    
    // 创建服务实例
    const instance = factory(this);
    
    // 如果是单例，缓存实例
    if (options.singleton) {
      this.singletons.set(name, instance);
    }
    
    return instance;
  }
}

// 使用依赖注入容器
const container = new DIContainer();

// 注册服务
container.register('database', () => {
  return { connect: () => '数据库连接已建立' };
});

container.register('userRepository', (container) => {
  const db = container.resolve('database');
  return {
    findById: (id) => `用户ID: ${id}`,
    save: (user) => `保存用户: ${JSON.stringify(user)}`
  };
});

container.register('userService', (container) => {
  const userRepository = container.resolve('userRepository');
  return {
    getUser: (id) => userRepository.findById(id),
    createUser: (user) => userRepository.save(user)
  };
}, { singleton: true }); // 单例服务

// 解析并使用服务
const userService1 = container.resolve('userService');
const userService2 = container.resolve('userService');

console.log('两个服务实例是否相同:', userService1 === userService2); // true，因为是单例
console.log('获取用户:', userService1.getUser(123));
console.log('创建用户:', userService1.createUser({ name: '张三', age: 30 }));

// 8. 使用Map实现简单的LRU缓存
console.log('\n===== 8. 使用Map实现简单的LRU缓存 =====');

class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.cache = new Map();
  }
  
  get(key) {
    if (this.cache.has(key)) {
      // 移到最后（最近使用）
      const value = this.cache.get(key);
      this.cache.delete(key);
      this.cache.set(key, value);
      return value;
    }
    return undefined;
  }
  
  set(key, value) {
    if (this.cache.has(key)) {
      // 更新现有值
      this.cache.delete(key);
    } else if (this.cache.size >= this.capacity) {
      // 删除最久未使用的项（Map中的第一项）
      const firstKey = this.cache.keys().next().value;
      this.cache.delete(firstKey);
    }
    
    // 添加新项（放到最后，表示最近使用）
    this.cache.set(key, value);
  }
  
  size() {
    return this.cache.size;
  }
  
  clear() {
    this.cache.clear();
  }
  
  keys() {
    return Array.from(this.cache.keys());
  }
}

// 使用LRU缓存
const lruCache = new LRUCache(3);

lruCache.set('a', 1);
lruCache.set('b', 2);
lruCache.set('c', 3);

console.log('缓存大小:', lruCache.size());
console.log('缓存键:', lruCache.keys());

console.log('获取a:', lruCache.get('a')); // a变为最近使用
console.log('获取b:', lruCache.get('b')); // b变为最近使用

console.log('获取a后的缓存键:', lruCache.keys());

lruCache.set('d', 4); // 容量已满，删除最久未使用的c

console.log('添加d后的缓存大小:', lruCache.size());
console.log('添加d后的缓存键:', lruCache.keys());

console.log('获取c:', lruCache.get('c')); // c已被删除

console.log('\n===== 第6章结束 =====');