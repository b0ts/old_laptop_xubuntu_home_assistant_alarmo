# install\_xbuntu\_on\_old\_pc

## Background
- A friend of mine sparked my iinterest in building a home automation and alarm system by showing me videos of one that he built using a Raspberry Pi as the base.   
- He was also experimenting with AI both in the cloud and locally on the Pi to control his automation and alarm system.
- I started duplicating his system and during the design phase decided to split the design into two projects, one for home automation and alarm and the second for ai experimentation on the Pi.  
- Because I have several old computers kicking around, I decided to repurpose one of them, and old surface laptop for the controller for the home automation and alarm system.  
- This allows me to experiment with AI freely on the Pi covered in a different Repo.  
- The first step is to convert the windows PC from the obsolete Windows10 Operating System, to the Xbuntu Linux OS.

## Steps for Xubuntu
1. We had an old Microsoft Surface Pro that we no longer used because it isn't compatable with Windows 11.  Xumbtu is a linux operating system designed for older cmputers.  Installing xBuntu on an Old Surface Pro.

## Installing Drivers
Sometimes after a basic XBunto Installation, something on the old PC stops working and additional drivers need to be installed.  Usually a quick chat with your favorite AI, will walk you through any drivers that need to be upgraded.  For my personal experience, once I installed xBuntu Linux on the Surface Pro, the touch screen no longer responded to touch.  
## Steps to Install Touch Screen Drivers for Touch Pro
The steps below reconstruct the available record; further details remain to be confirmed.


## Installation record (reconstructed November 20, 2026)

- Hardware: Microsoft Surface Pro 5, repurposed as a home automation and alarm controller.
- Xubuntu was installed; the exact release, installation media, partition choices, and installation date still need to be recorded. Package output referenced Ubuntu `noble`.
- Touch initially stopped responding after installation.
- The Linux Surface package repository was added and `apt update` successfully retrieved its package list. The signing key was reportedly installed.
- The package installation was initiated for `linux-image-surface`, `linux-headers-surface`, `iptsd`, and `libwacom-surface`. The captured output lists Surface kernel 7.3.4-2 and `iptsd` 3.1.1; confirm the running kernel and current package status on the device.
- `linux-surface-secureboot-mok` installed and requested certificate enrollment on reboot. Confirm whether enrollment completed and which kernel is running.
- Touchscreen and one-finger scrolling in Firefox were subsequently reported working; scrolling still worked after restarting and logging in. The exact configuration changes remain to be documented.

### Details to capture

- Xubuntu release, installation date, media and disk layout.
- Current kernel, Secure Boot enrollment status, touchscreen configuration and any remaining hardware issues.
- Exact changes made for Firefox scrolling and how to verify them.
