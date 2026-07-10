const { Client } = require('pg');

const client = new Client({
  host: '47.108.150.15',
  port: 5432,
  user: 'user_HEK7A4',
  password: 'password_rxxDdr',
  database: 'postgres'
});

async function testConnection() {
  try {
    await client.connect();
    console.log('✅ 数据库连接成功!');

    // 测试查询 - 获取版本信息
    const versionResult = await client.query('SELECT version();');
    console.log('\n数据库版本:');
    console.log(versionResult.rows[0].version);

    // 测试查询 - 列出所有数据库
    const dbListResult = await client.query(
      "SELECT datname FROM pg_database WHERE datistemplate = false;"
    );
    console.log('\n现有数据库列表:');
    dbListResult.rows.forEach(row => {
      console.log(`  - ${row.datname}`);
    });

    // 检查是否有blog数据库
    const blogDbExists = dbListResult.rows.some(row => row.datname === 'blog');
    if (!blogDbExists) {
      console.log('\n⚠️  blog数据库不存在，需要创建');
      console.log('建议运行: CREATE DATABASE blog;');
    } else {
      console.log('\n✅ blog数据库已存在');
    }

    await client.end();
    console.log('\n连接测试完成!');
  } catch (error) {
    console.error('❌ 数据库连接失败:', error.message);
    console.error('\n错误详情:', error);
    process.exit(1);
  }
}

testConnection();