<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/console-framegen-wordmark.png">
    <img src="docs/media/console-framegen-wordmark-light.png" alt="Console FrameGen" width="440">
  </picture>
</p>

# Console FrameGen 1.0.0

**Play 30 FPS games from the console of your choice at 60, 90 or 120 FPS on your Windows PC.**

In **Quick setup**, choose Nintendo Switch, Nintendo Switch 2, Xbox Series X|S, PlayStation 5 or PS5 Pro. Select **Other console** for another HDMI-compatible system. Your PC generates the extra frames and can go above 120 FPS when your GPU, display and settings support it.

## Why Console FrameGen?

Likely7’s Veyra engine provides the foundation for frame generation. Console FrameGen builds on that work with a straightforward interface for console players. Start with a preset for quick setup, then open Pro mode to set your target frame rate, choose how intermediate frames are generated, and fine-tune image quality for your game and hardware.

DosukaSOL and the PushFPS team developed the original console features, which Sebii1998 adapted and extended for Console FrameGen. [Veyra](https://github.com/Likely7/Veyra-NRVideo) · [PushFPS](https://github.com/DosukaSOL/PushFPS)

**[Download Console FrameGen 1.0.0 for Windows x64](https://github.com/Sebii1998/Console-FrameGen/releases/download/v1.0.0/Console-FrameGen-1.0.0-Win64.zip)** · [Release notes](https://github.com/Sebii1998/Console-FrameGen/releases/tag/v1.0.0)

## 30 FPS vs. 90 FPS with Console FrameGen

<p align="center">
  <a href="docs/media/console-framegen-30-vs-90.mp4?raw=true"><img src="docs/media/console-framegen-30-vs-90-preview.gif" width="480" alt="A car approaches an underpass. The slow-motion loop shows the 30 FPS console view on the left and 90 FPS PC output on the right."></a>
</p>

[Open the full-speed 90 FPS video (6 seconds, 720p MP4)](docs/media/console-framegen-30-vs-90.mp4?raw=true)

The GIF loops a short excerpt at one-third speed. In the full-speed SDR video, the left side shows every third frame of the capture (30 FPS) and the right side shows all 90 frames per second.

## DLSS 5 Neural Rendering

Console FrameGen’s experimental neural rendering uses a supported NVIDIA RTX GPU to adjust lighting and fine detail in the video from your console. In **Quick setup**, turn on **AI picture enhancement** and select **Compare with the original**. Try the **Subtle**, **Balanced** and **Strong** settings to see which look you prefer.

<p align="center">
  <a href="https://dlss5studio.com/en/f/grand-theft-auto-v-8ed66e14"><img src="https://frames.dlss5studio.com/ec9d735a8b12-0/before-1920.webp" width="48%" alt="DLSS 5 off. The original GTA V frame with Trevor, Michael and Franklin."> <img src="https://frames.dlss5studio.com/ec9d735a8b12-0/after-1920.webp" width="48%" alt="DLSS 5 on. The same GTA V frame with the Cinematic setting."></a><br>
  <sub><b>Left · DLSS 5 off</b> &nbsp; | &nbsp; <b>Right · DLSS 5 on (Cinematic)</b></sub>
</p>

This external comparison shows the same frame from *Grand Theft Auto V* (Rockstar Games), processed by DLSS5 Studio. [Drag the divider to compare at full size](https://dlss5studio.com/en/f/grand-theft-auto-v-8ed66e14)

## Inside Pro mode

[![Console FrameGen Pro mode showing a sunset bridge, the AI picture settings and GPU timings below the game.](docs/media/console-framegen-pro.png)](docs/media/console-framegen-pro.png)

The Elgato 4K X is capturing 1440p HDR10. On the right, **AI picture enhancement** is set to **Strong**. Below the game, the timing panel shows how much GPU time each stage takes. NVIDIA VFG is running at 3× with a target of 90 FPS from a 30 FPS game.

## ReShade during gameplay

Switch ReShade on or off under **Pro mode → ReShade → Presets**. Choose **Input** to apply a look before AI enhancement and frame generation, or **Output** to apply it to the finished frames. ReShade starts switched off, with Output selected. Five presets are included, with room for up to 15 of your own.

| ReShade off | Visual Redemption 3 on |
| --- | --- |
| [![ReShade off. The sunset reflects on the road in front of the palm trees.](docs/media/reshade-off.png)](docs/media/reshade-off.png) | [![Visual Redemption 3 on. The sunset reflections look warmer and the shadows deepen.](docs/media/reshade-visual-redemption-3-on.png)](docs/media/reshade-visual-redemption-3-on.png) |

Both captures use the same HDR10 setup with AI picture enhancement enabled and NVIDIA VFG at 3×. With **Visual Redemption 3** running at the **Input** stage, ReShade reports **1.34 ms of GPU time per processed frame** in this scene. Select either screenshot to open it at full size.

## Install on Windows

1. Download the Windows x64 ZIP and extract the entire archive. Windows 10 or 11 and an internet connection are required for the initial runtime download.
2. Double-click `Install-Console-Framegen.cmd`. The installer downloads the official Veyra **2.2.4** runtime for your GPU, verifies its SHA-256 checksum and installs the app for your Windows user. [Official runtime packages](https://github.com/Likely7/Veyra-NRVideo/releases/tag/v2.2.4)
3. Open **Console FrameGen** from the desktop or Start menu and choose your input. For HDMI capture, connect your console to a capture card. For Nintendo Switch or Switch 2, use the dock’s HDMI output. For network play, use **Xbox streaming** on Xbox or **PS5 Remote Play** on PS5 or PS5 Pro. Open **Pro mode → Frame Gen** to choose a method and output target.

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

I’m always open to ideas for Console FrameGen. If you have a feature in mind or something you’d like to improve, tell me how you’d use it. I’ll look into your suggestion and do my best to make it happen. [Share your idea on GitHub Issues](https://github.com/Sebii1998/console-framegen/issues)

## Source and credits

Console FrameGen 1.0.0 uses the Veyra 2.2.4 Windows runtime. This repository hosts the Windows release and its documentation.

Likely7 and the Veyra contributors developed the capture, processing and playback engine. DosukaSOL and the PushFPS contributors added console presets, quick setup and PushFlow integration. [Credits](CREDITS.md) · [License](LICENSE) · [Notices](NOTICE.md) · [Third-party software](THIRD_PARTY_NOTICES.md)
