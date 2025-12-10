---
id: chapter-01
title: Introduction to ROS 2
description: Learn the fundamentals of Robot Operating System 2 (ROS 2) architecture, nodes, and topics.
sidebar_position: 1
keywords:
  - ros2
  - robot operating system
  - middleware
  - dds
lastUpdated: 2025-12-08
author: Mehwish Fatima
estimatedMinutes: 20
difficulty: beginner
---

# Introduction to ROS 2

## What is ROS 2?

**ROS 2** (Robot Operating System 2) is the next generation of ROS, providing a flexible framework for writing robot software. It's a collection of tools, libraries, and conventions that aim to simplify the task of creating complex and robust robot behavior across a wide variety of robotic platforms.

## Key Features

- **Real-time capabilities**: Supports real-time control
- **Security**: Built-in security features
- **Multi-platform**: Works on Linux, Windows, macOS
- **Production-ready**: Suitable for commercial products

## Your First ROS 2 Node

```python
import rclpy
from rclpy.node import Node

class HelloWorldNode(Node):
    def __init__(self):
        super().__init__('hello_world')
        self.get_logger().info('Hello, ROS 2!')

def main(args=None):
    rclpy.init(args=args)
    node = HelloWorldNode()
    rclpy.spin(node)
    node.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

:::tip Next Steps

In the following chapters, we'll dive deeper into ROS 2 topics, services, and actions to build more complex robotic applications.

:::
