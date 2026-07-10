---
title: match 表达式
description: 深入学习 Rust 的 match 表达式，掌握各种匹配模式和最佳实践。
column: rust-notes
parent: 02-pattern-matching
pubDate: 2024-03-21
tags: [Rust, match, 模式匹配]
order: 1
---

## match 的基本结构

`match` 是 Rust 中最强大的控制流结构。它由被匹配的值和一系列模式分支组成：

```rust
match value {
    pattern1 => expression1,
    pattern2 => expression2,
    // ...
}
```

每个分支的 `=>` 后面可以是表达式或代码块。如果使用代码块，最后一个表达式的值就是整个 `match` 的返回值。

### 返回值

`match` 是一个表达式，可以返回值：

```rust
let number = 13;
let description = match number {
    1 => "一",
    2 => "二",
    3..=12 => "三到十二",
    13..=19 => "青少年",
    _ => "其他",
};
```

所有分支的返回值类型必须相同。

## 解构与绑定

`match` 可以解构复杂的数据结构并绑定其中的值：

```rust
struct Point { x: i32, y: i32 }

let p = Point { x: 0, y: 7 };
match p {
    Point { x, y: 0 } => println!("在 x 轴上，x = {}", x),
    Point { x: 0, y } => println!("在 y 轴上，y = {}", y),
    Point { x, y } => println!("({}, {})", x, y),
}
```

### 解构嵌套结构

`match` 支持任意深度的嵌套解构：

```rust
enum Color {
    Rgb(u8, u8, u8),
    Hsv(u16, u8, u8),
}

enum Message {
    ChangeColor(Color),
    Echo(String),
    Move { x: i32, y: i32 },
    Quit,
}
```

### 使用 @ 绑定

`@` 运算符允许在测试模式的同时绑定值：

```rust
match msg {
    Message::ChangeColor(Color::Rgb(r @ 128..=255, g, b)) => {
        println!("高亮度红色分量: {}", r);
    }
    _ => {}
}
```

## 匹配字面量与范围

### 字面量匹配

```rust
let x = 1;
match x {
    1 => println!("一"),
    2 => println!("二"),
    _ => println!("其他"),
}
```

### 范围匹配

使用 `..=` 匹配一个闭区间：

```rust
let grade = 85;
let result = match grade {
    0..=59 => "不及格",
    60..=79 => "良好",
    80..=100 => "优秀",
    _ => "无效分数",
};
```

### 多模式匹配

使用 `|` 匹配多个模式：

```rust
let x = 1;
match x {
    1 | 2 | 3 => println!("一到三"),
    _ => println!("其他"),
}
```

## 实践建议

在使用 `match` 时，优先使用穷尽匹配以确保所有情况都被处理。对于简单的情况，考虑使用 `if let` 或 `matches!` 宏来简化代码。
