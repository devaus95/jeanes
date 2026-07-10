---
title: Clone 与 Copy
description: 理解 Rust 中 Clone 和 Copy 两个 trait 的区别，以及它们对所有权系统的影响。
column: rust-notes
parent: 01-01-move-semantics
pubDate: 2024-03-12
tags: [Rust, Clone, Copy, Trait]
order: 1
---

## Clone 与 Copy 的区别

`Clone` 和 `Copy` 是 Rust 中两个经常被混淆的 trait。虽然它们都涉及值的复制，但语义和用途完全不同。

### Copy：隐式的位复制

`Copy` trait 表示类型的值可以通过简单的位复制来复制。实现了 `Copy` 的类型在赋值时不会被移动，而是自动复制：

```rust
#[derive(Copy, Clone)]
struct Point {
    x: i32,
    y: i32,
}

let p1 = Point { x: 10, y: 20 };
let p2 = p1;   // 自动复制，p1 仍然可用
let p3 = p1;   // 可以继续使用 p1
```

`Copy` 不能被手动实现，只能通过 `derive` 或编译器内置支持。因为 `Copy` 只是简单的位复制，编译器必须确保这种操作是安全的。

### Clone：显式的深度复制

`Clone` trait 允许显式地创建值的深度副本。与 `Copy` 不同，`Clone` 可能涉及任意的运行时逻辑：

```rust
#[derive(Clone)]
struct Buffer {
    data: Vec<u8>,
}

let buf1 = Buffer { data: vec![1, 2, 3] };
let buf2 = buf1.clone();  // 显式克隆，需要堆分配
// buf1 仍然可用，因为 clone 创建了新的堆数据
```

## 哪些类型实现了 Copy

编译器会自动为满足条件的类型实现 `Copy`：

- 所有标量类型：整数、浮点数、布尔值、字符
- 共享引用 `&T`（但不是 `&mut T`）
- 由 `Copy` 类型组成的元组
- 由 `Copy` 类型组成的数组
- 所有字段都是 `Copy` 的结构体（需要 derive）

### 为什么 String 不是 Copy

`String` 在堆上分配内存，简单地复制指针会导致双重释放。因此 `String` 实现了 `Clone` 但没有实现 `Copy`。如果你需要复制 `String`，必须显式调用 `.clone()`。

### Drop trait 与 Copy 的互斥

如果一个类型实现了 `Drop` trait，就不能再实现 `Copy` trait。这是因为 `Drop` 表示类型有特殊的清理逻辑，而 `Copy` 意味着简单的位复制就够了——这两者互斥。

```rust
struct Resource {
    handle: i32,
}

impl Drop for Resource {
    fn drop(&mut self) {
        println!("释放资源: {}", self.handle);
    }
}
// Resource 不能实现 Copy，因为它实现了 Drop
```

## 自定义类型的 Clone 实现

有时默认的 `#[derive(Clone)]` 不够用，需要手动实现：

```rust
struct Config {
    name: String,
    values: Vec<i32>,
}

impl Clone for Config {
    fn clone(&self) -> Self {
        Config {
            name: self.name.clone(),
            values: self.values.clone(),
        }
    }
}
```

手动实现 `Clone` 让你可以在克隆过程中添加自定义逻辑，比如日志记录、引用计数更新等。

## 性能考量

虽然 `Copy` 看起来比 `Clone` 更高效，但对于大型数据结构，位复制的成本也可能很高。一般来说：

- 小类型（几个机器字以内）应该实现 `Copy`
- 涉及堆分配的类型只应实现 `Clone`
- 共享引用总是 `Copy` 的，这非常有用

```rust
// 好的实践：小类型实现 Copy
#[derive(Copy, Clone)]
struct Color {
    r: u8,
    g: u8,
    b: u8,
}
```
