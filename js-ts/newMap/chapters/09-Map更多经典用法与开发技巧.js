// 第10章：Map更多经典用法与开发技巧

console.log('===== 第10章：Map更多经典用法与开发技巧 =====');

// 1. 使用Map实现发布订阅模式
console.log('\n===== 1. 使用Map实现发布订阅模式 =====');

class EventEmitter {
  constructor() {
    this.events = new Map(); // 事件名 -> 回调函数集合
  }
  
  // 订阅事件
  on(eventName, callback) {
    if (!this.events.has(eventName)) {
      this.events.set(eventName, new Set());
    }
    
    this.events.get(eventName).add(callback);
    
    // 返回取消订阅函数
    return () => {
      this.off(eventName, callback);
    };
  }
  
  // 取消订阅事件
  off(eventName, callback) {
    if (!this.events.has(eventName)) {
      return false;
    }
    
    return this.events.get(eventName).delete(callback);
  }
  
  // 触发事件
  emit(eventName, ...args) {
    if (!this.events.has(eventName)) {
      return false;
    }
    
    this.events.get(eventName).forEach(callback => {
      try {
        callback(...args);
      } catch (error) {
        console.error(`Error in event handler for ${eventName}:`, error);
      }
    });
    
    return true;
  }
  
  // 只订阅一次
  once(eventName, callback) {
    const onceWrapper = (...args) => {
      callback(...args);
      this.off(eventName, onceWrapper);
    };
    
    return this.on(eventName, onceWrapper);
  }
  
  // 获取事件的所有监听器
  listeners(eventName) {
    if (!this.events.has(eventName)) {
      return [];
    }
    
    return Array.from(this.events.get(eventName));
  }
  
  // 移除所有事件监听器
  removeAllListeners(eventName) {
    if (eventName) {
      return this.events.delete(eventName);
    } else {
      this.events.clear();
      return true;
    }
  }
  
  // 获取所有事件名
  eventNames() {
    return Array.from(this.events.keys());
  }
}

// 测试发布订阅模式
const emitter = new EventEmitter();

const listener1 = (data) => console.log('监听器1:', data);
const listener2 = (data) => console.log('监听器2:', data);

// 订阅事件
const unsubscribe1 = emitter.on('data', listener1);
emitter.on('data', listener2);

// 触发事件
emitter.emit('data', 'Hello World!');

// 取消订阅
unsubscribe1();
console.log('取消订阅后触发事件:');
emitter.emit('data', 'Hello Again!');

// 2. 使用Map实现依赖注入容器
console.log('\n===== 2. 使用Map实现依赖注入容器 =====');

class DIContainer {
  constructor() {
    this.services = new Map(); // 服务名 -> 服务实例或工厂函数
    this.singletons = new Map(); // 服务名 -> 单例实例
  }
  
  // 注册服务
  register(name, factory, options = {}) {
    const { singleton = false } = options;
    
    this.services.set(name, {
      factory,
      singleton
    });
    
    return this;
  }
  
  // 注册单例服务
  singleton(name, factory) {
    return this.register(name, factory, { singleton: true });
  }
  
  // 注册值
  value(name, value) {
    return this.register(name, () => value, { singleton: true });
  }
  
  // 解析服务
  resolve(name) {
    if (!this.services.has(name)) {
      throw new Error(`Service '${name}' not found`);
    }
    
    const service = this.services.get(name);
    
    // 如果是单例且已实例化，直接返回
    if (service.singleton && this.singletons.has(name)) {
      return this.singletons.get(name);
    }
    
    // 创建实例
    const instance = service.factory(this);
    
    // 如果是单例，缓存实例
    if (service.singleton) {
      this.singletons.set(name, instance);
    }
    
    return instance;
  }
  
  // 检查服务是否已注册
  has(name) {
    return this.services.has(name);
  }
  
  // 移除服务
  remove(name) {
    this.services.delete(name);
    this.singletons.delete(name);
    return this;
  }
  
  // 清空所有服务
  clear() {
    this.services.clear();
    this.singletons.clear();
    return this;
  }
  
  // 获取所有已注册的服务名
  getServiceNames() {
    return Array.from(this.services.keys());
  }
}

// 测试依赖注入容器
const container = new DIContainer();

// 注册服务
container.register('database', () => {
  return {
    query: (sql) => `执行查询: ${sql}`,
    connect: () => console.log('连接数据库')
  };
});

container.register('userRepository', (c) => {
  const db = c.resolve('database');
  return {
    findById: (id) => db.query(`SELECT * FROM users WHERE id = ${id}`),
    save: (user) => db.query(`INSERT INTO users SET ${JSON.stringify(user)}`)
  };
});

container.singleton('logger', () => {
  return {
    log: (message) => console.log(`[LOG] ${message}`),
    error: (message) => console.error(`[ERROR] ${message}`)
  };
});

container.value('config', {
  apiUrl: 'https://api.example.com',
  timeout: 5000
});

// 解析服务
const userRepository = container.resolve('userRepository');
const logger = container.resolve('logger');
const config = container.resolve('config');

console.log('用户查询:', userRepository.findById(1));
logger.log('应用启动');
console.log('配置:', config);

// 3. 使用Map实现状态管理器
console.log('\n===== 3. 使用Map实现状态管理器 =====');

class StateManager {
  constructor(initialState = {}) {
    this.state = new Map(Object.entries(initialState));
    this.listeners = new Map(); // 状态键 -> 回调函数集合
    this.globalListeners = new Set(); // 全局状态变化监听器
  }
  
  // 获取状态
  getState(key) {
    if (key !== undefined) {
      return this.state.get(key);
    }
    
    // 返回所有状态
    const stateObj = {};
    for (const [k, v] of this.state) {
      stateObj[k] = v;
    }
    return stateObj;
  }
  
  // 设置状态
  setState(updates) {
    const prevState = this.getState();
    let hasChanged = false;
    
    // 处理对象形式的更新
    if (typeof updates === 'object' && updates !== null) {
      for (const [key, value] of Object.entries(updates)) {
        if (this.state.get(key) !== value) {
          this.state.set(key, value);
          hasChanged = true;
          
          // 触发特定键的监听器
          if (this.listeners.has(key)) {
            this.listeners.get(key).forEach(callback => {
              try {
                callback(value, prevState[key]);
              } catch (error) {
                console.error(`Error in state listener for key '${key}':`, error);
              }
            });
          }
        }
      }
    }
    
    // 如果状态有变化，触发全局监听器
    if (hasChanged) {
      const nextState = this.getState();
      this.globalListeners.forEach(callback => {
        try {
          callback(nextState, prevState);
        } catch (error) {
          console.error('Error in global state listener:', error);
        }
      });
    }
    
    return this.getState();
  }
  
  // 订阅状态变化
  subscribe(key, callback) {
    if (!this.listeners.has(key)) {
      this.listeners.set(key, new Set());
    }
    
    this.listeners.get(key).add(callback);
    
    // 返回取消订阅函数
    return () => {
      this.listeners.get(key).delete(callback);
      if (this.listeners.get(key).size === 0) {
        this.listeners.delete(key);
      }
    };
  }
  
  // 订阅全局状态变化
  subscribeGlobal(callback) {
    this.globalListeners.add(callback);
    
    // 返回取消订阅函数
    return () => {
      this.globalListeners.delete(callback);
    };
  }
  
  // 重置状态
  reset(newState = {}) {
    const prevState = this.getState();
    this.state.clear();
    
    for (const [key, value] of Object.entries(newState)) {
      this.state.set(key, value);
    }
    
    // 触发全局监听器
    const nextState = this.getState();
    this.globalListeners.forEach(callback => {
      try {
        callback(nextState, prevState);
      } catch (error) {
        console.error('Error in global state listener:', error);
      }
    });
    
    return this.getState();
  }
  
  // 清空状态
  clear() {
    return this.reset({});
  }
  
  // 检查是否有指定的状态键
  has(key) {
    return this.state.has(key);
  }
  
  // 删除状态键
  delete(key) {
    const hadKey = this.state.has(key);
    const prevValue = this.state.get(key);
    
    this.state.delete(key);
    
    if (hadKey) {
      // 触发特定键的监听器
      if (this.listeners.has(key)) {
        this.listeners.get(key).forEach(callback => {
          try {
            callback(undefined, prevValue);
          } catch (error) {
            console.error(`Error in state listener for key '${key}':`, error);
          }
        });
      }
      
      // 触发全局监听器
      const nextState = this.getState();
      this.globalListeners.forEach(callback => {
        try {
          callback(nextState, { [key]: prevValue });
        } catch (error) {
          console.error('Error in global state listener:', error);
        }
      });
    }
    
    return hadKey;
  }
}

// 测试状态管理器
const stateManager = new StateManager({
  count: 0,
  user: { name: '张三', age: 30 }
});

// 订阅特定状态变化
const unsubscribeCount = stateManager.subscribe('count', (newCount, prevCount) => {
  console.log(`计数从 ${prevCount} 变为 ${newCount}`);
});

// 订阅全局状态变化
const unsubscribeGlobal = stateManager.subscribeGlobal((newState, prevState) => {
  console.log('状态变化:', { newState, prevState });
});

// 更新状态
stateManager.setState({ count: 1 });
stateManager.setState({ user: { name: '李四', age: 25 } });
stateManager.setState({ count: 2, theme: 'dark' });

// 4. 使用Map实现路由管理
console.log('\n===== 4. 使用Map实现路由管理 =====');

class Router {
  constructor() {
    this.routes = new Map(); // 路径 -> 处理函数
    this.middlewares = []; // 中间件数组
    this.paramsPattern = /:([^\/]+)/g; // 参数匹配模式
  }
  
  // 添加路由
  addRoute(path, handler) {
    this.routes.set(path, handler);
    return this;
  }
  
  // 添加中间件
  use(middleware) {
    this.middlewares.push(middleware);
    return this;
  }
  
  // 匹配路由
  matchRoute(requestPath) {
    // 精确匹配
    if (this.routes.has(requestPath)) {
      return {
        handler: this.routes.get(requestPath),
        params: {}
      };
    }
    
    // 参数匹配
    for (const [route, handler] of this.routes) {
      const paramNames = [];
      const pattern = route.replace(this.paramsPattern, (match, paramName) => {
        paramNames.push(paramName);
        return '([^\/]+)';
      });
      
      const regex = new RegExp(`^${pattern}$`);
      const match = requestPath.match(regex);
      
      if (match) {
        const params = {};
        paramNames.forEach((name, index) => {
          params[name] = match[index + 1];
        });
        
        return { handler, params };
      }
    }
    
    return null;
  }
  
  // 处理请求
  handle(requestPath, context = {}) {
    const match = this.matchRoute(requestPath);
    
    if (!match) {
      return Promise.resolve({ status: 404, message: 'Not Found' });
    }
    
    const { handler, params } = match;
    const req = { path: requestPath, params, ...context };
    const res = {
      status: 200,
      data: null,
      send(data) {
        this.data = data;
      }
    };
    
    // 执行中间件和处理函数
    let index = 0;
    
    const next = () => {
      if (index < this.middlewares.length) {
        const middleware = this.middlewares[index++];
        return middleware(req, res, next);
      } else if (handler) {
        return Promise.resolve(handler(req, res));
      }
    };
    
    return next().then(() => res);
  }
  
  // 获取所有路由
  getRoutes() {
    return Array.from(this.routes.keys());
  }
  
  // 移除路由
  removeRoute(path) {
    return this.routes.delete(path);
  }
  
  // 清空路由
  clearRoutes() {
    this.routes.clear();
    return this;
  }
}

// 测试路由管理
const router = new Router();

// 添加中间件
router.use((req, res, next) => {
  console.log(`请求路径: ${req.path}`);
  next();
});

router.use((req, res, next) => {
  req.timestamp = new Date();
  next();
});

// 添加路由
router.addRoute('/', (req, res) => {
  res.send('首页');
});

router.addRoute('/about', (req, res) => {
  res.send('关于我们');
});

router.addRoute('/users/:id', (req, res) => {
  res.send(`用户ID: ${req.params.id}`);
});

router.addRoute('/posts/:category/:id', (req, res) => {
  res.send(`分类: ${req.params.category}, 文章ID: ${req.params.id}`);
});

// 处理请求
router.handle('/').then(response => console.log('响应:', response));
router.handle('/about').then(response => console.log('响应:', response));
router.handle('/users/123').then(response => console.log('响应:', response));
router.handle('/posts/tech/456').then(response => console.log('响应:', response));
router.handle('/not-found').then(response => console.log('响应:', response));

// 5. 使用Map实现简单的缓存装饰器
console.log('\n===== 5. 使用Map实现简单的缓存装饰器 =====');

// 缓存装饰器函数
function memoize(fn, keyGenerator = (...args) => JSON.stringify(args)) {
  const cache = new Map();
  
  return function(...args) {
    const key = keyGenerator(...args);
    
    if (cache.has(key)) {
      console.log(`从缓存获取结果: ${key}`);
      return cache.get(key);
    }
    
    console.log(`计算结果: ${key}`);
    const result = fn.apply(this, args);
    cache.set(key, result);
    
    return result;
  };
}

// 测试缓存装饰器
const fibonacci = memoize(n => {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
});

console.log('fibonacci(10):', fibonacci(10));
console.log('fibonacci(10):', fibonacci(10)); // 从缓存获取

const add = memoize((a, b) => {
  console.log(`执行加法: ${a} + ${b}`);
  return a + b;
});

console.log('add(1, 2):', add(1, 2));
console.log('add(1, 2):', add(1, 2)); // 从缓存获取
console.log('add(2, 3):', add(2, 3));

// 6. 使用Map实现简单的依赖关系管理
console.log('\n===== 6. 使用Map实现简单的依赖关系管理 =====');

class DependencyGraph {
  constructor() {
    this.dependencies = new Map(); // 节点 -> 依赖节点集合
    this.dependents = new Map(); // 节点 -> 依赖它的节点集合
  }
  
  // 添加依赖关系
  addDependency(node, dependency) {
    // 如果节点不存在，初始化
    if (!this.dependencies.has(node)) {
      this.dependencies.set(node, new Set());
    }
    
    if (!this.dependents.has(dependency)) {
      this.dependents.set(dependency, new Set());
    }
    
    // 添加依赖关系
    this.dependencies.get(node).add(dependency);
    this.dependents.get(dependency).add(node);
    
    return this;
  }
  
  // 移除依赖关系
  removeDependency(node, dependency) {
    if (this.dependencies.has(node)) {
      this.dependencies.get(node).delete(dependency);
    }
    
    if (this.dependents.has(dependency)) {
      this.dependents.get(dependency).delete(node);
    }
    
    return this;
  }
  
  // 获取节点的依赖
  getDependencies(node) {
    if (!this.dependencies.has(node)) {
      return [];
    }
    
    return Array.from(this.dependencies.get(node));
  }
  
  // 获取依赖节点的节点
  getDependents(node) {
    if (!this.dependents.has(node)) {
      return [];
    }
    
    return Array.from(this.dependents.get(node));
  }
  
  // 检查是否存在循环依赖
  hasCircularDependency() {
    const visited = new Set();
    const recursionStack = new Set();
    
    const hasCycle = (node) => {
      if (recursionStack.has(node)) {
        return true;
      }
      
      if (visited.has(node)) {
        return false;
      }
      
      visited.add(node);
      recursionStack.add(node);
      
      const dependencies = this.getDependencies(node);
      for (const dependency of dependencies) {
        if (hasCycle(dependency)) {
          return true;
        }
      }
      
      recursionStack.delete(node);
      return false;
    };
    
    for (const node of this.dependencies.keys()) {
      if (hasCycle(node)) {
        return true;
      }
    }
    
    return false;
  }
  
  // 拓扑排序
  topologicalSort() {
    if (this.hasCircularDependency()) {
      throw new Error('Circular dependency detected');
    }
    
    const visited = new Set();
    const result = [];
    
    const visit = (node) => {
      if (visited.has(node)) {
        return;
      }
      
      visited.add(node);
      
      const dependencies = this.getDependencies(node);
      for (const dependency of dependencies) {
        visit(dependency);
      }
      
      result.push(node);
    };
    
    for (const node of this.dependencies.keys()) {
      visit(node);
    }
    
    return result;
  }
  
  // 获取所有节点
  getNodes() {
    const nodes = new Set();
    
    for (const node of this.dependencies.keys()) {
      nodes.add(node);
    }
    
    for (const node of this.dependents.keys()) {
      nodes.add(node);
    }
    
    return Array.from(nodes);
  }
  
  // 清空图
  clear() {
    this.dependencies.clear();
    this.dependents.clear();
    return this;
  }
}

// 测试依赖关系管理
const dependencyGraph = new DependencyGraph();

dependencyGraph
  .addDependency('A', 'B')
  .addDependency('B', 'C')
  .addDependency('C', 'D')
  .addDependency('A', 'E');

console.log('A的依赖:', dependencyGraph.getDependencies('A')); // ['B', 'E']
console.log('B的依赖:', dependencyGraph.getDependencies('B')); // ['C']
console.log('C的依赖:', dependencyGraph.getDependencies('C')); // ['D']
console.log('D的依赖:', dependencyGraph.getDependencies('D')); // []

console.log('D的被依赖:', dependencyGraph.getDependents('D')); // ['C']
console.log('C的被依赖:', dependencyGraph.getDependents('C')); // ['B']
console.log('B的被依赖:', dependencyGraph.getDependents('B')); // ['A']
console.log('E的被依赖:', dependencyGraph.getDependents('E')); // ['A']

console.log('是否有循环依赖:', dependencyGraph.hasCircularDependency()); // false

console.log('拓扑排序:', dependencyGraph.topologicalSort()); // ['D', 'C', 'B', 'E', 'A']

// 添加循环依赖
dependencyGraph.addDependency('D', 'A');
console.log('添加循环依赖后是否有循环依赖:', dependencyGraph.hasCircularDependency()); // true

// 7. 使用Map实现LRU函数缓存
console.log('\n===== 7. 使用Map实现LRU函数缓存 =====');

function createLRUCacheFunction(fn, maxSize = 100) {
  const cache = new Map();
  
  return function(...args) {
    const key = JSON.stringify(args);
    
    if (cache.has(key)) {
      // 移动到最后（最近使用）
      const value = cache.get(key);
      cache.delete(key);
      cache.set(key, value);
      
      console.log(`从LRU缓存获取: ${key}`);
      return value;
    }
    
    // 计算结果
    console.log(`计算结果: ${key}`);
    const result = fn.apply(this, args);
    
    // 如果缓存已满，删除最久未使用的项
    if (cache.size >= maxSize) {
      const firstKey = cache.keys().next().value;
      cache.delete(firstKey);
    }
    
    // 添加到缓存
    cache.set(key, result);
    
    return result;
  };
}

// 测试LRU函数缓存
const expensiveOperation = createLRUCacheFunction(n => {
  console.log(`执行耗时操作: ${n}`);
  return n * n;
}, 3);

console.log(expensiveOperation(1)); // 计算
console.log(expensiveOperation(2)); // 计算
console.log(expensiveOperation(3)); // 计算
console.log(expensiveOperation(1)); // 从缓存获取
console.log(expensiveOperation(4)); // 计算，缓存已满，删除最久未使用的2
console.log(expensiveOperation(2)); // 计算，2已被删除
console.log(expensiveOperation(3)); // 从缓存获取
console.log(expensiveOperation(4)); // 从缓存获取
console.log(expensiveOperation(1)); // 从缓存获取

console.log('\n===== Map 高级用法总结 =====');
console.log('1. Map可以用于实现各种数据结构和算法');
console.log('2. Map的键可以是任意类型，这提供了更大的灵活性');
console.log('3. Map保持了插入顺序，这对于某些应用场景非常重要');
console.log('4. Map提供了丰富的方法，如set、get、has、delete等');
console.log('5. Map的大小可以轻松获取，性能优于Object');
console.log('6. Map可以与数组、对象等数据结构轻松转换');
console.log('7. WeakMap提供了弱引用特性，适合存储私有数据');
console.log('8. Map在现代JavaScript开发中有广泛的应用场景');

console.log('\n===== 第10章结束 =====');