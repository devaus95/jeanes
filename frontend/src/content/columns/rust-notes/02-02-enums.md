---
title: 枚举与代数类型
description: 深入理解 Rust 枚举作为代数数据类型的能力，以及如何用它来建模领域问题。
column: rust-notes
parent: 02-pattern-matching
pubDate: 2024-03-22
tags: [Rust, 枚举, 代数类型]
order: 2
---

## 代数数据类型简介

代数数据类型是指通过"和类型"与"积类型"组合而成的类型系统。Rust 的枚举是"和类型"的体现，而结构体和元组是"积类型"的体现。

### 和类型与积类型

- **积类型**：结构体，同时包含多个字段
- **和类型**：枚举，只能是其中一个变体

这种组合让 Rust 能够精确地建模复杂的领域概念。

```rust
// 积类型：同时有 x 和 y
struct Point { x: f64, y: f64 }

// 和类型：要么是圆形，要么是矩形
enum Shape {
    Circle { center: Point, radius: f64 },
    Rectangle { top_left: Point, bottom_right: Point },
}
```

## 常见枚举模式

### Option：可空值的安全替代

```rust
fn find_index<T: PartialEq>(slice: &[T], target: &T) -> Option<usize> {
    for (i, item) in slice.iter().enumerate() {
        if item == target {
            return Some(i);
        }
    }
    None
}
```

`Option` 消除了空指针异常的可能性，因为编译器强制你在使用值之前处理 `None` 情况。

### Result：显式错误处理

```rust
fn parse_number(s: &str) -> Result<i32, std::num::ParseIntError> {
    s.parse()
}

let result = parse_number("42");
match result {
    Ok(n) => println!("数字: {}", n),
    Err(e) => println!("错误: {}", e),
}
```

### 自定义错误类型

使用枚举定义自定义错误类型是一种常见模式：

```rust
enum AppError {
    IoError(std::io::Error),
    ParseError(String),
    NotFound,
}

impl From<std::io::Error> for AppError {
    fn from(e: std::io::Error) -> Self {
        AppError::IoError(e)
    }
}
```

## 枚举的高级用法

### 递归枚举

枚举成员可以包含同一枚举类型的值：

```rust
enum List<T> {
    Cons(T, Box<List<T>>),
    Nil,
}

let list = List::Cons(1,
    Box::new(List::Cons(2,
        Box::new(List::Cons(3,
            Box::new(List::Nil))))));
```

### 带泛型的枚举

枚举可以像结构体一样使用泛型参数：

```rust
enum Either<L, R> {
    Left(L),
    Right(R),
}

fn process(value: Either<i32, String>) {
    match value {
        Either::Left(n) => println!("数字: {}", n),
        Either::Right(s) => println!("字符串: {}", s),
    }
}
```

### 枚举与类型状态模式

利用枚举可以实现类型状态模式，在编译时保证状态转换的正确性：

```rust
enum Connection {
    Closed,
    Connecting { attempts: u32 },
    Connected { session_id: u64 },
    Failed { error: String },
}
```

通过 `match` 穷尽匹配，编译器确保所有状态转换都被正确处理。

## 何时使用枚举

当你需要表达"要么这个，要么那个"的语义时，枚举是最佳选择。它比多态更轻量，比布尔值更富表现力，比整数常量更安全。
