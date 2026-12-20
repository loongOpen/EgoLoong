# EgoLoong

**An integrated wearable system enables high-precision multimodal capture of dexterous manipulation**

[Glove calibration](docs/media/calibration.mp4) · [Hand tracking](docs/media/hands.mp4) · [Six-view replay](docs/media/replay.mp4)

[![A dual-arm robot reproduces a tabletop manipulation demonstration](docs/media/hero.jpg)](docs/media/hero.mp4)

## Abstract

High-quality robot-free data are essential for pretraining embodied artificial intelligence (AI) models for dexterous manipulation. However, a fully integrated wearable system capable of acquiring accurate multimodal data is still lacking. Here, we present EgoLoong, a wearable system that integrates multimodal data acquisition, accurate motion reconstruction and efficient data processing to support the large-scale generation of high-quality robot-free training data.

A shared set of functional movements performed during a single wearing session is used to calibrate joint orientations, estimate subject-specific bone lengths and compensate for pose-dependent pressure offsets in the absence of contact. By integrating visual observations, wristband-based localisation and inertial skeletal estimates, the system reconstructs wrist and finger trajectories of both hands in the world coordinate frame. Experimental results show a root mean square error (RMSE) of 18.13 mm in fingertip positions, demonstrating the system’s ability to capture accurate multimodal training data for learning vision- and touch-based dexterous manipulation policies.

Furthermore, the data processing platform adopts dependency-aware parallel scheduling within each batch and pipelines computational stages across successive batches. This improves overall processing efficiency by reducing task waiting times and idle time of computational resources.

## Results

| Experiment | Finding |
| --- | --- |
| [Wearable capture](docs/media/fig-1.png) | Head-mounted cameras and wrist markers complement 16 inertial sensors and 68 pressure sensing sites on each glove. |
| [Glove calibration](docs/media/fig-2.png) | After a single calibration sequence, joint angle RMSE across the five digits was 4.55°–5.75°, mean bone length RMSE was below 1 mm for the index finger’s proximal and middle phalanges, and residual pressure without contact was 0.0010–0.1131 kPa. |
| [Pose reconstruction](docs/media/fig-3.png) | On the evaluated sequence, fingertip position RMSE fell from 47.14 mm with vision and stereo depth to 18.13 mm with full fusion. |
| [Parallel processing](docs/media/fig-4.png) | Dynamic scheduling reduced completion time by 12.86% to 17.62% across the tested batch sizes. |
| [Robot replay](docs/media/fig-5.png) | The robot pulled the box closer and placed all three workpieces inside, with trajectory errors relative to the human demonstration of 5.07–11.93 mm for the left hand and 6.87–10.76 mm for the right. |
