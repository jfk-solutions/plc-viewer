<a href="https://apps.apple.com/app/plc-viewer-by-jfk-solutions/id6852254666"><img src="assets/icon.png" width="72" alt="Download PLC Viewer on the App Store"></a>

# PLC Viewer by JFK-Solutions for iPhone and iPad

**[Download on the App Store](https://apps.apple.com/app/plc-viewer-by-jfk-solutions/id6852254666)** · [Product website](https://jfk-solutions.github.io/plc-viewer/) · [Watch the app on iPhone and iPad](https://jfk-solutions.github.io/plc-viewer/?lang=en#demo) · [Report an issue](https://github.com/jfk-solutions/plc-viewer/issues/new/choose) · [Support](https://jfk-solutions.github.io/plc-viewer/support.html#en)

Follow a signal from a program alarm to the block that controls it. PLC Viewer connects to compatible Siemens controllers programmed with TIA Portal and displays the program and monitoring data available on the CPU. You can inspect supported blocks without a local engineering project.

This repository hosts the website and the **public issue tracker**. The iOS app is available on the App Store. Its source code is maintained separately.

![iPad showing SCL process values next to a conversation about a valve](assets/screens/en/pad/ai.webp)

*Screenshots use simulated process data and illustrative conversations. Tap any image to inspect it at full resolution.*

## Start a diagnostic session

1. Join the network approved by the plant operator. You need network access and permission to read the controller. Allow local network access when iOS prompts you.
2. Open **Overview** on iPhone or the connection panel on iPad. Choose **Add PLC**, enter the controller address and any required credentials, then save and connect.
3. Open the program tree and search for a block by name or number. Check its interface and open the diagram.
4. Tap the glasses to start monitoring. Scroll through the block to follow the networks in view. If the same block is called several times, select the call path and instance DB that match your equipment.
5. Add individual tags to **Watch**, group related signals and check their quality. Compare the readings with timestamps in **Alarms**. Stop monitoring and disconnect when finished.

<p>
<img src="assets/screens/en/phone/overview.webp" width="23%" alt="Connections">
<img src="assets/screens/en/phone/program.webp" width="23%" alt="Program tree">
<img src="assets/screens/en/phone/paths.webp" width="23%" alt="Call paths and instance DBs">
<img src="assets/screens/en/phone/watch.webp" width="23%" alt="Watch table">
</p>

## Read the program online

| View | What to look for |
| --- | --- |
| [LAD / KOP](assets/screens/en/pad/kop.webp) | Follow the power flow across contacts and inspect block pins. |
| [FBD / FUP](assets/screens/en/pad/fup.webp) | Trace connected inputs, outputs and logic functions. |
| [SCL](assets/screens/en/pad/scl.webp) | Read process values above the corresponding expressions. |
| [STL / AWL](assets/screens/en/pad/awl.webp) | Compare the result of logic operation (RLO), operand values and available registers. |
| [GRAPH](assets/screens/en/pad/graph.webp) | Find the active step and inspect contacts in transition conditions. |
| [CEM](assets/screens/en/pad/cem.webp) | Follow a cause to its effects along the highlighted paths. |
| [Interface](assets/screens/en/pad/interface.webp) | Check parameter names and data types. |

On iPad, place two blocks side by side. On iPhone, rotate the device for a wider diagram, pinch to zoom or use **Fit to width** to return to automatic sizing.

![Two monitored blocks side by side on iPad (German interface)](assets/split.png)
<p><img src="assets/screens/en/pad/graph.webp" width="49%" alt="GRAPH step sequence"> <img src="assets/screens/en/pad/cem.webp" width="49%" alt="CEM signal paths"></p>

Visibility depends on the CPU, firmware, access rights, program and available diagnostic data. A missing value is unknown. Never interpret it as FALSE. Brief changes between samples may be missed.

## Ask about a block

Type or dictate a question, choose whether to share the open block and keep related questions in a session. The assistant can inspect available values and change the monitoring context. For example, ask which signal is preventing the conveyor from starting, then compare the explanation with the actual readings.

<p>
<img src="assets/screens/en/phone/alarms.webp" width="23%" alt="Program alarms">
<img src="assets/screens/en/phone/ai.webp" width="23%" alt="Example diagnostic conversation">
<img src="assets/screens/en/phone/sessions.webp" width="23%" alt="AI sessions">
<img src="assets/screens/en/phone/settings.webp" width="23%" alt="On-device AI settings">
</p>

- Local inference requires a compatible device with Apple Intelligence enabled, an available model and iOS or iPadOS 26 or later. Dictation needs microphone access, speech recognition permission and a supported local language.
- The [OpenAI integration](assets/screens/en/phone/api.webp) requires your own API key. API usage is billed separately. ChatGPT subscription sign-in is unavailable in the App Store version. With your consent, prompts, conversation history, code, tag names, live values and tool results may be shared with the provider. Obtain the operator’s permission first.
- Watch tables are read-only. The assistant can request changes to supported scalar values with individual or session-level approval. Leave write access disabled for observation. Check every proposed action against the actual machine state.

**For authorized personnel only.** AI output may be wrong. Use independent safeguards and site procedures for machine safety. PLC Viewer is not a safety function.

## Availability and pricing

The app targets iOS and iPadOS 17 or later. The interface supports English, German, Spanish and Simplified Chinese. Program identifiers and source code remain in their original language.

Eligible new subscribers can try either plan free for seven days, once per subscription group. Cancel in Apple subscriptions at least 24 hours before the trial ends to avoid being charged. Otherwise, billing starts automatically for the selected plan. Local App Store prices apply. In Germany, the price is **€7.99 per month** or **€79.99 per year**. Both auto-renewing subscriptions include the same app features. Manage subscriptions through your Apple Account.

## Report bugs and request features here

[Search existing issues](https://github.com/jfk-solutions/plc-viewer/issues) first. If you cannot find a match, [open an issue](https://github.com/jfk-solutions/plc-viewer/issues/new/choose). Include your device, OS and app versions, the affected view, steps to reproduce, and expected versus actual behavior. For online monitoring, include the CPU family, firmware and block language only if permitted.

**Issues are public.** Remove credentials, IP addresses, serial numbers, project names, customer information, production values and proprietary code. Use a minimal example with invented data. Send security or private support enquiries to [info@jfk-solutions.de](mailto:info@jfk-solutions.de) without secrets or sensitive attachments.

[Privacy](https://jfk-solutions.github.io/plc-viewer/privacy.html#en) · [Legal notice](https://github.com/jfk-solutions/.github/blob/main/profile/imprint.md)

PLC Viewer is an independent product by JFK-Solutions. It is not affiliated with, developed by or endorsed by Siemens AG. Siemens and TIA Portal are trademarks of Siemens AG.
