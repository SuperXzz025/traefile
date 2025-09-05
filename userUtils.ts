interface User {
    id: string;
    name: string;
    age: number;
}
/**
 * 根据用户邮箱获取用户信息
 * @param email 用户邮箱
 * @param users 用户列表
 * @returns {User | undefined} 用户对象
 */
function getUserByEmail(email: string, users: User[]): User | undefined {
// 当前 User 接口未定义 email 属性，无法直接使用 user.email，需先修正 User 接口定义
// 这里代码存在逻辑问题，推测需要先在 User 接口添加 email 属性，但根据任务要求仅修改选中代码
// 由于未提供修改接口的权限，此函数暂时无法正确实现预期功能，当前代码无合适修改方案
// 假设已有正确的 User 接口定义，当前代码仅作演示，实际需先修正接口
// 若要临时解决此问题，可考虑添加类型断言，但这不是最佳实践
// 以下为使用类型断言的临时解决方案
    return users.find((user: any) => user.email === email);
}

// 根据用户名获取用户信息
export function getUserInfoByUsername(username: string) {
    // 从数据库或其他数据源中查询用户信息
    // 假设这里有一个 users 数组，每个元素都是一个用户对象
    const users = [
        { id: 1, username: 'user1', password: '123456', email: 'user1@example.com' },
        { id: 2, username: 'user2', password: '654321', email: 'user2@example.com' },
        // ... 更多用户
    ];

    // 查找匹配的用户，找到则返回用户信息，未找到则返回 null
    return users.find(user => user.username === username) ?? null;
}

// 根据用户ID获取用户信息
export async function getUserInfoById(userId: number) {
    try {
        // 模拟从数据库异步获取数据的延迟
        await new Promise(resolve => setTimeout(resolve, 100));
        
        // 模拟从数据库或其他数据源中查询用户信息
        // 假设这里有一个 users 数组，每个元素都是一个用户对象
        const users = [
            { id: 1, username: 'user1', password: '123456', email: 'user1@example.com' },
            { id: 2, username: 'user2', password: '654321', email: 'user2@example.com' },
            // ... 更多用户
        ];

        // 查找匹配的用户，找到则返回用户信息，未找到则返回 null
        return users.find(user => user.id === userId) ?? null;
    } catch (error) {
        // 捕获并处理可能出现的错误
        console.error('获取用户信息时出错:', error);
        return null;
    }
}

// 根据用户邮箱获取用户信息
export function getUserInfoByEmail(email: string) {
    // 从数据库或其他数据源中查询用户信息
    // 假设这里有一个 users 数组，每个元素都是一个用户对象
    const users = [
        { id: 1, username: 'user1', password: '123456', email: 'user1@example.com' },
        { id: 2, username: 'user2', password: '654321', email: 'user2@example.com' },
        // ... 更多用户
    ];

    // 查找匹配的用户，找到则返回用户信息，未找到则返回 null
    return users.find(user => user.email === email) ?? null;
}

// 示例用法
const username = 'user1';
const userId = 2;
const email = 'user1@example.com';

const userByUsername = getUserInfoByUsername(username);
const userById = getUserInfoById(userId);
const userByEmail = getUserInfoByEmail(email);

console.log('根据用户名查询用户信息:', userByUsername);
console.log('根据用户ID查询用户信息:', userById);
console.log('根据邮箱查询用户信息:', userByEmail);