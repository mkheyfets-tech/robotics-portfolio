---
layout: ../../layouts/Layout.astro
title: "Teleoperated RCM Manipulator"
summary: "Our WPI team built a three-axis robot that lets an operator pivot and slide a shaft through a fixed point. We tested its motion with motor encoders and video tracking."
discipline: "Robot control & teleoperation"
context: "WPI · Major Qualifying Project (MQP) · 2026"
order: -2
image: /robotics-portfolio/assembly.png
imageAlt: "CAD assembly of the linkage, base, bevel gears and shaft"
tech: ["Python", "C++", "CoppeliaSim", "DYNAMIXEL"]
---
<figure>
  <video controls playsinline preload="none" poster="/robotics-portfolio/sigma-poster.jpg" aria-label="Operating the manipulator with the sigma.7 controller" src="/robotics-portfolio/Sigma.7.mp4"><track default kind="captions" src="/robotics-portfolio/sigma.vtt" srclang="en" label="English" /></video>
  <figcaption>Moving the sigma.7 handle in the foreground changes the angle and position of the shaft on our prototype.</figcaption>
</figure>

## Guiding a shaft through a fixed point

Imagine moving the handle of an instrument while its shaft passes through a small opening. The shaft needs to tilt and slide without pushing sideways on the opening. Our mechanism places the pivot in free space, away from the motors.

Two driven cranks move a 3D-printed linkage to control pitch and insertion. A rotating base adds yaw. We modeled the assembly in SOLIDWORKS and used CoppeliaSim to examine how the three motions interact.

<figure>
  <img src="/robotics-portfolio/assembly.png" alt="CAD view of the complete manipulator showing the belt drive, bevel gears, paired linkage and shaft." />
  <figcaption>Our CAD assembly. The bevel gears drive the cranks while the belt rotates the base.</figcaption>
</figure>

### Interactive linkage study

<figure>
  <div class="viewer" role="group" aria-label="Interactive illustration of the RCM manipulator">
    <img src="/robotics-portfolio/assembly.png" alt="CAD view of the paired cranks, linkage and shaft" />
    <span class="drag">↔ Drag to rotate</span>
    <button type="button" aria-label="Reset model view" title="Reset view">↺</button>
  </div>
  <figcaption>This simplified illustration isolates the linkage and omits the yaw base. Drag or use the arrow keys to rotate it.</figcaption>
</figure>

## From hand motion to motor commands

A C++ reader captures motion from a Force Dimension sigma.7 controller. A Python control loop maps that motion to pitch, yaw and insertion, applies travel limits and sends position commands to three DYNAMIXEL motors. A clutch lets the operator reposition their hand without moving the robot.

In one **56-second** trial with the clutch engaged, we compared the commands with positions estimated from the motor encoders. Across 1,167 samples, the root mean square differences were **2.12° in pitch, 1.55° in yaw and 3.74 mm in insertion**.

<figure>
  <img loading="lazy" src="/robotics-portfolio/R2_sigma7_clutched_run.png" alt="Hand requests, motor commands and encoder estimates over time for pitch, yaw and insertion." />
  <figcaption>The encoder estimates use the same gear ratios and linkage model as the controller. They cannot independently measure shaft accuracy.</figcaption>
</figure>

## Checking the motion on video

<figure>
  <video controls playsinline preload="none" poster="/robotics-portfolio/pitch-test.jpg" aria-label="Silent bench test showing the shaft moving through a pitch sweep" src="/robotics-portfolio/pitch-test.mp4"></video>
  <figcaption>18 seconds from our ±30° pitch test. The green trace follows the tip marker as the shaft pivots. The red cross marks the reference point used in the tracking overlay.</figcaption>
</figure>

To observe the shaft directly, we tracked colored markers frame by frame during a separate ±30° pitch test. The video captured **10 complete cycles** across 2,145 samples. The measured angle ranged from −31.73° to +33.16°.

<figure>
  <img loading="lazy" src="/robotics-portfolio/R3_optical_pitch_sweep.png" alt="Ten pitch sweeps and the curved trajectory of the distal shaft marker." />
  <figcaption>The arc shows marker motion relative to a pivot fitted to this recording. An independent reference would be needed to measure absolute pivot error.</figcaption>
</figure>
