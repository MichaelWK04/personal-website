---
title: "Rust Shark"
start: 2026-11
description: "A Terminal User Interface packet sniffer built with Rust"
github: https://github.com/NabilAldihni/rust-shark
image: cover.png
---

A [packet sniffer](https://en.wikipedia.org/wiki/Packet_analyzer) is a tool that displays your incoming and outgoing internet traffic. Rust Shark is Linux Terminal User Interface (TUI) packet sniffer application built with Rust.

![Rust Shark packet capture screen](rustshark.png)
It features:
* Network Interface selection.
* Live packet capture feed with navigation.
* A page to display a packet's details across the OSI layers.
* Packet capture pausing.
* Support for the following protocols:
    * ARP
    * IPv4
    * ICMP
    * TCP
    * UDP
    * HTTP
    * DNS
* A Docker test environment, so you can play around with Rust Shark (if you have Docker installed)
* Some Vim keybinds.

![Packet details screen](packetdetails.png)
Implementation details:
* Captures raw packets using sockets (no external libraries).
* Converts raw binary packets to English using Rust's pattern matching.
* Uses multithreading to asynchronously capture packets while displaying the TUI.
* Uses [Ratatui](https://ratatui.rs/) for TUI.
* Uses Docker containers and NGINX for the provided test environment, allowing you to run Rust Shark any machine.

Demo:
![Demo](demo.gif)
