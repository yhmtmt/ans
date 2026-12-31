# ANS · Autonomous Navigation System

**ANS navigates to your destination automatically, avoiding other vessels along the way.**

[ANS website](https://yhmtmt.github.io/ans/?lang=en) · [Inquiries and technical consulting](https://yhmtmt.github.io/ans/?lang=en#contact) · [日本語](README-jp.md)

ANS uses marine radar and AIS to predict where nearby vessels are heading. It controls steering and throttle, changing course or slowing down to let another vessel pass when needed.

## Sea trials in Tokyo Bay

**[How will ANS avoid two oncoming boats? (December 19, starting at 02:10)](https://youtu.be/ZoMt_eSWAfs?t=130)**

These uncut recordings follow AWS-1 from just outside Kisarazu Marina to the waters off Umihotaru and back. Both trials were supervised on board, with no manual steering or throttle intervention during autonomous navigation.

| Trial date | Full recording | Selected events |
| --- | --- | --- |
| December 19, 2026 | [Watch from the start](https://youtu.be/ZoMt_eSWAfs?t=0) | [16:08 A vessel crosses from port](https://youtu.be/ZoMt_eSWAfs?t=968) · [34:02 Running alongside a ship](https://youtu.be/ZoMt_eSWAfs?t=2042) · [43:49 Entering Kisarazu Harbor](https://youtu.be/ZoMt_eSWAfs?t=2629) |
| December 8, 2026 | [Watch from the start](https://youtu.be/yHpxgO7CBBU?t=0) | [12:02 Keeping clear of a boat towing a net](https://youtu.be/yHpxgO7CBBU?t=722) · [52:34 A grab dredger anchored at the waypoint](https://youtu.be/yHpxgO7CBBU?t=3154) · [58:43 Holding clear of the anchored ship · End of run](https://youtu.be/yHpxgO7CBBU?t=3523) |

[All timestamps](https://yhmtmt.github.io/ans/?lang=en#recordings) · [Sea trial archive](https://www.youtube.com/playlist?list=PLmt7IKop3Vn_k6nfOrm4hjKfZACWg9uIl)

### Why test at the harbor entrance?

In our open-water trials, the current version of ANS has rarely needed human intervention. To test it in busier traffic with less room to maneuver, we repeatedly run a route extending about ten minutes on either side of the entrance to Kisarazu Harbor.

Radar can miss targets at close range. Irregularly shaped vessels such as pushed barges can also be difficult to locate and track accurately. The results describe AWS-1 under the conditions tested and do not establish performance on all vessels or in all weather.

## Inquiries and technical consulting

We welcome inquiries about ANS adoption, retrofits, paid sea trials and technical collaboration for vessels of all sizes, from small boats to large ships. We assess feasibility for each vessel based on its equipment and operating conditions.

Please include your vessel type, length, operating area and intended use.

**Yohei Matsumoto** · [yhmtmt@gmail.com](mailto:yhmtmt@gmail.com) · [Email by topic](https://yhmtmt.github.io/ans/?lang=en#contact)

## AWS-1 test vessel

AWS-1 is a YAMAHA YF-24 retrofitted with ANS. A Raspberry Pi 5 (8 GB) runs the navigation software. A Renesas RA8E1 microcontroller connects it to onboard sensors and the steering and throttle controls. The installation uses a Marol helm pump and actuator. The 360° camera records the trial and is not used for navigation.

```mermaid
graph TD;
    classDef hardware fill:#cccccc,stroke:#333,stroke-width:2px,color:#000;
    classDef software fill:#a0c0e0,stroke:#333,stroke-width:2px,color:#000;

    subgraph "Sensors"
        Radar[Radar]
        AIS[AIS Receiver]
        GPS[GPS Compass]
        EngineStatus[Engine Status]
    end

    subgraph "Navigation System"
        Microcontroller[Renesas RA8E1]
            ANS[Raspberry Pi 5]
    end

    subgraph "Actuators"
        HelmPump[Helm Pump]
        Actuator[Actuator]
        Rudder[Rudder]
        Engine[Engine]
    end

    Radar -- Ethernet --> ANS;
    AIS -- NMEA0183 --> Microcontroller;
    GPS -- NMEA0183 --> Microcontroller;
    EngineStatus -- NMEA2000 --> Microcontroller;
    Microcontroller -- Sensor Data --> ANS;
    ANS -- Control Commands --> Microcontroller;
    Microcontroller -- Analog Signal --> HelmPump;
    Microcontroller -- Analog Signal --> Actuator;
    HelmPump --> Rudder;
    Actuator --> Engine;

    class ANS,Radar,AIS,GPS,EngineStatus,Microcontroller,HelmPump,Actuator,Rudder,Engine hardware;
```

### Voyage logs and software updates

Voyage logs can be saved with checksums and uploaded to cloud storage via an onboard PC for replay, debugging and algorithm evaluation.

A separate device agent handles over-the-air updates and recovery. It verifies signed packages, tests the updated runtime and can roll back to the previous version if needed.

## Development history

*   **July 2015:** Project started at Urayasu Marina.
*   **February 2016:** Implemented electrical control of the rudder and engine throttle (using Jetson TK1 and Zedboard).
*   **May 2016:** Achieved waypoint navigation with engine control.
*   **April 2018:** Updated the autopilot and added remote control via Android Watch or phone (using Jetson TX1 and Zybo Z7).
*   **November 2021:** Implemented radar-based collision avoidance (using Jetson AGX Xavier and Zybo Z7).
*   **November 2022:** Developed a unified collision avoidance algorithm with a path planner.
*   **August 2023:** Moved the project to Kisarazu Marina (an area with extremely dense boat traffic).
*   **2023-2025:** Refined algorithms and uploaded many unedited YouTube videos of successful, unassisted runs through the Kisarazu Port.
*   **March 2025:** Migrated the system to a more cost-effective setup using a Raspberry Pi 5 and Renesas RA8E1.
*   **July 2025:** Tokyo University of Marine Science and Technology confirmed that ANS development was independent research by Yohei Matsumoto.
*   **2026:** Added cloud log upload and OTA update infrastructure, enabling long-term field-data collection, remote runtime updates, and safer recovery from failed software deployments.

## Source Code

The source code for this project is not currently public. An older version, last updated around 2020, can be found on my GitHub profile, but it does not reflect the system's current capabilities. I am in the process of preparing the codebase for a future release.

## Links

*   **YouTube Channel:** [https://www.youtube.com/@yhmtmt/featured](https://www.youtube.com/@yhmtmt/featured)
*   **GitHub:** [https://github.com/yhmtmt/](https://github.com/yhmtmt/)
*   **Blog (2010-2018):** [http://blog.livedoor.jp/yhmtmt/](http://blog.livedoor.jp/yhmtmt/)

## Earlier trials

- [60-minute voyage](https://youtu.be/ZNDjxMICE9A)
- [Open-water avoidance](https://youtu.be/K0jlUjXqyp0)
- [Tugboat and AIS at the harbor entrance](https://youtu.be/Kf-5UJ2-694)
- [Fishing boat at the harbor entrance](https://youtu.be/Uqsw_XnjuP8)
- [Tracking a pushed barge](https://youtu.be/0gb-SchXd7Q)

## Developer

Yohei Matsumoto earned his PhD from Okayama University in 2005 and researched FPGA interconnect architecture and CAD algorithms at AIST. He joined Tokyo University of Marine Science and Technology in 2009 and began developing ANS on his own boat, AWS-1, in 2015.
