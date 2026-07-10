---
title: 第二章：模式匹配与枚举
description: 掌握 Rust 强大的模式匹配和代数数据类型。
column: rust-notes
pubDate: 2024-03-20
tags: [Rust, 模式匹配]
order: 2
---

## 模式匹配概述

模式匹配是 Rust 最强大的控制流特性之一。与传统的 `switch` 语句不同，Rust 的模式匹配不仅能比较值，还能解构数据结构、绑定变量、添加守卫条件。

### match 的优势

`match` 表达式是穷尽的，编译器会强制你处理所有可能的情况。这是 Rust 安全性哲学在控制流层面的体现：

```rust
enum Coin {
    Penny,
    Nickel,
    Dime,
    Quarter,
}

fn value_in_cents(coin: Coin) -> u8 {
    match coin {
        Coin::Penny => 1,
        Coin::Nickel => 5,
        Coin::Dime => 10,
        Coin::Quarter => 25,
    }
}
```

如果遗漏了任何一个分支，编译器会报错。这消除了运行时因遗漏分支而导致的 bug。

## match 表达式详解

`match` 由模式和对应的代码分支组成。每个分支的模式可以非常灵活：

### 绑定值的模式

枚举成员可以携带数据，`match` 可以解构并绑定这些数据：

```rust
enum Message {
    Quit,
    Move { x: i32, y: i32 },
    Write(String),
    ChangeColor(i32, i32, i32),
}

fn process(msg: Message) {
    match msg {
        Message::Quit => println!("退出"),
        Message::Move { x, y } => println!("移动到 ({}, {})", x, y),
        Message::Write(text) => println!("写入: {}", text),
        Message::ChangeColor(r, g, b) => println!("颜色: ({}, {}, {})", r, g, b),
    }
}
```

### 匹配 Option

`Option<T>` 是 Rust 中使用最广泛的枚举，`match` 是处理它的标准方式：

```rust
fn plus_one(x: Option<i32>) -> Option<i32> {
    match x {
        None => None,
        Some(i) => Some(i + 1),
    }
}
```

### 通配符与占位符

`_` 匹配任意值但不绑定，`other` 匹配任意值并绑定到变量：

```rust
match dice_roll {
    3 => add_fancy_hat(),
    7 => remove_fancy_hat(),
    other => move_player(other),  // 绑定其他值
}

match dice_roll {
    3 => add_fancy_hat(),
    7 => remove_fancy_hat(),
    _ => reroll(),  // 忽略其他所有值
}
```

## 枚举与代数数据类型

Rust 的枚举是代数数据类型，每个成员可以有不同类型和数量的关联数据。这使得枚举非常灵活和强大。

### 枚举的定义

```rust
enum WebEvent {
    PageLoad,
    PageUnload,
    KeyPress(char),
    Paste(String),
    Click { x: i64, y: i64 },
}
```

### Result 枚举

`Result<T, E>` 是 Rust 错误处理的核心类型：

```rust
enum Result<T, E> {
    Ok(T),
    Err(E),
}

fn divide(a: f64, b: f64) -> Result<f64, String> {
    if b == 0.0 {
        Err(String::from("除数不能为零"))
    } else {
        Ok(a / b)
    }
}
```

使用 `match` 处理 `Result` 可以优雅地处理成功和失败两种情况。

### 枚举方法

枚举可以像结构体一样拥有 `impl` 块：

```rust
enum Shape {
    Circle(f64),
    Rectangle(f64, f64),
}

impl Shape {
    fn area(&self) -> f64 {
        match self {
            Shape::Circle(r) => std::f64::consts::PI * r * r,
            Shape::Rectangle(w, h) => w * h,
        }
    }
}
```

## 模式匹配的其他形式

### if let

当只关心一种匹配情况时，`if let` 更简洁：

```rust
let config_max = Some(3u8);
if let Some(max) = config_max {
    println!("最大值是: {}", max);
}
```

`if let` 也可以添加 `else` 分支：

```rust
if let Some(value) = optional_value {
    println!("有值: {}", value);
} else {
    println!("没有值");
}
```

### while let

当需要循环处理匹配的模式时：

```rust
let mut stack = vec![1, 2, 3];
while let Some(top) = stack.pop() {
    println!("弹出: {}", top);
}
```

### 匹配守卫

匹配守卫是 `match` 分支的额外条件：

```rust
let num = Some(4);
match num {
    Some(x) if x % 2 == 0 => println!("偶数: {}", x),
    Some(x) => println!("奇数: {}", x),
    None => println!("没有值"),
}
```

## 小结

模式匹配和代数数据类型是 Rust 类型系统的核心。它们让你能够用类型精确地表达程序的状态，并通过编译器的穷尽性检查确保不会遗漏任何情况。这种设计将许多运行时错误转化为编译时错误，大大提高了代码的可靠性。
