---
title: 切片类型
description: 学习 Rust 的切片类型，包括字符串切片和数组切片的创建与使用。
column: rust-notes
parent: 01-ownership
pubDate: 2024-03-15
tags: [Rust, 切片, 引用]
order: 3
---

## 切片的本质

切片是一种不持有所有权的引用类型，它引用集合中一段连续的元素。切片的优雅之处在于它不复制数据，只存储起始位置的指针和长度。

### 切片的数据结构

一个切片在内存中由两个部分组成：指向数据起始位置的指针和长度。这使得切片非常轻量：

```rust
let arr = [1, 2, 3, 4, 5, 6, 7, 8];
let slice = &arr[2..5];
// slice 指向 arr 中索引 2 的位置，长度为 3
assert_eq!(slice, &[3, 4, 5]);
```

## 字符串切片

字符串切片是 Rust 中最常用的切片类型之一。它的类型写作 `&str`：

```rust
let s = String::from("hello world");
let hello = &s[0..5];   // "hello"
let world = &s[6..11];  // "world"
```

### 字符串切片的 UTF-8 约束

Rust 的字符串是 UTF-8 编码的，每个字符可能占 1 到 4 个字节。字符串切片的索引必须是有效的 UTF-8 字符边界，否则程序会 panic：

```rust
let s = String::from("你好世界");
let slice = &s[0..3];  // "你" —— 每个中文字符占 3 字节
// let slice = &s[0..1];  // panic！切在了字符中间
```

### 字面量就是切片

字符串字面量的类型就是 `&str`：

```rust
let s: &str = "hello world";
```

它指向程序二进制文件中存储的字符串数据，因此具有 `'static` 生命周期。

## 数组切片

数组切片的类型写作 `&[T]`，适用于任何元素类型：

```rust
let numbers = [10, 20, 30, 40, 50];

let first_two = &numbers[..2];   // [10, 20]
let last_three = &numbers[2..];  // [30, 40, 50]
let all = &numbers[..];          // 完整切片

fn sum(values: &[i32]) -> i32 {
    values.iter().sum()
}
```

### 可变切片

可变切片允许修改原始数据中的元素：

```rust
let mut data = [1, 2, 3, 4, 5];
let slice = &mut data[1..4];
slice[1] = 99;
assert_eq!(data, [1, 2, 99, 4, 5]);
```

## 切片作为函数参数

使用切片作为函数参数是一种良好的 Rust 实践，因为它让函数同时接受 `Vec` 和数组的引用：

```rust
fn first_word(s: &str) -> &str {
    let bytes = s.as_bytes();
    for (i, &item) in bytes.iter().enumerate() {
        if item == b' ' {
            return &s[0..i];
        }
    }
    &s[..]
}

// 可以接受 &String 和 &str
let s1 = String::from("hello world");
let s2 = "hello world";
println!("{}", first_word(&s1));  // 自动解引用为 &str
println!("{}", first_word(s2));   // 直接传入 &str
```

这种设计提高了 API 的通用性和易用性。
