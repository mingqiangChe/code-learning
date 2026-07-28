// 第9章：Map高级实用案例

console.log('===== 第9章：Map高级实用案例 =====');

// 1. 使用Map实现LRU缓存
console.log('\n===== 1. 使用Map实现LRU缓存 =====');

class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.cache = new Map();
  }
  
  get(key) {
    if (!this.cache.has(key)) {
      return -1;
    }
    
    // 获取值并重新插入，使其成为最近使用的
    const value = this.cache.get(key);
    this.cache.delete(key);
    this.cache.set(key, value);
    
    return value;
  }
  
  put(key, value) {
    // 如果键已存在，删除旧的
    if (this.cache.has(key)) {
      this.cache.delete(key);
    }
    
    // 如果缓存已满，删除最久未使用的项
    if (this.cache.size >= this.capacity) {
      const firstKey = this.cache.keys().next().value;
      this.cache.delete(firstKey);
    }
    
    // 添加新项
    this.cache.set(key, value);
  }
  
  size() {
    return this.cache.size;
  }
  
  clear() {
    this.cache.clear();
  }
  
  // 获取缓存中的所有键
  keys() {
    return Array.from(this.cache.keys());
  }
  
  // 获取缓存中的所有值
  values() {
    return Array.from(this.cache.values());
  }
}

// 测试LRU缓存
const lruCache = new LRUCache(3);
lruCache.put('a', 1);
lruCache.put('b', 2);
lruCache.put('c', 3);

console.log('缓存大小:', lruCache.size()); // 3
console.log('获取a:', lruCache.get('a')); // 1
console.log('缓存键:', lruCache.keys()); // ['b', 'c', 'a'] - a成为最近使用的

lruCache.put('d', 4); // 缓存已满，删除最久未使用的b
console.log('获取b:', lruCache.get('b')); // -1，已被删除
console.log('缓存大小:', lruCache.size()); // 3
console.log('缓存键:', lruCache.keys()); // ['c', 'a', 'd']

// 2. 使用Map实现双向映射
console.log('\n===== 2. 使用Map实现双向映射 =====');

class BiDirectionalMap {
  constructor() {
    this.forward = new Map(); // key -> value
    this.backward = new Map(); // value -> key
  }
  
  set(key, value) {
    // 如果键已存在，删除旧的映射
    if (this.forward.has(key)) {
      const oldValue = this.forward.get(key);
      this.backward.delete(oldValue);
    }
    
    // 如果值已存在，删除旧的映射
    if (this.backward.has(value)) {
      const oldKey = this.backward.get(value);
      this.forward.delete(oldKey);
    }
    
    // 设置新的双向映射
    this.forward.set(key, value);
    this.backward.set(value, key);
  }
  
  getByKey(key) {
    return this.forward.get(key);
  }
  
  getByValue(value) {
    return this.backward.get(value);
  }
  
  hasKey(key) {
    return this.forward.has(key);
  }
  
  hasValue(value) {
    return this.backward.has(value);
  }
  
  deleteByKey(key) {
    if (!this.forward.has(key)) {
      return false;
    }
    
    const value = this.forward.get(key);
    this.forward.delete(key);
    this.backward.delete(value);
    
    return true;
  }
  
  deleteByValue(value) {
    if (!this.backward.has(value)) {
      return false;
    }
    
    const key = this.backward.get(value);
    this.forward.delete(key);
    this.backward.delete(value);
    
    return true;
  }
  
  clear() {
    this.forward.clear();
    this.backward.clear();
  }
  
  size() {
    return this.forward.size;
  }
  
  keys() {
    return Array.from(this.forward.keys());
  }
  
  values() {
    return Array.from(this.forward.values());
  }
  
  entries() {
    return Array.from(this.forward.entries());
  }
}

// 测试双向映射
const biMap = new BiDirectionalMap();
biMap.set('name', '张三');
biMap.set('age', 30);

console.log('通过键获取值:', biMap.getByKey('name')); // 张三
console.log('通过值获取键:', biMap.getByValue('张三')); // name
console.log('检查键是否存在:', biMap.hasKey('age')); // true
console.log('检查值是否存在:', biMap.hasValue(30)); // true

biMap.set('name', '李四'); // 更新name的值
console.log('更新后通过键获取值:', biMap.getByKey('name')); // 李四
console.log('通过旧值获取键:', biMap.getByValue('张三')); // undefined
console.log('通过新值获取键:', biMap.getByValue('李四')); // name

// 3. 使用Map实现有限状态机
console.log('\n===== 3. 使用Map实现有限状态机 =====');

class StateMachine {
  constructor(initialState, transitions) {
    this.currentState = initialState;
    this.transitions = new Map();
    
    // 设置状态转换
    transitions.forEach(([from, event, to]) => {
      if (!this.transitions.has(from)) {
        this.transitions.set(from, new Map());
      }
      this.transitions.get(from).set(event, to);
    });
  }
  
  getCurrentState() {
    return this.currentState;
  }
  
  can(event) {
    return this.transitions.has(this.currentState) && 
           this.transitions.get(this.currentState).has(event);
  }
  
  trigger(event) {
    if (!this.can(event)) {
      throw new Error(`Cannot trigger event '${event}' in state '${this.currentState}'`);
    }
    
    const previousState = this.currentState;
    this.currentState = this.transitions.get(this.currentState).get(event);
    
    return {
      from: previousState,
      event,
      to: this.currentState
    };
  }
  
  getPossibleEvents() {
    if (!this.transitions.has(this.currentState)) {
      return [];
    }
    
    return Array.from(this.transitions.get(this.currentState).keys());
  }
  
  reset(state) {
    this.currentState = state;
  }
}

// 定义交通灯状态机
const trafficLightTransitions = [
  ['red', 'timer', 'green'],
  ['green', 'timer', 'yellow'],
  ['yellow', 'timer', 'red'],
  ['red', 'manual', 'green'],
  ['green', 'manual', 'yellow'],
  ['yellow', 'manual', 'red']
];

const trafficLight = new StateMachine('red', trafficLightTransitions);

console.log('初始状态:', trafficLight.getCurrentState()); // red
console.log('可能的事件:', trafficLight.getPossibleEvents()); // ['timer', 'manual']

const transition1 = trafficLight.trigger('timer');
console.log('转换1:', transition1); // { from: 'red', event: 'timer', to: 'green' }
console.log('当前状态:', trafficLight.getCurrentState()); // green
console.log('可能的事件:', trafficLight.getPossibleEvents()); // ['timer', 'manual']

const transition2 = trafficLight.trigger('timer');
console.log('转换2:', transition2); // { from: 'green', event: 'timer', to: 'yellow' }
console.log('当前状态:', trafficLight.getCurrentState()); // yellow

// 4. 使用Map实现优先级队列
console.log('\n===== 4. 使用Map实现优先级队列 =====');

class PriorityQueue {
  constructor() {
    this.items = new Map(); // 优先级 -> 队列
    this.priorities = []; // 排序后的优先级列表
  }
  
  enqueue(item, priority) {
    // 如果该优先级不存在，创建新队列并更新优先级列表
    if (!this.items.has(priority)) {
      this.items.set(priority, []);
      this.insertPriority(priority);
    }
    
    // 添加项目到对应优先级的队列
    this.items.get(priority).push(item);
  }
  
  dequeue() {
    if (this.isEmpty()) {
      return undefined;
    }
    
    // 获取最高优先级（最小值）
    const highestPriority = this.priorities[0];
    const queue = this.items.get(highestPriority);
    
    // 从队列中取出第一个项目
    const item = queue.shift();
    
    // 如果该优先级的队列为空，移除该优先级
    if (queue.length === 0) {
      this.items.delete(highestPriority);
      this.priorities.shift();
    }
    
    return item;
  }
  
  peek() {
    if (this.isEmpty()) {
      return undefined;
    }
    
    const highestPriority = this.priorities[0];
    const queue = this.items.get(highestPriority);
    return queue[0];
  }
  
  size() {
    let count = 0;
    for (const queue of this.items.values()) {
      count += queue.length;
    }
    return count;
  }
  
  isEmpty() {
    return this.priorities.length === 0;
  }
  
  // 插入优先级到已排序的列表中
  insertPriority(priority) {
    let inserted = false;
    for (let i = 0; i < this.priorities.length; i++) {
      if (priority < this.priorities[i]) {
        this.priorities.splice(i, 0, priority);
        inserted = true;
        break;
      }
    }
    
    if (!inserted) {
      this.priorities.push(priority);
    }
  }
  
  // 获取所有优先级
  getPriorities() {
    return [...this.priorities];
  }
  
  // 获取指定优先级的所有项目
  getItemsByPriority(priority) {
    return this.items.has(priority) ? [...this.items.get(priority)] : [];
  }
}

// 测试优先级队列
const priorityQueue = new PriorityQueue();
priorityQueue.enqueue('任务1', 3); // 低优先级
priorityQueue.enqueue('任务2', 1); // 高优先级
priorityQueue.enqueue('任务3', 2); // 中优先级
priorityQueue.enqueue('任务4', 1); // 高优先级

console.log('队列大小:', priorityQueue.size()); // 4
console.log('查看队首:', priorityQueue.peek()); // 任务2

console.log('出队:', priorityQueue.dequeue()); // 任务2
console.log('出队:', priorityQueue.dequeue()); // 任务4
console.log('出队:', priorityQueue.dequeue()); // 任务3
console.log('出队:', priorityQueue.dequeue()); // 任务1
console.log('出队:', priorityQueue.dequeue()); // undefined

// 5. 使用Map实现图数据结构
console.log('\n===== 5. 使用Map实现图数据结构 =====');

class Graph {
  constructor(directed = false) {
    this.directed = directed;
    this.adjacencyList = new Map(); // 顶点 -> 邻接顶点集合
  }
  
  addVertex(vertex) {
    if (!this.adjacencyList.has(vertex)) {
      this.adjacencyList.set(vertex, new Set());
    }
  }
  
  addEdge(vertex1, vertex2) {
    // 确保顶点存在
    this.addVertex(vertex1);
    this.addVertex(vertex2);
    
    // 添加边
    this.adjacencyList.get(vertex1).add(vertex2);
    
    // 如果是无向图，添加反向边
    if (!this.directed) {
      this.adjacencyList.get(vertex2).add(vertex1);
    }
  }
  
  removeVertex(vertex) {
    if (!this.adjacencyList.has(vertex)) {
      return false;
    }
    
    // 从所有邻接顶点的邻接表中移除该顶点
    for (const [v, neighbors] of this.adjacencyList) {
      if (neighbors.has(vertex)) {
        neighbors.delete(vertex);
      }
    }
    
    // 移除该顶点及其邻接表
    this.adjacencyList.delete(vertex);
    
    return true;
  }
  
  removeEdge(vertex1, vertex2) {
    if (!this.adjacencyList.has(vertex1) || !this.adjacencyList.has(vertex2)) {
      return false;
    }
    
    // 移除边
    this.adjacencyList.get(vertex1).delete(vertex2);
    
    // 如果是无向图，移除反向边
    if (!this.directed) {
      this.adjacencyList.get(vertex2).delete(vertex1);
    }
    
    return true;
  }
  
  hasVertex(vertex) {
    return this.adjacencyList.has(vertex);
  }
  
  hasEdge(vertex1, vertex2) {
    return this.adjacencyList.has(vertex1) && 
           this.adjacencyList.get(vertex1).has(vertex2);
  }
  
  getNeighbors(vertex) {
    return this.adjacencyList.has(vertex) ? 
           Array.from(this.adjacencyList.get(vertex)) : [];
  }
  
  getVertices() {
    return Array.from(this.adjacencyList.keys());
  }
  
  size() {
    return this.adjacencyList.size;
  }
  
  // 广度优先搜索
  bfs(startVertex, callback) {
    if (!this.adjacencyList.has(startVertex)) {
      return;
    }
    
    const visited = new Set();
    const queue = [startVertex];
    visited.add(startVertex);
    
    while (queue.length > 0) {
      const vertex = queue.shift();
      
      if (callback) {
        callback(vertex);
      }
      
      const neighbors = this.getNeighbors(vertex);
      for (const neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }
  }
  
  // 深度优先搜索
  dfs(startVertex, callback) {
    if (!this.adjacencyList.has(startVertex)) {
      return;
    }
    
    const visited = new Set();
    
    const dfsHelper = (vertex) => {
      visited.add(vertex);
      
      if (callback) {
        callback(vertex);
      }
      
      const neighbors = this.getNeighbors(vertex);
      for (const neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          dfsHelper(neighbor);
        }
      }
    };
    
    dfsHelper(startVertex);
  }
}

// 测试图
const graph = new Graph();
graph.addEdge('A', 'B');
graph.addEdge('A', 'C');
graph.addEdge('B', 'D');
graph.addEdge('C', 'D');
graph.addEdge('D', 'E');

console.log('顶点:', graph.getVertices()); // ['A', 'B', 'C', 'D', 'E']
console.log('A的邻居:', graph.getNeighbors('A')); // ['B', 'C']
console.log('图的大小:', graph.size()); // 5
console.log('是否有边A-B:', graph.hasEdge('A', 'B')); // true

console.log('\nBFS遍历:');
graph.bfs('A', (vertex) => console.log(vertex));

console.log('\nDFS遍历:');
graph.dfs('A', (vertex) => console.log(vertex));

// 6. 使用Map实现多键索引
console.log('\n===== 6. 使用Map实现多键索引 =====');

class MultiKeyIndex {
  constructor() {
    this.data = new Map(); // 主键 -> 数据对象
    this.indexes = new Map(); // 索引名 -> 索引Map
  }
  
  // 创建索引
  createIndex(indexName, keyExtractor) {
    this.indexes.set(indexName, {
      map: new Map(), // 索引值 -> 主键集合
      keyExtractor
    });
    
    // 为现有数据创建索引
    for (const [primaryKey, data] of this.data) {
      const indexValue = keyExtractor(data);
      const index = this.indexes.get(indexName);
      
      if (!index.map.has(indexValue)) {
        index.map.set(indexValue, new Set());
      }
      
      index.map.get(indexValue).add(primaryKey);
    }
  }
  
  // 添加数据
  add(primaryKey, data) {
    // 添加到主数据存储
    this.data.set(primaryKey, data);
    
    // 更新所有索引
    for (const [indexName, index] of this.indexes) {
      const indexValue = index.keyExtractor(data);
      
      if (!index.map.has(indexValue)) {
        index.map.set(indexValue, new Set());
      }
      
      index.map.get(indexValue).add(primaryKey);
    }
  }
  
  // 更新数据
  update(primaryKey, newData) {
    if (!this.data.has(primaryKey)) {
      return false;
    }
    
    const oldData = this.data.get(primaryKey);
    
    // 从所有索引中移除旧数据
    for (const [indexName, index] of this.indexes) {
      const oldIndexValue = index.keyExtractor(oldData);
      if (index.map.has(oldIndexValue)) {
        index.map.get(oldIndexValue).delete(primaryKey);
        
        // 如果索引值对应的主键集合为空，删除该索引值
        if (index.map.get(oldIndexValue).size === 0) {
          index.map.delete(oldIndexValue);
        }
      }
    }
    
    // 更新主数据
    this.data.set(primaryKey, newData);
    
    // 为新数据更新所有索引
    for (const [indexName, index] of this.indexes) {
      const newIndexValue = index.keyExtractor(newData);
      
      if (!index.map.has(newIndexValue)) {
        index.map.set(newIndexValue, new Set());
      }
      
      index.map.get(newIndexValue).add(primaryKey);
    }
    
    return true;
  }
  
  // 删除数据
  remove(primaryKey) {
    if (!this.data.has(primaryKey)) {
      return false;
    }
    
    const data = this.data.get(primaryKey);
    
    // 从所有索引中移除
    for (const [indexName, index] of this.indexes) {
      const indexValue = index.keyExtractor(data);
      if (index.map.has(indexValue)) {
        index.map.get(indexValue).delete(primaryKey);
        
        // 如果索引值对应的主键集合为空，删除该索引值
        if (index.map.get(indexValue).size === 0) {
          index.map.delete(indexValue);
        }
      }
    }
    
    // 从主数据存储中移除
    this.data.delete(primaryKey);
    
    return true;
  }
  
  // 通过主键获取数据
  get(primaryKey) {
    return this.data.get(primaryKey);
  }
  
  // 通过索引查询
  queryByIndex(indexName, indexValue) {
    if (!this.indexes.has(indexName) || !this.indexes.get(indexName).map.has(indexValue)) {
      return [];
    }
    
    const primaryKeys = Array.from(this.indexes.get(indexName).map.get(indexValue));
    return primaryKeys.map(key => ({ key, data: this.data.get(key) }));
  }
  
  // 获取所有数据
  getAll() {
    return Array.from(this.data.entries()).map(([key, data]) => ({ key, data }));
  }
  
  // 获取数据大小
  size() {
    return this.data.size;
  }
}

// 测试多键索引
const index = new MultiKeyIndex();

// 添加数据
index.add(1, { name: '张三', age: 30, city: '北京' });
index.add(2, { name: '李四', age: 25, city: '上海' });
index.add(3, { name: '王五', age: 30, city: '广州' });
index.add(4, { name: '赵六', age: 25, city: '北京' });

// 创建索引
index.createIndex('age', data => data.age);
index.createIndex('city', data => data.city);

// 查询
console.log('年龄为30的人:', index.queryByIndex('age', 30));
console.log('城市为北京的人:', index.queryByIndex('city', '北京'));

// 更新数据
index.update(2, { name: '李四', age: 28, city: '深圳' });
console.log('更新后年龄为25的人:', index.queryByIndex('age', 25));
console.log('更新后城市为深圳的人:', index.queryByIndex('city', '深圳'));

console.log('\n===== 第9章结束 =====');