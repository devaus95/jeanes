---
title: 移动语义
description: 深入理解 Rust 的移动语义，以及赋值、函数调用时所有权的转移。
column: rust-notes
parent: 01-ownership
pubDate: 2024-03-11
tags: [Rust, 所有权, 移动语义]
order: 1
---

## 移动与赋值的本质

在大多数编程语言中，赋值操作通常意味着复制。但在 Rust 中，赋值操作默认是移动。这背后的原因是 Rust 想要在不使用垃圾回收的情况下保证内存安全。

### 栈与堆上的数据

理解移动语义首先要理解栈和堆的区别。栈上的数据是固定大小的，可以直接复制比特位；堆上的数据大小在编译时未知，需要通过指针间接访问。当复制一个指向堆数据的指针时，如果两个变量都尝试释放同一块内存，就会导致双重释放错误。

```rust
// 栈上的数据：实现了 Copy
let x = 42;
let y = x;  // 复制比特位
println!("x={}, y={}", x, y);  // 两者都可用

// 堆上的数据：默认移动
let s1 = String::from("hello");
let s2 = s1;  // 移动，s1 失效
```

## 函数调用中的所有权转移

函数调用是所有权转移最常见的场景之一。当参数传递给函数时，所有权也随之转移：

```rust
fn consume(s: String) {
    println!("消费了: {}", s);
    // s 在这里被释放
}

fn main() {
    let s = String::from("数据");
    consume(s);
    // println!("{}", s);  // 编译错误
}
```

### 返回值与所有权

函数返回值也可以转移所有权：

```rust
fn create() -> String {
    let s = String::from("新数据");
    s  // 所有权移出函数
}

fn main() {
    let s = create();
    println!("{}", s);  // 可以正常使用
}
```

### 元组返回多值

当需要从函数中返回多个值时，可以使用元组：

```rust
fn calculate(s: String) -> (String, usize) {
    let len = s.len();
    (s, len)
}
```

这种方式可以归还所有权，但写起来比较繁琐。这就是引用和借用存在的意义。
