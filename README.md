# DJI Mini 4 gimbal calibration guide

Owner-facing helper for calibrating a DJI Mini 4 Pro or Mini 4K gimbal with the official DJI Fly app.

This project does **not** talk to the aircraft over USB, Wi-Fi, or the controller link. DJI does not publish a public serial protocol for Mini 4 gimbal calibration. Use DJI Fly.

## Open the guide

From this folder:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open [http://127.0.0.1:8000](http://127.0.0.1:8000).

## Official calibration path

1. Remove the gimbal protector and place the aircraft on a level surface.
2. Power on the remote controller and aircraft, then open DJI Fly.
3. In camera view, go to **Settings → Control → Gimbal Calibration**.
4. Run **Auto**. Use **Manual** only if the horizon is still slightly off.

If the gimbal drifts only in flight, calibrate the IMU and compass in DJI Fly first.

## What this repo will not do

- Reverse-engineer DJI firmware or the O4 / controller protocol
- Send raw USB or Wi-Fi commands to the aircraft
- Replace DJI Fly or DJI Assistant 2

DJI Assistant 2 is for firmware, FlySafe data, and logs on Mini 4 Pro. Gimbal calibration stays in DJI Fly.
