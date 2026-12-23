---
title: "Mininet IPv4 Router"
start: 2026-10
description: "Implemented forwarding logic for simulated router"
---

Mininet is an open-source network emulator which creates realistic virtualized networks. I implemented forwarding logic, allowing packets to travel through the router to connected the packet's destination. The router is written in C.

### Changes made
* Implemented ARP cache and queue, allowing the router to store and remember MAC addresses.
* Incorporated ICMP handling for ping and errors.

![Project's Network](router.png)
The router successfully handles the following protocols:

- IPv4
- ICMP
- ARP

The host is able to `ping`, `traceroute`, and use other network-related Linux tools on the 2 servers.

[Link to project details](https://www.cs.uic.edu/~ckanich/cs450/f13/homework8.html).
Due to Academic Integrity, I am not allowed to publish this project.
