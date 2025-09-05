const readline = require('readline');

// 创建控制台交互接口
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// 内存存储学生信息数组
let students = [];

// 封装提问函数为Promise
function askQuestion(question) {
  return new Promise(resolve => rl.question(question, resolve));
}

// 添加学生
async function addStudent() {
  console.log('\n----- 添加新学生 -----');
  try {
    const name = await askQuestion('请输入学生姓名：');
    const id = await askQuestion('请输入学号：');

    // 验证学号唯一性
    if (students.some(s => s.id === id)) {
      console.log('❌ 错误：该学号已存在！');
      return mainMenu();
    }

    const age = parseInt(await askQuestion('请输入年龄：'));
    if (isNaN(age) || age <= 0) {
      console.log('❌ 错误：年龄必须是有效的正整数！');
      return mainMenu();
    }

    const major = await askQuestion('请输入专业：');

    students.push({ id, name, age, major });
    console.log('✅ 学生信息添加成功！');
  } catch (error) {
    console.log('❌ 添加失败：', error.message);
  }
  mainMenu();
}

// 根据学号查询学生
async function queryStudent() {
  console.log('\n----- 查询学生 -----');
  const id = await askQuestion('请输入要查询的学号：');
  const student = students.find(s => s.id === id);

  if (student) {
    console.log('\n----- 学生信息 -----');
    console.log(`学号：${student.id}`);
    console.log(`姓名：${student.name}`);
    console.log(`年龄：${student.age}`);
    console.log(`专业：${student.major}`);
  } else {
    console.log('❌ 未找到该学号对应的学生！');
  }
  mainMenu();
}

// 修改学生信息
async function updateStudent() {
  console.log('\n----- 修改学生信息 -----');
  const id = await askQuestion('请输入要修改的学生学号：');
  const student = students.find(s => s.id === id);

  if (!student) {
    console.log('❌ 未找到该学号对应的学生！');
    return mainMenu();
  }

  console.log(`\n当前信息：姓名=${student.name}，年龄=${student.age}，专业=${student.major}`);
  const newAge = await askQuestion('请输入新年龄（不修改按回车）：');
  const newMajor = await askQuestion('请输入新专业（不修改按回车）：');

  if (newAge) {
    const age = parseInt(newAge);
    if (!isNaN(age) && age > 0) {
      student.age = age;
    } else {
      console.log('⚠️ 年龄输入无效，未修改');
    }
  }

  if (newMajor) {
    student.major = newMajor;
  }

  console.log('✅ 学生信息修改成功！');
  mainMenu();
}

// 删除学生
async function deleteStudent() {
  console.log('\n----- 删除学生 -----');
  const id = await askQuestion('请输入要删除的学生学号：');
  const index = students.findIndex(s => s.id === id);

  if (index === -1) {
    console.log('❌ 未找到该学号对应的学生！');
    return mainMenu();
  }

  const confirm = await askQuestion('确定要删除吗？(y/n)：');
  if (confirm.toLowerCase() === 'y') {
    students.splice(index, 1);
    console.log('✅ 学生信息已删除！');
  } else {
    console.log('⚠️ 删除操作已取消');
  }
  mainMenu();
}

// 主菜单
function mainMenu() {
  console.log('\n=====================');
  console.log('    学生信息管理系统    ');
  console.log('=====================');
  console.log('1. 添加学生信息');
  console.log('2. 查询学生信息');
  console.log('3. 修改学生信息');
  console.log('4. 删除学生信息');
  console.log('5. 退出系统');
  console.log('=====================');

  rl.question('请选择操作(1-5)：', (choice) => {
    switch (choice) {
      case '1': addStudent(); break;
      case '2': queryStudent(); break;
      case '3': updateStudent(); break;
      case '4': deleteStudent(); break;
      case '5': 
        console.log('感谢使用，再见！');
        rl.close();
        break;
      default:
        console.log('⚠️ 无效输入，请输入1-5之间的数字');
        mainMenu();
    }
  });
}

// 启动程序
console.log('欢迎使用学生信息管理系统！');
mainMenu();