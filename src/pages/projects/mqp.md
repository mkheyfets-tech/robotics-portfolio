---
layout: ../../layouts/Layout.astro
title: "Teleoperated RCM Manipulator"
summary: "Our team built a three-axis robot for minimally invasive surgery research. Using a handheld controller, an operator can tilt and advance an instrument through a small opening."
discipline: "Robot control & teleoperation"
context: "Senior Engineering Capstone, WPI, 2026"
paper: https://isarob.org/symposium/conference_program#:~:text=GS48-7
order: -2
image: /robotics-portfolio/assembly.png
thumbnail: /robotics-portfolio/assembly.webp
imageAlt: "CAD assembly of the linkage, base, bevel gears and shaft"
tech: ["Python", "C++", "CoppeliaSim", "DYNAMIXEL"]
---
<figure>
  <video controls playsinline preload="none" poster="/robotics-portfolio/sigma-poster.jpg" aria-label="Operating the manipulator with the sigma.7 controller" src="/robotics-portfolio/Sigma.7.mp4"><track default kind="captions" src="/robotics-portfolio/sigma.vtt" srclang="en" label="English" /></video>
  <figcaption>Moving the sigma.7 handle in the foreground changes the angle and position of the shaft on our prototype.</figcaption>
</figure>

## Guiding a shaft through a fixed point

The challenge was to let the instrument tilt without pushing sideways on the opening. Our linkage creates a pivot in free space, called a remote center of motion (RCM). We used video tracking to check how closely the physical prototype followed that geometry.

Two driven cranks move a 3D-printed linkage to control pitch and insertion. A rotating base adds yaw. We modeled the assembly in SOLIDWORKS and used CoppeliaSim to examine how the three motions interact.

<figure>
  <img src="/robotics-portfolio/assembly.png" width="842" height="808" alt="CAD view of the complete manipulator showing the belt drive, bevel gears, paired linkage and shaft." />
  <figcaption>Our CAD assembly. The bevel gears drive the cranks while the belt rotates the base.</figcaption>
</figure>

## From hand motion to motor commands

A C++ reader captures motion from a Force Dimension sigma.7 controller. A Python control loop maps that motion to pitch, yaw and insertion, applies travel limits and sends position commands to three DYNAMIXEL motors. A clutch lets the operator reposition their hand without moving the robot.

In one **56-second** trial with the clutch engaged, we compared the commands with positions estimated from the motor encoders. Across 1,167 samples, the root mean square differences were **2.12° in pitch, 1.55° in yaw and 3.74 mm in insertion**.

<figure>
  <img loading="lazy" src="/robotics-portfolio/R2_sigma7_clutched_run.png" width="1829" height="941" alt="Hand requests, motor commands and encoder estimates over time for pitch, yaw and insertion." />
  <figcaption>The encoder estimates use the same gear ratios and linkage model as the controller. They cannot independently measure shaft accuracy.</figcaption>
</figure>

## Checking the motion on video

<figure>
  <video controls playsinline preload="none" poster="/robotics-portfolio/pitch-test.jpg" aria-label="Silent bench test showing the shaft moving through a pitch sweep" src="/robotics-portfolio/pitch-test.mp4"></video>
  <figcaption>18 seconds from our ±30° pitch test. The green trace follows the tip marker as the shaft pivots. The red cross marks the reference point used in the tracking overlay.</figcaption>
</figure>

To observe the shaft directly, we tracked colored markers frame by frame during a separate ±30° pitch test. The video captured **10 complete cycles** across 2,145 samples. The measured angle ranged from −31.73° to +33.16°.

<figure>
  <img loading="lazy" src="/robotics-portfolio/R3_optical_pitch_sweep.png" width="1829" height="666" alt="Ten pitch sweeps and the curved trajectory of the distal shaft marker." />
  <figcaption>The arc shows marker motion relative to a pivot fitted to this recording. An independent reference would be needed to measure absolute pivot error.</figcaption>
</figure>

## Full project report

Our 72-page report covers the mechanism design, fabrication, control software, and experimental results.

<a href="/robotics-portfolio/manipulator-report.pdf" target="_blank" rel="noopener noreferrer" class="btn-report">Read the full report (PDF)</a>
