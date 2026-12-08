<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/console-framegen-wordmark.png">
    <img src="docs/media/console-framegen-wordmark-light.png" alt="Console FrameGen" width="440">
  </picture>
</p>

# Console FrameGen 1.1.0

**Play 30 FPS games from the console of your choice at 60, 90 or 120 FPS on your Windows PC.**

<p align="center">
  <a href="https://github.com/Sebii1998/Console-FrameGen/releases/download/v1.1.0/Console-FrameGen-1.1.0-Win64.zip"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/media/links/download-dark.svg" /><img src="docs/media/links/download.svg" alt="Download Console FrameGen 1.1.0 for Windows x64" width="224" align="middle"></picture></a>
  <a href="#settings-guide"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/media/links/guide-dark.png" /><img src="docs/media/links/guide-light.png" alt="Setup guide" width="142" align="middle"></picture></a>
  <a href="https://github.com/Sebii1998/Console-FrameGen/releases/tag/v1.1.0"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/media/links/release-dark.png" /><img src="docs/media/links/release-light.png" alt="Release notes" width="142" align="middle"></picture></a>
  <br>
  <a href="#user-content-setup-capture-card"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/media/links/capture-dark.png" /><img src="docs/media/links/capture-light.png" alt="Capture card setup" width="94" align="middle"></picture></a>
  <a href="#user-content-setup-ps5-remote-play"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/media/links/ps5-dark.png" /><img src="docs/media/links/ps5-light.png" alt="PS5 Remote Play" width="94" align="middle"></picture></a>
  <a href="#user-content-setup-xbox-streaming"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/media/links/xbox-dark.png" /><img src="docs/media/links/xbox-light.png" alt="Xbox streaming" width="94" align="middle"></picture></a>
  <br>
  <a href="https://www.youtube.com/@Sebi1998">Watch Console FrameGen on YouTube</a>
  <br>
  <sub>Built on <a href="https://github.com/Likely7/Veyra-NRVideo">Veyra by Likely7</a></sub>
</p>

> [!IMPORTANT]
> **GPU stutter after upgrading to Console FrameGen 1.1.0**
>
> **NVIDIA.** Likely7, the developer of Veyra, reports that the driver can lower GPU clocks after a folder change or when using lighter presets. If GPU frame times increase, open **NVIDIA Control Panel → Manage 3D settings → Program Settings**, add your installed `ConsoleFramegen.exe`, set **Power management mode → Prefer maximum performance**, and click **Apply**. [Full instructions](https://github.com/Sebii1998/Console-FrameGen/releases/tag/v1.1.0)
>
> **AMD Radeon.** If playback stutters or falls short of your target FPS, check the CFG profile in **AMD Software: Adrenalin Edition → Gaming → Games**. Use **⋮ → Add A Game** to select `ConsoleFramegen.exe`. If **Radeon Chill** is enabled for CFG, try switching it off, as it can limit the frame rate. [AMD application profile guide](https://www.amd.com/en/resources/support-articles/faqs/DH3-012.html)
>
> Restart CFG and compare the same scene and preset before and after changing the driver setting.

## What’s new in 1.1.0

Console FrameGen now runs on **Veyra 2.2.5**. Its updated frame pacing changes how generated frames are timed for fixed-refresh and variable-refresh displays. [Veyra 2.2.5 release notes](https://github.com/Likely7/Veyra-NRVideo/releases/tag/v2.2.5)

**Find a setting in Pro mode.** Use the search box above the settings tabs. Results appear from the first character. Type `G` to find **G-SYNC**, then click the result to jump to the setting. You can also move through the results with the arrow keys and press **Enter** to open one.

<a name="sebis-ps5-1440p-hdr-setup"></a>

<details>
<summary><strong>Sebi’s personal setup · PS5, Elgato 4K X and RTX 4090 Laptop · 1440p / 360 Hz</strong></summary>

I use this fullscreen profile for PS5 games in their 30 FPS mode. The Elgato captures a 60 Hz HDR signal, Console FrameGen targets 90 FPS, and my laptop drives an external 360 Hz G-SYNC monitor. **I use the Console FrameGen 1.0.0 defaults for all other settings.**

1. **Connect the PS5 and monitor.** Connect the PS5’s **HDMI OUT** to the Elgato’s **HDMI IN**, the Elgato to the laptop by USB, and the gaming monitor to the laptop. Set the monitor to **2560 × 1440 at 360 Hz** in Windows. On the PS5, use **1440p** with HDR enabled for an HDR game. For gameplay capture, turn off **Settings → System → HDMI → Enable HDCP**.
2. **Select the Elgato.** In Console FrameGen, open **Home → Capture card → Connect**. Under **Video input device**, select **Elgato 4K X**. In the **Elgato 4K X · HDR10** row, click **1440p60**. The capture format should read **2560 × 1440, 60 FPS, P010, progressive**.
3. **Choose the HDR input and buffer.** Under **Input color (SDR / HDR)**, select **HDR · PQ**, the second option, immediately after **Auto**. Set **Device buffers → Minimum**, then click **Connect and start**.
4. **Set the game and target rates.** In **Quick setup → Console and game**, choose **PlayStation 5** and set **Game frame rate → 30**. Under **Frame Gen**, set **Target frame rate → 90 FPS**.
5. **Choose VFG and motion settings.** Open **Pro mode → Frame Gen**. Enable frame generation, select **NVIDIA VFG**, set **Multiplier → 3×** and choose **VFG quality → High+Medium**. Under **Optical flow · motion estimation**, set **Optical flow algorithm → NVIDIA NVOF** and **Motion estimation quality → Quality**. Turn on **Remove duplicate frames** and select **Automatic removal**. Enable **Crosshair Hold**.
6. **Set the picture and ReShade preset.** Under **Picture**, turn on **AI picture enhancement** and set **Enhancement size → Full size**. Switch **ReShade** on, open **Presets**, and choose **CFG Presets - Original**.
7. **Show latency while playing.** Under **Latency and sound**, turn on both **NVIDIA Low Latency** and **Show latency on screen**. The overlay shows the PC’s processing delay from capture arrival to display handoff.
8. **Set up fullscreen G-SYNC.** In **Pro mode → Display**, set **Display sync → Auto** and turn **Variable refresh** on. Under **NVIDIA G-SYNC setup**, select **Fullscreen only** and click **Apply**.
9. **Open in Pro mode every time.** Under **Settings → Startup & window**, set **Page shown at startup → Pro mode**. In **Quick setup**, also enable **Open Pro mode when a capture card connects**. Press **F11** on the game picture to play fullscreen.

</details>

## 30 FPS vs. 90 FPS with Console FrameGen

<p align="center">
  <a href="docs/media/console-framegen-30-vs-90.mp4?raw=true"><img src="docs/media/console-framegen-30-vs-90-preview.gif" width="480" alt="A car approaches an underpass. The slow-motion loop shows the 30 FPS console view on the left and 90 FPS PC output on the right."></a>
</p>

<p align="center">
  <a href="docs/media/console-framegen-30-vs-90.mp4?raw=true"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/media/links/video-dark.png" /><img src="docs/media/links/video-light.png" alt="Open the full-speed 90 FPS video (6 seconds, 720p MP4)" width="282" align="middle"></picture></a>
</p>

The GIF loops a short excerpt at one-third speed. In the full-speed SDR video, the left side shows every third frame of the capture (30 FPS) and the right side shows all 90 frames per second.

## Why Console FrameGen?

Console FrameGen runs on Likely7’s **Veyra** engine, which handles capture, frame generation and playback. I’ll keep Console FrameGen up to date with each new Veyra release.

I reworked the interface for console play, with a particular focus on **ReShade**. In Pro mode you can switch between the five included presets or load one of your own while you play. You can apply the preset before frame generation or to the finished picture, and toggle it on and off to see the difference.

I added **controller button remapping for PS5 and Xbox**. In Quick setup, you can remap a controller connected to your PC even when mouse and keyboard controls are turned off.

I also adapted many features from DosukaSOL and the PushFPS team, including **Quick setup** and game profiles. Quick setup has presets for Nintendo Switch, Switch 2, Xbox Series X|S, PS5 and PS5 Pro. Choose **Other console** for another HDMI-compatible system. Your PC generates the extra frames and can go above 120 FPS when your GPU, display and settings support it.

[Veyra by Likely7](https://github.com/Likely7/Veyra-NRVideo) · [PushFPS by DosukaSOL](https://github.com/DosukaSOL/PushFPS)

## DLSS 5 Neural Rendering

Console FrameGen’s experimental neural rendering uses a supported NVIDIA RTX GPU to adjust lighting and fine detail in the video from your console. In **Quick setup**, turn on **AI picture enhancement** and select **Compare with the original**. Try the **Subtle**, **Balanced** and **Strong** settings to see which look you prefer.

| DLSS 5 off | DLSS 5 on |
| :---: | :---: |
| [![GTA VI with DLSS 5 off. A character stands in the shade beside a sunlit walkway.](docs/media/gta-vi-dlss-5-off.png)](docs/media/gta-vi-dlss-5-off.png?raw=true) | [![GTA VI with DLSS 5 on. The same character and walkway with neural rendering enabled.](docs/media/gta-vi-dlss-5-on.png)](docs/media/gta-vi-dlss-5-on.png?raw=true) |

These screenshots were captured a few seconds apart in *Grand Theft Auto VI* (Rockstar Games) using Console FrameGen. Compare the light on the character’s face and the texture of the concrete. Select either image to open the full 2048 × 1152 capture.

## Inside Pro mode

[![Console FrameGen Pro mode showing a sunset bridge, the AI picture settings and GPU timings below the game.](docs/media/console-framegen-pro.png)](docs/media/console-framegen-pro.png)

The Elgato 4K X is capturing 1440p HDR10. On the right, **AI picture enhancement** is set to **Strong**. Below the game, the timing panel shows how much GPU time each stage takes. NVIDIA VFG is running at 3× with a target of 90 FPS from a 30 FPS game.

## ReShade during gameplay

Switch ReShade on or off under **Pro mode → ReShade → Presets**. Choose **Input** to apply a look before AI enhancement and frame generation, or **Output** to apply it to the finished frames. ReShade starts switched off, with Output selected. Five presets are included, with room for up to 15 of your own.

| ReShade off | Visual Redemption 3 on |
| --- | --- |
| [![ReShade off. The sunset reflects on the road in front of the palm trees.](docs/media/reshade-off.png)](docs/media/reshade-off.png) | [![Visual Redemption 3 on. The sunset reflections look warmer and the shadows deepen.](docs/media/reshade-visual-redemption-3-on.png)](docs/media/reshade-visual-redemption-3-on.png) |

Both captures use the same HDR10 setup with AI picture enhancement enabled and NVIDIA VFG at 3×. With **Visual Redemption 3** running at the **Input** stage, ReShade reports **1.34 ms of GPU time per processed frame** in this scene. Select either screenshot to open it at full size.

## Phone remote

Change your ReShade preset, adjust the volume or switch frame generation on and off from your phone while the game stays fullscreen on your PC. The remote opens in your phone’s browser and follows the language selected in Console FrameGen.

<details>
<summary><strong>Connect your phone and see the controls</strong></summary>

1. Connect your phone to your home Wi-Fi. The PC can use Wi-Fi or Ethernet on the same network.
2. On the PC, select **Phone remote** in the left sidebar and turn on **Control from phone**. You can also open it under **Pro mode → ReShade → Presets**. If several PC connections appear, choose the one for your home network.
3. Scan the QR code with your phone’s camera, or enter the displayed address in your phone’s browser and type the eight-digit pairing code. Once the phone shows **Connected**, you can close the pairing window and go fullscreen.

| On your phone | What you can change |
| --- | --- |
| **ReShade** | Switch effects on or off, choose a bundled or imported preset, and apply it before or after frame generation. You can also see the GPU time and signal when available. |
| **Picture & Frame Generation** | Toggle AI enhancement and frame generation, select a multiplier supported by the current method, and show or hide the on-screen latency reading. |
| **Audio** | Adjust the volume or mute the app. |

<p align="center">
  <a href="docs/media/phone-remote.jpg"><img src="docs/media/phone-remote.jpg" width="260" alt="Connected phone remote showing ReShade with the CFG Original preset, 3× frame generation and audio controls." /></a>
</p>

Turning off **Control from phone** disconnects the phone. The remote starts switched off each time you open Console FrameGen.

</details>

## Install on Windows

1. Download the Windows x64 ZIP and extract the entire archive. Windows 10 or 11 and an internet connection are required for the initial runtime download.
2. Close Console FrameGen, then double-click `Install-Console-FrameGen.cmd`. The installer downloads the official Veyra **2.2.5** runtime for your GPU, verifies its SHA-256 checksum and installs the app for your Windows user. [Official runtime packages](https://github.com/Likely7/Veyra-NRVideo/releases/tag/v2.2.5)
3. Open **Console FrameGen 1.1.0** from the desktop or Start menu and choose your input. For HDMI capture, connect your console to a capture card. For Nintendo Switch or Switch 2, use the dock’s HDMI output. For network play, use **Xbox streaming** on Xbox or **PS5 Remote Play** on PS5 or PS5 Pro. Open **Pro mode → Frame Gen** to choose a method and output target.

## Controller button mapping on PS5 and Xbox

Connect your controller to the Windows PC by USB or Bluetooth. In **Quick setup**, turn on **Controller buttons** directly above **Mouse and keyboard** and select **Change**. Choose the physical button you want to remap and the button the console should receive. For example, swap ✕ and ○ on PS5 or A and B on Xbox. You can leave **Mouse and keyboard** off.

On PS5, use Remote Play with **View only** off. If you play through a capture card, enable **Control the PS5 through Remote Play** to send the button presses. On Xbox, open **Xbox streaming** and enable **Controller**. If you use a capture card for the picture, select your Xbox in that same window and enable **Xbox controller mode** to send the inputs.

## Mouse and keyboard on PS5

Connect your mouse and keyboard to your Windows PC. Console FrameGen sends their movements and button presses to the PS5 as controller input. You can use a controller connected to the PC alongside them.

**Pair your PS5 once**

1. Connect the PC and PS5 to the same home network. On the PS5, open **Settings → System → Remote Play**, turn on **Enable Remote Play** and select **Pair Device** to display the eight-digit code.
2. In Console FrameGen, open **PS5 streaming**, select **LAN** and click **Search**. Choose **Get Account ID** and sign in with the account you use on your PS5. Paste the final browser address into the app and click **Fill in**. Enter the pairing code and select **Pair and save**.

| Video source | How to connect after pairing |
| --- | --- |
| PS5 streaming | Leave **View only** off and select **Connect**. Remote Play carries both the game picture and your inputs. |
| HDMI capture card | Open **Capture card**, turn on **Control the PS5 through Remote Play**, select your paired PS5 and connect the card. The card supplies the picture and sound while Remote Play sends your inputs. |

**Choose a layout and play**

In **Quick setup**, turn on **Mouse and keyboard**. Open **Key bindings** to choose a GTA 6, GTA V or Red Dead Redemption 2 layout, reassign keys or adjust mouse sensitivity.

Click the game picture or press **F12** to start playing. Try moving with **WASD** and holding the right mouse button to aim. Press **F12** again or use **Alt+Tab** to give control back to Windows.

## Frame generation and image quality

- **VFG and CfgFlow.** VFG is preselected on supported hardware for a new profile. Enable frame generation and choose a multiplier. Standard CfgFlow is available with its runtime.
- **NVIDIA Optical Flow (NVOF).** Choose a motion provider independently of the frame generation method. On supported NVIDIA hardware, the app displays the active provider after its first successful driver call. The installation includes `ConsoleFramegenOpticalFlow.exe` for a separate motion test.
- **RTX Video Super Resolution.** Supported NVIDIA GPUs offer source-resolution AI deblur, four quality levels and a strength control.
- **Performance readouts.** Pro mode shows frame rate, processing time and GPU load. DXGI display statistics appear when Windows supplies them.

## Ideas and suggestions

I’m always open to ideas for Console FrameGen. If you have a feature in mind or something you’d like to improve, tell me how you’d use it. I’ll look into your suggestion and do my best to make it happen.

I’m happy to add your setup tips to the guide and include community ReShade presets in future releases. If you suggest a preset, please share the original link, the game you tried it with, and whether you used SDR or HDR. [Share your idea on GitHub Issues](https://github.com/Sebii1998/console-framegen/issues) · [Share a ReShade preset](https://github.com/Sebii1998/Console-FrameGen/issues/new?template=reshade-preset.yml)

## Source and credits

Console FrameGen 1.1.0 uses the Veyra 2.2.5 Windows runtime. This repository hosts the Windows release and its documentation.

Likely7 and the Veyra contributors developed the capture, processing and playback engine. DosukaSOL and the PushFPS contributors added console presets, quick setup and PushFlow integration. [Credits](CREDITS.md) · [License](LICENSE) · [Notices](NOTICE.md) · [Third-party software](THIRD_PARTY_NOTICES.md)

## Settings guide

<details>
<summary><strong>Open the setup and settings guide for Console FrameGen 1.1.0</strong></summary>

**Connect a console or another source**

<details>
<summary>Which connection should I use for my console?</summary>

| What you want to play | Where to start in Console FrameGen | How the picture and controls travel |
| --- | --- | --- |
| PlayStation 5 or PS5 Pro on a capture card | **Home → Capture card** | HDMI carries picture and sound. You can keep the controller paired to the PS5. To use a PC-connected controller or mouse and keyboard, add the Remote Play control connection described below. |
| PlayStation over the network | **Home → PS5 streaming** | Remote Play carries picture, sound and optional PC controller input. Use **LAN** to pair a PS5 on your home network or **PSN Remote** to select a console on your account. PSN Remote also lists the account’s primary PS4 when available. |
| Xbox Series X or Series S | **Home → Capture card** or **Home → Xbox streaming** | Use HDMI for capture or the network for streaming. You can also combine the HDMI picture with **Xbox controller mode** for a controller connected to the PC. |
| Nintendo Switch, Switch OLED or Switch 2 in TV mode | **Home → Capture card** | Connect the dock’s HDMI output to the card and keep your controllers paired to the Switch. Select **Nintendo Switch** for the original or OLED model, or **Nintendo Switch 2** for Switch 2. This route requires a model with TV output. |
| Another console with HDMI output | **Home → Capture card** | Select **Other console** in Quick setup. The console must output a gameplay signal and a video mode the card can capture. Use the controller connected to the console. |
| A game or video running on a PC | **Home → Screen capture**, **PC streaming** or **Open video** | Capture a local window or display, pair another PC running Sunshine, or process a video file directly. |

The console selector under **Quick setup → Console and game** chooses the settings profile. The source you open on **Home** determines how the picture reaches Windows. To see the generated frames, watch the Console FrameGen picture on the PC display. The card’s HDMI passthrough shows the console signal.

</details>

<details>
<summary>Connect an HDMI capture card from scratch</summary>

<a name="setup-capture-card"></a>

1. Connect the console’s **HDMI OUT** to the card’s **HDMI IN**. For Switch or Switch 2, use the dock. Connect a USB card to the Windows PC using the port and cable required by the card. An internal PCIe card connects through its installed driver. The card’s optional **HDMI OUT** can feed a TV.
2. Start the game. For PS5 or PS5 Pro gameplay capture, turn off **Settings → System → HDMI → Enable HDCP** on the console. On Xbox, the output refresh rate is under **Settings → General → TV & display options**. For a first picture, 1080p at 60 Hz is a useful common mode when both devices offer it.
3. In **Home → Capture card → Connect**, choose the card under **Video input device**. Pick **Resolution**, then **Frame rate**, then an available **Pixel format**. Choose the card’s HDMI sound device under **Audio input**.
4. Select **Connect and start**. Check that you can see the game and hear it before enabling effects. In **Quick setup**, choose the console, the game’s own frame rate and the target frame rate. Open the game picture fullscreen to play.
5. For future sessions, **Connect on start**, **Fullscreen on connect** and **Open Pro mode when a capture card connects** control those three actions separately.

**Example with an Elgato 4K X and a 30 FPS PS5 game.** If the console sends 1440p60 HDR and the card offers that mode, choose **Elgato 4K X · HDR10 → 1440p60**. Then choose **Game frame rate → 30** and **Target frame rate → 90**. The card receives 60 frames each second, the game normally supplies 30 distinct pictures, and 3× generation targets 90 on the PC display.

</details>

<details>
<summary>Capture formats, HDR input, audio and connection problems</summary>

| Control in **Capture card** | What to use it for |
| --- | --- |
| **Resolution**, **Frame rate**, **Pixel format** | Each choice filters the next. NV12 is a common SDR choice. For HDR10, use a supported 10-bit format such as P010 and enable HDR on the source. Cards can offer different formats at different rates. |
| **Custom resolution**, **Show all available frame rates**, **Legacy format selection** | Check a size against the driver’s limits, reveal additional rates hidden by the common-rate filter, or open the complete driver list. **Device frame rate (FPS)** at 0 follows the selected format. |
| **Input color (SDR / HDR)**, **Input range** | Start with automatic detection. If the card reports the signal incorrectly, match its source with SDR Rec. 709, HDR PQ or HLG. Match Full or Limited to the incoming signal if blacks look gray or shadow detail is crushed. |
| **Show as SDR**, **Flip vertically** | Preview an HDR source in SDR, or correct an upside-down capture. Choose the monitor’s HDR output separately under **Pro mode → Display**. |
| **Device buffers**, **Driver settings** | Auto chooses a queue for the capture size. Minimum shortens the queue and can drop frames if delivery is uneven. Driver default lets the card choose. Disconnect capture to open the manufacturer’s settings where offered. |
| **Blackmagic native capture**, **Magewell low-latency mode**, **Elgato 4K X · HDR10** | Use the device-specific path shown for your card. The Elgato buttons select an available HDR capture mode. A monitor’s passthrough rating can be higher than what the card delivers to Windows. |
| **Audio input**, **PCM input channels**, **Local audio monitoring** | Select the device carrying HDMI sound. Match the PCM channel count to the console and card. Monitoring plays that sound through the PC. Turn it off if you already listen through the TV and hear an echo. |
| **ConsoleFrameGen Virtual Speaker**, **Dolby / DTS bitstream** | Use the virtual device when your chosen audio route needs it. Auto negotiates the route, PCM requests decoded audio, and the bitstream preference tries the encoded signal first where supported. |

**Card missing.** Close other programs using it, check the USB connection or PCIe driver and press refresh beside **Video input device**. If Windows blocks it, use **Open camera privacy settings** and allow camera access for desktop apps.

**Card listed, but the picture is black.** Check HDMI IN, confirm the console is sending gameplay and try a capture mode both devices offer. If SDR works and HDR does not, check the console’s HDR setting, the card’s selected 10-bit format and **Show as SDR**. A picture with no sound usually points to **Audio input**, HDMI audio output on the console, or local monitoring.

</details>

<details>
<summary>PlayStation Remote Play, with or without HDMI</summary>

<a name="setup-ps5-remote-play"></a>

**Pair a PS5 or PS5 Pro at home**

1. Put the PC and console on the same network. On the PS5, enable **Settings → System → Remote Play → Enable Remote Play**. Open **Pair Device** to display the eight-digit code.
2. On the PC, open **Home → PS5 streaming → LAN**. Click **Search**, or enter the console’s IP under **Host address**. The PS5 shows its address under **Settings → Network → Connection Status**.
3. Choose **Get Account ID**, sign in to the account used on the console, paste the final browser address into the app and click **Fill in**. Enter the eight-digit code in **8-digit pairing code** and select **Pair and save**. A console user’s **Sign-in PIN** is a separate prompt if that user has one.
4. With the saved host selected, click **Connect**. Leave **View only** off to send input from the PC. Turn it on to watch while the player uses a controller on the console. For later sessions, select the saved host again.

**Connect through PSN.** Choose **PSN Remote → Sign in to PSN**. If prompted, paste the final redirect address and submit the sign-in result. Select **Remote Console → Connect**. Use **Refresh** if the console is missing. When ending an established session, you can leave the console running or choose to put it into rest mode. This route uses your PSN account and can work outside your home network. A primary PS4 offered here uses H.264.

**Use HDMI video with PC controls.** Pair the PS5 on LAN first. Open **Capture card**, enable **Control the PS5 through Remote Play**, select your saved console and click **Connect and start**. HDMI supplies the picture and sound. Remote Play carries controller input. **Forward the controller in the background** keeps it active when another Windows window has focus.

**Tune the network stream.** **Resolution and frame rate** selects the requested video mode. **H.264** favors compatibility, **H.265** gives more detail per bit, and **H.265 HDR** needs HDR enabled on the PS5 and in Windows. Lower **Requested bitrate** if the network cannot sustain the picture. **Decoding** selects Auto, CPU software or D3D12VA hardware. **Sampling → Fine** improves color sampling when scaling. Reconnect after changing stream quality. **PC microphone** sends the selected mic into PS5 voice chat, and **Gyro** lets you calibrate motion input on a compatible controller.

</details>

<details>
<summary>Xbox streaming and HDMI with a PC controller</summary>

<a name="setup-xbox-streaming"></a>

1. On the Xbox, enable **Settings → Devices & connections → Remote features**. Sign in to the Xbox account that owns or uses the console.
2. On the PC, open **Home → Xbox streaming → Sign in**. Enter the code shown in the app on Microsoft’s sign-in page using the same account. Choose **Refresh** under **Hosts**, select your Xbox and click **Start streaming**.
3. Turn on **Controller** to forward a controller attached to the PC. To use HDMI for the picture, select the Xbox, enable **Xbox controller mode**, then connect **Home → Capture card**. If the virtual controller stops responding, use **Re-mount controller** when shown.
4. **Streaming engine → Native** can request 1440p. **WebView2** supports 1080p and capture-card controller input. **Picture resolution** takes effect on reconnect, and the console and service determine the delivered resolution. **Software video decoding** uses the CPU and can help with persistent picture corruption.

</details>

<details>
<summary>Stream another PC, capture a window or open other media</summary>

- **Another PC.** Install and start Sunshine on the PC running the game. On the viewing PC, open **Home → PC streaming**, refresh the host list or add the host address and port manually. Choose **Pair**, enter the displayed PIN on the host’s Sunshine PIN page, then select an offered app or desktop and start it.
- **PC stream settings.** Resolution and frame rate determine the requested stream, and bitrate controls network demand. Choose H.264, HEVC or AV1 according to host and client support. HDR requires a compatible 10-bit path. Choose stereo, 5.1 or 7.1, and enable **Also play sound on the host** for playback at both ends. You can ask the host to switch resolution, forward a controller, or capture the keyboard and mouse. **Ctrl+Alt+Shift+Z** releases them.
- **Local window or monitor.** Open **Home → Screen capture**, choose **Window** or **Display**, select the target and start capture. **WGC** captures a window or display. **DXGI** is a display-only alternative. Set a frame rate cap, include the pointer where offered, or trim the picture with pixel margins or **Visual crop**. In **Game mode**, original-window alignment supports precise mouse clicks. The exit and adjustment shortcuts appear in the dialog.
- **Input from another app.** In **Home → Other app**, select an active sender or enter its channel under **Other channel**. Start the sender first if the list is empty.
- **Video file or network address.** On **Home**, use **Open video** for a file, **Playlist · Import folder** for several files, or **Open media URL** for a direct stream address. For a live network source, **Live timeshift** keeps a recent section in memory for seeking. Higher bitrates shorten the available time.

</details>

<details>
<summary>Controllers, mouse, keyboard and shortcuts</summary>

- **Remap a controller.** Connect the controller to Windows by USB or Bluetooth. In **Quick setup → Controller buttons → Change**, select the physical button, then the button the console should receive. For instance, send Circle when you press Cross, or B when you press A. **None** disables a binding. Use the swap shortcut for the face buttons or **Reset all** to restore the layout. Choose the matching console under **Quick setup → Console** for PlayStation or Xbox button labels. The PC needs an active input route to the target console as described above.
- **Use a mouse and keyboard on PS5.** Enable **Quick setup → Mouse and keyboard → Key bindings**. Pick a layout such as GTA 6, GTA V or Red Dead Redemption 2, then assign up to two inputs to an action. **Button names** changes the labels displayed in the editor. **Mouse sensitivity** and **Vertical sensitivity** set aiming speed, **Stick start** helps overcome a game’s dead zone, **Response curve** shapes how mouse speed translates to stick movement, and **Invert vertical** reverses the aiming axis.
- **Give input to the game or return it to Windows.** Click the game picture or press the configured **Release key** (F12 by default). Press it again or use **Alt+Tab** to release the mouse and keyboard. **Reset to layout** restores that layout’s bindings.
- **App shortcuts.** Open **Settings → Shortcuts** to see the current bindings for playback, fullscreen, recording, screenshots, audio and game controls. Select an editable binding and press the new key combination. Fixed controls are shown separately.

</details>

**Set up gameplay and the picture**

<details>
<summary>Set the game frame rate, output target and game profiles</summary>

1. Under **Quick setup → Console and game**, select your console and set **Game frame rate** to the mode the game is actually running. Examples are 30 for a quality mode, 40 for a supported 120 Hz mode, and 60 for a performance mode. A 60 Hz HDMI signal can carry a 30 FPS game by sending each picture twice.
2. Under **Frame generation**, choose a **Target frame rate**. **Off** shows the incoming frames. The available 60, 90 and 120 FPS targets set up generation, and **Match monitor** uses the display refresh rate as the target. At a steady 30 FPS, 2× targets 60, 3× targets 90 and 4× targets 120. The display must be fast enough to show that many frames.
3. **Game profile** recalls settings for a title. Use the plus/save control to name a profile or update the current one. The delete control removes the selected profile. In **Game presets**, you can apply a preset with its HUD areas, import a shared code or file, or share your own.
4. **Optimise for my PC** tests combinations on the current picture. Start a moving scene, set the game and target rates, then choose **Balanced**, **Lowest latency**, **Smoothest** or **Best picture**. Review the result and choose **Keep** or **Undo**.

</details>

<details>
<summary>Choose a frame generation method and tune motion</summary>

Open **Pro mode → Frame Gen** after connecting a source. The methods, quality levels and multipliers offered depend on the GPU, driver and installed components. The availability message beside an option explains what your setup needs.

| Control | What changes |
| --- | --- |
| **Frame generation method**, **Multiplier** | The method builds intermediate pictures between real ones. Depending on the installation, options include NVIDIA or AMD VFG, DLSS Frame Generation, FSR, XeSS, CfgFlow, RIFE or optional ANR. VFG is preselected on supported hardware. A 3× setting produces two intermediate pictures per pair of real frames. |
| **VFG quality**, **DirectML**, **VFG Render Resolution** | Low reduces GPU work. High can keep moving edges steadier. Mixed tiers in Pro mode use different models within a set of generated frames. DirectML is available at compatible tiers. Its render resolution, initially 540p, sets the size used to estimate motion independently of the output resolution. |
| **VFG auto regulation**, **DLSS performance mode** | Auto regulation can lower VFG quality under sustained load and, at higher multipliers, fall back to 2×. It restores quality as load eases. DLSS performance mode selects a lighter path where the driver offers it. |
| **CfgFlow tier**, motion resolution and half precision | Fast, Balanced and Quality trade processing time for reconstruction detail. Motion resolution controls how much detail the motion estimate sees. Half precision uses smaller numbers on compatible hardware. The experimental CfgFlow 2 options reuse the encoding of a real frame and optionally apply **Guard** to recover objects the model missed. |
| **RIFE** | Uses its installed model to interpolate SDR input at supported multipliers. The RIFE row explains the runtime and source requirements. |
| **Frame generation motion source**, **Optical flow algorithm** | Methods that accept motion can use zero motion or an estimate from the captured pictures. **NVIDIA NVOF** uses supported NVIDIA optical-flow hardware. **AMD FidelityFX** offers a GPU-based alternative. The active provider can be checked after processing starts. |
| **Motion estimation quality**, **AMD performance**, **Edge Aegis** | Performance, Balance and Quality vary detail and GPU time. AMD performance estimates at half width and height. Edge Aegis helps supported methods keep the moving background from smearing into a character’s outline. |

</details>

<details>
<summary>Smooth fullscreen playback, variable refresh and latency</summary>

| Setting | When to use it |
| --- | --- |
| **Remove duplicate frames** | For a 30 FPS game captured at 60 Hz, **60→30** keeps every second frame and can skip an extra repeat during a hitch. **60→30 original** takes every second frame on a fixed pattern. **Automatic removal** compares the pictures and discards repeats as they occur. |
| **Adaptive multiplier**, **Automatic multiplier** | Adaptive uses the selected multiplier as a ceiling and adjusts per pair as the measured game rate changes. It needs automatic duplicate removal and a method with multiple factors. Automatic multiplier chooses from the source rate and output limit and can turn generation off when the source exceeds the limit. |
| **Frame Pacing Repair**, **Strict frame generation pacing** | Repair evens out irregular arrivals from a game running at a nominally fixed rate. It needs automatic duplicate removal and can delay a frame by up to one refresh. Strict pacing requests tighter timing for generated frames on supported methods. |
| **Smooth frame pacing**, **Display sync** | Smooth frame pacing combines refresh synchronization, an output cap and a variable-refresh request on compatible displays. In Pro, **Auto** uses the default presentation path, **VSync** waits for a refresh, and **Allow tearing** can show parts of two frames during a refresh. |
| **Variable refresh**, **NVIDIA G-SYNC setup** | Variable refresh asks a compatible display to follow the delivered frames. For the NVIDIA app profile, **Check** reads its current setting. Choose **Fullscreen only** or **Windowed and fullscreen**, then **Apply**. **Restore original** puts the previous driver profile back. |
| **Output cap**, **Custom cap** | **Off** removes the app’s cap, **Follow the display** uses its refresh rate, and **Custom** sets a ceiling in FPS. At fixed refresh, 60 FPS fits evenly into 120 Hz. A 90 FPS target fits evenly into 90 or 180 Hz, or can run within a suitable VRR range. |
| **Lowest latency**, **NVIDIA Low Latency**, **Low-latency queue** | Lowest latency combines settings such as a short queue and fullscreen on connect. The individual queue controls reduce how far work can build up on the PC. Switching the bundle off restores the previous settings. |

**A game fluctuating between 25 and 30 FPS** can produce roughly 75–90 output FPS at fixed 3× while the PC keeps up. An extended gap in the console input can still be visible. To diagnose a hitch, play the same scene fullscreen, check **True display rate** and **Scanout drops / repeats** where available, and compare one change at a time. Use **F11** to toggle fullscreen or **Esc** to return to the previous view.

</details>

<details>
<summary>Keep the HUD, crosshair and subtitles clear</summary>

Open **Quick setup → HUD** or the corresponding rows under **Pro mode → Frame Gen**. Use a moving scene with a stationary HUD to see the difference.

- **Keep the HUD sharp** preserves pixels that match in consecutive real frames while the surrounding picture moves. If panning makes the background look soft, compare with this option off.
- **Live HUD Lock** detects stationary HUD edges during play. **Crosshair Hold** protects the center aiming mark. **Subtitle Hold** protects stationary lettering near the bottom of the picture during camera movement. Newly appearing or moving elements need a moment to settle before either option can recognize them.
- **HUD protection** lets you define specific areas for a game. Choose **Detect automatically**, move the camera while the HUD stays visible, then inspect the proposed boxes. You can draw, move, resize or delete boxes, clear them and apply the result. Save them with a game preset for the next session.
- To change the size, timing or appearance of text that Console FrameGen displays itself, use **Subtitles**. HUD protection applies to text already drawn into the incoming game picture.

</details>

<details>
<summary>AI picture enhancement and original-versus-enhanced comparison</summary>

- **Quick setup → Picture → AI picture enhancement** adjusts light, color and texture in the captured image. Start with **Subtle**, **Balanced** or **Strong**. **Lighting** controls the changes to light and color. **Detail** controls fine texture, contact shadows and reflections. Frame generation has its own switch and target.
- **Enhancement size** controls how many pixels the model processes. The 1080p setting reduces GPU work, 1440p adds detail, and **Full size** processes every available pixel where supported. The picture can still be displayed at its original size.
- **Fine-tune** adjusts the contribution of darkening, brightening, color and hue. The shadow, midtone and highlight controls limit the effect to a tonal range. The maximum darkening and brightening controls limit the change at a pixel.
- **Compare with the original** splits the picture. Drag the divider over a face, texture or highlight, or use **Swap sides**. Quick setup pauses frame generation during this comparison and resumes it when the comparison closes or times out after two minutes.
- Under **Pro mode → Display**, select the original or a split view, choose **Input original** or **Before enhancement** as the reference, and optionally enable **Hold V to see the original** for a momentary comparison.

</details>

<details>
<summary>Upscaling, anti-aliasing, aspect ratio and crop</summary>

| Setting | What it does |
| --- | --- |
| **Upscale to my screen**, **Upscaling algorithm** | Enlarge the input to the output size. Depending on hardware, choose FSR, NVIDIA Image Scaling (NIS), DLSS or RTX Video Super Resolution. **1:1 AI Deblur** with RTX Video SR improves clarity at source resolution. |
| **Target size**, **Tier**, **Model strength** | Target size sets the output dimensions of the scaling pass. Higher tiers spend more GPU time on detail. RTX VSR strength blends the model’s contribution. NIS has its own sharpening control. |
| **DLSS model**, **FSR upscaler version**, **Super resolution motion source** | K retains the original DLSS model. M and L select newer models, with L aimed at lower input resolutions. FSR can select its runtime automatically or use an offered version. A compatible scaler can use optical flow for motion information. |
| **Smart SR**, **Shrink after SR to**, **Double super resolution** | Smart SR can detect a console game’s internal render size and apply standard RTX Video SR from there. Shrink after SR scales a single processed result down. Double SR first reduces the result, then runs a second pass with its own scale, target, algorithm and tier. Extra passes increase GPU work and memory. |
| **Anti-aliasing** | FXAA, SMAA, MLAA and supported DLAA smooth jagged edges. Quality, edge threshold and strength determine which edges are treated and how strongly. Temporal accumulation combines frames. History weight controls how much the previous picture contributes, and history rejection helps discard stale detail in motion. |
| **Wide-screen fill**, **Aspect ratio** | Keep bars to preserve the full picture, use Ambient to fill the sides with soft color, crop to fill the panel, or stretch to fit. Pro Display also offers native pixels and fixed aspect ratios. |
| **Crop and resize** | Trim each edge, crop to a shape, or change the picture’s size and position. In the editor, choose whether recordings, replay and streams also use the crop. This is useful for removing captured black borders. |

</details>

<details>
<summary>Pro processing, neural rendering layers, masks and faces</summary>

- **List mode and Node mode.** List mode supplies an ordered processing chain. Node mode starts with an empty canvas the first time. Add effects and connect them in the order they should run. Each mode remembers its own settings and presets. Switch back to List mode to restore its chain or use offline export.
- **NR enhancement.** Add or edit an NR layer. **NR version** chooses the runtime shared by the chain. **Use performance model**, **NR motion source**, and **Internal processing resolution** control model cost and motion input. Select a fixed size, a manual scale, or **Auto (by load)** where available. **Model strength**, **Local tone** and **Local structure** control how much of the model result is used. The optional skin, style, auto-mask and UI-correction controls carry experimental or unverified labels in the editor.
- **Enhancement change and Image correction.** Adjust overall strength, lightness, color, brightening or darkening. Automatic correction has a single amount. Manual correction gives separate protection for hue, chroma, neutrals, shadows and highlights. Source color/lightness retention, local compression and temporal stability help keep the effect consistent. Web and List are two editors for these values.
- **Stability and GPU cost.** Temporal anti-flicker can accumulate still areas or use flow to follow motion. The output stabilizer has strength and change tolerance controls. **NR automatic inference reuse** can reuse a previous result when the preview falls behind, or at a fixed interval. The experimental NR-to-SR preview option changes the processing order.
- **Protected areas.** Add rectangular or elliptical masks, position them, and feather their edges for a softer transition. Use **NR global protected areas** to preserve part of the input through NR. **Exclude all effects** extends protection across the effects chain.
- **Beauty layers.** Select a preset or enable **Original face restore** for the whole face or skin only. Restore strength, area expansion and edge feather control the blend. Skin smoothing has amount, radius, brightness, detail and texture controls. Use the mask preview while tuning the hue, saturation and luminance limits. Detection confidence, face count and tracking smoothing control which faces the effect follows.

</details>

<details>
<summary>ReShade presets and color grading</summary>

1. Open **Pro mode → ReShade → Presets** and choose a look. **Off** bypasses it. There are five built-in looks and space for up to 15 personal presets. Try the same scene with **Off** and **Visual Redemption 3** to judge its effect on color and shadows.
2. Choose **Position → Input** to process each retained source frame before AI enhancement and frame generation. **Output** applies the look to the final real and generated frames. At 3×, an input-side look can run much less often. The ReShade timing readout shows the cost on your GPU.
3. To import a look, choose **Add preset** and select its INI or the author’s full ZIP if it includes shaders and textures. **Assign original .ini** or **Replace .ini** links a preset entry to its files. Video-based color and sharpening effects can operate on a capture. Effects requiring a game engine’s depth buffer need information absent from HDMI or Remote Play.
4. **Colour mode** identifies the signal a look expects. **Automatic** treats an unmarked look as SDR and adapts it for HDR. If its author specifies a format, choose **SDR look**, **SDR + HDR**, **HDR only**, **HDR10 (PQ) only** or **scRGB only**. A format-specific look pauses on a mismatched signal. Check the signal reported at the selected position.
5. For manual grading, open the **Color** controls. **Light** adjusts exposure, contrast, highlights, shadows, whites and blacks. **Color** adjusts temperature, tint, vibrance and saturation. **Curves** fine-tunes tones by points or by range. **Mixer** targets individual colors. **Color grading** tints shadows, midtones, highlights or the whole image and controls how those ranges blend. **Calibrate** adjusts shadow tint and the red, green and blue primaries.
6. **LUT** imports a color transformation from a .cube file. Select its intended input space (Cineon, sRGB or PQ) and blend strength. **Effects** adjusts texture, clarity and dehaze. Bypass a section to judge its contribution, reset it to start over, or save, import and export a color preset as a .vpcolor file to reuse the grade.

</details>

<details>
<summary>HDR output, brightness and screenshots</summary>

| Where to look | What to choose |
| --- | --- |
| **Pro mode → Display** | **Force SDR preview** tone-maps the picture for SDR viewing. For HDR playback, enable Windows HDR on the output monitor. Choose HDR10 or scRGB float where offered. The HDR frame generation path uses HDR10. **Auto-enable system HDR in fullscreen** switches Windows HDR for the session and restores the previous setting on exit. |
| **RTX Video HDR** | This converts an SDR picture to HDR on supported NVIDIA hardware. Adjust peak brightness for the display, mid gray for general brightness, contrast for separation and saturation for color intensity. For a native HDR console signal, start with the HDR capture and display controls. |
| **HDR brightness curve** | Start with a preset such as **Lift dark scenes**, **Highlight protection** or **Bright room**, or choose a source type and room compensation. Strength controls how much of the curve is applied. Check **Image sample statistics** and **Highlight guidance** against an actual dark or bright scene. |
| **Basic and advanced controls** | Shadow lift raises the darkest tones and lift range sets how far up the brightness scale it reaches. Mid-gray changes midtone brightness. Highlight start sets where compression begins, roll-off shapes the transition, and peak cap sets the ceiling. Display peak describes the monitor in nits. |
| **HDR metadata**, **Dolby Vision / HDR10+** | HDR10 metadata supplies mastering peak, brightest pixel (MaxCLL) and brightest frame average (MaxFALL). A value of 0 follows the source. The monitor may interpret these hints differently. For compatible video, **Follow dynamic metadata** and **Use average brightness** let the curve follow the material. The experimental enhancement-layer merge is for compatible dual-layer Dolby Vision files and takes effect when reopened. |
| **Memory and automation** | Remember settings per display, per film, or enable **Auto-select on playback**. A saved film setting takes priority when the film opens. **Clear film memory** clears saved film adjustments. |
| **Settings → Playback → HDR screenshot format** | **Auto SDR** saves a shareable tone-mapped PNG. **HDR only** saves an HDR frame as lossless JPEG XR. **Save both SDR + HDR** creates both versions. SDR frames save as PNG. Choose or open the **Screenshot folder** in the same section. |

</details>

**Sound, playback, recording and streaming**

<details>
<summary>Sound, lip sync and microphones</summary>

- **Audio settings** selects an audio track when a source offers several, the capture audio input, the listening device and the master volume. **Output channels → Auto** follows the Windows speaker configuration, including supported 5.1/7.1 PCM. Choose **Stereo** for a two-channel downmix. **Local audio monitoring** is the switch for hearing capture sound on the PC. Recording and replay can still receive it when monitoring is off.
- **Settings → Audio** or **Pro mode → Audio** has **Audio sync**. **Auto estimate** compensates using the timing measured inside the app for live capture-card and PS5 input. Quick setup’s **Lip sync** trims that estimate. In **Manual**, a positive **Audio offset** delays sound and a negative value advances it. **Off** disables compensation.
- **Sound profile** offers the original sound, Bass boost, Voice clarity, Footsteps, Night mode and Cinema. **Custom EQ** has five bands. Use the lower bands for bass and the upper bands for presence and treble. Profiles affect processed sound, including recordings. Dolby/DTS passthrough carries the original bitstream.
- **Microphone filters** offers a rumble filter for low-frequency noise, a noise gate with a threshold for quiet gaps, a compressor to tame loud peaks, and an equalizer with presets and individual bands. Select the mic under **Settings → Recording**.
- **Streaming mode → Audio mixer** has separate strips for the game, microphone, desktop audio and an extra input. Choose the device where offered, set its level, mute it or use monitoring to check it. Watch the meters while speaking and playing a loud scene. Lower an input’s gain if it clips.

</details>

<details>
<summary>Play videos, use subtitles, translate speech or read on-screen text</summary>

- **Video playback mode** opens a local video, a window, a whole display or another app’s picture. Choose a source, then use **Smoother** and its multiplier for motion, **Sharper** for upscaling, **AI picture enhancement** for the look, and **SDR to HDR** for conversion on compatible hardware. The playback controls also let you seek, change speed or rotate a picture. Use the playlist to import a folder and move between files.
- **Settings → Playback** controls automatic, hardware or software decoding. **How to turn on Smooth Motion** opens the guide to the driver’s frame interpolation. Use one interpolation method at a time when comparing results. **Automatic deinterlacing** treats video flagged as interlaced. **Sharp scaling** changes resizing when the window size differs from the picture. For network media, **Network buffer** controls how much is held, **Startup buffer** controls the initial wait, and **Auto-reconnect** resumes after an interruption. **Damaged picture handling** chooses between holding the image and waiting for the next keyframe.
- **Subtitle settings** selects main, secondary or external subtitles and whether to show the second track by default. Adjust delay or use audio-based alignment where offered. Set font, size, outline, background bar and distance from the bottom. Automatic shrinking and target line count help long captions fit. These controls act on subtitle tracks the app can draw.
- **Radio/podcast subtitles** use a separate, supported game subtitle library. Choose the database language, its folder, when the captions display, and their size, position and timing offset.
- **Live translation** turns recognized speech into captions. Choose the Windows speech-recognition language, translation provider, source and target languages. You can display the original wording and set how long the translation stays up. Download the local model for local translation, or configure MyMemory or a compatible API. The API option needs the provider’s endpoint, model and key.
- **Read the text on the picture** captures one frame and uses Windows text recognition. Choose the text language and a region such as **Whole picture** or **Lower third**. Copy the recognized text or choose a translation engine and target language to translate it. Use this for a written menu or sign.

</details>

<details>
<summary>Record gameplay, save instant replays and make comparison clips</summary>

1. Start a picture, then open **Recording**. Choose a horizontal or vertical shape, size and quality, and click **Start recording**. **Mark this moment** writes a timestamp into a text file beside the recording so you can find it when editing. Stop the recording to finish the file.
2. In **Settings → Recording**, choose the recording folder, whether to ask before recording, and whether to also record a vertical copy. **Fit** keeps the whole image, **Fill** crops to cover the frame, and **Stretch** changes its proportions. You can split long recordings by duration or size.
3. Choose an **Upload preset**, or set resolution, frame rate, bitrate and codec yourself. A fixed frame rate controls the saved file. Select the option that follows the output when you want to capture its cadence. H.264 is a common SDR choice. The app uses 10-bit HEVC for HDR recordings.
4. **Advanced encoding settings** includes VBR (bitrate follows scene complexity), CBR (fixed target) and constant quality (file size varies with the scene). A lower constant-quality number means higher quality. The encoder preset balances work against compression. Keyframe interval affects seeking, audio bitrate controls sound quality, and the container can be MP4 or MKV. On NVENC, quarter/full two-pass and psycho-visual tuning can change quality and load. **Restore standard settings** resets these controls.
5. Use **Record audio**, **Record PC audio** and **Record microphone** to choose the mix. Select the microphone device and enable **Microphone on its own track** if you want to edit your voice separately.
6. **Instant replay** continuously keeps a recent interval while enabled. Choose the replay length, then save it after something happens. **Comparison clip** records the source and generated frame rates in **Split**, **Side by side**, **Vertical** or **Reveal** layouts. Choose the clip size, quality, duration or **Until I stop**. **Sweep every** sets how often Reveal moves the divider. An optional **Discord Webhook** lets you share a saved clip to the configured channel. **Discord status** is separate. It can show your console and frame rate in Discord while playing. **Show the game’s name** adds the game profile you selected.

</details>

<details>
<summary>Stream live, make scenes or send the output to OBS</summary>

1. Open **Streaming mode** with a source playing. Under **Scenes**, create a **Game scene** for gameplay or a **Card scene** for a title or break. Set its title, subtitle and background. Add a camera, window or video, then position, crop or resize each in **Layout**. A camera can be mirrored and a video can loop. Choose **Cut**, **Fade** or **Slow fade** between scenes. Scenes change what the audience sees while you can keep playing.
2. Set the audio levels in the mixer. Open **Go live**, choose a platform or **Custom RTMP**, and select or enter the ingest server. Enter the stream key from that platform. Enable each destination you want. Multiple destinations each use upload bandwidth.
3. Use a platform preset or adjust resolution, fit, frame rate, video/audio bitrates, keyframe interval and encoder preset. Choose whether to include game sound and the mic. Use **Test stream** on supported destinations to check the connection before broadcasting, then switch it off for the public stream.
4. To use an external app, open **Settings → Recording → Streaming app compatibility**, install the virtual camera component if prompted, and enable **Virtual camera**. In OBS, add a **Video Capture Device** and select **ConsoleFrameGen Virtual Camera**. It sends the processed SDR picture. Add the sound separately. **Camera frame rate → Auto** follows the consumer’s requested rate, and 30/60/120 set caps. Check **Camera status** and **Stream rhythm** if motion looks uneven in the stream.
5. For a button box or Stream Deck, enable **Allow button boxes and scripts to control ConsoleFrameGen** in Settings. Use the port and private token shown there, and open **How to use it** for the app’s supported recording controls.

</details>

<details>
<summary>Export enhanced videos, individual frames or a batch of images</summary>

1. Open **Export** and choose **Video** or **Image**. For video, add files or drag them into the queue. Select a file to set the start and end points if you only want an excerpt.
2. Pick a saved List-mode enhancement preset, container (MP4 or MKV), video codec, resolution and rate control. Resolution can follow the preset, preserve source size or use an explicit target. For CBR/VBR, set the bitrate. With **CQ**, the encoder holds a quality target and the resulting file size depends on the scene.
3. For audio tracks and embedded subtitles, keep all, select tracks, or leave them out. MKV can retain ASS subtitle styles and fonts. Choose a save folder, then select **Start export**. You can pause and continue the batch.
4. **Close what is playing when exporting** frees the GPU for the batch. **Completion sound** announces when it finishes. Under **Image**, use **Export the current picture** or **Process images in a batch** for stills.

</details>

**App settings and diagnostics**

<details>
<summary>Change the interface, startup behavior and GPU settings</summary>

| Settings group | Controls |
| --- | --- |
| **Appearance** | Choose the New or Legacy design, theme, accent color and background gradient strength. Set the logo and startup animation, page-switcher visibility, UI scale, reduced motion, on-screen readout size, slider keyboard step and interface language. The scale control indicates when a restart is needed. |
| **Startup & window** | Choose the opening page and window size, resume the last source automatically, keep the window on top, or remember the playback position of a file. Quick setup’s automatic capture-card connection and fullscreen controls are separate. |
| **Performance** | GPU priority changes scheduling relative to other programs. Prewarming prepares supported enhancement components at startup and holds some VRAM. **GPU usage monitor** selects the adapter used for the Pro readout. **Also compute on this GPU** selects it for processing where supported. **Fullscreen VRAM growth protection** exits fullscreen if it detects abnormal memory growth. |
| **Compatible** | **Interface drawing** selects software or GPU drawing. **HDR frame generation flash compatibility** is a workaround for flashing on the NVIDIA HDR10 frame generation path. **OBS Game Capture compatibility** and **Monitoring overlay compatibility** adjust how the picture and UI interact with capture or monitoring overlays. A restart applies the interface and overlay options. |
| **PS5 streaming** | The settings page shows the saved host, stream quality, codec, requested bitrate and PSN account together. Open the PlayStation streaming dialog to pair or change the active connection. |
| **Components and licenses**, **About** | Inspect installed runtimes and licenses, and install optional ANR where supported. Under About, use **Check for updates**, **Report a problem**, the app log and the user-data folder to investigate a specific issue. |

</details>

<details>
<summary>Check performance, measure delay and diagnose stutter</summary>

| Tool or readout | What it tells you |
| --- | --- |
| **Pro mode performance rings and timing panel** | **Processing time** shows how long the work takes, **GPU usage** shows load on the monitored adapter, and **Load budget** shows what percentage of one source frame’s time the effects chain uses. Expand the timings to see which stage costs the most. |
| **Pro mode → Display** | **Submit rate** counts pictures the app hands off. **True display rate** uses display statistics when Windows supplies them. The 1% low helps reveal short dips hidden by an average. **Scanout drops / repeats** reports skipped or repeated refreshes. **Late P95** and **Scheduling wait P95** show timing near the slow end of the samples. |
| **Show latency on screen**, **Measure total delay** | The overlay estimates time from the picture arriving at the PC to presentation. To include the real capture and display path, film the HDMI passthrough screen and the PC screen together in slow motion. Enter the phone’s frame rate and the number of frames between the same visible change. **Settings → Playback → Measurement clock** can put a millisecond clock in a test picture. |
| **Quality test**, **Latency test** | With frame generation active, use a moving scene for the quality test. It withholds real frames, compares the generated pictures and reports accuracy, HUD errors and timeliness. The PS5 Remote Play latency test briefly opens and closes the console control center and measures the visible response. Put the controller down during that test. |
| **Check my setup**, **Test my graphics card**, **Performance report** | The setup check explains detected configuration issues. The graphics-card test measures CfgFlow tiers with playback stopped. Copy the performance report just after a hitch to capture the source, active settings and recent timing measurements together. |

</details>

</details>
