---
title: 引用与借用
description: 掌握 Rust 中引用和借用的规则，理解可变引用与不可变引用的关系。
column: rust-notes
parent: 01-ownership
pubDate: 2024-03-13
tags: [Rust, 引用, 借用]
order: 2
---

## 借用的概念

借用是 Rust 中避免所有权转移的关键机制。通过引用，我们可以在不获取所有权的情况下使用值。这就像现实中的借东西——你可以使用，但用完要还，而且不能随意处置。

### 不可变引用

不可变引用允许读取数据但不能修改：

```rust
fn print_value(s: &String) {
    println!("值为: {}", s);
    // s.push_str("!");  // 错误：不可变引用不能修改
}

let text = String::from("hello");
print_value(&text);
println!("{}", text);  // text 仍然可用
```

多个不可变引用可以同时存在，因为它们都不会修改数据：

```rust
let s = String::from("hello");
let r1 = &s;
let r2 = &s;
let r3 = &s;
println!("{}, {}, {}", r1, r2, r3);
```

### 可变引用

可变引用允许修改借用的数据，但规则更严格：

```rust
let mut s = String::from("hello");
let r = &mut s;
r.push_str(", world");
println!("{}", r);
```

可变引用的核心限制：在特定作用域中，对于某一块数据，只能有一个可变引用。这防止了数据竞争。

## 引用的作用域

引用的作用域从声明开始，一直持续到最后一次使用：

```rust
let mut s = String::from("hello");

let r1 = &s;      // 不可变引用开始
let r2 = &s;      // 另一个不可变引用
println!("{} {}", r1, r2);  // r1, r2 最后一次使用

let r3 = &mut s;  // 可变引用——此时不可变引用已结束
r3.push_str("!");
```

这个设计称为非词法作用域生命周期，它让 Rust 借用检查器更加智能。

## 借用规则总结

Rust 的借用规则可以概括为以下三条：

1. 在任意给定时间，要么只能有一个可变引用，要么只能有任意数量的不可变引用
2. 引用必须总是有效的（不能有悬垂引用）
3. 引用的生命周期不能超过被引用值的生命周期

这些规则在编译时由借用检查器强制执行，确保程序在运行时不会出现内存安全问题。
